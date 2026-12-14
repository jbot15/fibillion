// Fibillion client: phones play, /tv shows the big screen.
(() => {
  const app = document.getElementById("app");
  const toastEl = document.getElementById("toast");
  const TV = location.pathname.replace(/\/+$/, "").toLowerCase() === "/tv";
  if (TV) document.body.classList.add("tv");
  const { avatar, fibFace, outfitFor } = window.FibAvatars;

  let ws = null;
  let S = null; // latest state from server
  let endAt = 0; // local timestamp when the phase timer ends
  let phaseT0 = 0; // local timestamp when the current phase started (synced from server)
  let draft = ""; // lie being typed
  let rounds = 6;
  let joinCode = (location.pathname.slice(1).match(/^[A-Za-z]{4}$/) || [""])[0].toUpperCase();
  let pendingName = localStorage.getItem("fib_name") || "";
  let revealTimer = null;
  let lastStampKey = ""; // which stamp we last played a sound for
  let lastTick = -1;
  let editingPack = false; // host is writing a custom pack
  let packDraft = null; // [{ p, answers }] while editing
  let sentSavedPackFor = ""; // room code we already loaded the host's saved pack into
  let sweptKey = ""; // TV spotlight sweep already played for this round
  let confettiKey = ""; // shreds already thrown for this game/case
  const D = { view: null, n: 0, qs: null, prog: null, showing: null, archive: false, global: null, tutHome: false }; // Daily Case state

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel) => app.querySelector(sel);
  const player = (id) => S && S.players.find((p) => p.id === id);
  const me = () => (S && S.me ? player(S.me) : null);

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  function saveSession(code, pid) { localStorage.setItem("fib_session", JSON.stringify({ code, pid })); }
  function loadSession() { try { return JSON.parse(localStorage.getItem("fib_session")); } catch { return null; } }
  function clearSession() { localStorage.removeItem("fib_session"); }

  // ---------- sound (all synthesized, no files) ----------
  const sfx = (() => {
    let ctx = null;
    let muted = localStorage.getItem("fib_mute") === "1";
    function ac() {
      if (!ctx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        ctx = new C();
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    document.addEventListener("pointerdown", () => ac());
    document.addEventListener("keydown", () => ac());
    function noise(c, dur) {
      const b = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = c.createBufferSource();
      s.buffer = b;
      return s;
    }
    function tone(c, type, f0, f1, t, dur, vol) {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    }
    const play = (fn) => () => {
      if (muted) return;
      const c = ac();
      if (!c) return;
      fn(c, c.currentTime);
    };
    return {
      // typewriter key
      click: play((c, t) => {
        const n = noise(c, 0.03);
        const f = c.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = 2600 + Math.random() * 900;
        const g = c.createGain();
        g.gain.setValueAtTime(0.35, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
        n.connect(f).connect(g).connect(c.destination);
        n.start(t);
      }),
      // rubber stamp hitting paper
      thud: play((c, t) => {
        tone(c, "sine", 150, 45, t, 0.22, 0.9);
        const n = noise(c, 0.09);
        const f = c.createBiquadFilter();
        f.type = "lowpass";
        f.frequency.value = 900;
        const g = c.createGain();
        g.gain.setValueAtTime(0.5, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        n.connect(f).connect(g).connect(c.destination);
        n.start(t);
      }),
      // you got fooled
      buzz: play((c, t) => {
        tone(c, "sawtooth", 116, 92, t + 0.08, 0.5, 0.16);
        tone(c, "sawtooth", 110, 87, t + 0.08, 0.5, 0.16);
      }),
      // the truth
      ding: play((c, t) => {
        tone(c, "sine", 1318, 1318, t + 0.06, 1.3, 0.28);
        tone(c, "sine", 1976, 1976, t + 0.06, 0.9, 0.12);
      }),
      tick: play((c, t) => tone(c, "square", 1250, 1250, t, 0.04, 0.05)),
      // typewriter: a soft key clack while a prompt types itself out
      key: play((c, t) => {
        const n = noise(c, 0.022);
        const f = c.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = 1800 + Math.random() * 1400;
        f.Q.value = 1.4;
        const g = c.createGain();
        g.gain.setValueAtTime(0.16, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.022);
        n.connect(f).connect(g).connect(c.destination);
        n.start(t);
        tone(c, "square", 140 + Math.random() * 40, 90, t, 0.02, 0.025);
      }),
      // the little bell at the end of the line
      bell: play((c, t) => {
        tone(c, "sine", 2637, 2637, t, 0.5, 0.07);
        tone(c, "sine", 3951, 3951, t, 0.25, 0.03);
      }),
      // paper shreds flying
      shred: play((c, t) => {
        const n = noise(c, 0.5);
        const f = c.createBiquadFilter();
        f.type = "highpass";
        f.frequency.value = 2500;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.18, t + 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
        n.connect(f).connect(g).connect(c.destination);
        n.start(t);
      }),
      // soft button click
      press: play((c, t) => {
        const n = noise(c, 0.025);
        const f = c.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = 1700;
        const g = c.createGain();
        g.gain.setValueAtTime(0.28, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.025);
        n.connect(f).connect(g).connect(c.destination);
        n.start(t);
        tone(c, "sine", 420, 300, t, 0.05, 0.12);
      }),
      // Fibby's slurp + gulp
      enter: play((c, t) => {
        // slurp: falling tone with a wobble
        const t2 = t;
        const o2 = c.createOscillator();
        const g2 = c.createGain();
        const lfo = c.createOscillator();
        const lfoGain = c.createGain();
        o2.type = "triangle";
        o2.frequency.setValueAtTime(1500, t2);
        o2.frequency.exponentialRampToValueAtTime(240, t2 + 0.2);
        lfo.frequency.value = 32;
        lfoGain.gain.value = 90;
        lfo.connect(lfoGain).connect(o2.frequency);
        g2.gain.setValueAtTime(0.0001, t2);
        g2.gain.exponentialRampToValueAtTime(0.32, t2 + 0.02);
        g2.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.22);
        o2.connect(g2).connect(c.destination);
        o2.start(t2);
        lfo.start(t2);
        o2.stop(t2 + 0.24);
        lfo.stop(t2 + 0.24);

        // gulp (soft attack so it doesn't click)
        const t3 = t + 0.26;
        const o3 = c.createOscillator();
        const g3 = c.createGain();
        o3.type = "sine";
        o3.frequency.setValueAtTime(200, t3);
        o3.frequency.exponentialRampToValueAtTime(85, t3 + 0.12);
        g3.gain.setValueAtTime(0.0001, t3);
        g3.gain.exponentialRampToValueAtTime(0.55, t3 + 0.012);
        g3.gain.exponentialRampToValueAtTime(0.0001, t3 + 0.13);
        o3.connect(g3).connect(c.destination);
        o3.start(t3);
        o3.stop(t3 + 0.15);
      }),
      pop: play((c, t) => tone(c, "sine", 520, 980, t, 0.09, 0.2)),
      fanfare: play((c, t) => {
        [523, 659, 784, 1046].forEach((f, i) => tone(c, "triangle", f, f, t + i * 0.13, 0.32, 0.22));
        tone(c, "triangle", 1046, 1046, t + 0.55, 0.9, 0.2);
        tone(c, "triangle", 784, 784, t + 0.55, 0.9, 0.12);
      }),
      get muted() { return muted; },
      toggle() {
        muted = !muted;
        localStorage.setItem("fib_mute", muted ? "1" : "0");
        if (!muted) this.pop();
      },
    };
  })();

  // Fibby the chameleon: hand-inked look with boiling lines and off-register color.
  // Blinks, glances around, and cycles colors while it is lying.
  // ---- typewriter: a prompt types itself out the first time it's shown ----
  const TYPE_MS = 34;
  const typed = { key: "", text: "", t0: 0, n: 0, raf: 0 };
  function typeIn(key, text) {
    if (typed.key !== key) {
      typed.key = key;
      typed.text = text;
      typed.t0 = performance.now();
      typed.n = 0;
      cancelAnimationFrame(typed.raf);
      typed.raf = requestAnimationFrame(typeLoop);
    }
    const n = Math.min(text.length, Math.floor((performance.now() - typed.t0) / TYPE_MS));
    return `<span class="tw">${esc(text.slice(0, n))}</span><span class="tw-rest" aria-hidden="true">${esc(text.slice(n))}</span>`;
  }
  function typeLoop() {
    const { text } = typed;
    const n = Math.min(text.length, Math.floor((performance.now() - typed.t0) / TYPE_MS));
    if (n > typed.n) {
      // one clack for every couple of letters (not for spaces)
      const added = text.slice(typed.n, n);
      if (/\S/.test(added) && (n % 2 === 0 || n === text.length)) sfx.key();
      typed.n = n;
      const tw = app.querySelector(".tw");
      const rest = app.querySelector(".tw-rest");
      if (tw && rest) {
        tw.textContent = text.slice(0, n);
        rest.textContent = text.slice(n);
      }
      if (n === text.length) setTimeout(sfx.bell, 60);
    }
    if (n < text.length) typed.raf = requestAnimationFrame(typeLoop);
  }

  // ---- shredded-paper confetti ----
  function shreds() {
    const box = document.createElement("div");
    box.className = "shreds";
    const colors = ["#fbf6e8", "#fffdf6", "#f4ecd6", "#e8dcc0", "#ffffff", "#c8322b"];
    let html = "";
    for (let i = 0; i < 70; i++) {
      const w = 5 + Math.random() * 5, h = 22 + Math.random() * 26;
      const lined = Math.random() < 0.5;
      html += `<i style="left:${Math.random() * 100}%;width:${w}px;height:${h}px;background:${colors[i % colors.length]};${lined ? "background-image:repeating-linear-gradient(transparent 0 5px, rgba(70,120,170,.3) 5px 6px);" : ""}--dx:${(Math.random() * 160 - 80).toFixed(0)}px;--rot:${(Math.random() * 900 - 450).toFixed(0)}deg;animation-delay:${(Math.random() * 0.9).toFixed(2)}s;animation-duration:${(2.4 + Math.random() * 1.8).toFixed(2)}s"></i>`;
    }
    box.innerHTML = html;
    document.body.appendChild(box);
    sfx.shred();
    setTimeout(() => box.remove(), 5500);
  }

  // ---- TV: a spotlight sweeps across the answers before the stamps start ----
  function sweep() {
    const el = document.createElement("div");
    el.className = "sweep";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }

  // a quick bump of the whole screen when a stamp lands
  function thump(big) {
    app.classList.remove("thump", "thump-big");
    void app.offsetWidth;
    app.classList.add(big ? "thump-big" : "thump");
  }

  function fibby(lying = false, cls = "") {
    return `
    <svg class="mascot ${lying ? "lying" : ""} ${cls}" viewBox="0 0 240 160" aria-hidden="true">
      <defs>
        <filter id="fbRough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="3" result="n">
            <animate attributeName="seed" values="3;7;11" dur="0.45s" calcMode="discrete" repeatCount="indefinite"/>
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <mask id="fbTailRing" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="160">
          <rect width="240" height="160" fill="#fff"/>
          <g fill="none" stroke="#000" stroke-linecap="round">
            <path d="M70 100 C 52 108, 30 108, 22 94" stroke-width="14"/>
            <path d="M22 94 C 13 78, 28 64, 43 71" stroke-width="10"/>
            <path d="M43 71 C 54 77, 50 92, 39 91" stroke-width="7"/>
            <path d="M39 91 C 30 90, 31 80, 38 80" stroke-width="4.6"/>
            <path d="M88 106 L 80 120 L 88 129" stroke-width="10.5"/>
            <path d="M142 104 L 150 118 L 142 128" stroke-width="10.5"/>
          </g>
          <!-- body covers the tail/leg joins -->
          <path d="M62 94 C 66 68, 90 54, 112 55 C 134 56, 150 64, 158 76 L 160 98 C 150 110, 132 116, 110 117 C 88 118, 68 112, 62 94 Z" fill="#000"/>
        </mask>
      </defs>
    
      <g filter="url(#fbRough)">
        <!-- ===== branch ===== -->
        <path d="M-4 134 C 60 127, 150 131, 244 121 L 244 129 C 150 139, 60 135, -4 142 Z" fill="#9a6a3e"/>
        <path d="M-4 138 C 60 132, 150 136, 244 126 L 244 129 C 150 139, 60 135, -4 142 Z" fill="#6e4526"/>
        <path d="M206 123 C 214 107, 230 103, 238 107 C 232 119, 218 125, 206 123 Z" fill="#86c95a"/>
    
        <!-- ===== COLOR LAYER (flat fills, printed a little off-register) ===== -->
        <g class="fb-color">
          <g fill="none" stroke-linecap="round">
            <path d="M70 100 C 52 108, 30 108, 22 94" stroke="#6cc04a" stroke-width="17"/>
            <path d="M22 94 C 13 78, 28 64, 43 71" stroke="#6cc04a" stroke-width="13"/>
            <path d="M43 71 C 54 77, 50 92, 39 91" stroke="#6cc04a" stroke-width="10"/>
            <path d="M39 91 C 30 90, 31 80, 38 80" stroke="#6cc04a" stroke-width="7"/>
            <path d="M66 104 C 50 110, 32 108, 24 98" stroke="#3f9a3a" stroke-width="5"/>
            <path d="M88 106 L 80 120 L 88 129" stroke="#3f9a3a" stroke-width="13.5"/>
          </g>
          <!-- crest -->
          <path d="M71.9 74.1 L71.9 72.1 L72.1 63.1 L80.2 64.4 L81.6 53.8 L90.1 58.9 L94.1 49.6 L100.9 55.7 L106.6 45.4 L112.0 55.0 L118.9 47.6 L122.5 56.1 L130.0 48.4 L131.9 58.2 L139.4 53.3 L140.2 61.4 L140.2 67.4 L71.9 78.1 Z" fill="#f2c14e"/>
          <!-- body -->
          <path d="M62 94 C 66 68, 90 54, 112 55 C 134 56, 150 64, 158 76 L 160 98 C 150 110, 132 116, 110 117 C 88 118, 68 112, 62 94 Z" fill="#6cc04a"/>
          <!-- cel shadow -->
          <path d="M64 98 C 80 106, 120 108, 160 92 L 160 98 C 150 110, 132 116, 110 117 C 88 118, 70 112, 64 98 Z" fill="#3f9a3a"/>
          <path d="M78 104 C 100 110, 130 108, 150 100 C 140 108, 124 112, 108 112 C 94 112, 84 109, 78 104 Z" fill="#d8ef9a"/>
          <!-- a few markings -->
          <path d="M92 68 C 96 64, 101 66, 99 71 C 95 74, 90 72, 92 68 Z M118 64 C 123 61, 128 64, 125 69 C 121 72, 116 69, 118 64 Z M136 72 C 140 70, 143 73, 141 76 C 138 78, 134 76, 136 72 Z" fill="#3f9a3a"/>
          <!-- front leg -->
          <path d="M142 104 L 150 118 L 142 128" fill="none" stroke="#6cc04a" stroke-width="13.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- head -->
          <path d="M148 74 C 150 58, 160 44, 174 40 C 186 44, 198 52, 208 62 C 216 71, 222 82, 218 90 C 210 99, 190 102, 172 101 C 160 100, 151 96, 148 88 Z" fill="#6cc04a"/>
          <path d="M150 88 C 168 96, 198 96, 218 88 C 210 99, 190 102, 172 101 C 160 100, 152 96, 150 88 Z" fill="#3f9a3a"/>
          <path d="M158 60 C 164 50, 170 46, 176 44 C 172 50, 166 56, 158 60 Z" fill="#a8e07a"/>
          <!-- eye -->
          <circle cx="186" cy="70" r="14" fill="#6cc04a"/>
          <!-- feet -->
          <path d="M88 126 C 82 124, 77 128, 79 134 C 83 136, 88 133, 90 130 Z M88 126 C 94 123, 99 127, 98 133 C 94 136, 89 133, 88 130 Z" fill="#3f9a3a"/>
          <path d="M142 125 C 136 123, 131 127, 133 133 C 137 135, 142 132, 144 129 Z M142 125 C 148 122, 153 126, 152 132 C 148 135, 143 132, 142 129 Z" fill="#6cc04a"/>
          <!-- blush -->
          <path d="M190 91 C 194 88, 202 89, 203 92 C 200 95, 193 95, 190 91 Z" fill="#f28da0"/>
        </g>
    
        <!-- ===== INK LAYER ===== -->
        <g fill="none" stroke="#1f1b16" stroke-linecap="round" stroke-linejoin="round">
          <!-- branch -->
          <path d="M-4 134 C 60 127, 150 131, 244 121" stroke-width="3"/>
          <path d="M-4 142 C 60 135, 150 139, 244 129" stroke-width="3.4"/>
          <path d="M30 136 l10 -1 M120 134 l14 -1 M180 130 l8 0" stroke-width="1.6"/>
          <path d="M206 123 C 214 107, 230 103, 238 107 C 232 119, 218 125, 206 123 Z" stroke-width="2.4"/>
          <path d="M209 121 C 218 115, 226 111, 234 109" stroke-width="1.4"/>
    
          <!-- tail + legs outline (ring masked out of thick strokes) -->
          <g mask="url(#fbTailRing)" stroke-width="1">
            <g stroke-width="19.5">
              <path d="M70 100 C 52 108, 30 108, 22 94" />
            </g>
            <path d="M22 94 C 13 78, 28 64, 43 71" stroke-width="15.5"/>
            <path d="M43 71 C 54 77, 50 92, 39 91" stroke-width="12.5"/>
            <path d="M39 91 C 30 90, 31 80, 38 80" stroke-width="10"/>
            <path d="M88 106 L 80 120 L 88 129" stroke-width="16"/>
            <path d="M142 104 L 150 118 L 142 128" stroke-width="16"/>
          </g>
    
          <!-- crest -->
          <path d="M71.9 74.1 L71.9 72.1 L72.1 63.1 L80.2 64.4 L81.6 53.8 L90.1 58.9 L94.1 49.6 L100.9 55.7 L106.6 45.4 L112.0 55.0 L118.9 47.6 L122.5 56.1 L130.0 48.4 L131.9 58.2 L139.4 53.3 L140.2 61.4 " stroke-width="2.4"/>
          <!-- body: thicker on the bottom like a brush line -->
          <path d="M62 94 C 66 68, 90 54, 112 55 C 130 56, 142 60, 149 67" stroke-width="2.8"/>
          <path d="M153 104 C 140 112, 126 116, 110 117 C 88 118, 68 112, 62 94" stroke-width="4"/>
          <!-- pen hatching on the belly shadow -->
          <path d="M84 110 l4 -5 M92 112 l4 -5 M100 113 l4 -5 M108 113 l4 -5 M116 113 l4 -5 M124 112 l4 -5" stroke-width="1.3"/>
          <!-- a couple of skin wrinkles -->
          <path d="M143 78 c -3 6 -3 12 0 17 M137 81 c -2 5 -2 9 0 12" stroke-width="1.6"/>
    
          <!-- head -->
          <path d="M148 74 C 150 58, 160 44, 174 40 C 186 44, 198 52, 208 62 C 216 71, 222 82, 218 90" stroke-width="2.8"/>
          <path d="M218 90 C 210 99, 190 102, 172 101 C 160 100, 151 96, 148 88" stroke-width="4"/>
          <path d="M156 64 C 162 52, 168 46, 176 42" stroke-width="2"/>
          <path d="M219 87 C 208 92, 192 91, 180 85" stroke-width="2.6"/>
          <path d="M182 82 C 178 84, 178 88, 181 90" stroke-width="2"/>
          <circle cx="212" cy="76" r="0.8" stroke-width="2.6"/>
    
          <!-- feet -->
          <path d="M88 126 C 82 124, 77 128, 79 134 C 83 136, 88 133, 90 130 M88 126 C 94 123, 99 127, 98 133 C 94 136, 89 133, 88 130" stroke-width="2.4"/>
          <path d="M142 125 C 136 123, 131 127, 133 133 C 137 135, 142 132, 144 129 M142 125 C 148 122, 153 126, 152 132 C 148 135, 143 132, 142 129" stroke-width="2.4"/>
        </g>
    
        <!-- eye (on top) -->
        <g class="fb-eye" stroke="#1f1b16" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="186" cy="70" r="14" fill="none" stroke-width="3"/>
          <path d="M176 77 C 180 82, 190 83, 196 79" fill="none" stroke-width="1.5"/>
          <g class="fb-pupil">
            <circle cx="189" cy="70" r="6" fill="#fffdf5" stroke-width="2"/>
            <circle cx="190.5" cy="70.5" r="3" fill="#1f1b16" stroke="none"/>
          </g>
          <!-- heavy lid -->
          <path d="M172.4 66 C 176 58, 196 56, 200 66 C 192 64, 180 64, 172.4 66 Z" fill="#6cc04a" stroke-width="2.6" class="fb-tint"/>
          <circle class="fb-blink fb-tint" cx="186" cy="70" r="13" fill="#6cc04a" stroke-width="2.6"/>
        </g>
      </g>
    </svg>`;
  }

  // ---------- polygraph strip (gets jumpier as the pressure rises) ----------
  const poly = (() => {
    const canvas = document.querySelector("#poly canvas");
    const ctx = canvas.getContext("2d");
    let pts = [];
    let spike = 0;
    let t = 0;
    function size() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function nerves() {
      let n = 0.12;
      if (S && (S.phase === "write" || S.phase === "vote")) {
        n = 0.32;
        const left = endAt ? (endAt - Date.now()) / 1000 : 99;
        if (left < 10) n += (10 - Math.max(0, left)) * 0.06;
      }
      return Math.min(1, n + spike);
    }
    function frame() {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      t++;
      const n = nerves();
      const step = 2;
      const y =
        Math.sin(t * 0.09) * 4 * (0.4 + n) +
        (Math.random() - 0.5) * 26 * n * n +
        (Math.random() < n * 0.05 ? (Math.random() - 0.5) * 44 * n : 0);
      pts.push(y);
      const max = Math.ceil(w / step) + 2;
      if (pts.length > max) pts = pts.slice(-max);
      spike *= 0.97;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(70,120,170,0.22)";
      ctx.lineWidth = 1;
      const off = (t * step) % 16;
      for (let x = 16 - off; x < w; x += 16) { ctx.beginPath(); ctx.moveTo(x, 14); ctx.lineTo(x, h); ctx.stroke(); }
      ctx.strokeStyle = "#c8322b";
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.beginPath();
      const mid = h / 2 + 7;
      const startX = w - (pts.length - 1) * step;
      pts.forEach((p, i) => {
        const yy = Math.max(15, Math.min(h - 3, mid + p));
        i ? ctx.lineTo(startX + i * step, yy) : ctx.moveTo(startX, yy);
      });
      ctx.stroke();
      requestAnimationFrame(frame);
    }
    window.addEventListener("resize", size);
    size();
    requestAnimationFrame(frame);
    return { jolt: (v = 0.8) => (spike = Math.max(spike, v)) };
  })();

  // ---------- Daily Case: 7 prompts, 4 real answers + 1 fake each. Find the fake. ----------
  // Everyone gets the same case on the same day (local date). Runs fully in the browser.
  const DAILY_EPOCH = new Date(2026, 11, 13); // Case #1
  const PER_DAY = 7;
  const RANK_FOR = (s) =>
    s === 7 ? "Human Lie Detector" : s === 6 ? "Senior Detective" : s === 5 ? "Sharp Detective" : s === 4 ? "Rookie Cop" : s >= 2 ? "Easily Fooled" : "Fooled Again";

  function caseNumber(d = new Date()) {
    const day = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((day - DAILY_EPOCH) / 86400000) + 1;
  }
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

  let bank = null;
  let bankLoading = null;
  // Fetch the prompt bank, retrying while a sleeping server wakes up.
  function loadBank() {
    if (bank) return Promise.resolve(bank);
    if (bankLoading) return bankLoading;
    bankLoading = (async () => {
      for (let i = 0; i < 8; i++) {
        try {
          const r = await fetch("/daily-bank.json", { cache: "no-cache" });
          if (r.ok) {
            bank = await r.json();
            return bank;
          }
        } catch {}
        await new Promise((res) => setTimeout(res, Math.min(6000, 1200 * (i + 1))));
      }
      throw new Error("bank");
    })().finally(() => (bankLoading = null));
    return bankLoading;
  }

  // Difficulty curve: how many WELL-KNOWN real answers each question shows (the rest are deep cuts).
  // Early questions are warm-ups you can narrow down; the last ones are mostly deep cuts.
  const KNOWN_PER_Q = [3, 3, 2, 2, 2, 1, 1];
  const normKey = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

  function buildCase(n) {
    const perCycle = Math.floor(bank.length / PER_DAY);
    const k = (((n - 1) % perCycle) + perCycle) % perCycle;
    const cycle = Math.floor((n - 1) / perCycle);
    const order = seededShuffle(bank.map((_, i) => i), rngFrom(7919 + cycle * 104729));
    return order.slice(k * PER_DAY, k * PER_DAY + PER_DAY).map((bi, j) => {
      const q = bank[bi];
      const facts = q.facts || {};
      const rnd = rngFrom(n * 1000 + j * 37 + 11);
      const fake = q.fakes[Math.floor(rnd() * q.fakes.length)];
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
      const wantKnown = Math.min(KNOWN_PER_Q[j] ?? 2, (q.easy || []).length);
      take(q.easy || [], wantKnown);
      take(q.real.filter((t) => facts[t]), picked.length + 1); // one deep cut that comes with a "wait, that's real?!" fact
      take(q.real, 4);
      if (picked.length < 4) take(q.easy || [], 4); // safety: always 4 real answers
      const options = seededShuffle([...picked.map((t) => ({ t, fake: false, f: facts[t] || null })), { t: fake, fake: true }], rnd);
      return { p: q.p, cat: q.cat, options };
    });
  }
  // fingerprint of a case, so saved picks are thrown out if the prompt list ever changes
  function caseSig(qs) {
    let h = 5381;
    for (const ch of qs.map((q) => q.p + "|" + q.options.map((o) => o.t).join("/")).join("#")) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0;
    return h.toString(36);
  }

  // ---- saved progress: one entry per case number ----
  function allCases() {
    try {
      const m = JSON.parse(localStorage.getItem("fib_cases"));
      if (m && typeof m === "object") return m;
    } catch {}
    return {};
  }
  localStorage.removeItem("fib_daily"); // old single-case format (from before the prompt list grew)
  function loadProgress(n, sig) {
    const p = allCases()[n];
    if (p && p.sig && (!sig || p.sig === sig)) return { n, sig: p.sig, picks: p.picks || [], score: p.score, sent: !!p.sent };
    return { n, sig, picks: [] };
  }
  function saveProgress(p) {
    const m = allCases();
    m[p.n] = { sig: p.sig, picks: p.picks, score: p.score, sent: !!p.sent };
    localStorage.setItem("fib_cases", JSON.stringify(m));
  }
  function loadStats() {
    try {
      const s = JSON.parse(localStorage.getItem("fib_stats"));
      if (s && Array.isArray(s.dist)) return s;
    } catch {}
    return { played: 0, streak: 0, best: 0, last: 0, dist: [0, 0, 0, 0, 0, 0, 0, 0] };
  }
  // only today's case counts toward your record and streak; past cases are just for fun
  function recordResult(n, score) {
    const st = loadStats();
    if (n !== caseNumber() || st.last >= n) return st;
    st.played++;
    st.streak = st.last === n - 1 ? st.streak + 1 : 1;
    st.best = Math.max(st.best, st.streak);
    st.last = n;
    st.dist[score] = (st.dist[score] || 0) + 1;
    localStorage.setItem("fib_stats", JSON.stringify(st));
    return st;
  }
  const currentStreak = (st, n) => (st.last >= n - 1 ? st.streak : 0);
  const caseScore = (qs, picks) => picks.reduce((s, pick, i) => s + (qs[i] && qs[i].options[pick] && qs[i].options[pick].fake ? 1 : 0), 0);

  // ---- everyone's results (anonymous) ----
  function clientId() {
    let id = localStorage.getItem("fib_cid");
    if (!id || !/^[a-z0-9]{8,40}$/.test(id)) {
      id = Array.from({ length: 20 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]).join("");
      localStorage.setItem("fib_cid", id);
    }
    return id;
  }
  async function fetchGlobal(n) {
    try {
      const r = await fetch("/api/daily/" + n, { cache: "no-cache" });
      if (!r.ok) return;
      const g = await r.json();
      if (D.n === n) { D.global = g; if (D.view && !S) render(); }
    } catch {}
  }
  async function submitResult() {
    const p = D.prog;
    if (p.sent || p.picks.length < PER_DAY) return;
    try {
      const r = await fetch("/api/daily", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ n: p.n, client: clientId(), picks: p.picks, score: p.score }),
      });
      const j = await r.json();
      if (j && j.ok) {
        p.sent = true;
        saveProgress(p);
        if (D.n === p.n) { D.global = j.stats; if (D.view && !S) render(); }
      }
    } catch {}
  }
  const MIN_CROWD = 3; // don't show percentages until a few people have played
  function caughtPct(i) {
    const g = D.global;
    if (!g || g.players < MIN_CROWD || !g.perQ || !g.perQ[i]) return null;
    const row = g.perQ[i];
    const total = row.reduce((a, b) => a + b, 0);
    const fk = D.qs[i].options.findIndex((o) => o.fake);
    return total ? Math.round((row[fk] / total) * 100) : null;
  }
  function beatPct(score) {
    const g = D.global;
    if (!g || g.players < MIN_CROWD) return null;
    const lower = g.dist.slice(0, score).reduce((a, b) => a + b, 0);
    return Math.round((lower / g.players) * 100);
  }

  async function openDaily(n = caseNumber()) {
    const busy = !bank && setTimeout(() => wake.show("Opening the case files…"), 700);
    try {
      await loadBank();
    } catch {
      return toast("Couldn't load the case. Check your connection and try again.");
    } finally {
      clearTimeout(busy);
      wake.hide();
    }
    if (n < 1 || n > caseNumber()) n = caseNumber();
    D.n = n;
    D.archive = n !== caseNumber();
    D.qs = buildCase(n);
    D.prog = loadProgress(n, caseSig(D.qs));
    D.global = null;
    D.showing = null;
    const done = D.prog.picks.length >= PER_DAY;
    D.view = done ? "results" : !D.archive && !D.prog.picks.length && !localStorage.getItem("fib_seen_tut") ? "tut" : "play";
    if (done && !D.prog.sent) submitResult();
    fetchGlobal(n);
    sfx.enter();
    render();
    window.scrollTo(0, 0);
  }

  function squares(qs, picks, current) {
    return qs
      .map((q, i) => {
        if (i < picks.length) return `<span class="sq ${q.options[picks[i]].fake ? "hit" : "miss"}"></span>`;
        return `<span class="sq ${i === current ? "cur" : ""}"></span>`;
      })
      .join("");
  }

  function dailyTopbar() {
    return `
      <div class="topbar">
        <button class="ghost back" id="home">← Home</button>
        <div class="pill">${D.archive ? "PAST " : ""}CASE #${D.n}</div>
        ${muteBtn()}
      </div>`;
  }

  // first-time walkthrough (also reachable from "How it works")
  function renderDailyTut() {
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="home">← Home</button>
        <div class="pill">HOW IT WORKS</div>
        ${muteBtn()}
      </div>
      <div class="card tut tilt-l">
        <div class="tape"></div>
        <div class="tstep"><span class="tn">1</span><div><b>Every prompt has five answers.</b><br>Like <i>"Name a pasta shape."</i></div></div>
        <div class="tstep"><span class="tn">2</span><div><b>Four of them are real.</b><br>Some are famous. Some are so weird you won't believe they're real.</div></div>
        <div class="tstep"><span class="tn">3</span><div><b>One is a lie.</b> Tap the one you think is fake.</div></div>
        <div class="tdemo">
          <div class="option revealed isreal"><span class="num">A.</span>Radiatori<span class="dstamp real">REAL</span></div>
          <div class="option revealed isfake"><span class="num">B.</span>Brindelli<span class="dstamp fake">FAKE</span></div>
          <div class="option revealed isreal"><span class="num">C.</span>Strozzapreti<span class="dstamp real">REAL</span></div>
        </div>
        <p class="muted">7 prompts a day, the same for everyone. Then share your score.</p>
      </div>
      <button id="tutgo">${D.prog && D.prog.picks.length < PER_DAY ? "Got it. Open the case" : "Got it"}</button>`;
    $("#tutgo").onclick = () => {
      localStorage.setItem("fib_seen_tut", "1");
      if (D.tutHome || !D.qs) { D.tutHome = false; return goHome(); }
      D.view = D.prog.picks.length >= PER_DAY ? "results" : "play";
      render();
      window.scrollTo(0, 0);
    };
  }

  function factBox(q, pick) {
    // the answer you wrongly called fake gets the fact first; otherwise any real answer with one
    const mine = q.options[pick];
    const o = mine && !mine.fake && mine.f ? mine : q.options.find((x) => !x.fake && x.f);
    if (!o) return "";
    return `<div class="fact fadein"><div class="fh">Wait, that's REAL?!</div><b>${esc(o.t)}:</b> ${esc(o.f)}</div>`;
  }

  function renderDailyPlay() {
    const picks = D.prog.picks;
    const i = D.showing !== null ? D.showing : picks.length;
    const q = D.qs[i];
    const answered = D.showing !== null;
    const pick = answered ? picks[i] : null;
    const gotIt = answered && q.options[pick].fake;
    const pct = answered ? caughtPct(i) : null;
    app.innerHTML = `
      ${dailyTopbar()}
      <div class="sqrow">${squares(D.qs, picks, i)}</div>
      <div class="card">
        <div class="catlabel">${esc(q.cat)} · ${i + 1} of ${PER_DAY}</div>
        <div class="prompt">${typeIn(`d${D.n}-${i}`, q.p)}</div>
        ${
          answered
            ? `<div class="reactrow">
                 ${fibFace({ mood: gotIt ? "happy" : "fooled", size: 66, cls: Date.now() - D.answeredAt < 700 ? (gotIt ? "pop" : "wobble") : "" })}
                 <div>
                   <div class="result-banner ${gotIt ? "good" : "bad"}">${gotIt ? "Caught the fake!" : "Fooled! That one's real."}</div>
                   ${pct !== null ? `<div class="gpct">${pct}% of detectives caught this fake</div>` : ""}
                 </div>
               </div>`
            : `<p class="instruct">Four of these are <b>real</b>. One is <b>fake</b>. Find the fake.</p>`
        }
      </div>
      <div class="stack">
        ${q.options
          .map((o, k) => {
            const cls = answered ? `revealed ${o.fake ? "isfake" : "isreal"} ${k === pick ? "mypick" : ""}` : "";
            return `<button class="option dopt ${cls}" data-k="${k}" ${answered ? "disabled" : ""}>
              <span class="num">${String.fromCharCode(65 + k)}.</span>${esc(o.t)}
              ${answered ? `<span class="dstamp ${o.fake ? "fake" : "real"} ${o.fake ? "slam" : ""}">${o.fake ? "FAKE" : "REAL"}</span>` : ""}
              ${answered && k === pick ? `<span class="tag">YOUR PICK</span>` : ""}
            </button>`;
          })
          .join("")}
      </div>
      ${answered ? factBox(q, pick) : ""}
      ${answered ? `<button id="dnext">${picks.length >= PER_DAY ? "Close the case" : "Next →"}</button>` : ""}
      ${!answered && i === 0 ? fibby(true, "sm") : ""}`;

    app.querySelectorAll(".dopt:not([disabled])").forEach(
      (b) =>
        (b.onclick = () => {
          const k = +b.dataset.k;
          D.prog.picks.push(k);
          if (D.prog.picks.length >= PER_DAY) D.prog.score = caseScore(D.qs, D.prog.picks);
          saveProgress(D.prog);
          D.showing = D.prog.picks.length - 1;
          D.answeredAt = Date.now();
          const ok = q.options[k].fake;
          sfx.thud();
          setTimeout(ok ? sfx.ding : sfx.buzz, 140);
          poly.jolt(ok ? 0.6 : 1);
          render();
          thump(!ok);
        })
    );
    if ($("#dnext"))
      $("#dnext").onclick = () => {
        D.showing = null;
        if (D.prog.picks.length >= PER_DAY) {
          recordResult(D.n, caseScore(D.qs, D.prog.picks));
          submitResult();
          D.view = "results";
          sfx.fanfare();
        }
        render();
        window.scrollTo(0, 0);
        if (D.view === "results" && caseScore(D.qs, D.prog.picks) === PER_DAY) setTimeout(shreds, 350);
      };
  }

  function shareText() {
    const score = caseScore(D.qs, D.prog.picks);
    const grid = D.qs.map((q, i) => (q.options[D.prog.picks[i]].fake ? "🟩" : "🟥")).join("");
    return `Fibillion Case #${D.n} 🦎\n${score}/${PER_DAY} · ${RANK_FOR(score)}\n${grid}\n${location.origin}`;
  }

  function copyText(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    ta.remove();
    return ok;
  }

  async function share() {
    const text = shareText();
    try {
      if (navigator.share && window.isSecureContext) {
        await navigator.share({ text });
        return;
      }
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return toast("Copied! Paste it anywhere.");
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    // fallback for plain http (like playing over Wi-Fi)
    toast(copyText(text) ? "Copied! Paste it anywhere." : "Couldn't copy. Long-press the result to copy it.");
  }

  // ---- share image: a 1080x1350 case-file card for stories ----
  async function shareCard() {
    const score = caseScore(D.qs, D.prog.picks);
    const W = 1080, H = 1350;
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d");
    try { await Promise.all([document.fonts.load('80px "Special Elite"'), document.fonts.load('40px "Courier Prime"'), document.fonts.load('bold 40px "Courier Prime"')]); } catch {}
    const TYPE = '"Special Elite", "Courier New", monospace';
    const BODY = '"Courier Prime", "Courier New", monospace';
    // paper + graph lines
    g.fillStyle = "#f4ecd6";
    g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(70,120,170,0.16)";
    g.lineWidth = 2;
    for (let x = 0; x <= W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // the case file card
    g.save();
    g.translate(W / 2, 700);
    g.rotate(-0.012);
    g.fillStyle = "rgba(0,0,0,0.12)";
    g.fillRect(-430 + 10, -520 + 12, 860, 1040);
    g.fillStyle = "#fbf6e8";
    g.fillRect(-430, -520, 860, 1040);
    g.strokeStyle = "#1f1b16";
    g.lineWidth = 5;
    g.strokeRect(-430, -520, 860, 1040);
    g.fillStyle = "rgba(230,215,160,0.85)"; // tape
    g.save(); g.rotate(0.05); g.fillRect(-110, -548, 220, 56); g.restore();
    g.textAlign = "center";
    g.fillStyle = "#1f1b16";
    g.font = `92px ${TYPE}`;
    g.textAlign = "left";
    const wFib = g.measureText("FIB").width, wIll = g.measureText("ILLION").width;
    g.fillText("FIB", -(wFib + wIll) / 2, -380);
    g.fillStyle = "#c8322b";
    g.fillText("ILLION", -(wFib + wIll) / 2 + wFib, -380);
    g.textAlign = "center";
    g.fillStyle = "#5d5446";
    g.font = `36px ${TYPE}`;
    g.fillText(`DAILY CASE #${D.n}`, 0, -300);
    // Fibby
    try {
      const svg = fibFace({ mood: score >= 4 ? "happy" : "fooled", outfit: outfitFor(score), size: 220 }).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
      const img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
      g.drawImage(img, -100, -285, 198, 220);
    } catch {}
    g.textAlign = "left";
    g.font = `bold 230px ${BODY}`;
    const wS = g.measureText(`${score}`).width;
    g.font = `bold 110px ${BODY}`;
    const wT = g.measureText(`/${PER_DAY}`).width;
    const x0 = -(wS + wT + 8) / 2;
    g.fillStyle = "#1f1b16";
    g.font = `bold 230px ${BODY}`;
    g.fillText(`${score}`, x0, 150);
    g.fillStyle = "#5d5446";
    g.font = `bold 110px ${BODY}`;
    g.fillText(`/${PER_DAY}`, x0 + wS + 8, 150);
    g.textAlign = "center";
    // rank stamp
    g.save();
    g.translate(0, 250);
    g.rotate(-0.06);
    g.font = `58px ${TYPE}`;
    const rank = RANK_FOR(score).toUpperCase();
    const rw = g.measureText(rank).width + 60;
    g.strokeStyle = "#c8322b";
    g.lineWidth = 7;
    g.strokeRect(-rw / 2, -58, rw, 84);
    g.fillStyle = "#c8322b";
    g.fillText(rank, 0, 4);
    g.restore();
    // squares
    const sz = 84, gap = 18, total = PER_DAY * sz + (PER_DAY - 1) * gap;
    D.qs.forEach((q, i) => {
      const hit = q.options[D.prog.picks[i]].fake;
      const x = -total / 2 + i * (sz + gap);
      g.fillStyle = hit ? "#2f7d4a" : "#c8322b";
      g.fillRect(x, 340, sz, sz);
      g.strokeStyle = "#1f1b16";
      g.lineWidth = 4;
      g.strokeRect(x, 340, sz, sz);
    });
    const beat = beatPct(score);
    g.fillStyle = "#1f1b16";
    g.font = `40px ${BODY}`;
    g.fillText(beat ? `Beat ${beat}% of detectives` : "Can you spot the fake?", 0, 485);
    g.restore();
    g.textAlign = "center";
    g.fillStyle = "#1f1b16";
    g.font = `44px ${TYPE}`;
    g.fillText(location.host, W / 2, H - 70);

    const blob = await new Promise((res) => c.toBlob(res, "image/png"));
    if (!blob) return toast("Couldn't make the image.");
    const file = new File([blob], `fibillion-case-${D.n}.png`, { type: "image/png" });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text: shareText() });
        return;
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast("Image saved. Post it to your story!");
  }

  function renderDailyResults() {
    const score = caseScore(D.qs, D.prog.picks);
    const st = loadStats();
    const streak = currentStreak(st, D.n);
    const maxDist = Math.max(1, ...st.dist);
    const perfect = st.dist[7] || 0;
    const beat = beatPct(score);
    const g = D.global;
    app.innerHTML = `
      ${dailyTopbar()}
      <div class="card center tilt-l">
        <div class="tape"></div>
        <label>${D.archive ? "Past case" : "Case"} #${D.n} closed</label>
        <div class="suspect">${fibFace({ mood: score >= 4 ? "happy" : "fooled", outfit: outfitFor(score), size: 128, cls: "pop" })}</div>
        <div class="bigscore">${score}<span>/${PER_DAY}</span></div>
        <div class="rankstamp">${RANK_FOR(score)}</div>
        <div class="sqrow big">${squares(D.qs, D.prog.picks, -1)}</div>
        ${
          beat !== null && beat > 0
            ? `<p class="beat">You beat <b>${beat}%</b> of ${g.players.toLocaleString()} detectives</p>`
            : beat === 0
            ? `<p class="beat">Tough case. ${g.players.toLocaleString()} detectives have tried it so far.</p>`
            : `<p class="muted">You're one of the first detectives on this case.</p>`
        }
        <div class="sharebtns">
          <button id="share">Share result</button>
          <button id="shareimg" class="alt">Share image</button>
        </div>
        <pre class="sharepreview">${esc(shareText())}</pre>
        ${D.archive ? "" : `<p class="muted">Next case in <b id="countdown">--:--:--</b></p>`}
      </div>
      ${
        D.archive
          ? ""
          : `<div class="card">
        <h2>YOUR RECORD</h2>
        <div class="stats">
          <div><b>${st.played}</b><span>Played</span></div>
          <div><b>${streak}</b><span>Streak</span></div>
          <div><b>${st.best}</b><span>Best streak</span></div>
          <div><b>${perfect}</b><span>Perfect</span></div>
        </div>
        <div class="dist">
          ${st.dist
            .map((v, s) => `<div class="drow ${s === score ? "me" : ""}"><span>${s}</span><div class="bar" style="width:${Math.max(6, (v / maxDist) * 100)}%">${v}</div></div>`)
            .join("")}
        </div>
      </div>`
      }
      <div class="card boardcard">
        <h2>EVIDENCE BOARD</h2>
        <div class="cork" id="cork">
          <svg class="string" id="string" aria-hidden="true"></svg>
          ${D.qs
            .map((q, i) => {
              const fake = q.options.find((o) => o.fake);
              const ok = q.options[D.prog.picks[i]].fake;
              const pct = caughtPct(i);
              const tilt = [-3, 2.2, -1.4, 2.8, -2.4, 1.6, -1][i];
              return `<div class="note ${ok ? "hit" : "miss"}" style="--r:${tilt}deg">
                <i class="pin"></i>
                <div class="nh"><span class="nn">#${i + 1}</span><span class="nmark">${ok ? "✓" : "✗"}</span></div>
                <div class="nq">${esc(q.p)}</div>
                <div class="nf">Fake: <b>${esc(fake.t)}</b></div>
                ${pct !== null ? `<div class="np">${pct}% caught it</div>` : ""}
              </div>`;
            })
            .join("")}
        </div>
      </div>
      <button class="alt" id="past">${D.archive ? "More past cases" : "Play past cases"}</button>
      <button class="alt" id="friends">Play with friends</button>`;
    $("#share").onclick = share;
    $("#shareimg").onclick = shareCard;
    $("#friends").onclick = goHome;
    $("#past").onclick = openArchive;
    tick();
    drawString();
  }

  // red string between the pins on the evidence board
  function drawString() {
    const cork = $("#cork"), svg = $("#string");
    if (!cork || !svg) return;
    const box = cork.getBoundingClientRect();
    const pts = [...cork.querySelectorAll(".pin")].map((p) => {
      const r = p.getBoundingClientRect();
      return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
    });
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    let d = "";
    pts.forEach(([x, y], i) => {
      if (!i) return void (d += `M${x} ${y}`);
      const [px, py] = pts[i - 1];
      d += ` Q${(px + x) / 2} ${Math.max(py, y) + (Math.abs(py - y) < 20 ? 26 : 10)} ${x} ${y}`;
    });
    svg.innerHTML = `<path d="${d}" fill="none" stroke="#b3261e" stroke-width="3" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e05a50" stroke-width="0.8" stroke-dasharray="2 5"/>`;
  }
  window.addEventListener("resize", () => { if (D.view === "results") drawString(); });

  // ---- past cases ----
  async function openArchive() {
    const busy = !bank && setTimeout(() => wake.show("Opening the case files…"), 700);
    try {
      await loadBank();
    } catch {
      return toast("Couldn't load the case files. Try again in a moment.");
    } finally {
      clearTimeout(busy);
      wake.hide();
    }
    D.view = "archive";
    D.n = 0;
    render();
    window.scrollTo(0, 0);
  }
  function renderArchive() {
    const today = caseNumber();
    const saved = allCases();
    const rows = [];
    for (let n = today - 1; n >= 1; n--) {
      const qs = buildCase(n);
      const p = saved[n] && saved[n].sig === caseSig(qs) ? saved[n] : null;
      const done = p && p.picks && p.picks.length >= PER_DAY;
      const day = new Date(DAILY_EPOCH.getFullYear(), DAILY_EPOCH.getMonth(), DAILY_EPOCH.getDate() + n - 1);
      rows.push(`<button class="arow ${done ? "done" : ""}" data-n="${n}">
        <span class="an">#${n}</span>
        <span class="ad">${day.toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
        <span class="as">${done ? `${p.score ?? caseScore(qs, p.picks)}/${PER_DAY}` : p && p.picks.length ? `${p.picks.length}/${PER_DAY} done` : "Unsolved"}</span>
      </button>`);
    }
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="home">← Home</button>
        <div class="pill">PAST CASES</div>
        ${muteBtn()}
      </div>
      <div class="card">
        <h2>CASE FILES</h2>
        <p class="muted" style="margin-top:-4px">Missed a day? Solve old cases here. They don't count toward your streak.</p>
        ${rows.length ? `<div class="archive">${rows.join("")}</div>` : `<p class="muted"><b>No past cases yet.</b> Case #1 is today, so check back tomorrow.</p>`}
      </div>
      <button id="today">Today's case</button>`;
    app.querySelectorAll(".arow").forEach((b) => (b.onclick = () => openDaily(+b.dataset.n)));
    $("#today").onclick = () => openDaily();
  }

  function goHome() {
    D.view = null;
    render();
    window.scrollTo(0, 0);
  }

  function msToMidnight() {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    return next - now;
  }
  const hms = (ms) => {
    const s = Math.max(0, Math.floor(ms / 1000));
    return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((x) => String(x).padStart(2, "0")).join(":");
  };

  function dailyCard() {
    const n = caseNumber();
    const prog = bank ? loadProgress(n, caseSig(buildCase(n))) : loadProgress(n);
    const st = loadStats();
    const done = prog.picks.length >= PER_DAY;
    const started = prog.picks.length > 0 && !done;
    const streak = currentStreak(st, n);
    return `
      <div class="card center daily">
        <div class="tape"></div>
        <label>Today's case</label>
        <div class="casenum">CASE #${n}</div>
        <p class="muted">7 prompts. Each has 4 real answers and <b>one fake</b>. Can you spot every lie?</p>
        <button id="daily">${done ? `See results · ${prog.score ?? "✓"}/${PER_DAY}` : started ? `Continue (${prog.picks.length}/${PER_DAY})` : "Start today's case"}</button>
        ${streak ? `<p class="muted" style="margin:8px 0 0">🔥 ${streak}-day streak</p>` : ""}
        <div class="dlinks"><button class="ghost" id="dhow">How it works</button><button class="ghost" id="dpast">Past cases</button></div>
      </div>`;
  }

  // ---------- "waking up" overlay (free servers nap when nobody's playing) ----------
  const wake = (() => {
    let el = null;
    return {
      show(msg) {
        if (!el) {
          el = document.createElement("div");
          el.className = "wake";
          document.body.appendChild(el);
        }
        el.innerHTML = `<div class="wakecard">${fibby(false, "sm")}<div class="wt">${esc(msg || "Waking up the lab…")}</div><div class="ws">The server naps when nobody's playing. This can take up to a minute.</div><div class="wdots"><i></i><i></i><i></i></div></div>`;
        el.classList.add("on");
      },
      hide() { if (el) el.classList.remove("on"); },
    };
  })();

  // ---------- networking ----------
  let retries = 0;
  let wakeTimer = null;
  let nextOpen = null; // what to send once the socket opens
  function connect(onOpen) {
    if (ws && ws.readyState === 0) { nextOpen = onOpen; return; } // already connecting: just update what to send
    nextOpen = onOpen;
    const proto = location.protocol === "https:" ? "wss" : "ws";
    const sock = new WebSocket(`${proto}://${location.host}`);
    ws = sock;
    let opened = false;
    clearTimeout(wakeTimer);
    wakeTimer = setTimeout(() => { if (!opened && ws === sock) wake.show(); }, 2500);
    sock.onopen = () => {
      opened = true;
      retries = 0;
      clearTimeout(wakeTimer);
      wake.hide();
      const f = nextOpen;
      nextOpen = null;
      f && f();
    };
    sock.onmessage = (e) => handle(JSON.parse(e.data));
    sock.onclose = () => {
      if (ws !== sock) return;
      if (!opened) {
        // never got through: the server is probably waking up, keep trying for about a minute
        if (retries++ < 14) {
          wake.show();
          setTimeout(() => { if (ws === sock) connect(nextOpen || onOpen); }, Math.min(5000, 700 * retries));
        } else {
          retries = 0;
          clearTimeout(wakeTimer);
          wake.hide();
          toast("Can't reach the lab. Check your connection and try again.");
        }
        return;
      }
      if (S) {
        toast("Connection lost. Reconnecting…");
        setTimeout(() => { if (ws === sock) connect(TV ? reWatch : tryRejoin); }, 1200);
      }
    };
  }
  // phones kill sockets in the background; reconnect as soon as the page is visible again
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && S && (!ws || ws.readyState > 1)) connect(TV ? reWatch : tryRejoin);
  });
  const send = (m) => ws && ws.readyState === 1 && ws.send(JSON.stringify(m));

  function tryRejoin() {
    const s = loadSession();
    if (s && s.code && s.pid) send({ type: "rejoin", code: s.code, pid: s.pid });
  }
  function reWatch() {
    const code = localStorage.getItem("fib_tv");
    if (code) send({ type: "watch", code });
  }

  function handle(m) {
    if (m.type === "joined") {
      if (!S) sfx.enter();
      saveSession(m.code, m.pid);
      history.replaceState(null, "", "/" + m.code);
    } else if (m.type === "screenJoined") {
      if (!S) sfx.enter();
      localStorage.setItem("fib_tv", m.code);
    } else if (m.type === "watchFailed") {
      localStorage.removeItem("fib_tv");
      S = null;
      toast(m.msg);
      render();
    } else if (m.type === "rejoinFailed") {
      clearSession();
      if (S) toast("That case is closed.");
      S = null;
      history.replaceState(null, "", "/");
      render();
    } else if (m.type === "kicked") {
      clearSession();
      S = null;
      history.replaceState(null, "", "/");
      joinCode = "";
      toast("The host removed you from the case.");
      sfx.buzz();
      render();
    } else if (m.type === "error") {
      toast(m.msg);
      sfx.buzz();
    } else if (m.type === "fibRejected") {
      toast(m.msg);
      poly.jolt(1);
      sfx.buzz();
      const box = $(".fibbox");
      if (box) { box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake"); }
      const btn = $("#fibBtn");
      if (btn) btn.disabled = false;
    } else if (m.type === "state") {
      const prev = S;
      const before = prev ? prev.players.length : 0;
      S = m.state;
      endAt = S.timeLeft ? Date.now() + S.timeLeft : 0;
      phaseT0 = Date.now() - (S.elapsed || 0);
      const newPhase = !prev || prev.phase !== S.phase || prev.round !== S.round;
      if (newPhase) {
        if (S.phase === "write") draft = "";
        if (S.phase === "write" && S.round === 1 && prev && prev.phase === "lobby" && isShowScreen()) sfx.enter();
        if (S.phase === "final") sfx.fanfare();
        lastTick = -1;
      }
      if (prev && S.phase === "lobby" && S.players.length > before && (TV || !S.screens)) sfx.pop();
      render();
    }
  }

  // ---------- shared bits ----------
  const isShowScreen = () => TV || !S.screens; // phones stay quiet on shared sounds when a TV is running the show

  function muteBtn() {
    return `<button class="mute" id="mute">${sfx.muted ? "SOUND OFF" : "SOUND ON"}</button>`;
  }
  function wireMute() {
    app.querySelectorAll("#mute").forEach((b) => (b.onclick = () => { sfx.toggle(); render(); }));
  }

  function topbar() {
    const pill = S.final
      ? `<div class="pill final">FINAL ROUND ×2</div>`
      : S.lightning
      ? `<div class="pill final lightning">⚡ ${S.round}/${S.totalRounds} ×2</div>`
      : `<div class="pill">ROUND ${S.round}/${S.totalRounds}</div>`;
    return `
      <div class="topbar">
        <div class="logo small">FIB<span>ILLION</span></div>
        ${pill}
        <div class="timer" id="timer"></div>
      </div>`;
  }

  function chips(list, opts = {}) {
    const size = opts.size || (TV ? 34 : 24);
    return `<div class="players">${list
      .map(
        (p) => `<span class="chip ${opts.small ? "small" : ""} ${p.connected === false ? "off" : ""} ${opts.showDone && p.done ? "done" : ""}" style="--c:${p.color}">
          ${avatar(p, size)}<span class="nm">${esc(p.name)}${p.host && opts.crown ? " ★" : ""}</span>${opts.showDone ? `<span class="ck">${p.done ? "✓" : "…"}</span>` : ""}${opts.kick && p.id !== S.me ? `<button class="kick" data-kick="${p.id}" aria-label="Remove ${esc(p.name)}">✕</button>` : ""}
        </span>`
      )
      .join("")}</div>`;
  }

  const RANKS = ["Master of Disguise", "Smooth Talker", "Shady Character", "Sweaty Suspect"];
  function scoreboard(showGains, final) {
    const list = [...S.players].sort((a, b) => b.score - a.score);
    return `<div class="board">${list
      .map((p, i) => {
        let title = "";
        if (final) title = i === list.length - 1 && list.length >= 3 ? "Terrible Liar" : RANKS[Math.min(i, RANKS.length - 1)];
        const g = showGains && S.gains && S.gains[p.id];
        return `<div class="brow ${p.id === S.me ? "me" : ""}">
          <span class="rank">${i + 1}.</span>
          ${avatar(p, TV ? 44 : 34)}
          <span class="nm">${esc(p.name)}${title ? `<span class="title">${title}</span>` : ""}</span>
          ${g ? `<span class="gain">+${g}</span>` : ""}
          <span class="sc">${p.score}</span>
        </div>`;
      })
      .join("")}</div>`;
  }

  function howItWorks() {
    return `
      <div class="card lined tilt-r">
        <h2>HOW TO PLAY</h2>
        <ol class="how">
          <li><b>Daily Case (solo):</b> 7 prompts a day, the same for everyone. Spot the one fake answer hiding among four real ones, then share your score.</li>
          <li><b>With friends:</b> everyone gets a prompt, like <b>"Name a soda brand."</b></li>
          <li>Make up a <b>fake answer</b> that sounds real.</li>
          <li>Your lies get mixed in with <b>one true, obscure answer</b>. Find the truth.</li>
          <li><b>+300</b> for finding the truth. <b>+200</b> for every suspect who believes your lie.</li>
          <li>Bonuses for the <b>Most Convincing</b> lie, lies that are <b>Too Good To Be True</b>, and lies that <b>Fool Everyone</b>. The last round is worth <b>double</b>.</li>
        </ol>
      </div>`;
  }

  // ---------- screens ----------
  function render() {
    clearTimeout(revealTimer);
    if (!S && !TV && D.view) {
      ({ play: renderDailyPlay, results: renderDailyResults, tut: renderDailyTut, archive: renderArchive }[D.view] || renderDailyPlay)();
      wireMute();
      if ($("#home")) $("#home").onclick = goHome;
      return;
    }
    if (!S) { TV ? renderTvHome() : renderHome(); wireMute(); return; }
    const screens = TV
      ? { lobby: renderTvLobby, write: renderTvWrite, vote: renderVote, reveal: renderReveal, final: renderFinal }
      : { lobby: renderLobby, write: renderWrite, vote: renderVote, reveal: renderReveal, final: renderFinal };
    if (S.phase !== "lobby" || !S.host) editingPack = false;
    if (S.phase !== "final") confettiKey = "";
    (editingPack ? renderPackEditor : screens[S.phase] || renderHome)();
    wireMute();
    tick();
  }

  function renderHome() {
    app.innerHTML = `
      <div class="logo">FIB<span>ILLION</span></div>
      <p class="tagline">One answer is true. The rest are lies.</p>
      ${fibby(true)}
      ${dailyCard()}
      <div class="card stack">
        <h2>PLAY WITH FRIENDS</h2>
        <p class="muted" style="margin-top:-4px">Everyone writes a lie. One real answer hides among them. Same room or same Wi-Fi.</p>
        <label for="name">Your name</label>
        <input id="name" type="text" maxlength="14" placeholder="e.g. Sam" value="${esc(pendingName)}" autocomplete="off" />
        <button id="create">Open a case</button>
        <div class="or">— OR JOIN ONE —</div>
        <input id="code" class="code" type="text" maxlength="4" placeholder="CODE" value="${esc(joinCode)}" autocomplete="off" autocapitalize="characters" />
        <button id="join" class="alt">Join case</button>
      </div>
      ${howItWorks()}
      <div class="footer-link"><a class="tvlink" href="/tv">Playing in the same room? Put the game on a TV →</a></div>`;

    const nameEl = $("#name");
    const codeEl = $("#code");
    nameEl.oninput = () => { pendingName = nameEl.value; localStorage.setItem("fib_name", pendingName); };
    codeEl.oninput = () => { joinCode = codeEl.value.toUpperCase().replace(/[^A-Z]/g, ""); codeEl.value = joinCode; };

    const needName = () => {
      if (!nameEl.value.trim()) { toast("Enter your name first."); nameEl.focus(); return true; }
      return false;
    };
    const go = (msg) => {
      if (ws && ws.readyState === 1) send(msg);
      else connect(() => send(msg));
    };
    $("#create").onclick = () => { if (!needName()) go({ type: "create", name: nameEl.value }); };
    wireDailyCard();
    $("#join").onclick = () => {
      if (needName()) return;
      if (joinCode.length !== 4) return toast("Case codes are 4 letters.");
      const s = loadSession();
      go({ type: "join", code: joinCode, name: nameEl.value, pid: s && s.code === joinCode ? s.pid : undefined });
    };
    if (joinCode.length === 4 && !nameEl.value) nameEl.focus();
  }

  function wireDailyCard() {
    $("#daily").onclick = () => openDaily();
    $("#dhow").onclick = () => { D.tutHome = true; D.view = "tut"; render(); window.scrollTo(0, 0); };
    $("#dpast").onclick = openArchive;
  }

  function packSummary() {
    const names = S.packInfo.filter((p) => S.packs.includes(p.id)).map((p) => esc(p.name));
    if (S.packs.includes("custom")) names.push("The host's own pack");
    return names.join(" · ");
  }

  // ---- the host's own prompt pack ----
  function savedPack() {
    try {
      const v = JSON.parse(localStorage.getItem("fib_custom"));
      if (Array.isArray(v)) return v.filter((r) => r && typeof r.p === "string");
    } catch {}
    return [];
  }
  function openPackEditor() {
    const fromRoom = (S.customPack || []).map((r) => ({ p: r.p, answers: r.answers.join(", ") }));
    packDraft = fromRoom.length ? fromRoom : savedPack().length ? savedPack() : [];
    while (packDraft.length < 3) packDraft.push({ p: "", answers: "" });
    editingPack = true;
    render();
    window.scrollTo(0, 0);
  }
  function renderPackEditor() {
    const active = document.activeElement;
    const focus = active && active.dataset && active.dataset.f ? { f: active.dataset.f, i: active.dataset.i, a: active.selectionStart, b: active.selectionEnd } : null;
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="pkback">← Lobby</button>
        <div class="pill">YOUR OWN PACK</div>
        ${muteBtn()}
      </div>
      <div class="card">
        <h2>WRITE YOUR OWN PROMPTS</h2>
        <p class="muted" style="margin-top:-4px">Inside jokes, family trivia, anything about your group. Write a prompt and its <b>real</b> answers, separated by commas. Players get one real answer and fake the rest.</p>
        <div class="pkex"><b>Example:</b> "Name something Grandpa always says" → <i>Back in my day, Who touched the thermostat</i></div>
      </div>
      <div class="stack pklist">
        ${packDraft
          .map(
            (r, i) => `<div class="card pkrow">
              <div class="pkhead"><span>#${i + 1}</span><button class="ghost pkdel" data-i="${i}" aria-label="Remove prompt ${i + 1}">Remove</button></div>
              <input type="text" data-f="p" data-i="${i}" maxlength="90" placeholder="Name something Grandpa always says" value="${esc(r.p)}" autocomplete="off" />
              <input type="text" data-f="answers" data-i="${i}" maxlength="200" placeholder="Real answers, separated by commas" value="${esc(r.answers)}" autocomplete="off" />
            </div>`
          )
          .join("")}
      </div>
      <button class="alt" id="pkadd" ${packDraft.length >= 40 ? "disabled" : ""}>+ Add a prompt</button>
      <button id="pksave">Save and use this pack</button>
      <p class="muted center small">Saved on this phone, so it's ready next time you host.</p>`;
    app.querySelectorAll(".pkrow input").forEach((el) => {
      el.oninput = () => { packDraft[+el.dataset.i][el.dataset.f] = el.value; };
    });
    app.querySelectorAll(".pkdel").forEach((b) => (b.onclick = () => { packDraft.splice(+b.dataset.i, 1); if (!packDraft.length) packDraft.push({ p: "", answers: "" }); render(); }));
    $("#pkadd").onclick = () => {
      packDraft.push({ p: "", answers: "" });
      render();
      const last = app.querySelectorAll('.pkrow input[data-f="p"]');
      if (last.length) last[last.length - 1].focus();
    };
    $("#pkback").onclick = () => { editingPack = false; render(); };
    $("#pksave").onclick = () => {
      const rows = packDraft.filter((r) => r.p.trim() || r.answers.trim());
      const bad = rows.find((r) => !r.p.trim() || !r.answers.split(",").some((a) => a.trim()));
      if (bad) return toast(!bad.p.trim() ? "One of your prompts is empty." : `Add a real answer for "${bad.p.trim().slice(0, 30)}".`);
      if (rows.length < 1) return toast("Write at least one prompt.");
      localStorage.setItem("fib_custom", JSON.stringify(rows));
      send({ type: "custom", use: true, prompts: rows.map((r) => ({ p: r.p, answers: r.answers.split(",") })) });
      editingPack = false;
      sfx.thud();
      toast(rows.length < 3 ? "Pack saved. Turn on another pack too, or add more prompts (3+ to play it alone)." : `Pack saved: ${rows.length} prompts.`);
      render();
    };
    if (focus) {
      const el = app.querySelector(`.pkrow input[data-f="${focus.f}"][data-i="${focus.i}"]`);
      if (el) { el.focus(); try { el.setSelectionRange(focus.a, focus.b); } catch {} }
    }
  }

  function renderLobby() {
    const live = S.players.filter((p) => p.connected);
    const enough = live.length >= S.minPlayers;
    const need = S.minPlayers - live.length;
    const mine = me();
    app.innerHTML = `
      <div class="topbar"><div class="logo small">FIB<span>ILLION</span></div>${muteBtn()}</div>
      <div class="card center tilt-l">
        <div class="tape"></div>
        <label>Case number</label>
        <div class="roomcode">${S.code}</div>
        <p class="muted" style="margin-top:8px">${S.screens ? "The TV is showing this case. Friends join on their phones with the code." : "Friends on the same Wi-Fi: open this page and enter the code."}</p>
      </div>
      <div class="card">
        <h2>SUSPECTS (${live.length})</h2>
        ${chips(S.players, { crown: true, kick: S.host })}
        ${S.host && S.players.length > 1 ? `<p class="muted small">Tap ✕ twice to remove someone.</p>` : ""}
      </div>
      <div class="card">
        <h2>YOUR COLOR</h2>
        <div class="colors">
          ${S.colors
            .map((col) => {
              const owner = S.players.find((p) => p.connected && p.color === col);
              const isMine = mine && mine.color === col;
              const taken = owner && !isMine;
              return `<button class="cz ${isMine ? "on" : ""} ${taken ? "taken" : ""}" data-c="${col}" ${taken ? "disabled" : ""} style="--c:${col}">
                ${avatar({ color: col }, 40)}
                <span>${isMine ? "You" : taken ? esc(owner.name) : ""}</span>
              </button>`;
            })
            .join("")}
        </div>
      </div>
      ${
        S.host
          ? `<div class="card stack">
              <label>Prompt packs</label>
              <div class="packs">
                ${S.packInfo
                  .map(
                    (p) => `<button class="pack ${S.packs.includes(p.id) ? "on" : ""}" data-p="${p.id}">
                      <b>${esc(p.name)}</b><span>${esc(p.desc)} · ${p.count} prompts</span>
                    </button>`
                  )
                  .join("")}
              </div>
              <button class="pack custom ${S.packs.includes("custom") ? "on" : ""}" id="custompack">
                <b>✎ Your own pack</b><span>${S.customCount ? `${S.customCount} prompt${S.customCount === 1 ? "" : "s"} · tap to ${S.packs.includes("custom") ? "turn off" : "turn on"}` : "Write prompts about your own group"}</span>
              </button>
              ${S.customCount ? `<button class="ghost small-btn" id="editpack">Edit your pack</button>` : ""}
              <label>Rounds</label>
              <div class="seg">${[4, 6, 8, 10].map((r) => `<button data-r="${r}" class="${r === rounds ? "on" : ""}">${r}</button>`).join("")}</div>
              <button class="toggle ${S.lightningOn ? "on" : ""}" id="lightning"><span>⚡ Lightning round</span><small>${S.lightningOn ? "On: one quick round, double points" : "Off"}</small></button>
              <button id="start" ${enough ? "" : "disabled"}>${enough ? "Begin interrogation" : `Need ${need} more suspect${need === 1 ? "" : "s"}`}</button>
            </div>`
          : `<div class="card center">
              <p class="muted">Packs: <b>${packSummary()}</b></p>
              ${fibby(false, "sm")}
              <p class="muted">Waiting for the host to begin…</p>
            </div>`
      }
      <div class="footer-link"><button class="ghost" id="leave">Leave case</button></div>`;

    app.querySelectorAll(".kick").forEach(
      (b) =>
        (b.onclick = (e) => {
          e.stopPropagation();
          if (b.dataset.armed) return send({ type: "kick", pid: b.dataset.kick });
          b.dataset.armed = "1";
          b.textContent = "Remove?";
          b.classList.add("armed");
          setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = "✕"; b.classList.remove("armed"); } }, 3000);
        })
    );
    app.querySelectorAll(".cz:not([disabled])").forEach((b) => (b.onclick = () => { sfx.pop(); send({ type: "color", color: b.dataset.c }); }));
    if ($("#custompack"))
      $("#custompack").onclick = () => {
        if (!S.customCount) return openPackEditor();
        const next = S.packs.includes("custom") ? S.packs.filter((x) => x !== "custom") : [...S.packs, "custom"];
        if (!next.length) return toast("Pick at least one pack.");
        send({ type: "packs", packs: next });
      };
    if ($("#editpack")) $("#editpack").onclick = openPackEditor;
    if ($("#lightning")) $("#lightning").onclick = () => send({ type: "lightning", on: !S.lightningOn });
    // bring the host's saved pack into a new room (ready, but not switched on)
    if (S.host && !S.customCount && sentSavedPackFor !== S.code && savedPack().length) {
      sentSavedPackFor = S.code;
      send({ type: "custom", use: false, prompts: savedPack().map((r) => ({ p: r.p, answers: String(r.answers).split(",") })) });
    }
    app.querySelectorAll(".pack:not(.custom)").forEach(
      (b) =>
        (b.onclick = () => {
          const id = b.dataset.p;
          const next = S.packs.includes(id) ? S.packs.filter((x) => x !== id) : [...S.packs, id];
          if (!next.length) return toast("Pick at least one pack.");
          send({ type: "packs", packs: next });
        })
    );
    app.querySelectorAll(".seg button").forEach((b) => (b.onclick = () => { rounds = +b.dataset.r; render(); }));
    if ($("#start")) $("#start").onclick = () => send({ type: "start", rounds });
    $("#leave").onclick = leave;
  }

  function finalBanner() {
    if (S.final) return `<div class="finalstamp">FINAL INTERROGATION<small>DOUBLE POINTS</small></div>`;
    if (S.lightning) return `<div class="finalstamp lightning"><span class="bolt">⚡</span>LIGHTNING ROUND<small>${S.phase === "write" ? "25 SECONDS · " : ""}DOUBLE POINTS</small></div>`;
    return "";
  }
  function hintBox() {
    return S.hint ? `<div class="hint"><span>A different real answer, for reference:</span><b>${esc(S.hint)}</b><span>Write a lie that fits right in.</span></div>` : "";
  }

  function renderWrite() {
    const mine = S.myFib;
    const live = S.players.filter((p) => p.connected);
    const focused = document.activeElement && document.activeElement.id === "fib";
    app.innerHTML = `
      ${topbar()}
      <div class="card">
        ${finalBanner()}
        <div class="prompt">${typeIn(`p${S.code}-${S.round}`, S.prompt)}</div>
        ${S.hint ? hintBox() : `<p class="instruct">${S.custom ? "This one's from the host's own pack." : "One true, obscure answer is on file."} Write a <b>fake</b> one that sounds just as real.</p>`}
      </div>
      ${
        mine
          ? `<div class="card locked tilt-r">
              <div class="big">STATEMENT ON FILE</div>
              <div class="muted">Your lie:</div>
              <div class="myfib">“${esc(mine)}”</div>
              ${fibby(true, "sm")}
            </div>`
          : `<div class="card stack fibbox lined">
              <label for="fib">Your statement</label>
              <input id="fib" type="text" maxlength="40" placeholder="Something believable…" value="${esc(draft)}" autocomplete="off" />
              <button id="fibBtn">Sign statement</button>
            </div>`
      }
      <div class="card">
        <label>Still writing</label>
        ${chips(live, { showDone: true, small: true })}
      </div>
      <div class="footer-link">${S.host ? `<button class="ghost" id="skip">Skip ahead (host)</button> ` : ""}${muteBtn()}</div>`;

    const input = $("#fib");
    if (input) {
      input.oninput = () => { draft = input.value; poly.jolt(0.25); sfx.click(); };
      input.onkeydown = (e) => e.key === "Enter" && submitFib();
      $("#fibBtn").onclick = submitFib;
      if (focused || !("ontouchstart" in window)) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }
    if ($("#skip")) $("#skip").onclick = () => send({ type: "next" });
  }

  function submitFib() {
    const text = ($("#fib").value || "").trim();
    if (!text) return toast("Write a lie first!");
    $("#fibBtn").disabled = true;
    sfx.thud();
    send({ type: "fib", text });
  }

  function renderVote() {
    const voted = S.myVote;
    const live = S.players.filter((p) => p.connected);
    app.innerHTML = `
      ${topbar()}
      <div class="card">
        ${finalBanner()}
        <div class="prompt">${typeIn(`p${S.code}-${S.round}`, S.prompt)}</div>
        <p class="instruct">${TV ? "Vote on your phone." : ""} Only <b>one</b> of these statements is true. Which one?</p>
      </div>
      <div class="stack ${TV ? "optgrid" : ""}">
        ${S.options
          .map(
            (o, i) => `<button class="option ${o.mine ? "mine" : ""} ${voted === o.id ? "picked" : ""}" data-id="${o.id}" ${o.mine || voted || TV ? "disabled" : ""}>
              <span class="num">${String.fromCharCode(65 + i)}.</span>${esc(o.text)}${o.mine ? '<span class="tag">YOUR LIE</span>' : ""}${voted === o.id ? '<span class="tag">YOUR PICK</span>' : ""}
            </button>`
          )
          .join("")}
      </div>
      <div class="card">
        <label>Still deciding</label>
        ${chips(live, { showDone: true, small: true })}
      </div>
      <div class="footer-link">${S.host ? `<button class="ghost" id="skip">Skip ahead (host)</button> ` : ""}${muteBtn()}</div>`;

    app.querySelectorAll(".option.picked").forEach((b) => (b.style.opacity = 1));
    if (TV) app.querySelectorAll(".option").forEach((b) => (b.style.opacity = 1));
    app.querySelectorAll(".option:not([disabled])").forEach((b) => (b.onclick = () => { sfx.click(); send({ type: "vote", optionId: b.dataset.id }); }));
    if ($("#skip")) $("#skip").onclick = () => send({ type: "next" });
  }

  // ---------- the reveal: a timed show, synced to the server's clock ----------
  function revealOrder() {
    // fewest votes first, the truth always last
    return [...S.options].sort((a, b) => (a.real === b.real ? a.voters.length - b.voters.length : a.real ? 1 : -1));
  }

  function renderReveal() {
    const R = S.reveal;
    const ordered = revealOrder();
    const n = ordered.length;
    const t = (Date.now() - phaseT0) / 1000;
    const step = t < R.intro ? 0 : Math.min(n, Math.floor((t - R.intro) / R.step) + 1);
    const doneAt = R.intro + n * R.step + R.outro;
    const done = t >= doneAt;
    const fresh = (i) => t - (R.intro + i * R.step) < 0.45; // stamp just landed

    // sound + needle for the stamp that just landed
    const key = `${S.round}:${step}`;
    if (step > 0 && key !== lastStampKey) {
      lastStampKey = key;
      const o = ordered[step - 1];
      if (fresh(step - 1)) {
        poly.jolt(o.real ? 1 : 0.7);
        if (o.real) setTimeout(() => thump(false), 0);
        const mineHere = S.myVote && S.myVote === o.id;
        if (o.real) { if (isShowScreen() || mineHere) sfx.ding(); }
        else if (mineHere) sfx.buzz();
        else if (isShowScreen()) { sfx.thud(); if (o.voters.length) setTimeout(sfx.buzz, 120); }
      }
    }

    const showScreen = isShowScreen();
    if (showScreen && t < R.intro && sweptKey !== `${S.code}-${S.round}`) {
      sweptKey = `${S.code}-${S.round}`;
      sweep();
    }
    const litIdx = showScreen && step > 0 && t - (R.intro + (step - 1) * R.step) < R.step * 0.85 && !done ? step - 1 : -1;

    const realOpt = ordered.find((o) => o.real);
    let banner = "";
    if (!TV && done) {
      const gotIt = S.myVote && realOpt && S.myVote === realOpt.id;
      const myLie = S.options.find((o) => o.author === S.me);
      const fooled = myLie ? myLie.voters.length : 0;
      const people = (k) => `${k} ${k === 1 ? "suspect" : "suspects"}`;
      const happy = gotIt || fooled;
      const me = S.players.find((p) => p.id === S.me);
      const face = fibFace({ mood: happy ? "happy" : "fooled", color: me ? me.color : undefined, size: 58, cls: t - doneAt < 0.6 ? (happy ? "pop" : "wobble") : "" });
      if (gotIt && fooled) banner = `<div class="result-banner good">Found the truth AND fooled ${people(fooled)}!</div>`;
      else if (gotIt) banner = `<div class="result-banner good">You found the truth.</div>`;
      else if (fooled) banner = `<div class="result-banner good">You fooled ${people(fooled)}.</div>`;
      else if (S.myVote) banner = `<div class="result-banner bad">You believed a lie.</div>`;
      else banner = `<div class="result-banner bad">No pick this round.</div>`;
      banner = `<div class="reactrow">${face}<div>${banner}</div></div>`;
    }

    const awardsFor = (optId) => (S.awards || []).filter((a) => a.opt === optId);

    app.innerHTML = `
      ${topbar()}
      <div class="card">
        ${finalBanner()}
        <div class="prompt" style="font-size:${TV ? 30 : 22}px">${typeIn(`p${S.code}-${S.round}`, S.prompt)}</div>
        ${step === 0 ? `<div class="analyzing">RUNNING THE POLYGRAPH…</div>` : banner}
      </div>
      <div class="stack ${TV ? "optgrid" : ""} ${litIdx >= 0 ? "spot" : ""}">
        ${ordered
          .map((o, i) => {
            const shown = i < step;
            const author = o.author ? player(o.author) : null;
            const aw = shown && done ? awardsFor(o.id) : [];
            return `<div class="reveal-opt ${shown ? (o.real ? "real" : "lie") : "pending"} ${i === litIdx ? "lit" : ""}">
              <div class="t">${esc(o.text)}</div>
              ${
                shown
                  ? `<div class="by">${o.real ? "The real answer" : `Lie by ${author ? `${avatar(author, 22)} <b>${esc(author.name)}</b>` : "<b>someone who left</b>"}`}</div>
                     ${o.voters.length ? `<div class="voters"><span class="vl">${o.real ? "Found it:" : "Fooled:"}</span>${chips(o.voters.map(player).filter(Boolean), { small: true, size: TV ? 30 : 22 })}</div>` : ""}
                     <div class="stamp ${o.real ? "truth" : "lie"} ${fresh(i) ? "slam" : ""}">${o.real ? "TRUTH" : "LIE"}</div>
                     ${o.real && S.fact ? `<div class="fact inreveal"><div class="fh">Wait, that's REAL?!</div>${esc(S.fact)}</div>` : ""}
                     ${aw.length ? `<div class="awards">${aw.map((a) => `<span class="award">${esc(a.label)} +${a.pts}</span>`).join("")}</div>` : ""}`
                  : `<div class="by">Checking…</div>`
              }
            </div>`;
          })
          .join("")}
      </div>
      ${
        done
          ? `<div class="card fadein">
              <h2>CREDIBILITY</h2>
              ${scoreboard(true)}
            </div>
            ${S.host ? `<button id="next">${S.round >= S.totalRounds ? "Final verdict" : "Next round"}</button>` : `<p class="muted center">Next round starts soon…</p>`}`
          : ""
      }
      <div class="footer-link">${muteBtn()}</div>`;

    if ($("#next")) $("#next").onclick = () => send({ type: "next" });

    // schedule the next beat of the show
    if (!done) {
      const nextBeat = step === 0 ? R.intro : step < n ? R.intro + step * R.step : doneAt;
      revealTimer = setTimeout(render, Math.max(30, (nextBeat - t) * 1000 + 20));
    } else if (t < doneAt + 0.5) {
      revealTimer = setTimeout(render, 600); // drop the "fresh" slam class
    }
    // TV spotlight: re-render once it should move off the stamped answer
    if (litIdx >= 0) {
      clearTimeout(revealTimer);
      const off = R.intro + (step - 1) * R.step + R.step * 0.85;
      const nextBeat = step < n ? R.intro + step * R.step : doneAt;
      revealTimer = setTimeout(render, Math.max(30, (Math.min(off, nextBeat) - t) * 1000 + 20));
    }
  }

  function renderFinal() {
    if (!confettiKey) {
      confettiKey = "thrown";
      setTimeout(shreds, 500);
    }
    const list = [...S.players].sort((a, b) => b.score - a.score);
    const winner = list[0];
    app.innerHTML = `
      <div class="topbar"><div class="logo small">FIB<span>ILLION</span></div>${muteBtn()}</div>
      <div class="card center tilt-l">
        <div class="tape"></div>
        <label>Final verdict</label>
        ${winner ? `<div class="winner">${fibFace({ mood: "happy", outfit: "full", color: winner.color, size: TV ? 170 : 124, cls: "pop" })}</div>` : ""}
        <div class="prompt">${esc(winner ? winner.name : "")}</div>
        <p class="muted">Master of Disguise · ${winner ? winner.score : 0} pts</p>
        ${fibby(true, "sm")}
      </div>
      <div class="card">
        <h2>CASE CLOSED</h2>
        ${scoreboard(false, true)}
      </div>
      ${TV ? `<p class="muted center">The host can reopen the case from their phone.</p>` : S.host ? `<button id="again">Reopen the case</button>` : `<p class="muted center">Waiting for the host…</p>`}
      ${TV ? "" : `<div class="footer-link"><button class="ghost" id="leave">Leave case</button></div>`}`;
    if ($("#again")) $("#again").onclick = () => send({ type: "lobby" });
    if ($("#leave")) $("#leave").onclick = leave;
  }

  // ---------- TV-only screens ----------
  function renderTvHome() {
    app.innerHTML = `
      <div class="logo">FIB<span>ILLION</span></div>
      <p class="tagline">TV screen · everyone plays on their phone</p>
      ${fibby(true)}
      <div class="tvhome">
        <div class="card stack">
          <div class="tape"></div>
          <h2>NEW GAME</h2>
          <p class="muted">Open a fresh case on this screen. The first phone to join becomes the host.</p>
          <button id="screenCreate">Open a case on this screen</button>
        </div>
        <div class="card stack">
          <h2>ALREADY PLAYING?</h2>
          <p class="muted">Show a case that's already open on someone's phone.</p>
          <input id="code" class="code" type="text" maxlength="4" placeholder="CODE" autocomplete="off" autocapitalize="characters" />
          <button id="watch" class="alt">Show this case</button>
        </div>
      </div>`;
    const go = (msg) => (ws && ws.readyState === 1 ? send(msg) : connect(() => send(msg)));
    $("#screenCreate").onclick = () => go({ type: "createScreen" });
    const codeEl = $("#code");
    codeEl.oninput = () => (codeEl.value = codeEl.value.toUpperCase().replace(/[^A-Z]/g, ""));
    $("#watch").onclick = () => {
      if (codeEl.value.length !== 4) return toast("Case codes are 4 letters.");
      go({ type: "watch", code: codeEl.value });
    };
  }

  function renderTvLobby() {
    const live = S.players.filter((p) => p.connected);
    const host = S.players.find((p) => p.host && p.connected);
    // on your own Mac, show the Wi-Fi address phones can reach; once it's online, show the real website address
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    const url = local && S.joinUrls && S.joinUrls[0] ? S.joinUrls[0] : location.origin;
    app.innerHTML = `
      <div class="topbar"><div class="logo small">FIB<span>ILLION</span></div>${muteBtn()}</div>
      <div class="tvlobby">
        <div class="card center tilt-l">
          <div class="tape"></div>
          <label>Join on your phone</label>
          <div class="joinurl">${esc(url.replace(/^https?:\/\//, ""))}</div>
          <label style="margin-top:14px">Case number</label>
          <div class="roomcode">${S.code}</div>
          ${fibby(true, "sm")}
        </div>
        <div class="card">
          <h2>SUSPECTS (${live.length})</h2>
          ${live.length ? `<div class="tvsuspects">${live.map((p) => `<div class="tvsus">${avatar(p, 86)}<span>${esc(p.name)}${p.host ? " ★" : ""}</span></div>`).join("")}</div>` : `<p class="muted">Nobody yet. Grab your phones!</p>`}
          <p class="muted" style="margin-top:14px">Packs: <b>${packSummary()}</b></p>
          <p class="muted">${host ? `<b>${esc(host.name)}</b> starts the game from their phone.` : "The first phone to join becomes the host."}${live.length < S.minPlayers ? ` Need ${S.minPlayers} suspects.` : ""}</p>
        </div>
      </div>`;
  }

  function renderTvWrite() {
    const live = S.players.filter((p) => p.connected);
    app.innerHTML = `
      ${topbar()}
      <div class="card">
        ${finalBanner()}
        <div class="prompt">${typeIn(`p${S.code}-${S.round}`, S.prompt)}</div>
        ${S.lightning ? `<p class="instruct">Quick! <b>25 seconds</b> to write a lie. Everyone got a real answer as a hint.</p>` : `<p class="instruct">Write a <b>fake</b> answer on your phone that sounds real.</p>`}
      </div>
      ${fibby(true)}
      <div class="card">
        <label>Statements on file</label>
        ${chips(live, { showDone: true })}
      </div>`;
  }

  function leave() {
    send({ type: "leave" });
    clearSession();
    S = null;
    history.replaceState(null, "", "/");
    joinCode = "";
    render();
  }

  // ---------- timer ----------
  function tick() {
    const cd = document.getElementById("countdown");
    if (cd) {
      cd.textContent = hms(msToMidnight());
      if (D.view && D.n && !D.archive && caseNumber() !== D.n) openDaily(); // midnight rolled over: new case
    }
    const el = document.getElementById("timer");
    if (!el) return;
    if (!endAt || !S || (S.phase !== "write" && S.phase !== "vote")) { el.textContent = ""; return; }
    const s = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    el.textContent = s + "s";
    const low = s <= 5;
    el.classList.toggle("low", low);
    if (low && s > 0 && s !== lastTick && isShowScreen()) sfx.tick();
    lastTick = s;
  }
  setInterval(tick, 250);

  // ---------- button clicks ----------
  const QUIET = "#create, #join, #daily, #screenCreate, #watch, #start, #mute, #fibBtn, .option, .dopt, .cz, .arow, #today";
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled || b.matches(QUIET)) return;
    sfx.press();
  });

  // ---------- boot ----------
  // testing helper: open /?reset to wipe your Daily Case progress and stats on this device
  if (new URLSearchParams(location.search).has("reset")) {
    localStorage.removeItem("fib_cases");
    localStorage.removeItem("fib_stats");
    localStorage.removeItem("fib_seen_tut");
    history.replaceState(null, "", location.pathname);
    setTimeout(() => toast("Daily Case progress reset."), 300);
  }
  if (TV) {
    const code = localStorage.getItem("fib_tv");
    if (code) connect(() => send({ type: "watch", code }));
  } else {
    const saved = loadSession();
    if (saved && saved.code && saved.pid) connect(() => send({ type: "rejoin", code: saved.code, pid: saved.pid }));
  }
  render();
  // start fetching the case files right away; this also wakes a sleeping server before anyone taps
  if (!TV)
    loadBank()
      .then(() => {
        const card = !S && !D.view && app.querySelector(".card.daily");
        if (card) { card.outerHTML = dailyCard(); wireDailyCard(); }
      })
      .catch(() => {});
})();
