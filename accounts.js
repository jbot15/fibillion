// Player accounts: username + password, a one-time recovery code, Daily Case history synced
// across devices, and a record of every party game a signed-in player finishes.
//
// Storage: Postgres when DATABASE_URL is set (use a database that doesn't expire, like Neon's
// free plan). Without it, a JSON file in ./data is used. That's fine for testing on your own
// computer, but on Render's free plan the file is wiped whenever the server restarts.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PER_DAY = 7;
const MAX_CASE = 100000;

// ---------- passwords + tokens ----------
const SCRYPT = { N: 16384, r: 8, p: 1, keylen: 32 };
// async so hashing never pauses everyone else's games
const scrypt = (secret, salt, len, n) =>
  new Promise((res, rej) => crypto.scrypt(String(secret), salt, len, { N: n, r: SCRYPT.r, p: SCRYPT.p }, (e, k) => (e ? rej(e) : res(k))));
async function hashSecret(secret) {
  const salt = crypto.randomBytes(16);
  const hash = await scrypt(secret, salt, SCRYPT.keylen, SCRYPT.N);
  return `scrypt$${SCRYPT.N}$${salt.toString("hex")}$${hash.toString("hex")}`;
}
async function checkSecret(secret, stored) {
  try {
    const [kind, n, saltHex, hashHex] = String(stored).split("$");
    if (kind !== "scrypt") return false;
    const want = Buffer.from(hashHex, "hex");
    const got = await scrypt(secret, Buffer.from(saltHex, "hex"), want.length, Number(n));
    return crypto.timingSafeEqual(want, got);
  } catch {
    return false;
  }
}
// used when a username doesn't exist, so a wrong username takes as long as a wrong password
let DUMMY_HASH = null;
hashSecret("not-a-real-password").then((h) => (DUMMY_HASH = h));
const sha = (s) => crypto.createHash("sha256").update(String(s)).digest("hex");
const newToken = () => crypto.randomBytes(32).toString("base64url");
// easy to write down: no 0/O/1/I/L
function newRecoveryCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const b = crypto.randomBytes(12);
  let s = "";
  for (let i = 0; i < 12; i++) s += A[b[i] % A.length];
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8, 12)}`;
}
const normCode = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");

// ---------- storage: Postgres ----------
let pool = null;
let dbError = null;
let waitDb = () => Promise.resolve();
let ready = Promise.resolve();

// ---------- storage: file ----------
const DATA_DIR = path.join(__dirname, "data");
const FILE = path.join(DATA_DIR, "accounts.json");
let mem = { nextId: 1, users: {}, sessions: {}, daily: {}, party: {} };
let saveTimer = null;
function loadFile() {
  try {
    const m = JSON.parse(fs.readFileSync(FILE, "utf8"));
    if (m && m.users) mem = { nextId: 1, sessions: {}, daily: {}, party: {}, ...m };
  } catch {}
}
function saveSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(FILE, JSON.stringify(mem));
    } catch (e) {
      console.error("Could not save accounts:", e.message);
    }
  }, 500);
}

if (process.env.DATABASE_URL) {
  const { Pool } = require("pg");
  const url = process.env.DATABASE_URL;
  const ssl = /localhost|127\.0\.0\.1/.test(url) || !/\./.test(url.split("@")[1] || "") ? false : { rejectUnauthorized: false };
  pool = new Pool({ connectionString: url, ssl, max: 5 });
  pool.on("error", (e) => console.error("Postgres error:", e.message));
  const runSetup = () => pool
    .query(
      `CREATE TABLE IF NOT EXISTS users (
         id         SERIAL PRIMARY KEY,
         username   TEXT NOT NULL,
         uname      TEXT NOT NULL UNIQUE,
         pass_hash  TEXT NOT NULL,
         rec_hash   TEXT NOT NULL,
         created    TIMESTAMPTZ NOT NULL DEFAULT now()
       );
       ALTER TABLE users ADD COLUMN IF NOT EXISTS color TEXT;
       ALTER TABLE users ADD COLUMN IF NOT EXISTS outfit TEXT;
       CREATE TABLE IF NOT EXISTS sessions (
         token_hash TEXT PRIMARY KEY,
         user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         created    TIMESTAMPTZ NOT NULL DEFAULT now(),
         last_seen  TIMESTAMPTZ NOT NULL DEFAULT now()
       );
       CREATE TABLE IF NOT EXISTS user_daily (
         user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         case_no INTEGER NOT NULL,
         sig     TEXT NOT NULL,
         picks   TEXT NOT NULL,
         score   INTEGER,
         live    BOOLEAN NOT NULL DEFAULT false,
         updated TIMESTAMPTZ NOT NULL DEFAULT now(),
         PRIMARY KEY (user_id, case_no)
       );
       CREATE TABLE IF NOT EXISTS user_party (
         id         SERIAL PRIMARY KEY,
         user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         played     TIMESTAMPTZ NOT NULL DEFAULT now(),
         players    INTEGER NOT NULL,
         place      INTEGER NOT NULL,
         score      INTEGER NOT NULL,
         rounds     INTEGER NOT NULL,
         fooled     INTEGER NOT NULL,
         truths     INTEGER NOT NULL,
         best_lie   TEXT,
         best_votes INTEGER NOT NULL DEFAULT 0
       );
       CREATE INDEX IF NOT EXISTS user_party_user ON user_party(user_id);`
    );

  // keep retrying instead of falling back to a file that gets wiped: if the database is set up,
  // nothing should ever be saved anywhere else
  let setupDone = false;
  const trySetup = () =>
    runSetup()
      .then(() => {
        setupDone = true;
        dbError = null;
        console.log("  Accounts: Postgres");
      })
      .catch((e) => {
        dbError = e.message;
        console.error("  Accounts: can't reach the database (" + e.message + "). Retrying in 15 seconds.");
        return new Promise((r) => setTimeout(r, 15000)).then(trySetup);
      });
  const setup = trySetup();
  // callers wait at most a few seconds, then get an error instead of hanging
  ready = Promise.resolve();
  waitDb = () =>
    setupDone
      ? Promise.resolve()
      : Promise.race([setup, new Promise((_, rej) => setTimeout(() => rej(new Error("Database unavailable: " + (dbError || "connecting"))), 6000))]);
} else {
  loadFile();
}

const q = async (sql, args) => {
  await waitDb();
  return pool.query(sql, args);
};
const usePg = async () => {
  await waitDb();
  return !!pool;
};

// ---------- users ----------
const USERNAME_RE = /^[A-Za-z0-9_]{3,16}$/;
const uname = (u) => String(u || "").trim().toLowerCase();
const publicUser = (u) => u && { id: u.id, username: u.username, created: new Date(u.created).toISOString(), color: u.color || null, outfit: u.outfit || null };

// ---------- your look: Fibby color + an outfit you've earned ----------
const OUTFIT_NEED = { cap: 4, glass: 5, fedora: 6, full: 7 }; // best Daily score (played on the day) needed
async function bestLiveScore(userId) {
  if (await usePg()) {
    const r = await q("SELECT coalesce(max(score), 0)::int AS best FROM user_daily WHERE user_id = $1 AND live", [userId]);
    return r.rows[0].best;
  }
  return Object.values(mem.daily[userId] || {}).reduce((m, e) => (e.live && Number.isInteger(e.score) ? Math.max(m, e.score) : m), 0);
}
async function setLook(userId, color, outfit) {
  if (outfit && !(outfit in OUTFIT_NEED)) return { error: "That outfit doesn't exist." };
  if (outfit && (await bestLiveScore(userId)) < OUTFIT_NEED[outfit]) return { error: `Score ${OUTFIT_NEED[outfit]}/7 on a Daily Case to unlock that outfit.` };
  if (await usePg()) {
    const r = await q("UPDATE users SET color = $2, outfit = $3 WHERE id = $1 RETURNING *", [userId, color || null, outfit || null]);
    return { user: r.rows[0] };
  }
  const u = mem.users[userId];
  u.color = color || null;
  u.outfit = outfit || null;
  saveSoon();
  return { user: u };
}

async function findUser(username) {
  if (await usePg()) {
    const r = await q("SELECT * FROM users WHERE uname = $1", [uname(username)]);
    return r.rows[0] || null;
  }
  return Object.values(mem.users).find((u) => u.uname === uname(username)) || null;
}
async function createUser(username, password) {
  const recovery = newRecoveryCode();
  const row = { username: username.trim(), uname: uname(username), pass_hash: await hashSecret(password), rec_hash: await hashSecret(normCode(recovery)) };
  if (await usePg()) {
    try {
      const r = await q("INSERT INTO users (username, uname, pass_hash, rec_hash) VALUES ($1,$2,$3,$4) RETURNING *", [row.username, row.uname, row.pass_hash, row.rec_hash]);
      return { user: r.rows[0], recovery };
    } catch (e) {
      if (e.code === "23505") return { taken: true };
      throw e;
    }
  }
  if (Object.values(mem.users).some((u) => u.uname === row.uname)) return { taken: true };
  const user = { id: mem.nextId++, ...row, created: Date.now() };
  mem.users[user.id] = user;
  saveSoon();
  return { user, recovery };
}
async function setSecrets(id, { password, recovery }) {
  const sets = {};
  if (password) sets.pass_hash = await hashSecret(password);
  if (recovery) sets.rec_hash = await hashSecret(normCode(recovery));
  if (await usePg()) {
    const keys = Object.keys(sets);
    await q(`UPDATE users SET ${keys.map((k, i) => `${k} = $${i + 2}`).join(", ")} WHERE id = $1`, [id, ...keys.map((k) => sets[k])]);
    return;
  }
  Object.assign(mem.users[id], sets);
  saveSoon();
}
async function deleteUser(id) {
  if (await usePg()) return void (await q("DELETE FROM users WHERE id = $1", [id]));
  delete mem.users[id];
  delete mem.daily[id];
  delete mem.party[id];
  for (const [t, s] of Object.entries(mem.sessions)) if (s.user_id === id) delete mem.sessions[t];
  saveSoon();
}

// ---------- sessions ----------
async function startSession(userId) {
  const token = newToken();
  if (await usePg()) await q("INSERT INTO sessions (token_hash, user_id) VALUES ($1, $2)", [sha(token), userId]);
  else {
    mem.sessions[sha(token)] = { user_id: userId, created: Date.now(), last_seen: Date.now() };
    saveSoon();
  }
  return token;
}
async function userForToken(token) {
  if (!token || typeof token !== "string" || token.length > 100) return null;
  const th = sha(token);
  if (await usePg()) {
    const r = await q("SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = $1", [th]);
    if (r.rows[0]) q("UPDATE sessions SET last_seen = now() WHERE token_hash = $1 AND last_seen < now() - interval '1 hour'", [th]).catch(() => {});
    return r.rows[0] || null;
  }
  const s = mem.sessions[th];
  return s ? mem.users[s.user_id] || null : null;
}
async function endSession(token) {
  if (await usePg()) return void (await q("DELETE FROM sessions WHERE token_hash = $1", [sha(token)]));
  delete mem.sessions[sha(token)];
  saveSoon();
}
async function endAllSessions(userId) {
  if (await usePg()) return void (await q("DELETE FROM sessions WHERE user_id = $1", [userId]));
  for (const [t, s] of Object.entries(mem.sessions)) if (s.user_id === userId) delete mem.sessions[t];
  saveSoon();
}

// ---------- Daily Case history ----------
// entry: { sig, picks: [0-4 x up to 7], score (when finished), live (finished on its own day) }
function cleanEntry(e) {
  if (!e || typeof e !== "object") return null;
  const sig = String(e.sig || "").slice(0, 32);
  const picks = Array.isArray(e.picks) ? e.picks.slice(0, PER_DAY) : [];
  if (!sig || !/^[a-z0-9]+$/.test(sig) || !picks.every((p) => Number.isInteger(p) && p >= 0 && p <= 4)) return null;
  const done = picks.length === PER_DAY;
  const score = done && Number.isInteger(e.score) && e.score >= 0 && e.score <= PER_DAY ? e.score : null;
  return { sig, picks, score, live: done && !!e.live };
}
// keep whichever copy is further along; a case only counts as "live" if some device finished it that day
function mergeEntry(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (a.sig !== b.sig) return b.picks.length > a.picks.length ? b : a;
  const best = b.picks.length > a.picks.length ? b : a;
  return { ...best, live: best.picks.length === PER_DAY && (a.live || b.live), score: best.score ?? a.score ?? b.score };
}
async function getDaily(userId) {
  const out = {};
  if (await usePg()) {
    const r = await q("SELECT case_no, sig, picks, score, live FROM user_daily WHERE user_id = $1", [userId]);
    for (const row of r.rows) out[row.case_no] = { sig: row.sig, picks: JSON.parse(row.picks), score: row.score, live: row.live };
    return out;
  }
  return JSON.parse(JSON.stringify(mem.daily[userId] || {}));
}
// merge a batch of cases from a device into the account, then return the full history
async function syncDaily(userId, cases, maxCase) {
  const have = await getDaily(userId);
  const changed = [];
  for (const [k, raw] of Object.entries(cases || {}).slice(0, 2000)) {
    const n = Number(k);
    if (!Number.isInteger(n) || n < 1 || n > Math.min(MAX_CASE, maxCase)) continue;
    const e = cleanEntry(raw);
    if (!e) continue;
    const merged = mergeEntry(have[n], e);
    if (JSON.stringify(merged) !== JSON.stringify(have[n])) {
      have[n] = merged;
      changed.push(n);
    }
  }
  if (changed.length) {
    if (await usePg()) {
      for (const n of changed) {
        const e = have[n];
        await q(
          `INSERT INTO user_daily (user_id, case_no, sig, picks, score, live) VALUES ($1,$2,$3,$4,$5,$6)
           ON CONFLICT (user_id, case_no) DO UPDATE SET sig = $3, picks = $4, score = $5, live = $6, updated = now()`,
          [userId, n, e.sig, JSON.stringify(e.picks), e.score, e.live]
        );
      }
    } else {
      mem.daily[userId] = have;
      saveSoon();
    }
  }
  return have;
}

// ---------- party games ----------
async function addParty(userId, rec) {
  const r = {
    players: rec.players | 0,
    place: rec.place | 0,
    score: rec.score | 0,
    rounds: rec.rounds | 0,
    fooled: rec.fooled | 0,
    truths: rec.truths | 0,
    best_lie: rec.bestLie ? String(rec.bestLie).slice(0, 40) : null,
    best_votes: rec.bestVotes | 0,
  };
  if (await usePg()) {
    await q(
      "INSERT INTO user_party (user_id, players, place, score, rounds, fooled, truths, best_lie, best_votes) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)",
      [userId, r.players, r.place, r.score, r.rounds, r.fooled, r.truths, r.best_lie, r.best_votes]
    );
    return;
  }
  (mem.party[userId] = mem.party[userId] || []).push({ ...r, played: Date.now() });
  saveSoon();
}
async function partySummary(userId) {
  let rows;
  if (await usePg()) {
    const s = await q(
      `SELECT count(*)::int AS games, coalesce(sum((place = 1)::int),0)::int AS wins, coalesce(sum(fooled),0)::int AS fooled,
              coalesce(sum(truths),0)::int AS truths, coalesce(sum(rounds),0)::int AS rounds, coalesce(max(score),0)::int AS best_score
         FROM user_party WHERE user_id = $1`,
      [userId]
    );
    const b = await q("SELECT best_lie, best_votes FROM user_party WHERE user_id = $1 AND best_lie IS NOT NULL ORDER BY best_votes DESC, played DESC LIMIT 1", [userId]);
    const recent = await q("SELECT played, players, place, score FROM user_party WHERE user_id = $1 ORDER BY played DESC LIMIT 10", [userId]);
    const x = s.rows[0];
    return {
      games: x.games, wins: x.wins, fooled: x.fooled, truths: x.truths, rounds: x.rounds, bestScore: x.best_score,
      bestLie: b.rows[0] ? { text: b.rows[0].best_lie, votes: b.rows[0].best_votes } : null,
      recent: recent.rows.map((r) => ({ played: new Date(r.played).toISOString(), players: r.players, place: r.place, score: r.score })),
    };
  }
  rows = mem.party[userId] || [];
  const best = rows.filter((r) => r.best_lie).sort((a, b) => b.best_votes - a.best_votes || b.played - a.played)[0];
  return {
    games: rows.length,
    wins: rows.filter((r) => r.place === 1).length,
    fooled: rows.reduce((s, r) => s + r.fooled, 0),
    truths: rows.reduce((s, r) => s + r.truths, 0),
    rounds: rows.reduce((s, r) => s + r.rounds, 0),
    bestScore: rows.reduce((m, r) => Math.max(m, r.score), 0),
    bestLie: best ? { text: best.best_lie, votes: best.best_votes } : null,
    recent: rows.slice(-10).reverse().map((r) => ({ played: new Date(r.played).toISOString(), players: r.players, place: r.place, score: r.score })),
  };
}

module.exports = {
  USERNAME_RE,
  get DUMMY_HASH() {
    return DUMMY_HASH;
  },
  findUser,
  createUser,
  setSecrets,
  deleteUser,
  checkSecret,
  normCode,
  newRecoveryCode,
  startSession,
  userForToken,
  endSession,
  endAllSessions,
  getDaily,
  syncDaily,
  addParty,
  partySummary,
  publicUser,
  setLook,
  OUTFIT_NEED,
  get backend() {
    return pool ? (dbError ? "postgres (not connected: " + dbError + ")" : "postgres") : "file";
  },
};
