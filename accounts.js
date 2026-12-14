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
let mem = { nextId: 1, users: {}, sessions: {}, daily: {}, party: {}, runs: {}, friends: [], purchases: [] };
let saveTimer = null;
function loadFile() {
  try {
    const m = JSON.parse(fs.readFileSync(FILE, "utf8"));
    if (m && m.users) mem = { nextId: 1, sessions: {}, daily: {}, party: {}, runs: {}, friends: [], purchases: [], ...m };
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
       CREATE INDEX IF NOT EXISTS user_party_user ON user_party(user_id);
       ALTER TABLE user_daily ADD COLUMN IF NOT EXISTS timed BOOLEAN NOT NULL DEFAULT false;
       CREATE TABLE IF NOT EXISTS user_runs (
         id        SERIAL PRIMARY KEY,
         user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         client_id TEXT NOT NULL,
         kind      TEXT NOT NULL,
         theme     TEXT,
         score     INTEGER NOT NULL,
         timed     BOOLEAN NOT NULL DEFAULT false,
         played    TIMESTAMPTZ NOT NULL DEFAULT now(),
         UNIQUE (user_id, client_id)
       );
       CREATE TABLE IF NOT EXISTS friends (
         from_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         to_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
         status  TEXT NOT NULL DEFAULT 'pending',
         created TIMESTAMPTZ NOT NULL DEFAULT now(),
         PRIMARY KEY (from_id, to_id)
       );
       CREATE INDEX IF NOT EXISTS friends_to ON friends(to_id);
       ALTER TABLE users ADD COLUMN IF NOT EXISTS unlimited BOOLEAN NOT NULL DEFAULT false;
       CREATE TABLE IF NOT EXISTS purchases (
         id         SERIAL PRIMARY KEY,
         user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
         session_id TEXT NOT NULL UNIQUE,
         item       TEXT NOT NULL,
         amount     INTEGER NOT NULL,
         currency   TEXT NOT NULL,
         created    TIMESTAMPTZ NOT NULL DEFAULT now()
       );`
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
const publicUser = (u) => u && { id: u.id, username: u.username, created: new Date(u.created).toISOString(), color: u.color || null, outfit: u.outfit || null, unlimited: !!u.unlimited };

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
  delete mem.runs[id];
  mem.friends = mem.friends.filter((f) => f.from_id !== id && f.to_id !== id);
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
  return { sig, picks, score, live: done && !!e.live, timed: done && !!e.timed };
}
// keep whichever copy is further along; a case only counts as "live" if some device finished it that day
function mergeEntry(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (a.sig !== b.sig) return b.picks.length > a.picks.length ? b : a;
  const best = b.picks.length > a.picks.length ? b : a;
  return { ...best, live: best.picks.length === PER_DAY && (a.live || b.live), score: best.score ?? a.score ?? b.score, timed: !!best.timed };
}
async function getDaily(userId) {
  const out = {};
  if (await usePg()) {
    const r = await q("SELECT case_no, sig, picks, score, live, timed FROM user_daily WHERE user_id = $1", [userId]);
    for (const row of r.rows) out[row.case_no] = { sig: row.sig, picks: JSON.parse(row.picks), score: row.score, live: row.live, timed: row.timed };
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
          `INSERT INTO user_daily (user_id, case_no, sig, picks, score, live, timed) VALUES ($1,$2,$3,$4,$5,$6,$7)
           ON CONFLICT (user_id, case_no) DO UPDATE SET sig = $3, picks = $4, score = $5, live = $6, timed = $7, updated = now()`,
          [userId, n, e.sig, JSON.stringify(e.picks), e.score, e.live, !!e.timed]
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

// ---------- Unlimited + Theme cases ----------
const RUN_KINDS = new Set(["unlimited", "theme"]);
function cleanRun(r, themes) {
  if (!r || typeof r !== "object") return null;
  const clientId = String(r.id || "");
  if (!/^[a-z0-9]{6,40}$/i.test(clientId) || !RUN_KINDS.has(r.kind)) return null;
  const score = Number(r.score);
  if (!Number.isInteger(score) || score < 0 || score > PER_DAY) return null;
  const theme = r.kind === "theme" ? String(r.theme || "") : null;
  if (r.kind === "theme" && !themes.includes(theme)) return null;
  return { clientId, kind: r.kind, theme, score, timed: !!r.timed };
}
async function addRuns(userId, list, themes) {
  let runs = (Array.isArray(list) ? list : []).slice(0, 300).map((r) => cleanRun(r, themes)).filter(Boolean);
  if (!runs.length) return 0;
  // without Unlimited: no Unlimited cases, and only the first case of each theme counts
  if (!(await hasUnlimited(userId))) {
    const done = new Set((await getRuns(userId)).filter((r) => r.kind === "theme").map((r) => r.theme));
    runs = runs.filter((r) => {
      if (r.kind !== "theme" || done.has(r.theme)) return false;
      done.add(r.theme);
      return true;
    });
    if (!runs.length) return 0;
  }
  if (await usePg()) {
    // at most 300 a day, so nobody can farm XP with a script
    const c = await q("SELECT count(*)::int AS n FROM user_runs WHERE user_id = $1 AND played > now() - interval '1 day'", [userId]);
    let room = Math.max(0, 300 - c.rows[0].n);
    let added = 0;
    for (const r of runs) {
      if (room-- <= 0) break;
      const ins = await q("INSERT INTO user_runs (user_id, client_id, kind, theme, score, timed) VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT DO NOTHING", [userId, r.clientId, r.kind, r.theme, r.score, r.timed]);
      added += ins.rowCount;
    }
    return added;
  }
  const list2 = (mem.runs[userId] = mem.runs[userId] || []);
  const day = Date.now() - 86400000;
  let room = Math.max(0, 300 - list2.filter((r) => r.played > day).length);
  let added = 0;
  for (const r of runs) {
    if (room-- <= 0) break;
    if (list2.some((x) => x.clientId === r.clientId)) continue;
    list2.push({ ...r, played: Date.now() });
    added++;
  }
  if (added) saveSoon();
  return added;
}
async function getRuns(userId) {
  if (await usePg()) {
    const r = await q("SELECT kind, theme, score, timed FROM user_runs WHERE user_id = $1", [userId]);
    return r.rows;
  }
  return (mem.runs[userId] || []).map((r) => ({ kind: r.kind, theme: r.theme, score: r.score, timed: r.timed }));
}
async function getPartyRows(userId) {
  if (await usePg()) {
    const r = await q("SELECT place, fooled, truths, best_votes FROM user_party WHERE user_id = $1", [userId]);
    return r.rows;
  }
  return (mem.party[userId] || []).map((r) => ({ place: r.place, fooled: r.fooled, truths: r.truths, best_votes: r.best_votes }));
}

// ---------- friends ----------
async function friendRows(userId) {
  if (await usePg()) {
    const r = await q("SELECT from_id, to_id, status FROM friends WHERE from_id = $1 OR to_id = $1", [userId]);
    return r.rows;
  }
  return mem.friends.filter((f) => f.from_id === userId || f.to_id === userId);
}
async function getUsers(ids) {
  if (!ids.length) return [];
  if (await usePg()) {
    const r = await q("SELECT * FROM users WHERE id = ANY($1::int[])", [ids]);
    return r.rows;
  }
  return ids.map((id) => mem.users[id]).filter(Boolean);
}
async function friendIds(userId) {
  return (await friendRows(userId)).filter((f) => f.status === "accepted").map((f) => (f.from_id === userId ? f.to_id : f.from_id));
}
// send a request; if they already asked you, it's accepted right away
async function requestFriend(userId, username) {
  const other = await findUser(username);
  if (!other) return { error: "No detective with that username." };
  if (other.id === userId) return { error: "That's you!" };
  const rows = await friendRows(userId);
  const ex = rows.find((f) => f.from_id === other.id || f.to_id === other.id);
  if (ex && ex.status === "accepted") return { status: "already", user: other };
  if (ex && ex.from_id === userId) return { status: "pending", user: other };
  if (rows.filter((f) => f.status === "accepted").length >= 100) return { error: "You've hit the 100-friend limit." };
  if (ex && ex.to_id === userId) {
    await setFriendStatus(other.id, userId, "accepted");
    return { status: "accepted", user: other };
  }
  if (rows.filter((f) => f.from_id === userId && f.status === "pending").length >= 50) return { error: "You have too many requests waiting. Try again later." };
  if (await usePg()) await q("INSERT INTO friends (from_id, to_id) VALUES ($1, $2) ON CONFLICT DO NOTHING", [userId, other.id]);
  else {
    mem.friends.push({ from_id: userId, to_id: other.id, status: "pending", created: Date.now() });
    saveSoon();
  }
  return { status: "sent", user: other };
}
async function setFriendStatus(fromId, toId, status) {
  if (await usePg()) return void (await q("UPDATE friends SET status = $3 WHERE from_id = $1 AND to_id = $2", [fromId, toId, status]));
  const f = mem.friends.find((x) => x.from_id === fromId && x.to_id === toId);
  if (f) f.status = status;
  saveSoon();
}
async function respondFriend(userId, username, accept) {
  const other = await findUser(username);
  if (!other) return { error: "No detective with that username." };
  const row = (await friendRows(userId)).find((f) => f.from_id === other.id && f.to_id === userId && f.status === "pending");
  if (!row) return { error: "That request isn't there anymore." };
  if (accept) await setFriendStatus(other.id, userId, "accepted");
  else await removeFriend(userId, username);
  return { ok: true };
}
async function removeFriend(userId, username) {
  const other = await findUser(username);
  if (!other) return { error: "No detective with that username." };
  if (await usePg()) await q("DELETE FROM friends WHERE (from_id = $1 AND to_id = $2) OR (from_id = $2 AND to_id = $1)", [userId, other.id]);
  else {
    mem.friends = mem.friends.filter((f) => !((f.from_id === userId && f.to_id === other.id) || (f.from_id === other.id && f.to_id === userId)));
    saveSoon();
  }
  return { ok: true };
}

// ---------- ranks + badges ----------
const Progress = require("./public/progress.js");
async function progressFor(userId, friendsCount) {
  const [daily, party, runs, unl] = await Promise.all([getDaily(userId), getPartyRows(userId), getRuns(userId), hasUnlimited(userId)]);
  const fc = friendsCount ?? (await friendIds(userId)).length;
  const maxSavers = unl ? 3 : 2; // Unlimited owners can hold one extra streak saver
  return { daily, maxSavers, progress: Progress.compute({ daily, party, runs, friends: fc, maxSavers }) };
}
// your friends, each with their score on case n (if they've finished it), streak and rank
async function friendsOverview(userId, n) {
  const rows = await friendRows(userId);
  const accepted = rows.filter((f) => f.status === "accepted").map((f) => (f.from_id === userId ? f.to_id : f.from_id));
  const incoming = rows.filter((f) => f.status === "pending" && f.to_id === userId).map((f) => f.from_id);
  const outgoing = rows.filter((f) => f.status === "pending" && f.from_id === userId).map((f) => f.to_id);
  const users = new Map((await getUsers([...accepted, ...incoming, ...outgoing])).map((u) => [u.id, u]));
  const friends = [];
  for (const id of accepted) {
    const u = users.get(id);
    if (!u) continue;
    const { daily, progress, maxSavers } = await progressFor(id, 0);
    const e = daily[n];
    const done = e && e.picks.length >= PER_DAY && Number.isInteger(e.score);
    // current streak as of case n (streak savers cover missed days, same rules as the app)
    const liveDays = Object.keys(daily).map(Number).filter((k) => k <= n && daily[k] && daily[k].live);
    const streak = Progress.streakInfo(liveDays, n, maxSavers).streak;
    friends.push({ ...publicUser(u), today: done ? { score: e.score, timed: !!e.timed } : e ? { playing: true } : null, streak, rank: progress.rank, xp: progress.xp });
  }
  const pub = (id) => users.get(id) && publicUser(users.get(id));
  return { friends, incoming: incoming.map(pub).filter(Boolean), outgoing: outgoing.map(pub).filter(Boolean) };
}
async function challengeInfo(username, n) {
  const u = await findUser(username);
  if (!u) return null;
  const e = (await getDaily(u.id))[n];
  const done = e && e.picks.length >= PER_DAY && Number.isInteger(e.score);
  return { ...publicUser(u), score: done ? e.score : null };
}

// ---------- purchases ----------
async function hasUnlimited(userId) {
  if (await usePg()) {
    const r = await q("SELECT unlimited FROM users WHERE id = $1", [userId]);
    return !!(r.rows[0] && r.rows[0].unlimited);
  }
  return !!(mem.users[userId] && mem.users[userId].unlimited);
}
// record a paid checkout and unlock Unlimited (safe to call twice for the same session)
async function grantUnlimited(userId, sessionId, amount, currency) {
  if (await usePg()) {
    const u = await q("SELECT id FROM users WHERE id = $1", [userId]);
    await q("INSERT INTO purchases (user_id, session_id, item, amount, currency) VALUES ($1,$2,'unlimited',$3,$4) ON CONFLICT (session_id) DO NOTHING", [u.rows[0] ? userId : null, sessionId, amount | 0, String(currency || "usd")]);
    if (!u.rows[0]) return false;
    await q("UPDATE users SET unlimited = true WHERE id = $1", [userId]);
    return true;
  }
  if (!mem.purchases.some((p) => p.session_id === sessionId)) mem.purchases.push({ user_id: userId, session_id: sessionId, item: "unlimited", amount: amount | 0, currency, created: Date.now() });
  if (!mem.users[userId]) return saveSoon(), false;
  mem.users[userId].unlimited = true;
  saveSoon();
  return true;
}
async function getUser(id) {
  if (await usePg()) {
    const r = await q("SELECT * FROM users WHERE id = $1", [id]);
    return r.rows[0] || null;
  }
  return mem.users[id] || null;
}

// ---------- owner stats (private /admin page) ----------
// days: how far back the per-day charts go. Everything is counts and totals, no passwords or secrets.
async function adminSummary(days = 30) {
  const since = Date.now() - days * 86400000;
  const dayKey = (t) => new Date(t).toISOString().slice(0, 10);
  const blankDays = () => {
    const o = {};
    for (let i = days - 1; i >= 0; i--) o[dayKey(Date.now() - i * 86400000)] = 0;
    return o;
  };
  const out = { signups: blankDays(), runs: blankDays(), party: blankDays(), purchasesByDay: blankDays() };
  const bump = (map, t) => { const k = dayKey(t); if (k in map) map[k]++; };
  if (await usePg()) {
    const one = async (sql, args) => (await q(sql, args)).rows[0];
    const t = await one(`SELECT count(*)::int AS users,
                                count(*) FILTER (WHERE unlimited)::int AS unlimited
                         FROM users`);
    const act = await one(`SELECT count(DISTINCT user_id)::int AS n FROM sessions WHERE last_seen > now() - interval '7 days'`);
    const pur = await one(`SELECT count(*)::int AS n, coalesce(sum(amount),0)::int AS cents FROM purchases`);
    const recent = (await q(`SELECT p.created, p.amount, p.currency, u.username FROM purchases p LEFT JOIN users u ON u.id = p.user_id ORDER BY p.created DESC LIMIT 15`)).rows;
    const since2 = new Date(since).toISOString();
    for (const r of (await q(`SELECT created FROM users WHERE created > $1`, [since2])).rows) bump(out.signups, r.created);
    for (const r of (await q(`SELECT played FROM user_runs WHERE played > $1`, [since2])).rows) bump(out.runs, r.played);
    for (const r of (await q(`SELECT played FROM user_party WHERE played > $1`, [since2])).rows) bump(out.party, r.played);
    for (const r of (await q(`SELECT created FROM purchases WHERE created > $1`, [since2])).rows) bump(out.purchasesByDay, r.created);
    const runKinds = (await q(`SELECT kind, count(*)::int AS n FROM user_runs GROUP BY kind`)).rows;
    return {
      ...out,
      users: t.users, unlimited: t.unlimited, active7: act.n,
      purchases: pur.n, revenueCents: pur.cents,
      recentPurchases: recent.map((r) => ({ at: new Date(r.created).toISOString(), amount: r.amount, currency: r.currency, username: r.username || "(deleted account)" })),
      runKinds: Object.fromEntries(runKinds.map((r) => [r.kind, r.n])),
    };
  }
  const users = Object.values(mem.users);
  users.forEach((u) => u.created > since && bump(out.signups, u.created));
  const runKinds = {};
  Object.values(mem.runs).flat().forEach((r) => { runKinds[r.kind] = (runKinds[r.kind] || 0) + 1; if (r.played > since) bump(out.runs, r.played); });
  Object.values(mem.party).flat().forEach((r) => r.played > since && bump(out.party, r.played));
  mem.purchases.forEach((p) => p.created > since && bump(out.purchasesByDay, p.created));
  const active = new Set(Object.values(mem.sessions).filter((x) => x.last_seen > Date.now() - 7 * 86400000).map((x) => x.user_id));
  return {
    ...out,
    users: users.length, unlimited: users.filter((u) => u.unlimited).length, active7: active.size,
    purchases: mem.purchases.length, revenueCents: mem.purchases.reduce((a, p) => a + (p.amount || 0), 0),
    recentPurchases: mem.purchases.slice(-15).reverse().map((p) => ({ at: new Date(p.created).toISOString(), amount: p.amount, currency: p.currency, username: (mem.users[p.user_id] || {}).username || "(deleted account)" })),
    runKinds,
  };
}

module.exports = {
  adminSummary,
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
  addRuns,
  getRuns,
  friendIds,
  requestFriend,
  respondFriend,
  removeFriend,
  friendsOverview,
  progressFor,
  challengeInfo,
  getPartyRows,
  hasUnlimited,
  grantUnlimited,
  getUser,
  get backend() {
    return pool ? (dbError ? "postgres (not connected: " + dbError + ")" : "postgres") : "file";
  },
};
