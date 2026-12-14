// Daily Case results storage.
// Uses Postgres when DATABASE_URL is set (e.g. a Render Postgres database), otherwise a JSON file
// in ./data (fine locally; on Render's free plan that file is wiped whenever the server restarts).

const fs = require("fs");
const path = require("path");

const PER_DAY = 7;
let pool = null;
let dbError = null;
let waitDb = () => Promise.resolve();
let ready = Promise.resolve();

// ---------- file storage ----------
const DATA_DIR = path.join(__dirname, "data");
const FILE = path.join(DATA_DIR, "daily.json");
let mem = {}; // { [caseNumber]: { [clientId]: { picks: [..], score } } }
let saveTimer = null;

function loadFile() {
  try {
    mem = JSON.parse(fs.readFileSync(FILE, "utf8")) || {};
  } catch {
    mem = {};
  }
}
function saveFileSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(FILE, JSON.stringify(mem));
    } catch (e) {
      console.error("Could not save daily stats:", e.message);
    }
  }, 1000);
}

// ---------- setup ----------
if (process.env.DATABASE_URL) {
  const { Pool } = require("pg");
  const url = process.env.DATABASE_URL;
  // Render's internal URLs don't use SSL; external URLs do.
  const ssl = /localhost|127\.0\.0\.1/.test(url) || !/\./.test(url.split("@")[1] || "") ? false : { rejectUnauthorized: false };
  pool = new Pool({ connectionString: url, ssl, max: 5 });
  const runSetup = () => pool
    .query(
      `CREATE TABLE IF NOT EXISTS daily_results (
         case_no  INTEGER NOT NULL,
         client   TEXT    NOT NULL,
         picks    TEXT    NOT NULL,
         score    INTEGER NOT NULL,
         created  TIMESTAMPTZ NOT NULL DEFAULT now(),
         PRIMARY KEY (case_no, client)
       )`
    );

  // keep retrying instead of falling back to a file that gets wiped: if the database is set up,
  // nothing should ever be saved anywhere else
  let setupDone = false;
  const trySetup = () =>
    runSetup()
      .then(() => {
        setupDone = true;
        dbError = null;
        console.log("  Daily stats: Postgres");
      })
      .catch((e) => {
        dbError = e.message;
        console.error("  Daily stats: can't reach the database (" + e.message + "). Retrying in 15 seconds.");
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

// ---------- api ----------
function valid(n, client, picks, score) {
  return (
    Number.isInteger(n) && n >= 1 && n <= 100000 &&
    typeof client === "string" && /^[a-z0-9]{8,40}$/i.test(client) &&
    Array.isArray(picks) && picks.length === PER_DAY && picks.every((p) => Number.isInteger(p) && p >= 0 && p <= 4) &&
    Number.isInteger(score) && score >= 0 && score <= PER_DAY
  );
}

async function submit(n, client, picks, score) {
  if (!valid(n, client, picks, score)) return false;
  await waitDb();
  if (pool) {
    await pool.query(
      "INSERT INTO daily_results (case_no, client, picks, score) VALUES ($1, $2, $3, $4) ON CONFLICT (case_no, client) DO NOTHING",
      [n, client, picks.join(""), score]
    );
  } else {
    mem[n] = mem[n] || {};
    if (!mem[n][client]) {
      mem[n][client] = { picks, score };
      saveFileSoon();
    }
  }
  cache.delete(n);
  return true;
}

const cache = new Map(); // case -> { at, data }
async function stats(n) {
  const hit = cache.get(n);
  if (hit && Date.now() - hit.at < 15000) return hit.data;
  await waitDb();
  let rows = [];
  if (pool) {
    const r = await pool.query("SELECT picks, score FROM daily_results WHERE case_no = $1", [n]);
    rows = r.rows.map((x) => ({ picks: x.picks.split("").map(Number), score: x.score }));
  } else {
    rows = Object.values(mem[n] || {});
  }
  const dist = new Array(PER_DAY + 1).fill(0);
  const perQ = Array.from({ length: PER_DAY }, () => [0, 0, 0, 0, 0]);
  for (const row of rows) {
    dist[row.score]++;
    row.picks.forEach((p, i) => perQ[i][p]++);
  }
  const data = { n, players: rows.length, dist, perQ };
  cache.set(n, { at: Date.now(), data });
  return data;
}

module.exports = { submit, stats, get backend() { return pool ? (dbError ? "postgres (not connected: " + dbError + ")" : "postgres") : "file"; } };
