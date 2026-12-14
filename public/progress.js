// Detective Ranks (XP) and badges. One copy of the rules, used by the browser and by the server,
// so a profile shows the same rank everywhere.
(function (root) {
  const PER_DAY = 7;

  const RANKS = [
    { name: "Rookie", xp: 0 },
    { name: "Beat Cop", xp: 400 },
    { name: "Investigator", xp: 1200 },
    { name: "Detective", xp: 2800 },
    { name: "Senior Detective", xp: 5500 },
    { name: "Inspector", xp: 10000 },
    { name: "Chief Inspector", xp: 17000 },
    { name: "Legendary Lie Detector", xp: 30000 },
  ];

  const THEMES = ["food", "nature", "pop", "games", "world", "words", "holiday"];

  const BADGES = [
    { id: "first_case", name: "First Case", desc: "Finish your first Daily Case" },
    { id: "perfect", name: "Perfect Case", desc: "Score 7/7 on a Daily Case" },
    { id: "under_pressure", name: "Under Pressure", desc: "Score 7/7 with the timer on" },
    { id: "streak3", name: "Hot Streak", desc: "Play 3 days in a row" },
    { id: "streak7", name: "On Fire", desc: "Play 7 days in a row" },
    { id: "streak30", name: "Unstoppable", desc: "Play 30 days in a row" },
    { id: "cases25", name: "Case Closer", desc: "Finish 25 Daily Cases" },
    { id: "cases100", name: "Veteran", desc: "Finish 100 Daily Cases" },
    { id: "cold_case", name: "Cold Case", desc: "Solve a past case" },
    { id: "night_shift", name: "Night Shift", desc: "Finish 10 Unlimited cases" },
    { id: "marathon", name: "Marathon", desc: "Finish 50 Unlimited cases" },
    { id: "theme_hunter", name: "Theme Hunter", desc: "Finish a case in every theme" },
    { id: "party10", name: "Party Animal", desc: "Play 10 party games" },
    { id: "mastermind", name: "Mastermind", desc: "Win 5 party games" },
    { id: "silver_tongue", name: "Silver Tongue", desc: "Fool 3 people with one lie" },
    { id: "truth_seeker", name: "Truth Seeker", desc: "Find the real answer 25 times in party games" },
    { id: "social", name: "Social Detective", desc: "Have 3 friends" },
  ];

  // XP for one finished case
  const XP = {
    live: (score, timed) => Math.round((100 + 20 * score) * (timed ? 1.25 : 1)), // a Daily Case on its own day
    late: (score, timed) => Math.round((50 + 10 * score) * (timed ? 1.25 : 1)), // a past case
    run: (score, timed) => Math.round((30 + 5 * score) * (timed ? 1.25 : 1)), // Unlimited or a Theme case
    streak: (run) => 10 * Math.min(run, 10), // bonus for keeping a streak going
    party: (g) => 60 + 15 * (g.fooled | 0) + 10 * (g.truths | 0) + (g.place === 1 ? 60 : 0),
  };

  function rankFor(xp) {
    let i = 0;
    while (i + 1 < RANKS.length && xp >= RANKS[i + 1].xp) i++;
    const cur = RANKS[i], next = RANKS[i + 1] || null;
    const pct = next ? Math.max(0, Math.min(100, Math.round(((xp - cur.xp) / (next.xp - cur.xp)) * 100))) : 100;
    return { level: i + 1, name: cur.name, next: next ? next.name : null, nextXp: next ? next.xp : null, curXp: cur.xp, pct };
  }

  // ---- streaks + streak savers ----
  // Play 7 Daily Cases in a row (on their own day) and you earn a streak saver; you can hold 2 (3 with Unlimited).
  // Miss a day and a saver covers it automatically, so the streak keeps going. No saver left: the streak ends.
  // Today never counts as missed: you still have time to play it.
  //   played: case numbers finished on their own day; today: today's case number (omit to only look at the past)
  //   returns { streak, best, savers, saved: [case numbers a saver covered], runAt: { caseNo: streak after it } }
  const SAVER_EVERY = 7;
  function streakInfo(played, today, maxSavers = 2) {
    const days = [...new Set(played)].filter((n) => Number.isInteger(n) && n > 0).sort((a, b) => a - b);
    const out = { streak: 0, best: 0, savers: 0, saved: [], runAt: {} };
    if (!days.length) return out;
    const have = new Set(days);
    const end = Math.max(days[days.length - 1], today ? today - 1 : 0);
    let run = 0, savers = 0, earned = 0;
    for (let n = days[0]; n <= end; n++) {
      if (have.has(n)) {
        run++;
        if (run % SAVER_EVERY === 0 && run / SAVER_EVERY > earned) { earned = run / SAVER_EVERY; savers = Math.min(maxSavers, savers + 1); }
        out.runAt[n] = run;
        out.best = Math.max(out.best, run);
      } else if (run > 0 && savers > 0) {
        savers--;
        out.saved.push(n); // a missed day, covered
      } else {
        run = 0;
        earned = 0;
      }
    }
    if (today && have.has(today)) {
      // played today too (it isn't part of the walk above when today > last day walked)
      if (!(today in out.runAt)) {
        run++;
        if (run % SAVER_EVERY === 0 && run / SAVER_EVERY > earned) savers = Math.min(maxSavers, savers + 1);
        out.runAt[today] = run;
        out.best = Math.max(out.best, run);
      }
    }
    out.streak = run;
    out.savers = run > 0 ? savers : 0;
    return out;
  }

  // daily: { [caseNo]: { picks, score, live, timed } }, party: [{ place, fooled, truths, best_votes|bestVotes }],
  // runs: [{ kind, theme, score, timed }], friends: number
  function compute({ daily = {}, party = [], runs = [], friends = 0, maxSavers = 2 } = {}) {
    const done = Object.entries(daily)
      .map(([n, e]) => ({ n: +n, ...(e || {}) }))
      .filter((e) => Array.isArray(e.picks) && e.picks.length >= PER_DAY && Number.isInteger(e.score))
      .sort((a, b) => a.n - b.n);
    let xp = 0;
    const streaks = streakInfo(done.filter((e) => e.live).map((e) => e.n), 0, maxSavers);
    const best = streaks.best;
    for (const e of done) {
      if (e.live) xp += XP.live(e.score, e.timed) + XP.streak(streaks.runAt[e.n] || 1);
      else xp += XP.late(e.score, e.timed);
    }
    const finishedRuns = runs.filter((r) => r && Number.isInteger(r.score));
    for (const r of finishedRuns) xp += XP.run(r.score, r.timed);
    for (const g of party) xp += XP.party(g);

    const unlimited = finishedRuns.filter((r) => r.kind === "unlimited").length;
    const themesDone = new Set(finishedRuns.filter((r) => r.kind === "theme").map((r) => r.theme));
    const wins = party.filter((g) => g.place === 1).length;
    const truths = party.reduce((s, g) => s + (g.truths | 0), 0);
    const bestVotes = party.reduce((m, g) => Math.max(m, g.best_votes ?? g.bestVotes ?? 0), 0);
    const has = {
      first_case: done.length >= 1,
      perfect: done.some((e) => e.score === PER_DAY),
      under_pressure: done.some((e) => e.score === PER_DAY && e.timed) || finishedRuns.some((r) => r.score === PER_DAY && r.timed),
      streak3: best >= 3,
      streak7: best >= 7,
      streak30: best >= 30,
      cases25: done.length >= 25,
      cases100: done.length >= 100,
      cold_case: done.some((e) => !e.live),
      night_shift: unlimited >= 10,
      marathon: unlimited >= 50,
      theme_hunter: THEMES.every((t) => themesDone.has(t)),
      party10: party.length >= 10,
      mastermind: wins >= 5,
      silver_tongue: bestVotes >= 3,
      truth_seeker: truths >= 25,
      social: friends >= 3,
    };
    return {
      xp,
      rank: rankFor(xp),
      badges: BADGES.filter((b) => has[b.id]).map((b) => b.id),
      counts: { cases: done.length, unlimited, themes: themesDone.size, wins, truths, bestVotes, bestStreak: best },
    };
  }

  const api = { RANKS, BADGES, THEMES, XP, rankFor, compute, streakInfo, SAVER_EVERY };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.FibProgress = api;
})(typeof window !== "undefined" ? window : globalThis);
