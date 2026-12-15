// Fibillion's case builder, shared by the browser (window.FibCases) and the server (require).
// Every player gets the same Daily Case: it's built from the prompt bank with seeded randomness.
//
// The schedule is locked in batches so adding prompts never changes a case that already happened:
//   batch 0 (the original 303 prompts) -> cases 1-43, exactly as they always were
//   batch 1, 2, ... (prompts added later, each tagged with its batch "b") -> the cases right after,
//     using every new prompt once (plus any leftovers) before anything repeats
//   after every batch is used up -> the whole bank is reshuffled and reused, cycle after cycle
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.FibCases = api;
})(typeof self !== "undefined" ? self : this, function () {
  const PER_DAY = 7;

  function rngFrom(seed) {
    let t = seed >>> 0;
    return () => {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seededShuffle(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const normKey = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

  // Difficulty curve: how many WELL-KNOWN real answers each question shows (the rest are deep cuts).
  // Early questions are warm-ups you can narrow down; the last ones are mostly deep cuts.
  const KNOWN_PER_Q = [3, 3, 2, 2, 2, 1, 1]; // the original curve (Cases #1 and #2)
  // Friendlier from Case #3 on (and for every Unlimited and theme case).
  const EASY_FROM_CASE = 3;
  // The real answers are the easy part: questions 1-4 show four well-known real answers, 5-7 show three
  // plus one surprising deep cut. The fakes stay believable, so you find them by knowing what's real.
  const KNOWN_PER_Q_EASY = [4, 4, 4, 4, 3, 3, 3];
  const GENTLE_UP_TO = 1; // only question 1 (the warm-up) uses the fake with a little tell

  // question j of a case: well-known answers early, deep cuts later, one fake
  function buildQuestion(q, j, rnd, opts = {}) {
    const facts = q.facts || {};
    let fake = q.fakes[Math.floor(rnd() * q.fakes.length)];
    if (opts.easy && q.gentle && j < GENTLE_UP_TO) fake = q.gentle;
    const curve = opts.easy ? KNOWN_PER_Q_EASY : KNOWN_PER_Q;
    const picked = [];
    const keys = [normKey(fake)];
    // skip near-duplicates like "Lab" / "Labrador"
    const clashes = (t) => { const a = normKey(t); return keys.some((b) => a === b || a.includes(b) || b.includes(a)); };
    const take = (list, count) => {
      for (const t of seededShuffle(list, rnd)) {
        if (picked.length >= count) break;
        if (clashes(t)) continue;
        picked.push(t);
        keys.push(normKey(t));
      }
    };
    const wantKnown = Math.min(curve[j] ?? 2, (q.easy || []).length);
    take(q.easy || [], wantKnown);
    if (picked.length < 4) take(q.real.filter((t) => facts[t]), picked.length + 1); // one deep cut that comes with a "wait, that's real?!" fact
    take(q.real, 4);
    if (picked.length < 4) take(q.easy || [], 4); // safety: always 4 real answers
    const options = seededShuffle([...picked.map((t) => ({ t, fake: false, f: facts[t] || null })), { t: fake, fake: true }], rnd);
    return { p: q.p, cat: q.cat, pack: q.pack, options };
  }

  // the schedule: which 7 bank entries make up case n (cached per bank)
  const plans = new WeakMap();
  function planFor(bank) {
    let plan = plans.get(bank);
    if (plan) return plan;
    const batches = [];
    bank.forEach((q, i) => { const b = q.b || 0; (batches[b] = batches[b] || []).push(i); });
    const segs = []; // { from, to, order } -> case n uses order.slice((n - from) * 7, ...)
    const b0 = batches[0] || [];
    const order0 = seededShuffle(b0, rngFrom(7919)); // identical to the original first cycle
    const per0 = Math.floor(order0.length / PER_DAY);
    segs.push({ from: 1, to: per0, order: order0 });
    let next = per0 + 1;
    let leftover = order0.slice(per0 * PER_DAY);
    for (let b = 1; b < batches.length; b++) {
      if (!batches[b]) continue;
      const pool = seededShuffle(leftover.concat(batches[b]), rngFrom(7919 + b * 15485863));
      const per = Math.floor(pool.length / PER_DAY);
      if (per) segs.push({ from: next, to: next + per - 1, order: pool });
      next += per;
      leftover = pool.slice(per * PER_DAY);
    }
    plan = { segs, recycleFrom: next };
    plans.set(bank, plan);
    return plan;
  }
  function caseIndices(bank, n) {
    const plan = planFor(bank);
    for (const s of plan.segs) {
      if (n >= s.from && n <= s.to) {
        const k = n - s.from;
        return s.order.slice(k * PER_DAY, k * PER_DAY + PER_DAY);
      }
    }
    // everything has been used: reshuffle the whole bank each cycle
    const m = Math.max(0, n - plan.recycleFrom);
    const perCycle = Math.floor(bank.length / PER_DAY);
    const k = m % perCycle;
    const cycle = Math.floor(m / perCycle) + 1;
    const order = seededShuffle(bank.map((_, i) => i), rngFrom(7919 + cycle * 104729));
    return order.slice(k * PER_DAY, k * PER_DAY + PER_DAY);
  }
  function buildCase(bank, n) {
    const easy = n >= EASY_FROM_CASE;
    return caseIndices(bank, n).map((bi, j) => buildQuestion(bank[bi], j, rngFrom(n * 1000 + j * 37 + 11), { easy }));
  }
  // how many Daily Cases the bank has before prompts start repeating
  const freshCases = (bank) => planFor(bank).recycleFrom - 1;

  return { PER_DAY, rngFrom, seededShuffle, normKey, KNOWN_PER_Q, KNOWN_PER_Q_EASY, EASY_FROM_CASE, buildQuestion, caseIndices, buildCase, freshCases };
});
