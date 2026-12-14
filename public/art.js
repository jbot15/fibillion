// Fibillion's hand-drawn art: theme illustrations, interface icons and badge icons.
// Everything is inline SVG in the same inky style as Fibby, so there are no emojis anywhere.
(function () {
  const INK = "#1f1b16";
  const PAPER = "#fbf6e8";
  const RED = "#c8322b";
  const GOLD = "#f2c14e";
  const GREEN = "#6bb84a";
  const BLUE = "#5aa9d6";
  const TAN = "#d9934a";

  // one shared "drawn by hand" wobble, added to the page once
  function ensureDefs() {
    if (document.getElementById("artDefs")) return;
    const d = document.createElement("div");
    d.innerHTML = `<svg id="artDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
      <filter id="artRough" x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter></defs></svg>`;
    document.body.appendChild(d.firstChild);
  }
  if (document.body) ensureDefs();
  else document.addEventListener("DOMContentLoaded", ensureDefs);

  const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------------- theme illustrations (80 x 80) ----------------
  const THEMES = {
    food: `
      <path d="M13 20 Q40 6 67 20 L42 72 Z" fill="${GOLD}" ${S}/>
      <path d="M45 66 q2 6 -1 9" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>
      <path d="M11 15 Q40 1 69 15 L66 24 Q40 11 14 24 Z" fill="${TAN}" ${S}/>
      <circle cx="31" cy="32" r="6" fill="${RED}" ${S} stroke-width="2.5"/>
      <circle cx="49" cy="34" r="5" fill="${RED}" ${S} stroke-width="2.5"/>
      <circle cx="40" cy="50" r="5" fill="${RED}" ${S} stroke-width="2.5"/>
      <path d="M26 44 l3 -2 M52 46 l-2 3 M36 26 l3 1" stroke="${GREEN}" stroke-width="3" stroke-linecap="round"/>`,
    nature: `
      <path d="M12 68 C8 36 30 12 68 10 C68 46 46 68 12 68 Z" fill="${GREEN}" ${S}/>
      <path d="M14 66 C28 50 44 32 64 14" fill="none" ${S} stroke-width="2.5"/>
      <path d="M28 51 L24 38 M38 41 L35 26 M48 31 L47 20 M34 46 L46 49 M44 36 L56 38" fill="none" ${S} stroke-width="2"/>
      <g transform="translate(52 54) rotate(-30)">
        <ellipse cx="0" cy="0" rx="10" ry="8.5" fill="${RED}" ${S} stroke-width="2.5"/>
        <path d="M-10 0 a4.5 4.5 0 0 1 -6 -1 a4.5 4.5 0 0 1 6 -4" fill="${INK}"/>
        <circle cx="-10" cy="-1" r="4.5" fill="${INK}"/>
        <path d="M-9 0 H10" stroke="${INK}" stroke-width="2"/>
        <circle cx="-2" cy="-4" r="1.8" fill="${INK}"/><circle cx="5" cy="-4" r="1.6" fill="${INK}"/>
        <circle cx="-2" cy="4" r="1.8" fill="${INK}"/><circle cx="5" cy="4" r="1.6" fill="${INK}"/>
      </g>`,
    pop: `
      <rect x="11" y="34" width="58" height="36" rx="3" fill="#2b2622" ${S}/>
      <rect x="18" y="43" width="44" height="20" rx="1.5" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
      <path d="M22 49 H44 M22 56 H38" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <path d="M10 31 L63 15 L66 25 L13 41 Z" fill="${PAPER}" ${S}/>
      <path d="M20 28 L27 38 L33 36 L26 26 Z M36 24 L43 34 L49 32 L42 22 Z M52 19 L59 29 L64 27 L58 17 Z" fill="${INK}"/>
      <path d="M62 52 l2.6 5.4 5.9 .9 -4.3 4.1 1 5.9 -5.2 -2.8 -5.2 2.8 1 -5.9 -4.3 -4.1 5.9 -.9 z" fill="${GOLD}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    games: `
      <path d="M23 20 C9 19 9 38 25 39 M57 20 C71 19 71 38 55 39" fill="none" ${S} stroke-width="4"/>
      <path d="M21 12 H59 V28 C59 44 50 51 40 51 C30 51 21 44 21 28 Z" fill="${GOLD}" ${S}/>
      <path d="M40 22 l2.6 5.4 5.9 .9 -4.3 4.1 1 5.9 -5.2 -2.8 -5.2 2.8 1 -5.9 -4.3 -4.1 5.9 -.9 z" fill="${PAPER}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M35 51 H45 L46 60 H34 Z" fill="${GOLD}" ${S}/>
      <rect x="24" y="60" width="32" height="11" rx="2" fill="#8a5a2b" ${S}/>
      <path d="M31 66 H49" stroke="${GOLD}" stroke-width="2.5" stroke-linecap="round"/>`,
    world: `
      <path d="M14 36 A26 26 0 0 0 66 36" fill="none" ${S} stroke-width="3.5"/>
      <circle cx="40" cy="34" r="22" fill="${BLUE}" ${S}/>
      <path d="M26 20 C32 18 36 22 34 27 C32 31 36 33 33 38 C30 42 25 38 24 33 C22 28 20 24 26 20 Z" fill="${GREEN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M44 16 C50 15 57 19 58 26 C56 30 51 28 48 31 C46 34 50 38 47 42 C43 45 40 40 41 35 C42 30 38 27 40 22 C41 19 41 17 44 16 Z" fill="${GREEN}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M34 48 C38 46 44 47 46 51 C42 54 36 53 34 48 Z" fill="${GREEN}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M40 62 V68 M28 71 H52" ${S} stroke-width="3.5"/>`,
    words: `
      <path d="M7 24 V66 C20 61 31 62 40 68 C49 62 60 61 73 66 V24" fill="${RED}" ${S}/>
      <path d="M40 22 C31 15 20 15 11 19 V61 C20 57 31 57 40 63 Z" fill="${PAPER}" ${S}/>
      <path d="M40 22 C49 15 60 15 69 19 V61 C60 57 49 57 40 63 Z" fill="${PAPER}" ${S}/>
      <path d="M40 22 V63" ${S} stroke-width="2.5"/>
      <path d="M17 28 C23 26 28 26 34 28 M17 35 C23 33 28 33 34 35 M17 42 C23 40 28 40 34 42 M17 49 C22 47 26 47 30 48" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      <path d="M50 32 C50 25 61 25 61 32 C61 37 55 37 55 42" fill="none" stroke="${RED}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="55" cy="49" r="2.4" fill="${RED}"/>
      <path d="M62 17 V31 L65 28 L68 31 V18" fill="${GOLD}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`,
    holiday: `
      <circle cx="38" cy="17" r="4.5" fill="none" ${S} stroke-width="2.5"/>
      <rect x="31" y="20" width="14" height="8" rx="1.5" fill="${GOLD}" ${S} stroke-width="2.5"/>
      <circle cx="38" cy="49" r="22" fill="${RED}" ${S}/>
      <path d="M17 46 L23 40 L29 46 L35 40 L41 46 L47 40 L53 46 L59 41" fill="none" stroke="${PAPER}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M19 56 C30 60 46 60 57 56" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 33 C31 30 34 29 37 29" fill="none" stroke="${PAPER}" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
      <g stroke="${BLUE}" stroke-width="2.6" stroke-linecap="round" transform="translate(65 18)">
        <path d="M0 -10 V10 M-8.7 -5 L8.7 5 M-8.7 5 L8.7 -5"/>
        <path d="M-3 -8 L0 -5 L3 -8 M-3 8 L0 5 L3 8" fill="none"/>
      </g>`,
  };
  function theme(id, size = 56, cls = "") {
    const body = THEMES[id];
    if (!body) return "";
    return `<svg class="tart ${cls}" viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true"><g filter="url(#artRough)">${body}</g></svg>`;
  }

  // ---------------- small icons (24 x 24, drawn in the text color) ----------------
  const gearPath = (() => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const w = 0.2;
      for (const [r, da] of [[7, -w * 1.6], [10, -w], [10, w], [7, w * 1.6]]) pts.push([12 + r * Math.cos(a + da), 12 + r * Math.sin(a + da)]);
    }
    return "M" + pts.map((p) => p.map((v) => v.toFixed(2)).join(" ")).join(" L") + " Z";
  })();
  const ICONS = {
    gear: `<path d="${gearPath}"/><circle cx="12" cy="12" r="3"/>`,
    people: `<circle cx="9" cy="8" r="3.2"/><path d="M3 19 C3 14.5 6 12.5 9 12.5 C12 12.5 15 14.5 15 19"/><circle cx="16.5" cy="9" r="2.6"/><path d="M15.5 13 C18.5 12.8 21 14.8 21 18.5"/>`,
    lock: `<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5 V7.5 a4 4 0 0 1 8 0 V10.5"/><path d="M12 14.5 V16.5"/>`,
    timer: `<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5 V9.5 M10 3 H14 M12 3 V6 M18.5 6.5 L20 5"/>`,
    sound: `<path class="f" d="M4 9.5 H8 L13 5 V19 L8 14.5 H4 Z"/><path d="M16.5 9 C18 10.5 18 13.5 16.5 15 M19 6.5 C22 9.5 22 14.5 19 17.5"/>`,
    battery: `<rect x="3" y="7.5" width="16" height="10" rx="2"/><path d="M21 11 V14"/><rect class="f" x="5.5" y="10" width="6" height="5" rx="1" stroke="none"/>`,
    palette: `<path d="M12 3.5 C6.5 3.5 3 7.5 3 12 C3 16.5 6.5 20.5 11 20.5 C13 20.5 13.5 19 12.5 17.5 C11.5 16 12.5 14.5 14.5 14.5 H17 C19.5 14.5 21 13 21 10.5 C21 6.5 17 3.5 12 3.5 Z"/><circle class="f" cx="7.5" cy="11.5" r="1.4" stroke="none"/><circle class="f" cx="10.5" cy="7.5" r="1.4" stroke="none"/><circle class="f" cx="15.5" cy="8" r="1.4" stroke="none"/>`,
    flame: `<path class="f" d="M12 2.5 C13.5 7 19 9.5 19 15 A7 7 0 0 1 5 15 C5 11.5 7.5 9.5 8.5 6.5 C9.5 9 10.5 10 12 10.5 C11.5 7.5 11.5 5 12 2.5 Z"/>`,
    bolt: `<path class="f" d="M13.5 2 L4.5 13.5 H11 L10 22 L19.5 9.5 H13 Z"/>`,
    pencil: `<path d="M4 20 L5 15 L15.5 4.5 L19.5 8.5 L9 19 Z M13.5 6.5 L17.5 10.5"/>`,
    medal: `<path d="M8 2.5 L11 9 M16 2.5 L13 9"/><circle cx="12" cy="14.5" r="6"/><path class="f" stroke="none" d="M12 11.3 l1 2 2.2.3 -1.6 1.5.4 2.2 -2 -1.1 -2 1.1.4 -2.2 -1.6 -1.5 2.2 -.3 z"/>`,
    trophy: `<path d="M7 3.5 H17 V9 C17 12.5 14.8 14.5 12 14.5 C9.2 14.5 7 12.5 7 9 Z M7 5.5 C3.5 5.5 3.5 10.5 7.5 11 M17 5.5 C20.5 5.5 20.5 10.5 16.5 11 M12 14.5 V18 M8 20.5 H16"/>`,
    star: `<path class="f" d="M12 3 l2.7 5.6 6.1.9 -4.4 4.3 1 6.1 -5.4 -2.9 -5.4 2.9 1 -6.1 -4.4 -4.3 6.1 -.9 z"/>`,
    check: `<path d="M4.5 12.5 L9.5 17.5 L19.5 6.5"/>`,
    // badges
    magnifier: `<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5 L20.5 20.5" stroke-width="3"/>`,
    target: `<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle class="f" cx="12" cy="12" r="1.8" stroke="none"/>`,
    comet: `<circle class="f" cx="16" cy="8" r="3.6" stroke="none"/><path d="M12.5 11.5 L4 20 M12 7.5 L5 13 M16.5 12 L11 19"/>`,
    volcano: `<path d="M3 20.5 L9 10 H15 L21 20.5 Z"/><path d="M12 9.5 V5 M9 6 L7 3.5 M15 6 L17 3.5"/><path class="f" stroke="none" d="M9.6 10.5 H14.4 L13 14 L12 12.5 L11 14 Z"/>`,
    folder: `<path d="M3 6.5 H9.5 L11.5 8.5 H21 V19 H3 Z"/><path d="M3 11 H21"/>`,
    cabinet: `<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M5 9 H19 M5 15 H19 M10.5 6 H13.5 M10.5 12 H13.5 M10.5 18 H13.5"/>`,
    ice: `<path d="M12 3 L20 7 V16 L12 20.5 L4 16 V7 Z M4 7 L12 11 L20 7 M12 11 V20.5"/><path d="M7 10.5 L8.5 11.3" />`,
    moon: `<path d="M15 3.5 A9 9 0 1 0 20.5 15.5 A7 7 0 1 1 15 3.5 Z"/><path d="M18.5 4 V7 M17 5.5 H20"/>`,
    shoe: `<path d="M3 16 C3 12 5 9.5 7.5 9.5 L10.5 12.5 H15 C18.5 12.5 21 14.5 21 17.5 V18.5 H3 Z"/><path d="M3 15.5 H21 M2 6 H6 M1 9 H4"/>`,
    compass: `<circle cx="12" cy="12" r="8.5"/><path class="f" stroke="none" d="M12 5.5 L14 12 L12 18.5 L10 12 Z"/>`,
    party: `<path d="M4 20.5 L9 8.5 L15.5 15 Z"/><path d="M13 4 L14 6 M18 6 L16 8 M20 11 L17.5 11 M11 3 C12 5 10 6 11 8 M20 15 C18 14 17 16 15.5 15"/>`,
    crown: `<path d="M3 8 L7.5 13 L12 5.5 L16.5 13 L21 8 L19 18.5 H5 Z"/><path d="M5 21 H19"/>`,
    tongue: `<path d="M4 4.5 H20 V15 H11 L7 19 V15 H4 Z"/><path d="M8.5 10 H13.5 L15.5 8.5 M13.5 10 L15.5 11.5"/>`,
    seeker: `<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5 L20.5 20.5" stroke-width="3"/><path d="M7.5 10 L9.3 11.8 L12.5 8.3"/>`,
  };
  function icon(name, cls = "") {
    const body = ICONS[name];
    if (!body) return "";
    return `<svg class="ic ic-${name} ${cls}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  }

  const BADGE_ICON = {
    first_case: "magnifier", perfect: "target", under_pressure: "timer", streak3: "flame", streak7: "comet", streak30: "volcano",
    cases25: "folder", cases100: "cabinet", cold_case: "ice", night_shift: "moon", marathon: "shoe", theme_hunter: "compass",
    party10: "party", mastermind: "crown", silver_tongue: "tongue", truth_seeker: "seeker", social: "people",
  };
  const badge = (id, cls = "") => icon(BADGE_ICON[id] || "star", cls);

  window.ART = { theme, icon, badge };
})();
