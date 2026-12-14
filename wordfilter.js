// Keeps names and lies clean in party mode. Catches common spellings like f*ck, sh1t, fuuuck.
// Long, distinctive words are matched anywhere inside the text; short ones only as whole words,
// so innocent words like "class", "Scunthorpe" or "Hell, Michigan" aren't blocked.

const ANYWHERE = [
  "fuck", "fuk", "fck", "fvck", "shit", "bitch", "nigg", "nigga", "fagg", "faggot", "retard", "whore", "slut",
  "asshole", "motherf", "dildo", "porn", "jizz", "wetback", "tranny", "kike", "rapist", "hitler", "nazi",
  "pussy", "penis", "vagina", "blowjob", "handjob", "boner", "cocksuck", "twat", "wanker", "spunk", "nutsack",
];
const WHOLE_WORD = [
  "cunt", "cunts", "ass", "asses", "cock", "cocks", "dick", "dicks", "tit", "tits", "titty", "boob", "boobs", "cum", "sex", "sexy",
  "rape", "raped", "fag", "fags", "chink", "spic", "coon", "dyke", "kkk", "nig", "jap", "wank", "anal", "anus",
  "piss", "milf", "thot", "testicle", "testicles", "horny", "nude", "nudes",
];

// innocent words that happen to contain a blocked string
const ALLOW = ["shiitake", "scunthorpe", "cockatoo", "cockatiel", "peacock", "hancock", "dickens", "shitake"];

const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "@": "a", "$": "s", "!": "i", "|": "i", "+": "t" };

function variants(text) {
  let lower = String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  for (const w of ALLOW) lower = lower.split(w).join(" ");
  const leet = lower.replace(/[0134578@$!|+]/g, (c) => LEET[c] || c);
  const spaced = leet.replace(/[^a-z]+/g, " ").trim(); // words, for whole-word checks
  const squashed = spaced.replace(/ /g, ""); // "f u c k" -> "fuck"
  const collapse = (s) => s.replace(/(.)\1+/g, "$1"); // "fuuuck" -> "fuck"
  return { spaced, squashed, collapsedSquashed: collapse(squashed), collapsedSpaced: collapse(spaced) };
}

function isBad(text) {
  const v = variants(text);
  for (const w of ANYWHERE) {
    if (v.squashed.includes(w) || v.collapsedSquashed.includes(w)) return true;
  }
  const words = new Set([...v.spaced.split(" "), ...v.collapsedSpaced.split(" ")]);
  // "A S S" style spelling: all single letters -> check the joined word too
  if (v.spaced.split(" ").every((t) => t.length === 1)) { words.add(v.squashed); words.add(v.collapsedSquashed); }
  for (const w of WHOLE_WORD) if (words.has(w)) return true;
  return false;
}

module.exports = { isBad };
