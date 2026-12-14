// Fibillion: one answer is true, the rest are lies.
// Run: npm install && npm start, then open http://localhost:3000  (TV screen: /tv)

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { WebSocketServer } = require("ws");
const PACKS = require("./prompts");
const dailyStats = require("./stats");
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
// Daily Case bank: every prompt with 4+ real answers and at least one fake, in a stable order.
const DAILY_BANK = JSON.stringify(
  PACKS.flatMap((pack) =>
    pack.prompts
      .filter((q) => q.fakes && q.fakes.length && q.deep.length >= 4)
      // real = deep cuts; easy = well-known real answers (short aliases dropped so they read well)
      .map((q) => ({
        p: q.p,
        real: q.deep,
        // don't show the prompt's own word as an answer (e.g. "Nonsense" for a word meaning nonsense)
        easy: q.known.filter((k) => k.length >= 3 && !norm(q.p).includes(norm(k))),
        fakes: q.fakes,
        facts: q.facts || {},
        cat: pack.name,
      }))
  )
);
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

// ---------- game flow ----------
function startGame(room, rounds) {
  const pool = shuffle(poolFor(room));
  room.totalRounds = Math.min(pool.length, Math.max(3, Math.min(10, Number(rounds) || 6)));
  // which round is the lightning round (never the first or the final one)
  room.lightningRound = room.lightning && room.totalRounds >= 3 ? Math.floor(room.totalRounds / 2) + 1 : 0;
  room.deck = pool.slice(0, room.totalRounds);
  room.round = 0;
  for (const p of room.players.values()) p.score = 0;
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

  for (const [voter, optId] of c.votes) {
    const opt = c.options.find((o) => o.id === optId);
    if (!opt) continue;
    if (opt.author === null) add(voter, POINTS.foundTruth);
    else if (opt.author !== voter) add(opt.author, POINTS.perFooled);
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
function serveIndex(req, res) {
  const send = (html) => {
    const out = html.toString().replace(/__ORIGIN__/g, originOf(req));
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

const server = http.createServer(async (req, res) => {
  let url;
  try {
    url = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch {
    return res.writeHead(400).end();
  }
  if (url === "/healthz") return sendJson(res, 200, { ok: true, rooms: rooms.size, stats: dailyStats.backend });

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

  if (url === "/daily-bank.json") {
    res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-cache" });
    return res.end(DAILY_BANK);
  }
  if (url === "/" || url === "/index.html") return serveIndex(req, res);
  const file = path.normalize(path.join(PUBLIC, url));
  if (!file.startsWith(PUBLIC + path.sep)) return res.writeHead(403).end();
  fs.readFile(file, (err, data) => {
    // unknown paths (like /ABCD room links or /tv) get the app
    if (err) return serveIndex(req, res);
    const ext = path.extname(file);
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": ext === ".png" ? "public, max-age=86400" : "no-cache",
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
        fixHost(room);
        send(ws, { type: "joined", code: room.code, pid: me.id });
        return broadcast(room);
      }
      if (connectedPlayers(r).length >= MAX_PLAYERS) return err("That case is full.");
      const taken = [...r.players.values()].some((p) => p.connected && norm(p.name) === norm(m.name));
      if (taken) return err("Someone in that case already has that name.");
      room = r;
      me = addPlayer(room, m.name, ws);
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
  console.log(`\n  🦎 Fibillion is running${FAST ? " (FAST test mode)" : ""}\n`);
  console.log(`  On this computer:     http://localhost:${PORT}`);
  console.log(`  TV / big screen:      http://localhost:${PORT}/tv`);
  for (const u of lanUrls()) console.log(`  Phones on your Wi-Fi: ${u}`);
  console.log("");
});

module.exports = { realityCheck, norm, BANK };
