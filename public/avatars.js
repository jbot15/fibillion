// Fibillion suspect avatars: a mini hand-inked Fibby head in the player's color.
(() => {
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + 255 * amt)));
    const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  const INK = "#1f1b16";

  // Size = rendered pixel height.
  function avatar(p, size = 28, cls = "") {
    // a player wearing an outfit from their account gets the full Fibby with the outfit on
    if (p.outfit) return fibFace({ mood: "calm", outfit: p.outfit, color: p.color || "#63b86a", size: Math.round(size * 1.32), cls: `av dressed ${cls}` });
    const skin = p.color || "#63b86a";
    const dark = shade(skin, -0.2);
    const light = shade(skin, 0.18);
    return `
    <svg class="av ${cls}" viewBox="5 6 60 50" width="${Math.round(size * 60 / 50)}" height="${size}" aria-hidden="true">
      <g transform="translate(1.2 1)">
        <path d="M10 34 C 11 22, 18 12, 28 10 C 37 12, 46 18, 52 26 C 57 33, 59 40, 56 45 C 50 51, 36 53, 24 52 C 16 51, 11 47, 10 40 Z" fill="${skin}"/>
        <path d="M11 43 C 24 49, 44 49, 56 44 C 50 51, 36 53, 24 52 C 16 51, 12 48, 11 43 Z" fill="${dark}"/>
        <path d="M15 22 C 18 16, 22 13, 27 12 C 24 16, 20 20, 15 22 Z" fill="${light}"/>
      </g>
      <g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 34 C 11 22, 18 12, 28 10 C 37 12, 46 18, 52 26 C 57 33, 59 40, 56 45" stroke-width="2.6"/>
        <path d="M56 45 C 50 51, 36 53, 24 52 C 16 51, 11 47, 10 40 L 10 34" stroke-width="3.4"/>
        <path d="M14 26 C 18 18, 23 13, 28 11" stroke-width="1.8"/>
        <path d="M57 41 C 49 45, 39 45, 31 41" stroke-width="2.2"/>
        <circle cx="52" cy="33.5" r="0.6" stroke-width="2.4"/>
      </g>
      <circle cx="36" cy="31" r="9" fill="${skin}" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="38" cy="31" r="4.2" fill="#fffdf5" stroke="${INK}" stroke-width="1.6"/><circle cx="39" cy="31.4" r="2.1" fill="${INK}"/>
      <path d="M27.2 28.5 C 30 22, 42 21, 44.8 28.5 C 40 26.5, 32 26.5, 27.2 28.5 Z" fill="${skin}" stroke="${INK}" stroke-width="2"/>
    </svg>`;
  }

  // ---- Big reacting Fibby: mood ("happy" | "fooled" | "calm") + outfit by rank ----
  // outfit: "" | "cap" (rookie cop) | "glass" | "fedora" (fedora + glass) | "full" (fedora, trench coat, glass)
  function fibFace({ mood = "calm", outfit = "", color = "#63b86a", size = 90, cls = "" } = {}) {
    const skin = mood === "fooled" ? "#e0574f" : color;
    const dark = shade(skin, -0.2), light = shade(skin, 0.18);
    const hasHat = outfit === "fedora" || outfit === "full";
    const hasGlass = outfit === "glass" || outfit === "fedora" || outfit === "full";
    const coat = outfit === "full"
      ? `<path d="M4 72 C 6 60, 14 51, 25 49.5 L 47 49.5 C 58 51, 66 60, 68 72 Z" fill="#b8955c" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M25 49.5 L 33 66 L 36 60 L 39 66 L 47 49.5" fill="#cfae74" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
         <path d="M36 60 L 36 72" stroke="${INK}" stroke-width="1.6"/><circle cx="31" cy="69" r="1.3" fill="${INK}"/><circle cx="41" cy="69" r="1.3" fill="${INK}"/>`
      : "";
    const eye =
      mood === "fooled"
        ? `<circle cx="36" cy="31" r="9" fill="${skin}" stroke="${INK}" stroke-width="2.4"/>
           <circle cx="37" cy="31" r="6" fill="#fffdf5" stroke="${INK}" stroke-width="1.6"/><circle cx="38" cy="31.5" r="1.4" fill="${INK}"/>
           <path d="M27 24.5 C 31 19.5, 41 19, 45 24" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`
        : mood === "happy"
        ? `<circle cx="36" cy="31" r="9" fill="${skin}" stroke="${INK}" stroke-width="2.4"/>
           <circle cx="38" cy="31.5" r="4.2" fill="#fffdf5" stroke="${INK}" stroke-width="1.6"/><circle cx="39" cy="32.4" r="2.1" fill="${INK}"/>
           <path d="M27.2 31 C 30 22.5, 42 22, 44.8 31 C 40 29, 32 29, 27.2 31 Z" fill="${skin}" stroke="${INK}" stroke-width="2"/>`
        : `<circle cx="36" cy="31" r="9" fill="${skin}" stroke="${INK}" stroke-width="2.4"/>
           <circle cx="38" cy="31" r="4.2" fill="#fffdf5" stroke="${INK}" stroke-width="1.6"/><circle cx="39" cy="31.4" r="2.1" fill="${INK}"/>
           <path d="M27.2 28.5 C 30 22, 42 21, 44.8 28.5 C 40 26.5, 32 26.5, 27.2 28.5 Z" fill="${skin}" stroke="${INK}" stroke-width="2"/>`;
    const mouth =
      mood === "fooled"
        ? `<path d="M57 43 C 53 39.5, 49 45.5, 45 42 C 41 38.5, 36 44.5, 31 42" stroke-width="2.2"/>`
        : mood === "happy"
        ? `<path d="M57.5 39 C 51 48, 38 48.5, 31 42" stroke-width="2.4"/><path d="M33 40 l-2 3.5" stroke-width="1.8"/>`
        : `<path d="M57 41 C 49 45, 39 45, 31 41" stroke-width="2.2"/>`;
    const extras =
      mood === "fooled"
        ? `<path class="ff-sweat" d="M19 9 C 15.5 15, 15.5 18.5, 19 18.5 C 22.5 18.5, 22.5 15, 19 9 Z" fill="#8fd0f5" stroke="${INK}" stroke-width="1.6"/>
           <path d="M44 41 l2 -3 M48 41.5 l2 -3" stroke="#a3302a" stroke-width="1.5" stroke-linecap="round"/>`
        : mood === "happy" && !hasHat
        ? `<path class="ff-spark" d="M62 8 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z" fill="#f5c542" stroke="${INK}" stroke-width="1.2"/>`
        : "";
    const cap = outfit === "cap"
      ? `<path d="M13 15 C 15 4, 40 -1, 49 9 L 47 14 C 36 11, 24 12, 13 17 Z" fill="#2b3a67" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M11 17.5 C 24 12.5, 44 11, 58 16 C 47 19.5, 25 20.5, 11 17.5 Z" fill="${INK}"/>
         <circle cx="31" cy="8.5" r="3" fill="#e8b84a" stroke="${INK}" stroke-width="1.4"/>`
      : "";
    const hat = hasHat
      ? `<path d="M14 13.5 C 13 3, 19 -3.5, 31 -3 C 43 -2.5, 48 3, 47.5 10.5 C 36 9, 24 10, 14 13.5 Z" fill="#4a4540" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
         <path d="M14.4 11.5 C 25 8, 37 7.5, 47.6 8.6 L 47.7 5.6 C 37 4.6, 25 5.2, 14.6 8.6 Z" fill="#c8322b"/>
         <path d="M29 -2.5 C 30 1, 30 3, 29.5 6" fill="none" stroke="${INK}" stroke-width="1.6"/>
         <path d="M4 16 C 16 10.5, 42 7, 60 10.5 C 52 15.5, 22 19, 4 16 Z" fill="#3b3631" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`
      : "";
    const glass = hasGlass
      ? `<path d="M45 39 L 60 58" stroke="#6e4526" stroke-width="5.5" stroke-linecap="round"/>
         <path d="M45 39 L 60 58" stroke="${INK}" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>
         <circle cx="37" cy="31" r="11.5" fill="rgba(190,225,250,.22)" stroke="#b88a2e" stroke-width="3.2"/>
         <circle cx="37" cy="31" r="11.5" fill="none" stroke="${INK}" stroke-width="1.2"/>
         <path d="M30 25 C 32 22.5, 35 21.5, 38 21.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`
      : "";
    return `
    <svg class="ff ff-${mood} ${cls}" viewBox="0 -8 72 80" width="${Math.round((size * 72) / 80)}" height="${size}" aria-hidden="true">
      ${coat}
      <g>
        <path d="M10 34 C 11 22, 18 12, 28 10 C 37 12, 46 18, 52 26 C 57 33, 59 40, 56 45 C 50 51, 36 53, 24 52 C 16 51, 11 47, 10 40 Z" fill="${skin}"/>
        <path d="M11 43 C 24 49, 44 49, 56 44 C 50 51, 36 53, 24 52 C 16 51, 12 48, 11 43 Z" fill="${dark}"/>
        <path d="M15 22 C 18 16, 22 13, 27 12 C 24 16, 20 20, 15 22 Z" fill="${light}"/>
      </g>
      <g fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 34 C 11 22, 18 12, 28 10 C 37 12, 46 18, 52 26 C 57 33, 59 40, 56 45" stroke-width="2.6"/>
        <path d="M56 45 C 50 51, 36 53, 24 52 C 16 51, 11 47, 10 40 L 10 34" stroke-width="3.4"/>
        <path d="M14 26 C 18 18, 23 13, 28 11" stroke-width="1.8"/>
        ${mouth}
        <circle cx="52" cy="33.5" r="0.6" stroke-width="2.4"/>
      </g>
      ${eye}
      ${extras}
      ${cap}
      ${hat}
      ${glass}
    </svg>`;
  }
  // which outfit a Daily Case score earns
  const outfitFor = (score) => (score >= 7 ? "full" : score === 6 ? "fedora" : score === 5 ? "glass" : score === 4 ? "cap" : "");

  window.FibAvatars = { avatar, shade, fibFace, outfitFor };
})();
