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

  window.FibAvatars = { avatar, shade };
})();
