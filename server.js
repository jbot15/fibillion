// Fibillion: one answer is true, the rest are lies.
// Run: npm install && npm start, then open http://localhost:3000  (TV screen: /tv)

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { WebSocketServer } = require("ws");
const PACKS = require("./prompts");
const dailyStats = require("./stats");
const accounts = require("./accounts");
const crypto = require("crypto");
const { isBad } = require("./wordfilter");

const PORT = Number(process.env.PORT) || 3000;
const FAST = process.env.FAST === "1"; // short timers for testing
const TIMES = {
  write: FAST ? 3 : 60,
  lightning: FAST ? 3 : 25, // the lightning round's short writing time
  vote: FAST ? 3 : 30,
  revealHold: FAST ? 2 : 12, // seconds to look at scores after the stamps finish
};
// The reveal is a timed show: intro, then one stamp per answer, then awards + scores.
const REVEAL = { intro: FAST ? 0.3 : 1.4, step: FAST ? 0.3 : 1.7, outro: FAST ? 0.3 : 1.0 };
const POINTS = { foundTruth: 300, perFooled: 200, mostConvincing: 100, tooGood: 100, fooledEveryone: 300 };
const MIN_PLAYERS = 3;
const MAX_PLAYERS = 10;
// Suspect colors (one per player, picked in the lobby)
const COLORS = ["#e4572e", "#f2c14e", "#4caf50", "#3a86ff", "#9b5de5", "#ff8c42", "#17bebb", "#f15bb5", "#8ac926", "#b08968", "#5c6bc0", "#90a4ae"];

const submitHits = new Map(); // ip -> recent Daily Case submissions
setInterval(() => {
  const now = Date.now();
  for (const [ip, list] of submitHits) if (!list.some((t) => now - t < 60 * 60 * 1000)) submitHits.delete(ip);
}, 10 * 60 * 1000);

// ---------- helpers ----------
const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "")
    .replace(/^the/, "");

const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const rid = (n = 8) => Math.random().toString(36).slice(2, 2 + n);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Precompute the real-answer list for each prompt so real answers can't be used as lies.
const BANK = {};
for (const pack of PACKS) {
  BANK[pack.id] = pack.prompts.map((q) => ({
    ...q,
    pack: pack.id,
    realSet: [...new Set([...q.deep, ...q.known].map(norm))].filter(Boolean),
  }));
}
// Case banks: every prompt with 4+ real answers and at least one fake, in a stable order.
// The Daily schedule only uses packs marked for it (adding prompts there reshuffles everyone's cases);
// other packs (like Holiday & Winter) are served separately for Themes and Unlimited.
// The bank lists every original prompt first (batch 0, in its original order) and newer batches after,
// so the Daily schedule in cases.js never changes for cases that already happened.
const bankOf = (packs) =>
  JSON.stringify(
    packs
      .flatMap((pack) =>
      pack.prompts
        .filter((q) => q.fakes && q.fakes.length && q.deep.length >= 4)
        // real = deep cuts; easy = well-known real answers (short aliases dropped so they read well)
        .map((q) => ({
          p: q.p,
          real: q.deep,
          // don't show the prompt's own word as an answer (e.g. "Nonsense" for a word meaning nonsense)
          easy: q.known.filter((k) => k.length >= 3 && !norm(q.p).includes(norm(k))),
          fakes: q.fakes,
          ...(q.gentle ? { gentle: q.gentle } : {}),
          facts: q.facts || {},
          cat: pack.name,
          pack: pack.id,
          ...(q.batch ? { b: q.batch } : {}),
        }))
    )
      .map((q, i) => [q, i])
      .sort((x, y) => (x[0].b || 0) - (y[0].b || 0) || x[1] - y[1])
      .map(([q]) => q)
  );
const DAILY_BANK = bankOf(PACKS.filter((p) => p.daily !== false));
const FibCases = require("./public/cases.js");
const DAILY_BANK_LIST = JSON.parse(DAILY_BANK);
const EXTRA_BANK = bankOf(PACKS.filter((p) => p.daily === false));
const PACK_INFO = PACKS.map((p) => ({ id: p.id, name: p.name, desc: p.desc, count: p.prompts.length }));

function realityCheck(fibText, q) {
  const n = norm(fibText);
  if (n.length < 2) return "Type something first!";
  for (const r of q.realSet) {
    if (n === r) return "Plot twist: that's actually a REAL answer. Lies have to be fake!";
    // block lies that are basically a real answer ("Popliteus muscle"), but allow ones that just
    // share a word with one ("Brannigan Twist" is fine even though "Twist" is a real dance)
    const mostlyReal = r.length >= 5 && n.includes(r) && r.length >= n.length * 0.6;
    const partOfReal = n.length >= 5 && r.includes(n);
    if (mostlyReal || partOfReal) return "Too close to a real answer. Make up something fake!";
  }
  return null;
}

function lanUrls() {
  const out = [];
  for (const list of Object.values(os.networkInterfaces()))
    for (const a of list || []) if (a.family === "IPv4" && !a.internal) out.push(`http://${a.address}:${PORT}`);
  return out;
}

// ---------- rooms ----------
const rooms = new Map();

function makeCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code;
  do code = Array.from({ length: 4 }, () => pick(letters)).join("");
  while (rooms.has(code));
  return code;
}

function newRoom() {
  const room = {
    code: makeCode(),
    players: new Map(), // id -> player
    order: [],
    screens: new Set(), // TV screens watching this room
    hostId: null,
    phase: "lobby",
    packs: PACKS.map((p) => p.id), // every category on by default
    totalRounds: 6,
    custom: [], // the host's own prompts: [{ p, deep: [real answers] }]
    lightning: true, // one quick double-points round in the middle of the game
    round: 0,
    deck: [],
    cur: null,
    deadline: 0,
    phaseStart: Date.now(),
    timer: null,
    lastActive: Date.now(),
  };
  rooms.set(room.code, room);
  return room;
}

function cleanName(name) {
  const n = String(name || "").replace(/\s+/g, " ").trim().slice(0, 14);
  return n || "Mystery Suspect";
}

function addPlayer(room, name, ws) {
  const id = rid(10);
  const used = takenColors(room);
  // also skip colors held by players who dropped out for a moment, so nobody comes back to a twin
  const everUsed = new Set([...room.players.values()].map((x) => x.color));
  const p = {
    id,
    name: cleanName(name),
    ws,
    score: 0,
    connected: true,
    color: COLORS.find((c) => !everUsed.has(c)) || COLORS.find((c) => !used.has(c)) || pick(COLORS),
    userId: null, // set when the player is signed in to an account
    g: newGameStats(),
  };
  room.players.set(id, p);
  room.order.push(id);
  if (!room.hostId || !room.players.get(room.hostId)?.connected) room.hostId = id;
  return p;
}

const takenColors = (room, exceptId) =>
  new Set([...room.players.values()].filter((p) => p.connected && p.id !== exceptId).map((p) => p.color));

const connectedPlayers = (room) => room.order.map((id) => room.players.get(id)).filter((p) => p && p.connected);

function fixHost(room) {
  const host = room.players.get(room.hostId);
  if (host && host.connected) return;
  const next = connectedPlayers(room)[0];
  room.hostId = next ? next.id : null;
}

function clearTimer(room) {
  if (room.timer) clearTimeout(room.timer);
  room.timer = null;
}
function setPhase(room, phase, seconds, fn) {
  clearTimer(room);
  room.phase = phase;
  room.phaseStart = Date.now();
  room.deadline = seconds ? Date.now() + seconds * 1000 : 0;
  if (seconds) room.timer = setTimeout(fn, seconds * 1000);
}

// The host's own prompts, shaped like the built-in ones
function customBank(room) {
  return room.custom.map((c) => ({ p: c.p, deep: c.deep, known: [], fakes: [], facts: {}, pack: "custom", realSet: [...new Set(c.deep.map(norm))].filter(Boolean) }));
}
function poolFor(room) {
  return room.packs.flatMap((id) => (id === "custom" ? customBank(room) : BANK[id] || []));
}
// clean up a custom pack sent by the host; returns { prompts } or { error }
function cleanCustom(list) {
  if (!Array.isArray(list)) return { error: "Couldn't read that pack." };
  const out = [];
  for (const item of list.slice(0, 40)) {
    const p = String((item && item.p) || "").replace(/\s+/g, " ").trim().slice(0, 90);
    const answers = (Array.isArray(item && item.answers) ? item.answers : [])
      .map((a) => String(a || "").replace(/\s+/g, " ").trim().slice(0, 40))
      .filter(Boolean);
    const seen = new Set();
    const deep = answers.filter((a) => { const k = norm(a); if (!k || seen.has(k)) return false; seen.add(k); return true; }).slice(0, 8);
    if (!p && !deep.length) continue;
    if (!p) return { error: "One of your prompts is empty." };
    if (!deep.length) return { error: `Add a real answer for "${p.slice(0, 30)}".` };
    if (isBad(p) || deep.some(isBad)) return { error: "Keep it clean. Check your prompts." };
    out.push({ p, deep });
  }
  return { prompts: out };
}

// per-game numbers saved to signed-in players' profiles
const newGameStats = () => ({ fooled: 0, truths: 0, bestLie: null, bestVotes: 0 });

// ---------- game flow ----------
function startGame(room, rounds) {
  const pool = shuffle(poolFor(room));
  room.totalRounds = Math.min(pool.length, Math.max(3, Math.min(10, Number(rounds) || 6)));
  // which round is the lightning round (never the first or the final one)
  room.lightningRound = room.lightning && room.totalRounds >= 3 ? Math.floor(room.totalRounds / 2) + 1 : 0;
  room.deck = pool.slice(0, room.totalRounds);
  room.round = 0;
  for (const p of room.players.values()) {
    p.score = 0;
    p.g = newGameStats();
  }
  nextRound(room);
}

function nextRound(room) {
  room.round++;
  if (room.round > room.totalRounds) return endGame(room);
  const q = room.deck[room.round - 1];
  const lightning = room.round === room.lightningRound && room.round !== room.totalRounds;
  const real = pick(q.deep.filter((d) => q.facts && q.facts[d]).length ? q.deep.filter((d) => q.facts[d]) : q.deep);
  const others = q.deep.filter((d) => d !== real);
  room.cur = {
    q,
    prompt: q.p,
    // prefer a real answer that comes with a fun fact
    real,
    final: room.round === room.totalRounds,
    lightning,
    // lightning round: everyone gets a DIFFERENT real answer as a style hint
    hint: lightning && others.length ? pick(others) : null,
    fibs: new Map(), // playerId -> text
    options: [],
    votes: new Map(), // playerId -> optionId
    gains: {},
    awards: [],
  };
  setPhase(room, "write", lightning ? TIMES.lightning : TIMES.write, () => toVote(room));
  broadcast(room);
}

function toVote(room) {
  const c = room.cur;
  const opts = [{ id: rid(6), text: c.real, author: null }];
  for (const [pid, text] of c.fibs) opts.push({ id: rid(6), text, author: pid });
  c.options = shuffle(opts);
  if (c.fibs.size === 0) return toReveal(room); // nobody lied, nothing to vote on
  setPhase(room, "vote", TIMES.vote, () => toReveal(room));
  broadcast(room);
}

function scoreRound(room) {
  const c = room.cur;
  const mult = c.final || c.lightning ? 2 : 1;
  const gains = {};
  const awards = [];
  const add = (pid, n) => (gains[pid] = (gains[pid] || 0) + n * mult);

  const votesFor = (opt) => [...c.votes.values()].filter((v) => v === opt.id).length;
  const truth = c.options.find((o) => o.author === null);
  const truthVotes = truth ? votesFor(truth) : 0;

  const gs = (pid) => {
    const p = room.players.get(pid);
    if (p && !p.g) p.g = newGameStats();
    return p ? p.g : null;
  };
  for (const [voter, optId] of c.votes) {
    const opt = c.options.find((o) => o.id === optId);
    if (!opt) continue;
    if (opt.author === null) {
      add(voter, POINTS.foundTruth);
      if (gs(voter)) gs(voter).truths++;
    } else if (opt.author !== voter) {
      add(opt.author, POINTS.perFooled);
      if (gs(opt.author)) gs(opt.author).fooled++;
    }
  }
  for (const o of c.options) {
    if (o.author === null) continue;
    const v = votesFor(o);
    const g = gs(o.author);
    if (g && v > 0 && v >= g.bestVotes) {
      g.bestVotes = v;
      g.bestLie = o.text;
    }
  }

  const lies = c.options.filter((o) => o.author !== null).map((o) => ({ o, v: votesFor(o) }));
  const top = Math.max(0, ...lies.map((l) => l.v));
  const topLies = lies.filter((l) => l.v === top);

  // Most convincing lie: the single lie with the most votes (no ties)
  if (top > 0 && topLies.length === 1) {
    add(topLies[0].o.author, POINTS.mostConvincing);
    awards.push({ pid: topLies[0].o.author, opt: topLies[0].o.id, label: "Most Convincing", pts: POINTS.mostConvincing * mult });
  }
  for (const { o, v } of lies) {
    // Too good to be true: at least 2 people believed this lie, and more than believed the truth
    if (v >= 2 && v > truthVotes) {
      add(o.author, POINTS.tooGood);
      o.tooGood = true;
      awards.push({ pid: o.author, opt: o.id, label: "Too Good To Be True", pts: POINTS.tooGood * mult });
    }
    // Fooled everyone: every other voter picked this lie (needs at least 2 victims)
    const otherVoters = [...c.votes.keys()].filter((pid) => pid !== o.author).length;
    if (v >= 2 && v === otherVoters) {
      add(o.author, POINTS.fooledEveryone);
      awards.push({ pid: o.author, opt: o.id, label: "Fooled Everyone", pts: POINTS.fooledEveryone * mult });
    }
  }

  for (const [pid, g] of Object.entries(gains)) {
    const p = room.players.get(pid);
    if (p) p.score += g;
  }
  c.gains = gains;
  c.awards = awards;
}

function revealSeconds(room) {
  const n = room.cur.options.length;
  return REVEAL.intro + n * REVEAL.step + REVEAL.outro + TIMES.revealHold;
}

function toReveal(room) {
  scoreRound(room);
  setPhase(room, "reveal", revealSeconds(room), () => nextRound(room));
  broadcast(room);
}

function endGame(room) {
  setPhase(room, "final", 0);
  broadcast(room);
  saveGameRecords(room);
}
// one record per signed-in player, for their profile
function saveGameRecords(room) {
  const list = [...room.players.values()];
  if (list.length < MIN_PLAYERS) return;
  for (const p of list) {
    if (!p.userId) continue;
    const place = 1 + list.filter((x) => x.score > p.score).length;
    const g = p.g || newGameStats();
    accounts
      .addParty(p.userId, { players: list.length, place, score: p.score, rounds: room.totalRounds, fooled: g.fooled, truths: g.truths, bestLie: g.bestLie, bestVotes: g.bestVotes })
      .catch((e) => console.error("Could not save party record:", e.message));
  }
}

function backToLobby(room) {
  setPhase(room, "lobby", 0);
  room.round = 0;
  room.cur = null;
  for (const p of room.players.values()) p.score = 0;
  for (const id of [...room.order]) {
    const p = room.players.get(id);
    if (p && !p.connected) {
      room.players.delete(id);
      room.order = room.order.filter((x) => x !== id);
    }
  }
  fixHost(room);
  broadcast(room);
}

function checkAllDone(room) {
  const live = connectedPlayers(room);
  if (live.length === 0 || !room.cur) return;
  const c = room.cur;
  if (room.phase === "write" && live.every((p) => c.fibs.has(p.id))) toVote(room);
  else if (room.phase === "vote" && live.every((p) => c.votes.has(p.id) || !canVote(room, p.id))) toReveal(room);
}

const canVote = (room, pid) => room.cur.options.some((o) => o.author !== pid);

// ---------- state sent to each phone / screen ----------
function stateFor(room, me) {
  const c = room.cur;
  const players = room.order
    .map((id) => room.players.get(id))
    .filter(Boolean)
    .map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      outfit: p.outfit || null,
      score: p.score,
      connected: p.connected,
      host: p.id === room.hostId,
      done: room.phase === "write" ? c.fibs.has(p.id) : room.phase === "vote" ? c.votes.has(p.id) : false,
    }));

  const s = {
    code: room.code,
    me: me ? me.id : null,
    screen: !me,
    screens: room.screens.size,
    host: !!me && me.id === room.hostId,
    phase: room.phase,
    round: room.round,
    totalRounds: room.totalRounds,
    timeLeft: room.deadline ? Math.max(0, room.deadline - Date.now()) : 0,
    elapsed: Date.now() - room.phaseStart,
    reveal: REVEAL,
    minPlayers: MIN_PLAYERS,
    points: POINTS,
    packs: room.packs,
    packInfo: PACK_INFO,
    customCount: room.custom.length,
    lightningOn: room.lightning,
    colors: COLORS,
    joinUrls: lanUrls(),
    players,
  };

  // only the host sees the custom pack's answers (everyone else would be spoiled)
  if (room.phase === "lobby" && me && me.id === room.hostId) s.customPack = room.custom.map((x) => ({ p: x.p, answers: x.deep }));

  if (c && room.phase !== "lobby" && room.phase !== "final") {
    s.prompt = c.prompt;
    s.final = c.final;
    s.lightning = c.lightning;
    s.custom = c.q.pack === "custom";
    if (room.phase === "write") s.hint = c.hint;
    s.myFib = me ? c.fibs.get(me.id) || null : null;
  }
  if (room.phase === "vote") {
    s.options = c.options.map((o) => ({ id: o.id, text: o.text, mine: !!me && o.author === me.id }));
    s.myVote = me ? c.votes.get(me.id) || null : null;
  }
  if (room.phase === "reveal") {
    s.options = c.options.map((o) => ({
      id: o.id,
      text: o.text,
      real: o.author === null,
      author: o.author,
      tooGood: !!o.tooGood,
      voters: [...c.votes].filter(([, v]) => v === o.id).map(([pid]) => pid),
    }));
    s.myVote = me ? c.votes.get(me.id) || null : null;
    s.gains = c.gains;
    s.awards = c.awards;
    s.fact = (c.q.facts && c.q.facts[c.real]) || null;
  }
  return s;
}

function send(ws, msg) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(msg));
}
function broadcast(room) {
  room.lastActive = Date.now();
  for (const p of room.players.values()) if (p.connected) send(p.ws, { type: "state", state: stateFor(room, p) });
  for (const ws of room.screens) send(ws, { type: "state", state: stateFor(room, null) });
}

// ---------- server ----------
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json" };
const PUBLIC = path.join(__dirname, "public");

function originOf(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "http").split(",")[0].trim();
  const host = req.headers["x-forwarded-host"] || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function sendJson(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(obj));
}

function readBody(req, limit = 4096) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > limit) { reject(new Error("too big")); req.destroy(); }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

// index.html gets the real site address filled in, so link previews (iMessage, Discord...) work
let INDEX_HTML = null;
// Every deploy gets a version stamp made from the front-end files. Pages ask for /client.js?v=<stamp>, so a
// browser can never keep running an old copy after a push, and open tabs can check /api/version to reload.
const VERSIONED = ["style.css", "avatars.js", "progress.js", "art.js", "cases.js", "client.js"];
let ASSET_VERSION = "";
function computeVersion() {
  const h = require("crypto").createHash("sha1");
  for (const f of VERSIONED) {
    try { h.update(fs.readFileSync(path.join(PUBLIC, f))); } catch {}
  }
  ASSET_VERSION = h.digest("hex").slice(0, 10);
  return ASSET_VERSION;
}
computeVersion();
const escAttr = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// challenge links (/?c=12&from=Jack) get their own preview: who sent it and what they scored
async function challengePreview(req) {
  try {
    const q = new URL(req.url, "http://x").searchParams;
    const n = Number(q.get("c"));
    if (!Number.isInteger(n) || n < 1 || n > todayCase()) return null;
    const from = String(q.get("from") || "");
    if (!from || !accounts.USERNAME_RE.test(from)) return { title: `Fibillion Case #${n}`, desc: "Four answers are real. One is a lie. Can you spot the fake in all seven?", img: "og.png", n, from: "" };
    const info = await Promise.race([accounts.challengeInfo(from, n), new Promise((r) => setTimeout(() => r(undefined), 1500))]);
    if (info === undefined) return { title: `You've been challenged to Fibillion Case #${n}`, desc: "Same seven prompts. Can you spot more fakes?", img: "og-challenge.png", n, from };
    if (!info) return null;
    const name = info.username;
    return info.score != null
      ? { title: `${name} scored ${info.score}/7 on Fibillion Case #${n}`, desc: `Same seven prompts. Can you beat ${name}? Four answers are real, one is a lie.`, img: "og-challenge.png", n, from: name }
      : { title: `${name} challenged you to Fibillion Case #${n}`, desc: "Same seven prompts. Four answers are real, one is a lie. Can you spot the fakes?", img: "og-challenge.png", n, from: name };
  } catch {
    return null;
  }
}
function previewHtml(html, origin, p) {
  if (!p) return html;
  const T = escAttr(p.title), Dd = escAttr(p.desc);
  const url = `${origin}/?c=${p.n}${p.from ? `&amp;from=${encodeURIComponent(p.from)}` : ""}`;
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${T}</title>`)
    .replace(/(property="og:title" content=")[^"]*/, `$1${T}`)
    .replace(/(name="twitter:title" content=")[^"]*/, `$1${T}`)
    .replace(/(property="og:description" content=")[^"]*/, `$1${Dd}`)
    .replace(/(name="twitter:description" content=")[^"]*/, `$1${Dd}`)
    .replace(/(property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(property="og:image" content=")[^"]*/, `$1${origin}/${p.img}`)
    .replace(/(name="twitter:image" content=")[^"]*/, `$1${origin}/${p.img}`)
    .replace(/(property="og:image:alt" content=")[^"]*/, `$1${p.from ? "Fibillion challenge: a cartoon chameleon next to the words You've been challenged" : "Fibillion: a cartoon chameleon on a branch"}`);
}
function serveIndex(req, res) {
  const send = async (html) => {
    const origin = originOf(req);
    const v = FAST ? computeVersion() : ASSET_VERSION;
    let out = html
      .toString()
      .replace(/__ORIGIN__/g, origin)
      .replace(/(src|href)="\/(style\.css|avatars\.js|progress\.js|art\.js|cases\.js|client\.js)"/g, `$1="/$2?v=${v}"`)
      .replace("</head>", `  <meta name="fib-version" content="${v}" />\n</head>`);
    if (/[?&]c=/.test(req.url)) out = previewHtml(out, origin, await challengePreview(req));
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
    res.end(out);
  };
  if (INDEX_HTML && !FAST) return send(INDEX_HTML);
  fs.readFile(path.join(PUBLIC, "index.html"), (e, html) => {
    if (e) return res.writeHead(404).end("Not found");
    INDEX_HTML = html;
    send(html);
  });
}

// ---------- accounts ----------
const todayCase = () => Math.floor((Date.now() - Date.UTC(2026, 11, 13)) / 86400000) + 1;
const clientIp = (req) => String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
const bearer = (req) => {
  const m = String(req.headers.authorization || "").match(/^Bearer ([A-Za-z0-9_-]{20,100})$/);
  return m ? m[1] : null;
};
// slow down password guessing: per IP and per username, 10 tries per 15 minutes
const tries = new Map();
function tooManyTries(...keys) {
  const now = Date.now();
  let blocked = false;
  for (const k of keys) {
    const list = (tries.get(k) || []).filter((t) => now - t < 15 * 60 * 1000);
    if (list.length >= 10) blocked = true;
    tries.set(k, list);
  }
  return blocked;
}
function countTry(...keys) {
  for (const k of keys) tries.get(k).push(Date.now());
}
setInterval(() => {
  const now = Date.now();
  for (const [k, list] of tries) if (!list.some((t) => now - t < 15 * 60 * 1000)) tries.delete(k);
}, 10 * 60 * 1000);
const signups = new Map(); // ip -> times (stop one person making hundreds of accounts)
const limits = new Map();
function overLimit(key, max, windowMs) {
  const now = Date.now();
  const list = (limits.get(key) || []).filter((t) => now - t < windowMs);
  if (list.length >= max) return true;
  list.push(now);
  limits.set(key, list);
  return false;
}
setInterval(() => {
  const now = Date.now();
  for (const [k, list] of limits) if (!list.some((t) => now - t < 3600000)) limits.delete(k);
}, 10 * 60 * 1000);
const THEME_IDS = PACKS.map((p) => p.id);

// ---------- purchases (Stripe Checkout) ----------
// Set STRIPE_SECRET_KEY (and STRIPE_WEBHOOK_SECRET for the webhook) in Render's Environment.
const STRIPE_API = process.env.STRIPE_API_BASE || "https://api.stripe.com";
const UNLIMITED_PRICE_CENTS = 500;
const stripeOn = () => !!process.env.STRIPE_SECRET_KEY;
const formEncode = (obj) => Object.entries(obj).map(([k, v]) => encodeURIComponent(k) + "=" + encodeURIComponent(v)).join("&");
async function stripe(method, pathname, params) {
  const r = await fetch(STRIPE_API + pathname, {
    method,
    headers: { Authorization: "Bearer " + process.env.STRIPE_SECRET_KEY, "Content-Type": "application/x-www-form-urlencoded" },
    body: params ? formEncode(params) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j.error && j.error.message) || "Stripe error " + r.status);
  return j;
}
// Stripe signs every webhook; only trust events whose signature checks out (and are recent)
function stripeSignatureOk(raw, header, secret) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(String(header).split(",").map((kv) => kv.split("=")));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const want = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  const sigs = String(header).split(",").filter((kv) => kv.startsWith("v1=")).map((kv) => kv.slice(3));
  return sigs.some((sig) => sig.length === want.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want)));
}
async function unlockFromSession(session) {
  if (!session || session.payment_status !== "paid" || !session.metadata || session.metadata.item !== "unlimited") return false;
  const userId = Number(session.client_reference_id);
  if (!Number.isInteger(userId)) return false;
  return accounts.grantUnlimited(userId, session.id, session.amount_total, session.currency);
}

async function handleAccountApi(req, res, url) {
  const ip = clientIp(req);
  const query = new URLSearchParams((req.url || "").split("?")[1] || "");
  const body = async () => {
    try {
      const b = JSON.parse(await readBody(req, 64 * 1024));
      return b && typeof b === "object" ? b : {};
    } catch {
      return {};
    }
  };
  const fail = (code, msg) => sendJson(res, code, { ok: false, error: msg });

  if (url === "/api/signup" && req.method === "POST") {
    const b = await body();
    const username = String(b.username || "").trim();
    const password = String(b.password || "");
    if (!accounts.USERNAME_RE.test(username)) return fail(400, "Usernames are 3 to 16 letters, numbers, or underscores.");
    if (isBad(username)) return fail(400, "Pick a different username.");
    if (password.length < 6) return fail(400, "Use at least 6 characters for your password.");
    if (password.length > 200) return fail(400, "That password is too long.");
    const now = Date.now();
    const recent = (signups.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
    if (recent.length >= 5) return fail(429, "Too many new accounts from here. Try again later.");
    const r = await accounts.createUser(username, password);
    if (r.taken) return fail(409, "That username is taken.");
    recent.push(now);
    signups.set(ip, recent);
    const token = await accounts.startSession(r.user.id);
    return sendJson(res, 200, { ok: true, token, user: accounts.publicUser(r.user), recovery: r.recovery });
  }

  if (url === "/api/login" && req.method === "POST") {
    const b = await body();
    const username = String(b.username || "").trim();
    const password = String(b.password || "");
    const key = "u:" + username.toLowerCase();
    if (tooManyTries("ip:" + ip, key)) return fail(429, "Too many tries. Wait 15 minutes and try again.");
    const user = username && (await accounts.findUser(username));
    const ok = await accounts.checkSecret(password, user ? user.pass_hash : accounts.DUMMY_HASH);
    if (!user || !ok) {
      countTry("ip:" + ip, key);
      return fail(401, "Wrong username or password.");
    }
    const token = await accounts.startSession(user.id);
    return sendJson(res, 200, { ok: true, token, user: accounts.publicUser(user) });
  }

  if (url === "/api/reset" && req.method === "POST") {
    const b = await body();
    const username = String(b.username || "").trim();
    const password = String(b.password || "");
    const key = "u:" + username.toLowerCase();
    if (tooManyTries("ip:" + ip, key)) return fail(429, "Too many tries. Wait 15 minutes and try again.");
    if (password.length < 6) return fail(400, "Use at least 6 characters for your new password.");
    if (password.length > 200) return fail(400, "That password is too long.");
    const user = username && (await accounts.findUser(username));
    const ok = await accounts.checkSecret(accounts.normCode(b.recovery), user ? user.rec_hash : accounts.DUMMY_HASH);
    if (!user || !ok) {
      countTry("ip:" + ip, key);
      return fail(401, "That username and recovery code don't match.");
    }
    // a used recovery code is replaced, and every other device is signed out
    const recovery = accounts.newRecoveryCode();
    await accounts.setSecrets(user.id, { password, recovery });
    await accounts.endAllSessions(user.id);
    const token = await accounts.startSession(user.id);
    return sendJson(res, 200, { ok: true, token, user: accounts.publicUser(user), recovery });
  }

  if (url === "/api/config" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, purchases: stripeOn(), price: "$5", support: process.env.SUPPORT_EMAIL || null });
  }

  // public: what did this player score on case n? (for challenge links)
  if (url === "/api/challenge" && req.method === "GET") {
    const n = Number(query.get("n"));
    const u = String(query.get("u") || "");
    if (!Number.isInteger(n) || n < 1 || n > todayCase() + 1 || !accounts.USERNAME_RE.test(u)) return fail(400, "Bad challenge link.");
    if (overLimit("ch:" + ip, 120, 3600000)) return fail(429, "Slow down a little.");
    const info = await accounts.challengeInfo(u, n);
    if (!info) return fail(404, "That detective doesn't exist.");
    return sendJson(res, 200, { ok: true, from: info });
  }

  // everything below needs a signed-in player
  const token = bearer(req);
  const user = token && (await accounts.userForToken(token));
  if (!user) return fail(401, "Please sign in again.");

  if (url === "/api/logout" && req.method === "POST") {
    await accounts.endSession(token);
    return sendJson(res, 200, { ok: true });
  }
  if (url === "/api/me" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, user: accounts.publicUser(user), daily: await accounts.getDaily(user.id) });
  }
  if (url === "/api/me/sync" && req.method === "POST") {
    const b = await body();
    const daily = await accounts.syncDaily(user.id, b.cases, todayCase() + 1);
    if (Array.isArray(b.runs) && b.runs.length) await accounts.addRuns(user.id, b.runs, THEME_IDS);
    return sendJson(res, 200, { ok: true, user: accounts.publicUser(user), daily });
  }
  if (url === "/api/me/profile" && req.method === "GET") {
    const { daily, progress } = await accounts.progressFor(user.id);
    return sendJson(res, 200, {
      ok: true,
      user: accounts.publicUser(user),
      daily,
      party: await accounts.partySummary(user.id),
      partyRows: await accounts.getPartyRows(user.id),
      runs: await accounts.getRuns(user.id),
      friends: (await accounts.friendIds(user.id)).length,
      progress,
    });
  }
  if (url === "/api/me/run" && req.method === "POST") {
    const b = await body();
    if (overLimit("run:" + user.id, 120, 3600000)) return fail(429, "Slow down a little.");
    const added = await accounts.addRuns(user.id, [b], THEME_IDS);
    return sendJson(res, 200, { ok: true, added });
  }
  if (url === "/api/friends" && req.method === "GET") {
    const n = Number(query.get("n")) || todayCase();
    if (overLimit("fl:" + user.id, 300, 3600000)) return fail(429, "Slow down a little.");
    return sendJson(res, 200, { ok: true, ...(await accounts.friendsOverview(user.id, Math.max(1, Math.min(n, todayCase() + 1)))) });
  }
  if (url === "/api/friends/add" && req.method === "POST") {
    const b = await body();
    if (overLimit("fa:" + user.id, 30, 3600000)) return fail(429, "Too many friend requests. Try again later.");
    const r = await accounts.requestFriend(user.id, String(b.username || "").trim());
    if (r.error) return fail(400, r.error);
    return sendJson(res, 200, { ok: true, status: r.status, user: accounts.publicUser(r.user) });
  }
  if (url === "/api/friends/respond" && req.method === "POST") {
    const b = await body();
    const r = await accounts.respondFriend(user.id, String(b.username || "").trim(), !!b.accept);
    if (r.error) return fail(400, r.error);
    return sendJson(res, 200, { ok: true });
  }
  if (url === "/api/friends/remove" && req.method === "POST") {
    const b = await body();
    const r = await accounts.removeFriend(user.id, String(b.username || "").trim());
    if (r.error) return fail(400, r.error);
    return sendJson(res, 200, { ok: true });
  }
  if (url === "/api/me/look" && req.method === "POST") {
    const b = await body();
    const color = b.color == null ? null : String(b.color);
    const outfit = b.outfit ? String(b.outfit) : null;
    if (color && !COLORS.includes(color)) return fail(400, "Pick one of the colors.");
    const r = await accounts.setLook(user.id, color, outfit);
    if (r.error) return fail(400, r.error);
    return sendJson(res, 200, { ok: true, user: accounts.publicUser(r.user) });
  }
  if (url === "/api/buy/unlimited" && req.method === "POST") {
    if (user.unlimited) return sendJson(res, 200, { ok: true, already: true });
    if (!stripeOn()) return fail(503, "Purchases aren't set up yet. Check back soon!");
    if (overLimit("buy:" + user.id, 20, 3600000)) return fail(429, "Slow down a little.");
    const origin = originOf(req);
    const session = await stripe("POST", "/v1/checkout/sessions", {
      mode: "payment",
      "line_items[0][quantity]": 1,
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": UNLIMITED_PRICE_CENTS,
      "line_items[0][price_data][product_data][name]": "Fibillion Unlimited",
      "line_items[0][price_data][product_data][description]": "Endless cases and every theme, as much as you want. One-time purchase.",
      client_reference_id: String(user.id),
      "metadata[item]": "unlimited",
      "metadata[username]": user.username,
      success_url: origin + "/?purchase={CHECKOUT_SESSION_ID}",
      cancel_url: origin + "/?purchase=cancel",
    });
    return sendJson(res, 200, { ok: true, url: session.url });
  }
  if (url === "/api/buy/confirm" && req.method === "GET") {
    // the player just came back from paying: check with Stripe directly (the webhook does this too)
    const id = String(query.get("session") || "");
    if (!/^cs_[A-Za-z0-9_]{6,200}$/.test(id)) return fail(400, "That purchase link isn't right.");
    if (!stripeOn()) return fail(503, "Purchases aren't set up yet.");
    const session = await stripe("GET", "/v1/checkout/sessions/" + encodeURIComponent(id));
    if (String(session.client_reference_id) !== String(user.id)) return fail(403, "That purchase belongs to a different account.");
    if (session.payment_status !== "paid") return fail(402, "That payment hasn't gone through yet.");
    await unlockFromSession(session);
    return sendJson(res, 200, { ok: true, user: accounts.publicUser(await accounts.getUser(user.id)) });
  }
  if (url === "/api/me/password" && req.method === "POST") {
    const b = await body();
    if (tooManyTries("ip:" + ip, "u:" + user.uname)) return fail(429, "Too many tries. Wait 15 minutes and try again.");
    if (!(await accounts.checkSecret(String(b.current || ""), user.pass_hash))) {
      countTry("ip:" + ip, "u:" + user.uname);
      return fail(401, "Your current password isn't right.");
    }
    const password = String(b.password || "");
    if (password.length < 6 || password.length > 200) return fail(400, "Use at least 6 characters for your new password.");
    await accounts.setSecrets(user.id, { password });
    await accounts.endAllSessions(user.id);
    return sendJson(res, 200, { ok: true, token: await accounts.startSession(user.id) });
  }
  if (url === "/api/me/delete" && req.method === "POST") {
    const b = await body();
    if (tooManyTries("ip:" + ip, "u:" + user.uname)) return fail(429, "Too many tries. Wait 15 minutes and try again.");
    if (!(await accounts.checkSecret(String(b.password || ""), user.pass_hash))) {
      countTry("ip:" + ip, "u:" + user.uname);
      return fail(401, "That password isn't right.");
    }
    await accounts.deleteUser(user.id);
    return sendJson(res, 200, { ok: true });
  }
  return fail(404, "Not found.");
}

// The owner's stats: needs ADMIN_PASSWORD (set in Render). Counts and totals only.
async function adminStats(req, res) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  const want = process.env.ADMIN_PASSWORD || "";
  if (!want) return sendJson(res, 503, { ok: false, error: "Add ADMIN_PASSWORD in Render's Environment to turn this page on." });
  if (tooManyTries("adm:" + ip)) return sendJson(res, 429, { ok: false, error: "Too many tries. Wait 15 minutes." });
  let b = {};
  try { b = JSON.parse(await readBody(req, 2000)); } catch {}
  const h = (x) => crypto.createHash("sha256").update(String(x)).digest();
  if (!crypto.timingSafeEqual(h(b.password || ""), h(want))) {
    countTry("adm:" + ip);
    return sendJson(res, 401, { ok: false, error: "Wrong password." });
  }
  try {
    const today = todayCase();
    const cases = [];
    const questions = [];
    for (let n = today; n >= Math.max(1, today - 29); n--) {
      const st = await dailyStats.stats(n);
      const avg = st.players ? st.dist.reduce((a, c, s2) => a + c * s2, 0) / st.players : null;
      cases.push({ n, players: st.players, avg, perfect: st.dist[7] || 0 });
      if (st.players >= 5) {
        const qs = FibCases.buildCase(DAILY_BANK_LIST, n);
        qs.forEach((q, i) => {
          const row = st.perQ[i] || [];
          const total = row.reduce((a, c) => a + c, 0);
          const fk = q.options.findIndex((o) => o.fake);
          if (total) questions.push({ n, i: i + 1, p: q.p, fake: q.options[fk].t, caught: Math.round((row[fk] / total) * 100), players: total });
        });
      }
    }
    questions.sort((a, b2) => a.caught - b2.caught);
    const fresh = FibCases.freshCases(DAILY_BANK_LIST);
    const summary = await accounts.adminSummary(30);
    return sendJson(res, 200, {
      ok: true,
      today,
      cases,
      trickiest: questions.slice(0, 10),
      easiest: questions.slice(-5).reverse(),
      accounts: summary,
      live: { rooms: rooms.size, connections: wss.clients.size },
      prompts: { daily: DAILY_BANK_LIST.length, freshUntilCase: fresh, freshCasesLeft: Math.max(0, fresh - today) },
    });
  } catch (e) {
    console.error("Admin stats error:", e && e.message);
    return sendJson(res, 500, { ok: false, error: "Couldn't load stats: " + (e && e.message) });
  }
}

const server = http.createServer(async (req, res) => {
  let url;
  try {
    url = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch {
    return res.writeHead(400).end();
  }
  if (url === "/api/version") return sendJson(res, 200, { v: FAST ? computeVersion() : ASSET_VERSION });
  if (url === "/healthz") return sendJson(res, 200, { ok: true, rooms: rooms.size, stats: dailyStats.backend, accounts: accounts.backend });
  if (url === "/api/stripe/webhook" && req.method === "POST") {
    let raw = "";
    try {
      raw = await readBody(req, 1024 * 1024);
    } catch {
      return sendJson(res, 400, { ok: false });
    }
    if (!stripeSignatureOk(raw, req.headers["stripe-signature"], process.env.STRIPE_WEBHOOK_SECRET)) return sendJson(res, 400, { ok: false, error: "bad signature" });
    try {
      const ev = JSON.parse(raw);
      if (ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") await unlockFromSession(ev.data && ev.data.object);
    } catch (e) {
      console.error("Webhook error:", e.message);
      return sendJson(res, 500, { ok: false });
    }
    return sendJson(res, 200, { ok: true });
  }
  if (/^\/api\/(signup|login|logout|reset|me|friends|challenge|config|buy)(\/|$)/.test(url)) {
    try {
      return await handleAccountApi(req, res, url);
    } catch (e) {
      console.error("Account error:", e && e.message);
      return sendJson(res, 500, { ok: false, error: "Something went wrong. Try again in a moment." });
    }
  }

  // Daily Case results: POST /api/daily  {n, client, picks, score}   GET /api/daily/123
  if (url === "/api/daily" && req.method === "POST") {
    // limit how many results one visitor can send, so nobody can flood the stats
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
    const now = Date.now();
    const hits = (submitHits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
    if (hits.length >= 20) return sendJson(res, 429, { ok: false });
    hits.push(now);
    submitHits.set(ip, hits);
    try {
      const b = JSON.parse(await readBody(req));
      // no results for cases that haven't happened yet (a day of slack for time zones)
      const today = Math.floor((now - Date.UTC(2026, 11, 13)) / 86400000) + 1;
      if (!(Number(b.n) >= 1 && Number(b.n) <= today + 1)) return sendJson(res, 400, { ok: false });
      const ok = await dailyStats.submit(Number(b.n), String(b.client || ""), b.picks, Number(b.score));
      if (!ok) return sendJson(res, 400, { ok: false });
      return sendJson(res, 200, { ok: true, stats: await dailyStats.stats(Number(b.n)) });
    } catch (e) {
      return sendJson(res, 400, { ok: false });
    }
  }
  const statsMatch = url.match(/^\/api\/daily\/(\d{1,6})$/);
  if (statsMatch && req.method === "GET") {
    try {
      return sendJson(res, 200, await dailyStats.stats(Number(statsMatch[1])));
    } catch (e) {
      return sendJson(res, 500, { error: "stats unavailable" });
    }
  }

  if (url === "/daily-bank.json" || url === "/extra-bank.json") {
    res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-cache" });
    return res.end(url === "/daily-bank.json" ? DAILY_BANK : EXTRA_BANK);
  }
  // ---- owner's private stats page ----
  if (url === "/admin") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" });
    return fs.createReadStream(path.join(__dirname, "admin.html")).pipe(res);
  }
  if (url === "/api/admin/stats" && req.method === "POST") return adminStats(req, res);
  if (url === "/" || url === "/index.html") return serveIndex(req, res);
  const file = path.normalize(path.join(PUBLIC, url));
  if (!file.startsWith(PUBLIC + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (err, data) => {
    // unknown paths (like /ABCD room links or /tv) get the app
    if (err) return serveIndex(req, res);
    const ext = path.extname(file);
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      // versioned files (?v=stamp) never change, so browsers may keep them; everything else is checked every time
      "Cache-Control": /[?&]v=[0-9a-f]{6,}/.test(req.url) && VERSIONED.includes(path.basename(file)) ? "public, max-age=31536000, immutable" : ext === ".png" ? "public, max-age=86400" : "no-cache",
    });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server });

// ping every phone/screen every 25s; drop ones that stopped answering
setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.isAlive === false) { try { ws.terminate(); } catch {} continue; }
    ws.isAlive = false;
    try { ws.ping(); } catch {}
  }
}, 25000);

wss.on("connection", (ws) => {
  ws.isAlive = true;
  ws.on("pong", () => (ws.isAlive = true));
  let room = null;
  let me = null; // player (phones)
  let isScreen = false;
  let wsUser = null; // account id for this connection, if signed in
  let wsLook = null; // { color, outfit } from the account
  // put the account's color (if nobody else has it) and outfit on this player
  const applyLook = () => {
    if (!me || !room) return false;
    me.userId = wsUser;
    if (!wsLook) return false;
    let changed = false;
    if (wsLook.color && wsLook.color !== me.color && !takenColors(room, me.id).has(wsLook.color)) {
      me.color = wsLook.color;
      changed = true;
    }
    if ((wsLook.outfit || null) !== (me.outfit || null)) {
      me.outfit = wsLook.outfit || null;
      changed = true;
    }
    return changed;
  };
  const err = (msg) => send(ws, { type: "error", msg });

  ws.on("error", () => {}); // a broken connection must never take the server down
  ws.on("message", (raw) => {
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    if (!m || typeof m !== "object" || Array.isArray(m) || typeof m.type !== "string") return;
    try {
      handleMessage(m);
    } catch (e) {
      console.error("Message error:", m.type, e && e.message);
    }
  });

  function handleMessage(m) {
    // link this connection to an account (sent right after connecting, and after signing in/out)
    if (m.type === "auth") {
      if (!m.token) {
        wsUser = null;
        wsLook = null;
        if (me) {
          me.userId = null;
          if (me.outfit) {
            me.outfit = null;
            if (room) broadcast(room);
          }
        }
        return;
      }
      accounts
        .userForToken(String(m.token))
        .then((u) => {
          wsUser = u ? u.id : null;
          wsLook = u ? { color: u.color || null, outfit: u.outfit || null } : null;
          if (!me || me.ws !== ws || !room) return;
          me.userId = wsUser;
          // colors and outfits only change between games, never in the middle of one
          if (room.phase === "lobby" && applyLook()) broadcast(room);
        })
        .catch(() => {});
      return;
    }

    // ----- TV screens -----
    if (m.type === "createScreen" || m.type === "watch") {
      const r = m.type === "createScreen" ? newRoom() : rooms.get(String(m.code || "").toUpperCase().trim());
      if (!r) return send(ws, { type: "watchFailed", msg: "No case with that code." });
      room = r;
      isScreen = true;
      room.screens.add(ws);
      send(ws, { type: "screenJoined", code: room.code });
      return broadcast(room);
    }

    // ----- phones -----
    if ((m.type === "create" || m.type === "join") && isBad(m.name)) return err("Pick a different name.");

    if (m.type === "create") {
      room = newRoom();
      me = addPlayer(room, m.name, ws);
      applyLook();
      send(ws, { type: "joined", code: room.code, pid: me.id });
      return broadcast(room);
    }

    if (m.type === "join" || m.type === "rejoin") {
      const r = rooms.get(String(m.code || "").toUpperCase().trim());
      if (!r) return m.type === "rejoin" ? send(ws, { type: "rejoinFailed" }) : err("No case with that code.");
      const existing = m.pid && r.players.get(m.pid);
      if (existing) {
        if (existing.ws && existing.ws !== ws) try { existing.ws.close(); } catch {}
        existing.ws = ws;
        existing.connected = true;
        if (m.name && m.type === "join") existing.name = cleanName(m.name);
        room = r;
        me = existing;
        if (wsUser) me.userId = wsUser;
        if (room.phase === "lobby") applyLook();
        fixHost(room);
        send(ws, { type: "joined", code: room.code, pid: me.id });
        return broadcast(room);
      }
      if (m.type === "rejoin") return send(ws, { type: "rejoinFailed" });
      // same name as someone who dropped out (new phone, cleared browser): give them their seat and score back
      const ghost = [...r.players.values()].find((p) => !p.connected && norm(p.name) === norm(cleanName(m.name)));
      if (ghost) {
        ghost.ws = ws;
        ghost.connected = true;
        room = r;
        me = ghost;
        if (wsUser) me.userId = wsUser;
        if (room.phase === "lobby") applyLook();
        fixHost(room);
        send(ws, { type: "joined", code: room.code, pid: me.id });
        return broadcast(room);
      }
      if (connectedPlayers(r).length >= MAX_PLAYERS) return err("That case is full.");
      const taken = [...r.players.values()].some((p) => p.connected && norm(p.name) === norm(m.name));
      if (taken) return err("Someone in that case already has that name.");
      room = r;
      me = addPlayer(room, m.name, ws);
      applyLook();
      send(ws, { type: "joined", code: room.code, pid: me.id });
      return broadcast(room);
    }

    if (!room || !me) return;
    const isHost = me.id === room.hostId;
    const c = room.cur;

    switch (m.type) {
      case "color":
        if (!COLORS.includes(m.color)) return;
        if (takenColors(room, me.id).has(m.color)) return err("Someone already picked that color.");
        me.color = m.color;
        return broadcast(room);

      case "packs": {
        if (!isHost || room.phase !== "lobby") return;
        const ids = (Array.isArray(m.packs) ? m.packs : []).filter((id) => BANK[id] || (id === "custom" && room.custom.length));
        if (!ids.length) return err("Pick at least one pack.");
        room.packs = [...new Set(ids)];
        return broadcast(room);
      }

      case "custom": {
        if (!isHost || room.phase !== "lobby") return;
        const r = cleanCustom(m.prompts);
        if (r.error) return err(r.error);
        room.custom = r.prompts;
        if (!room.custom.length) room.packs = room.packs.filter((id) => id !== "custom");
        else if (m.use && !room.packs.includes("custom")) room.packs.push("custom");
        if (!room.packs.length) room.packs = PACKS.map((p) => p.id);
        return broadcast(room);
      }

      case "lightning":
        if (!isHost || room.phase !== "lobby") return;
        room.lightning = !!m.on;
        return broadcast(room);

      case "start":
        if (!isHost || room.phase !== "lobby") return;
        if (connectedPlayers(room).length < MIN_PLAYERS) return err(`Need at least ${MIN_PLAYERS} suspects.`);
        if (poolFor(room).length < 3) return err("Add at least 3 prompts to your pack, or turn on another pack.");
        return startGame(room, m.rounds);

      case "fib": {
        if (room.phase !== "write" || c.fibs.has(me.id)) return;
        const text = String(m.text || "").replace(/\s+/g, " ").trim().slice(0, 40);
        if (isBad(text)) return send(ws, { type: "fibRejected", msg: "Keep it clean. Try another lie!" });
        const problem = realityCheck(text, c.q);
        if (problem) return send(ws, { type: "fibRejected", msg: problem });
        if (norm(text) === norm(c.real) || [...c.fibs.values()].some((f) => norm(f) === norm(text)))
          return send(ws, { type: "fibRejected", msg: "Someone already wrote that one. Make up another!" });
        c.fibs.set(me.id, text);
        broadcast(room);
        return checkAllDone(room);
      }

      case "vote": {
        if (room.phase !== "vote" || c.votes.has(me.id)) return;
        const opt = c.options.find((o) => o.id === m.optionId);
        if (!opt || opt.author === me.id) return;
        c.votes.set(me.id, opt.id);
        broadcast(room);
        return checkAllDone(room);
      }

      case "next":
        if (!isHost) return;
        if (room.phase === "reveal") return nextRound(room);
        if (room.phase === "write") return toVote(room);
        if (room.phase === "vote") return toReveal(room);
        return;

      case "lobby":
        if (!isHost || room.phase !== "final") return;
        return backToLobby(room);

      case "kick": {
        if (!isHost || m.pid === me.id) return;
        const target = room.players.get(m.pid);
        if (!target) return;
        room.players.delete(target.id);
        room.order = room.order.filter((x) => x !== target.id);
        if (target.ws) {
          send(target.ws, { type: "kicked" });
          try { target.ws.close(); } catch {}
        }
        fixHost(room);
        broadcast(room);
        if (room.phase === "write" || room.phase === "vote") checkAllDone(room);
        return;
      }

      case "leave":
        room.players.delete(me.id);
        room.order = room.order.filter((x) => x !== me.id);
        fixHost(room);
        broadcast(room);
        if (room.phase === "write" || room.phase === "vote") checkAllDone(room);
        room = null;
        me = null;
        return;
    }
  }

  ws.on("close", () => {
    if (!room) return;
    if (isScreen) {
      room.screens.delete(ws);
      return;
    }
    if (!me || me.ws !== ws) return;
    me.connected = false;
    fixHost(room);
    broadcast(room);
    if (room.phase === "write" || room.phase === "vote") checkAllDone(room);
  });
});

// clean up empty rooms
setInterval(() => {
  const now = Date.now();
  for (const [code, r] of rooms) {
    if (connectedPlayers(r).length === 0 && r.screens.size === 0 && now - r.lastActive > 10 * 60 * 1000) {
      clearTimer(r);
      rooms.delete(code);
    }
  }
}, 60 * 1000);

// last line of defense: log it and keep every other game running
process.on("uncaughtException", (e) => console.error("Unexpected error:", e && e.stack));
process.on("unhandledRejection", (e) => console.error("Unexpected rejection:", e));

server.listen(PORT, () => {
  console.log(`\n  Fibillion is running${FAST ? " (FAST test mode)" : ""}\n`);
  console.log(`  On this computer:     http://localhost:${PORT}`);
  console.log(`  TV / big screen:      http://localhost:${PORT}/tv`);
  for (const u of lanUrls()) console.log(`  Phones on your Wi-Fi: ${u}`);
  console.log("");
});

module.exports = { realityCheck, norm, BANK };
