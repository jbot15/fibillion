// Fibillion client: phones play, /tv shows the big screen.
(() => {
  const app = document.getElementById("app");
  const toastEl = document.getElementById("toast");
  const TV = location.pathname.replace(/\/+$/, "").toLowerCase() === "/tv";
  if (TV) document.body.classList.add("tv");
  const { avatar, fibFace, outfitFor } = window.FibAvatars;

  // ---------- settings (saved on this device) ----------
  const SET = (() => {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem("fib_settings")) || {}; } catch {}
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return {
      lowpower: saved.lowpower ?? reduce,
      colorblind: !!saved.colorblind,
      night: ["on", "off", "auto"].includes(saved.night) ? saved.night : "auto", // Night Shift: on, off, or match the phone
      buzz: saved.buzz ?? true, // vibration on Android
    };
  })();
  const darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const isNight = () => SET.night === "on" || (SET.night === "auto" && !!(darkQuery && darkQuery.matches));
  function applySettings() {
    document.body.classList.toggle("lowpower", !!SET.lowpower);
    document.body.classList.toggle("cb", !!SET.colorblind);
    const night = isNight();
    document.documentElement.classList.toggle("night", night);
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.content = night ? "#13100c" : "#f4ecd6";
    localStorage.setItem("fib_settings", JSON.stringify(SET));
  }
  applySettings();
  // a tiny buzz on phones that support it (Android; iPhones don't allow it from a website)
  const canBuzz = typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
  function buzz(kind) {
    if (!canBuzz || !SET.buzz) return;
    try { navigator.vibrate({ good: [22], bad: [45, 70, 45], soft: [12] }[kind] || [15]); } catch {}
  }
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener("change", () => SET.night === "auto" && applySettings());
  // right / wrong colors (blue / orange in colorblind mode)
  const GOOD = () => (SET.colorblind ? "#1f6fb2" : "#2f7d4a");
  const BAD = () => (SET.colorblind ? "#e07a10" : "#c8322b");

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

  function toast(msg, ic) {
    toastEl.textContent = msg;
    if (ic) toastEl.insertAdjacentHTML("afterbegin", ic);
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
    // reptile tongue flick: an airy whoosh that sweeps up (out), a wet tick (catch), and sweeps down (back in)
    function tongue(c, t, { len = 0.16, vol = 1, reach = 5000, catchClick = true } = {}) {
      const half = len * 0.42;
      // air: filtered noise with the filter riding the tongue out and back
      const n = noise(c, len + 0.02);
      const bp = c.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 2.2;
      bp.frequency.setValueAtTime(700, t);
      bp.frequency.exponentialRampToValueAtTime(reach, t + half);
      bp.frequency.exponentialRampToValueAtTime(600, t + len);
      const ga = c.createGain();
      ga.gain.setValueAtTime(0.0001, t);
      ga.gain.exponentialRampToValueAtTime(0.55 * vol, t + half * 0.7);
      ga.gain.exponentialRampToValueAtTime(0.25 * vol, t + half * 1.2);
      ga.gain.exponentialRampToValueAtTime(0.0001, t + len);
      n.connect(bp).connect(ga).connect(c.destination);
      n.start(t);
      // the "thwip": a quick pitch zip up, then down as it snaps back
      const o = c.createOscillator();
      const go = c.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(260, t);
      o.frequency.exponentialRampToValueAtTime(reach * 0.32, t + half);
      o.frequency.exponentialRampToValueAtTime(180, t + len);
      go.gain.setValueAtTime(0.0001, t);
      go.gain.exponentialRampToValueAtTime(0.16 * vol, t + half * 0.6);
      go.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(go).connect(c.destination);
      o.start(t);
      o.stop(t + len + 0.02);
      if (!catchClick) return;
      // wet tick right at full reach (the tongue sticking to its target)
      const tc = t + half;
      const nc = noise(c, 0.018);
      const hp = c.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 2500;
      const gc = c.createGain();
      gc.gain.setValueAtTime(0.5 * vol, tc);
      gc.gain.exponentialRampToValueAtTime(0.001, tc + 0.018);
      nc.connect(hp).connect(gc).connect(c.destination);
      nc.start(tc);
      tone(c, "sine", 2600, 900, tc, 0.025, 0.14 * vol);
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
      // tiny tongue flick for ordinary buttons
      press: play((c, t) => tongue(c, t, { len: 0.075, vol: 0.5, reach: 3200, catchClick: false })),
      // entering a game or starting a case: the same quiet tongue flick as the buttons
      enter: play((c, t) => tongue(c, t, { len: 0.075, vol: 0.5, reach: 3200, catchClick: false })),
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
    if (SET.lowpower) {
      typed.key = key;
      typed.text = text;
      typed.n = text.length;
      typed.t0 = -1e9;
      return `<span class="tw">${esc(text)}</span><span class="tw-rest" aria-hidden="true"></span>`;
    }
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
    if (SET.lowpower) return;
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
    if (SET.lowpower) return;
    const el = document.createElement("div");
    el.className = "sweep";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }

  // a quick bump of the whole screen when a stamp lands
  function thump(big) {
    if (SET.lowpower) return;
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
    
        <!-- the tongue: hidden in the mouth; fibbyLife flicks it out every so often -->
        <g class="fb-strike" stroke-linecap="round" style="display:none">
          <path class="fb-shot" d="M214 88.2 L 214 88.2" fill="none" stroke="#1f1b16" stroke-width="5.4"/>
          <path class="fb-shot" d="M214 88.2 L 214 88.2" fill="none" stroke="#ef6f86" stroke-width="2.6"/>
          <g class="fb-shottip" transform="translate(214 88.2)">
            <circle r="4.4" fill="#ef6f86" stroke="#1f1b16" stroke-width="2.2"/>
            <ellipse cx="-1.4" cy="-1.5" rx="1.3" ry="1" fill="#ffe0e7"/>
          </g>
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

  // ---------- Fibby flicks his tongue out every few seconds (sometimes twice, tasting the air) ----------
  const fibbyLife = (() => {
    const MOUTH = [214, 88.2];
    const lives = new WeakMap();
    const rnd = (a, b) => a + Math.random() * (b - a);
    const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    const OUT = 110, HOLD = 160, BACK = 200;
    function plan(now, first) {
      const flicks = Math.random() < 0.3 ? 2 : 1;
      const start = now + (first ? rnd(1500, 4000) : rnd(4000, 9000));
      return Array.from({ length: flicks }, (_, k) => ({
        at: start + k * (OUT + HOLD + BACK + 120),
        to: [rnd(236, 244), rnd(86, 94)], // straight out, a touch up or down
      }));
    }
    function frame(now) {
      const still = document.body.classList.contains("lowpower");
      document.querySelectorAll("svg.mascot").forEach((svg) => {
        let L = lives.get(svg);
        if (!L) {
          const strike = svg.querySelector(".fb-strike");
          if (!strike) return;
          L = { strike, tip: svg.querySelector(".fb-shottip"), shots: svg.querySelectorAll(".fb-shot"), flicks: plan(now, true) };
          lives.set(svg, L);
        }
        const f = L.flicks[0];
        const e = still ? -1 : now - f.at;
        if (e < 0) { L.strike.style.display = "none"; return; }
        let r;
        if (e < OUT) r = ease(e / OUT);
        else if (e < OUT + HOLD) r = 1;
        else if (e < OUT + HOLD + BACK) r = 1 - ease((e - OUT - HOLD) / BACK);
        else {
          L.flicks.shift();
          if (!L.flicks.length) L.flicks = plan(now, false);
          L.strike.style.display = "none";
          return;
        }
        const x = MOUTH[0] + (f.to[0] - MOUTH[0]) * r, y = MOUTH[1] + (f.to[1] - MOUTH[1]) * r;
        L.strike.style.display = "";
        const d = `M${MOUTH[0]} ${MOUTH[1]} L ${x.toFixed(2)} ${y.toFixed(2)}`;
        L.shots.forEach((p) => p.setAttribute("d", d));
        L.tip.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return {};
  })();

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
      if (SET.lowpower) setTimeout(() => requestAnimationFrame(frame), 250);
      else requestAnimationFrame(frame);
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
  // seeded randomness + the case builder live in cases.js (shared with the server)
  const { rngFrom, seededShuffle, normKey, buildQuestion } = window.FibCases;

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

  // today's case (and every past one) comes from the locked schedule in cases.js
  const buildCase = (n) => window.FibCases.buildCase(bank, n);

  // ---- Unlimited + Theme cases: 7 random prompts, favoring ones you haven't seen lately ----
  let extraBank = null;
  async function loadExtra() {
    if (extraBank) return extraBank;
    try {
      const r = await fetch("/extra-bank.json", { cache: "no-cache" });
      if (r.ok) extraBank = await r.json();
    } catch {}
    return extraBank || [];
  }
  const seenKey = (p) => normKey(p).slice(0, 40);
  function seenSet() {
    try { return new Set(JSON.parse(localStorage.getItem("fib_seen")) || []); } catch { return new Set(); }
  }
  function markSeen(qs) {
    let list = [];
    try { list = JSON.parse(localStorage.getItem("fib_seen")) || []; } catch {}
    for (const q of qs) list.push(seenKey(q.p));
    localStorage.setItem("fib_seen", JSON.stringify([...new Set(list)].slice(-600)));
  }
  function buildRandomCase(pool, seed) {
    const rnd = rngFrom(seed);
    const seen = seenSet();
    const fresh = pool.filter((q) => !seen.has(seenKey(q.p)));
    const use = fresh.length >= PER_DAY ? fresh : pool; // everything seen: start over
    return seededShuffle(use, rnd).slice(0, PER_DAY).map((q, j) => buildQuestion(q, j, rngFrom(seed * 31 + j * 7 + 3), { easy: true }));
  }
  const THEME_INFO = {
    food: { name: "Food & Drink" },
    nature: { name: "Animals & Nature" },
    pop: { name: "Pop Culture" },
    games: { name: "Sports & Games" },
    world: { name: "Around the World" },
    words: { name: "Words & Oddities" },
    holiday: { name: "Holiday & Winter", featured: true },
  };
  const timerOn = () => localStorage.getItem("fib_timed") === "1";
  function localRuns() {
    try { return JSON.parse(localStorage.getItem("fib_runs")) || []; } catch { return []; }
  }
  function saveLocalRuns(list) {
    localStorage.setItem("fib_runs", JSON.stringify(list.slice(-1000)));
  }
  async function openRun(kind, theme) {
    A.view = null;
    if (!canPlay(kind, theme)) return openPaywall(kind, theme);
    const busy = setTimeout(() => wake.show("Opening the case files…"), 700);
    try {
      await loadBank();
      await loadExtra();
    } catch {
      return toast("Couldn't load the cases. Check your connection and try again.");
    } finally {
      clearTimeout(busy);
      wake.hide();
    }
    const pool = [...bank, ...(extraBank || [])].filter((q) => kind !== "theme" || q.pack === theme);
    if (pool.length < PER_DAY) return toast("That theme isn't ready yet.");
    D.mode = kind;
    D.theme = kind === "theme" ? theme : null;
    D.seed = Math.floor(Math.random() * 2 ** 31);
    D.n = 0;
    D.archive = false;
    D.qs = buildRandomCase(pool, D.seed);
    D.prog = { n: 0, picks: [], timed: timerOn() };
    D.timed = D.prog.timed;
    D.global = null;
    D.showing = null;
    D.xpGain = null;
    D.view = "play";
    sfx.enter();
    render();
    window.scrollTo(0, 0);
  }
  // a finished Unlimited / Theme case: kept on this device and saved to your account
  async function recordRun() {
    const run = {
      id: Array.from({ length: 16 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 36)]).join(""),
      kind: D.mode,
      theme: D.theme,
      score: caseScore(D.qs, D.prog.picks),
      timed: !!D.prog.timed,
      played: Date.now(),
      synced: false,
    };
    const list = localRuns();
    list.push(run);
    saveLocalRuns(list);
    markSeen(D.qs);
    if (A.token) {
      const r = await acctApi("/api/me/run", run);
      if (r.ok) {
        const l2 = localRuns();
        const me = l2.find((x) => x.id === run.id);
        if (me) me.synced = true;
        saveLocalRuns(l2);
        if (A.serverRuns) { A.serverRuns.push({ kind: run.kind, theme: run.theme, score: run.score, timed: run.timed }); cacheAccount(); }
      }
    }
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
    if (p && p.sig && (!sig || p.sig === sig)) return { n, sig: p.sig, picks: p.picks || [], score: p.score, sent: !!p.sent, live: !!p.live, timed: !!p.timed };
    return { n, sig, picks: [] };
  }
  function saveProgress(p) {
    const m = allCases();
    m[p.n] = { sig: p.sig, picks: p.picks, score: p.score, sent: !!p.sent, live: !!p.live, timed: !!p.timed };
    localStorage.setItem("fib_cases", JSON.stringify(m));
    syncSoon(p.n);
  }
  // your record is worked out from your case history (see computeStats);
  // only cases finished on their own day count toward it, past cases are just for fun
  function loadStats() {
    return computeStats(allCases());
  }
  // older versions kept a separate record: mark the cases it counted as played on the day
  (function migrateStats() {
    try {
      const old = JSON.parse(localStorage.getItem("fib_stats"));
      if (!old || !old.last) return localStorage.removeItem("fib_stats");
      const m = allCases();
      for (let n = old.last - Math.max(0, old.streak - 1); n <= old.last; n++)
        if (m[n] && (m[n].picks || []).length >= PER_DAY) m[n].live = true;
      localStorage.setItem("fib_cases", JSON.stringify(m));
      localStorage.removeItem("fib_stats");
    } catch {}
  })();
  const currentStreak = (st) => st.streak; // already counts streak savers, as of today
  // streak savers you can hold: 2, or 3 with Unlimited
  const maxSavers = () => (typeof A !== "undefined" && A.user && A.user.unlimited ? 3 : 2);
  const saverLine = (st) =>
    st.streak
      ? `${ART.icon("ice", "saver")}${st.savers ? `${st.savers} streak saver${st.savers === 1 ? "" : "s"}` : `Streak saver in ${FibProgress.SAVER_EVERY - (st.streak % FibProgress.SAVER_EVERY)} day${FibProgress.SAVER_EVERY - (st.streak % FibProgress.SAVER_EVERY) === 1 ? "" : "s"}`}`
      : "";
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
  // ---- practice bots ----
  // While Fibillion is new, 100 bot detectives "play" each Daily so the first real players have something to
  // compare against. Every player sees the same bots for a case. As real players arrive the bots step aside
  // one for one, and from 100 real players on, the stats are real players only. The ⓘ next to the stats says so.
  const BOT_POOL = 100;
  function botsFor(n, realPlayers) {
    const count = Math.max(0, BOT_POOL - realPlayers);
    if (!count || !D.qs || D.qs.length !== PER_DAY) return null;
    const rnd = rngFrom(0xb07 + n * 7919);
    const fakes = D.qs.map((q) => q.options.findIndex((o) => o.fake));
    const hard = D.qs.map(() => (rnd() - 0.5) * 0.4); // some fakes are trickier than others
    const dist = new Array(PER_DAY + 1).fill(0);
    const perQ = Array.from({ length: PER_DAY }, () => [0, 0, 0, 0, 0]);
    for (let b = 0; b < BOT_POOL; b++) {
      const skill = 0.28 + 0.62 * ((rnd() + rnd() + rnd()) / 3); // most bots are middling, a few are sharp
      let score = 0;
      const picks = fakes.map((fk, i) => {
        if (rnd() < Math.min(0.97, Math.max(0.08, skill - hard[i]))) { score++; return fk; }
        const reals = [0, 1, 2, 3, 4].filter((k) => k !== fk);
        return reals[Math.floor(rnd() * reals.length)];
      });
      if (b >= count) continue; // same bots every time; the extra ones just sit out
      dist[score]++;
      picks.forEach((p, i) => perQ[i][p]++);
    }
    return { count, dist, perQ };
  }
  function withBots(g, n) {
    if (!g) return g;
    const real = g.players || 0;
    const bots = botsFor(n, real);
    if (!bots) return { ...g, bots: 0 };
    return {
      ...g,
      bots: bots.count,
      players: real + bots.count,
      dist: g.dist.map((v, i) => v + bots.dist[i]),
      perQ: g.perQ.map((row, i) => row.map((v, k) => v + bots.perQ[i][k])),
    };
  }
  const botNote = () => (D.global && D.global.bots ? `<button class="infobtn" data-info="bots" aria-label="About these numbers">i</button>` : "");

  async function fetchGlobal(n) {
    try {
      const r = await fetch("/api/daily/" + n, { cache: "no-cache" });
      if (!r.ok) return;
      const g = await r.json();
      if (D.n === n) { D.global = withBots(g, n); if (D.view && !S) render(); }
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
        if (D.n === p.n) { D.global = withBots(j.stats, p.n); if (D.view && !S) render(); }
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
    A.view = null;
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
    D.mode = "daily";
    D.theme = null;
    D.xpGain = null;
    D.n = n;
    D.archive = n !== caseNumber();
    D.qs = buildCase(n);
    D.prog = loadProgress(n, caseSig(D.qs));
    // the timer setting is locked in when a case starts
    if (!D.prog.picks.length) D.prog.timed = timerOn();
    D.timed = !!D.prog.timed;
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

  function modeLabel() {
    const tm = D.timed ? ART.icon("timer") : "";
    if (D.mode === "unlimited") return `${tm}UNLIMITED`;
    if (D.mode === "theme") return `${tm}${ART.theme(D.theme, 20, "pillart")}THEME`;
    return `${tm}${D.archive ? "PAST " : ""}CASE #${D.n}`;
  }
  function dailyTopbar() {
    return `
      <div class="topbar">
        <button class="ghost back" id="home">← Home</button>
        <div class="pill">${modeLabel()}</div>
        ${muteBtn()}
      </div>`;
  }

  // first-time walkthrough (also reachable from "How it works")
  // the how-to-play example: one obvious fake among four toppings everyone knows
  const TUT_Q = [{ t: "Pepperoni" }, { t: "Mushrooms" }, { t: "Pineapple" }, { t: "Marshmallow Fluff", fake: true }, { t: "Black olives" }];
  function tutReveal(found) {
    const box = $("#tutdemo");
    if (!box || box.classList.contains("solved")) return;
    box.classList.add("solved");
    box.querySelectorAll(".tdo").forEach((b) => {
      const o = TUT_Q[+b.dataset.k];
      b.disabled = true;
      b.classList.add("revealed", o.fake ? "isfake" : "isreal");
      b.insertAdjacentHTML("beforeend", o.fake
        ? `<span class="dstamp fake slam">FAKE!</span><svg class="circled" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path d="M150 6 C 238 4, 296 18, 294 42 C 292 66, 222 76, 148 75 C 70 74, 6 64, 7 40 C 8 16, 70 6, 160 9 C 190 10, 214 13, 232 17" pathLength="1"/></svg>`
        : `<span class="tick" style="--d:${80 + +b.dataset.k * 60}ms">${ART.icon("check")}<i>REAL</i></span>`);
    });
    $("#tuthint").innerHTML = found ? `<b class="okword">That's it!</b> Every question works like this. Seven a day.` : `<b>There it is.</b> Marshmallow Fluff on pizza? Fake. Every question works like this.`;
    $("#tutshow").style.visibility = "hidden";
    found ? sfx.ding() : sfx.pop();
    buzz(found ? "good" : "soft");
  }
  function wireTutDemo() {
    document.querySelectorAll(".tdo").forEach((b) => (b.onclick = () => {
      const o = TUT_Q[+b.dataset.k];
      if (o.fake) return tutReveal(true);
      // a real one: check it off and let them try again
      if (b.classList.contains("isreal")) return;
      b.classList.add("revealed", "isreal");
      b.disabled = true;
      b.insertAdjacentHTML("beforeend", `<span class="tick">${ART.icon("check")}<i>REAL</i></span>`);
      $("#tuthint").innerHTML = `<b>${esc(o.t)} is real.</b> Try again: which one is the fake?`;
      sfx.pop();
      buzz("bad");
    }));
    if ($("#tutshow")) $("#tutshow").onclick = () => tutReveal(false);
  }
  function renderDailyTut() {
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="home">← Home</button>
        <div class="pill">HOW IT WORKS</div>
        ${muteBtn()}
      </div>
      <div class="card tut tilt-l">
        <div class="tape"></div>
        <h2 class="tuth">HOW TO PLAY</h2>
        <div class="tstep"><span class="tn">1</span><div><b>Each question shows five answers.</b></div></div>
        <div class="tstep"><span class="tn">2</span><div><b>Four are real. One is a fake</b> we made up.</div></div>
        <div class="tstep"><span class="tn">3</span><div><b>Find the fake.</b> The real answers you know help you rule things out.</div></div>
      </div>
      <div class="card tutdemo" id="tutdemo">
        <div class="catlabel">TRY ONE</div>
        <div class="prompt">Name a pizza topping</div>
        <p class="tuthint" id="tuthint">Tap the one you think is <b class="fakeword">fake</b>.</p>
        <div class="stack">
          ${TUT_Q.map((o, k) => `<button class="option dopt tdo" data-k="${k}"><span class="num" aria-hidden="true">${String.fromCharCode(65 + k)}</span><span class="otext">${esc(o.t)}</span></button>`).join("")}
        </div>
        <button class="ghost" id="tutshow">Show me</button>
      </div>
      <button id="tutgo">${D.prog && D.prog.picks.length < PER_DAY ? "Got it. Open the case" : "Got it"}</button>`;
    wireTutDemo();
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
    return `<div class="fact pinned"><i class="pin" aria-hidden="true"></i><div class="fh">Wait, that's REAL?!</div><b>${esc(o.t)}:</b> ${esc(o.f)}</div>`;
  }

  const QUESTION_SECONDS = 20;
  let qTimer = null;
  function clearQTimer() {
    clearInterval(qTimer);
    qTimer = null;
  }
  function startQTimer(onExpire) {
    clearQTimer();
    let warned = -1;
    const step = () => {
      const bar = $("#qbar"), sec = $("#qsec");
      if (!bar || D.view !== "play" || D.showing !== null || S || A.view) return clearQTimer();
      const left = D.qDeadline - Date.now();
      const total = QUESTION_SECONDS * 1000;
      bar.style.transform = `scaleX(${Math.max(0, Math.min(1, left / total))})`;
      bar.classList.toggle("low", left < 5000);
      const s2 = Math.max(0, Math.ceil(Math.min(left, total) / 1000));
      sec.textContent = s2 + "s";
      if (left < 5000 && s2 !== warned && s2 > 0) { warned = s2; sfx.tick(); }
      if (left <= 0) { clearQTimer(); onExpire(); }
    };
    step();
    qTimer = setInterval(step, 100);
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
      <div class="dsk play-dsk">
      <div class="dsk-l">
      <div class="sqrow">${squares(D.qs, picks, i)}</div>
      <div class="card">
        <div class="catlabel">${esc(q.cat)} · ${i + 1} of ${PER_DAY}</div>
        <div class="prompt">${typeIn(`${D.mode}${D.n || D.seed}-${i}`, q.p)}</div>
        ${
          answered
            ? `<div class="reactrow">
                 ${fibFace({ mood: gotIt ? "happy" : "fooled", size: 66, cls: Date.now() - D.answeredAt < 700 ? (gotIt ? "pop" : "wobble") : "" })}
                 <div>
                   <div class="result-banner ${gotIt ? "good" : "bad"}">${gotIt ? "Caught the fake!" : D.timedOut === i ? "Time's up!" : "Fooled! That one's real."}</div>
                   ${pct !== null ? `<div class="gpct">${pct}% of detectives caught this <span class="nw">fake${botNote()}</span></div>` : ""}
                 </div>
               </div>`
            : `<p class="instruct">Four of these are <b>real</b>. One is <b>fake</b>. Find the fake.</p>
               ${D.timed ? `<div class="qtimer"><div class="qtrack"><div class="qbar" id="qbar"></div></div><span id="qsec"></span></div>` : ""}`
        }
      </div>
      ${
        !answered && i === 0 && D.mode === "daily" && D.challenge && D.challenge.n === D.n && D.challenge.from
          ? `<div class="chbanner mlast"><b>${esc(D.challenge.from)}</b> ${D.challenge.score != null ? `scored <b>${D.challenge.score}/7</b> on this case. Can you beat that?` : "challenged you to this case."}</div>`
          : ""
      }
      ${!answered && i === 0 ? fibby(true, "sm mlast") : ""}
      </div>
      <div class="dsk-r">
      <div class="stack ${answered ? "thud" : ""}">
        ${q.options
          .map((o, k) => {
            const cls = answered ? `revealed ${o.fake ? "isfake" : "isreal"} ${k === pick ? "mypick" : ""}` : "";
            return `<button class="option dopt ${cls}" data-k="${k}" ${answered ? "disabled" : ""}>
              <span class="num" aria-hidden="true">${String.fromCharCode(65 + k)}</span><span class="otext">${esc(o.t)}</span>
              ${answered ? (o.fake ? `<span class="dstamp fake slam">FAKE!</span>` : `<span class="tick" style="--d:${120 + k * 70}ms" title="Real">${ART.icon("check")}<i>REAL</i></span>`) : ""}
              ${answered && k === pick ? `<span class="tag">YOUR PICK</span>` : ""}
            </button>`;
          })
          .join("")}
      </div>
      ${answered ? factBox(q, pick) : ""}
      ${answered ? `<button id="dnext">${picks.length >= PER_DAY ? "Close the case" : "Next →"}</button>` : ""}
      </div>
      </div>`;

    const answer = (k, timedOut) => {
      if (D.showing !== null) return;
      clearQTimer();
      if (D.prog.picks.length === PER_DAY - 1) D.xpBefore = myProgress(); // measure XP before the case counts
      D.prog.picks.push(k);
      D.timedOut = timedOut ? i : null;
      if (D.prog.picks.length >= PER_DAY) {
        D.prog.score = caseScore(D.qs, D.prog.picks);
        if (D.mode === "daily" && D.n === caseNumber()) D.prog.live = true; // finished on its own day: counts toward your record
      }
      if (D.mode === "daily") saveProgress(D.prog);
      D.showing = D.prog.picks.length - 1;
      D.answeredAt = Date.now();
      const ok = q.options[k].fake;
      sfx.thud();
      setTimeout(ok ? sfx.ding : sfx.buzz, 140);
      setTimeout(() => buzz(ok ? "good" : "bad"), 140);
      poly.jolt(ok ? 0.6 : 1);
      render();
      thump(!ok);
    };
    app.querySelectorAll(".dopt:not([disabled])").forEach((b) => (b.onclick = () => answer(+b.dataset.k)));
    // timer: 20 seconds per question once the prompt has typed out; running out counts as fooled
    if (D.timed && !answered) {
      const key = `${D.mode}${D.n || D.seed}-${i}`;
      if (D.qKey !== key) {
        D.qKey = key;
        D.qDeadline = Date.now() + q.p.length * TYPE_MS + QUESTION_SECONDS * 1000;
      }
      startQTimer(() => {
        const wrong = q.options.findIndex((o) => !o.fake);
        sfx.buzz();
        answer(wrong, true);
      });
    }
    if ($("#dnext"))
      $("#dnext").onclick = () => {
        D.showing = null;
        if (D.prog.picks.length >= PER_DAY) {
          const before = D.xpBefore || myProgress();
          D.xpBefore = null;
          if (D.mode === "daily") submitResult();
          else recordRun();
          const after = myProgress();
          D.xpGain = { xp: after.xp - before.xp, rankUp: after.rank.level > before.rank.level ? after.rank.name : null, badges: after.badges.filter((b) => !before.badges.includes(b)) };
          D.view = "results";
          sfx.fanfare();
          setTimeout(celebrate, 900);
        }
        render();
        window.scrollTo(0, 0);
        if (D.view === "results" && caseScore(D.qs, D.prog.picks) === PER_DAY) setTimeout(shreds, 350);
      };
  }

  function shareText() {
    const score = caseScore(D.qs, D.prog.picks);
    const grid = D.qs.map((q, i) => (q.options[D.prog.picks[i]].fake ? (SET.colorblind ? "🟦" : "🟩") : SET.colorblind ? "🟧" : "🟥")).join("");
    const t = D.prog && D.prog.timed ? " · timed" : "";
    const title = D.mode === "unlimited" ? "Fibillion Unlimited" : D.mode === "theme" ? `Fibillion · ${(THEME_INFO[D.theme] || {}).name || "Theme"}` : `Fibillion Case #${D.n}`;
    return `${title}${t}\n${score}/${PER_DAY} · ${RANK_FOR(score)}\n${grid}\n${location.origin}`;
  }

  // the share text, drawn as a little case-file ticket (what gets copied is the plain text version)
  function sharePreview() {
    const [title, line2, , url] = shareText().split("\n");
    const marks = D.qs.map((q, i) => (q.options[D.prog.picks[i]].fake ? "hit" : "miss"));
    return `<div class="sharecard" aria-label="${esc(shareText())}">
      <div class="sct">${esc(title.replace(/ · timed$/, ""))}<span class="scf">${D.prog && D.prog.timed ? ART.icon("timer") : ""}</span></div>
      <div class="scs">${esc(line2)}</div>
      <div class="sqrow scgrid">${marks.map((m) => `<span class="sq ${m}"></span>`).join("")}</div>
      <div class="scu">${esc(url.replace(/^https?:\/\//, ""))}</div>
    </div>`;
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
      const tilt = [-0.035, 0.026, -0.009][i % 3];
      g.save();
      g.translate(x + sz / 2, 340 + sz / 2);
      g.rotate(tilt);
      g.fillStyle = "rgba(31,27,22,0.85)"; // ink shadow
      g.fillRect(-sz / 2 + 5, -sz / 2 + 5, sz, sz);
      g.fillStyle = hit ? GOOD() : BAD();
      g.fillRect(-sz / 2, -sz / 2, sz, sz);
      g.strokeStyle = "#1f1b16";
      g.lineWidth = 4;
      g.strokeRect(-sz / 2, -sz / 2, sz, sz);
      g.fillStyle = "#fffdf6";
      g.font = `52px ${TYPE}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(hit ? "✓" : "✗", 0, 3);
      g.restore();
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

  function detailsOpen() {
    const saved = localStorage.getItem("fib_details");
    if (saved === "1" || saved === "0") return saved === "1";
    return window.matchMedia("(min-width: 960px)").matches;
  }
  function renderDailyResults() {
    const daily = D.mode === "daily";
    const score = caseScore(D.qs, D.prog.picks);
    const st = loadStats();
    const streak = currentStreak(st, D.n);
    const maxDist = Math.max(1, ...st.dist);
    const perfect = st.dist[7] || 0;
    const beat = daily ? beatPct(score) : null;
    const g = D.global;
    const prog = myProgress();
    const theme = THEME_INFO[D.theme] || {};
    const label = daily ? `${D.archive ? "Past case" : "Case"} #${D.n} closed` : D.mode === "unlimited" ? "Unlimited case closed" : `${theme.name || "Theme"} case closed`;
    const ch = daily && D.challenge && D.challenge.n === D.n && D.challenge.from ? D.challenge : null;
    app.innerHTML = `
      ${dailyTopbar()}
      <div class="dsk res-dsk">
      <div class="dsk-l">
      <div class="card center tilt-l">
        <div class="tape"></div>
        <label>${label}${D.prog.timed ? " · timed" : ""}</label>
        <div class="suspect">${fibFace({ mood: score >= 4 ? "happy" : "fooled", outfit: outfitFor(score), size: 128, cls: "pop" })}</div>
        <div class="bigscore">${score}<span>/${PER_DAY}</span></div>
        <div class="rankstamp">${RANK_FOR(score)}</div>
        <div class="sqrow big">${squares(D.qs, D.prog.picks, -1)}</div>
        ${
          ch && ch.score != null
            ? `<div class="chresult ${score > ch.score ? "win" : score === ch.score ? "tie" : "lose"}">You <b>${score}</b> · ${esc(ch.from)} <b>${ch.score}</b><span>${score > ch.score ? "You win the challenge!" : score === ch.score ? "Dead even." : `${esc(ch.from)} wins this one.`}</span></div>`
            : ""
        }
        ${
          !daily
            ? ""
            : beat !== null && beat > 0
            ? `<p class="beat">You beat <b>${beat}%</b> of ${g.players.toLocaleString()} <span class="nw">detectives${botNote()}</span></p>`
            : beat === 0
            ? `<p class="beat">Tough case. ${g.players.toLocaleString()} detectives have tried it so <span class="nw">far.${botNote()}</span></p>`
            : `<p class="muted">You're one of the first detectives on this case.</p>`
        }
        <div class="xpbox">
          ${D.xpGain && D.xpGain.xp > 0 ? `<div class="xpgain">+${D.xpGain.xp} XP</div>` : ""}
          <div class="xprank"><b>${esc(prog.rank.name)}</b><span>${prog.rank.next ? `${prog.xp.toLocaleString()} / ${prog.rank.nextXp.toLocaleString()} XP` : `${prog.xp.toLocaleString()} XP · top rank`}</span></div>
          <div class="xpbar"><i style="width:${prog.rank.pct}%"></i></div>
        </div>
        <div class="sharebtns">
          <button id="share">Share result</button>
          ${daily ? `<button id="shareimg" class="alt">Share image</button>` : ""}
        </div>
        ${daily ? `<button class="ghost chbtn" id="challenge">Challenge a friend to this case</button>` : ""}
        ${daily && !D.archive ? `<p class="muted">Next case in <b id="countdown">--:--:--</b></p>` : ""}
      </div>
      <div class="resbtns">
      ${
        daily
          ? `<div class="morebtns">
              <button id="unl">Unlimited</button>
              <button class="alt" id="themes">Themes</button>
            </div>
            ${A.user ? `<button class="alt" id="myfile">Your detective file</button>` : ""}
            <button class="alt" id="past">${D.archive ? "More past cases" : "Play past cases"}</button>
            <button class="alt" id="friends">Play with friends</button>`
          : `<button id="again">${canPlay(D.mode, D.theme) ? "" : ART.icon("lock")}Next ${D.mode === "theme" ? (theme.name || "theme") : "Unlimited"} case →</button>
             <div class="morebtns">
               <button class="alt" id="themes">Themes</button>
               <button class="alt" id="home2">Home</button>
             </div>`
      }
      </div>
      </div>
      <div class="dsk-r">
      ${daily && A.user ? `<div class="card" id="friendsToday"><h2>FRIENDS ON THIS CASE</h2><p class="muted">Loading…</p></div>` : ""}
      ${
        A.user
          ? ""
          : `<div class="card center savecard">
              <h2>${daily ? "DON'T LOSE YOUR STREAK" : "KEEP YOUR XP"}</h2>
              <p class="muted">Make a free account to keep your streak, rank and badges on any phone or computer. No email needed.</p>
              <button id="mkacct">Create an account</button>
              <button class="ghost" id="hasacct">I have an account</button>
            </div>`
      }
      <details class="casedetails" id="casedetails" ${detailsOpen() ? "open" : ""}>
        <summary><span>Case details</span><small>${daily && !D.archive ? "Your record, " : ""}the evidence board and your share card</small></summary>
      ${
        !daily || D.archive
          ? ""
          : `<div class="card">
        <h2>YOUR RECORD</h2>
        <div class="stats">
          <div><b>${st.played}</b><span>Played</span></div>
          <div><b>${streak}</b><span>Streak</span></div>
          <div><b>${st.best}</b><span>Best streak</span></div>
          <div><b>${perfect}</b><span>Perfect</span></div>
        </div>
        ${streak ? `<p class="muted saverrow">${saverLine(st)}<span> · earn one every 7 days in a row; a missed day uses one instead of ending your streak</span></p>` : ""}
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
      <div class="card center sharecardbox">
        <h2>YOUR SHARE CARD</h2>
        ${sharePreview()}
      </div>
      </details>
      </div>
      </div>`;
    $("#share").onclick = share;
    if ($("#shareimg")) $("#shareimg").onclick = shareCard;
    if ($("#challenge")) $("#challenge").onclick = sendChallenge;
    if ($("#friends")) $("#friends").onclick = goHome;
    if ($("#home2")) $("#home2").onclick = goHome;
    if ($("#past")) $("#past").onclick = openArchive;
    if ($("#unl")) $("#unl").onclick = () => openRun("unlimited");
    if ($("#themes")) $("#themes").onclick = openThemes;
    if ($("#again")) $("#again").onclick = () => openRun(D.mode, D.theme);
    const backToResults = () => { D.view = "results"; render(); window.scrollTo(0, 0); };
    if ($("#mkacct")) $("#mkacct").onclick = () => openAccount("signup", backToResults);
    if ($("#hasacct")) $("#hasacct").onclick = () => openAccount("signin", backToResults);
    if ($("#myfile")) $("#myfile").onclick = () => openAccount("profile", backToResults);
    if ($("#friendsToday")) loadFriendsToday(D.n, score, backToResults);
    const det = $("#casedetails");
    if (det) det.addEventListener("toggle", () => {
      try { localStorage.setItem("fib_details", det.open ? "1" : "0"); } catch {}
      if (det.open) requestAnimationFrame(drawString); // the evidence string needs the board on screen to measure it
    });
    tick();
    drawString();
  }

  // ---- friends' scores on the case you just finished ----
  async function loadFriendsToday(n, myScore, back) {
    const box = $("#friendsToday");
    const r = await acctApi("/api/friends?n=" + n);
    if (!box || !box.isConnected || D.n !== n) return;
    if (!r.ok) return (box.innerHTML = `<h2>FRIENDS ON THIS CASE</h2><p class="muted">Couldn't load your friends.</p>`);
    A.friendCount = r.friends.length;
    const me = { ...A.user, today: { score: myScore, timed: !!D.prog.timed }, me: true };
    const rows = [me, ...r.friends].sort((a, b) => (b.today && b.today.score != null ? b.today.score : -1) - (a.today && a.today.score != null ? a.today.score : -1));
    box.innerHTML = `
      <h2>FRIENDS ON THIS CASE</h2>
      ${
        r.friends.length
          ? `<div class="flist">${rows
              .map(
                (f) => `<div class="frow2 ${f.me ? "me" : ""}">
                  ${avatar({ color: lookOf(f).color, outfit: lookOf(f).outfit }, 26)}
                  <span class="fn">${esc(f.username)}${f.me ? " (you)" : ""}</span>
                  <span class="fs">${f.today && f.today.score != null ? `${f.today.score}/7${f.today.timed ? ART.icon("timer") : ""}` : f.today && f.today.playing ? "playing…" : "not yet"}</span>
                </div>`
              )
              .join("")}</div>`
          : `<p class="muted">Add friends to see how they did on the same case.</p>`
      }
      <button class="ghost small-btn" id="managefr">${r.friends.length ? "Friends" : "Add friends"}</button>`;
    $("#managefr").onclick = () => openAccount("friends", back);
  }

  // ---- challenge links: "I got 5/7 on Case #12, beat me" ----
  function challengeUrl() {
    const u = new URL(location.origin + "/");
    u.searchParams.set("c", D.n);
    if (A.user) u.searchParams.set("from", A.user.username);
    return u.toString();
  }
  async function sendChallenge() {
    const score = caseScore(D.qs, D.prog.picks);
    const url = challengeUrl();
    const text = `I got ${score}/7 on Fibillion Case #${D.n}. Think you can spot the fakes better?`;
    try {
      if (navigator.share && window.isSecureContext) return void (await navigator.share({ text, url }));
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text + " " + url);
        return toast("Challenge link copied. Send it to a friend!");
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    toast(copyText(text + " " + url) ? "Challenge link copied. Send it to a friend!" : url);
  }
  // opened from a challenge link
  async function openChallenge(n, from) {
    D.challenge = { n, from: from || null, score: null };
    if (from) {
      try {
        const r = await fetch(`/api/challenge?u=${encodeURIComponent(from)}&n=${n}`);
        const j = await r.json();
        if (j.ok) D.challenge = { n, from: j.from.username, score: j.from.score, look: j.from };
      } catch {}
    }
    openDaily(n);
  }

  // ---- themes ----
  async function openThemes() {
    A.view = null;
    D.view = "themes";
    D.mode = null;
    render();
    window.scrollTo(0, 0);
  }
  function renderThemes() {
    const runs = localRuns();
    const playedIn = (id) => runs.filter((r) => r.kind === "theme" && r.theme === id).length;
    const ids = Object.keys(THEME_INFO).sort((a, b) => (THEME_INFO[b].featured ? 1 : 0) - (THEME_INFO[a].featured ? 1 : 0));
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="home">← Home</button>
        <div class="pill">MORE CASES</div>
        ${muteBtn()}
      </div>
      <div class="dsk thm-dsk">
      <div class="card center">
        <h2>UNLIMITED</h2>
        <p class="muted" style="margin-top:-4px">Random cases from every category, as many as you want. Doesn't touch your Daily streak.</p>
        <button id="unl">${hasUnlimited() ? "Play an Unlimited case" : `${ART.icon("lock")}Unlock Unlimited · $5`}</button>
        ${timerToggle()}
      </div>
      <div class="card">
        <h2>THEMES</h2>
        <p class="muted" style="margin-top:-4px">Seven prompts from one category. Finish a case in every theme for the Theme Hunter badge.</p>
        <div class="themes">
          ${ids
            .map((id) => {
              const t = THEME_INFO[id];
              const n = playedIn(id);
              return `<button class="theme ${t.featured ? "featured" : ""}" data-t="${id}">
                <span class="ti">${ART.theme(id, 52)}</span><b>${esc(t.name)}</b><span class="tp">${t.featured ? "New for December · " : ""}${hasUnlimited() ? (n ? `${n} played` : "Not played yet") : themeUsed(id) ? `${ART.icon("lock")}Free case used` : "1 free case"}</span>
              </button>`;
            })
            .join("")}
        </div>
      </div>
      </div>`;
    $("#unl").onclick = () => openRun("unlimited");
    app.querySelectorAll(".theme").forEach((b) => (b.onclick = () => openRun("theme", b.dataset.t)));
    wireTimerToggle();
  }
  function timerToggle() {
    return `<button class="toggle timertoggle ${timerOn() ? "on" : ""}" id="timertg"><span>${ART.icon("timer")}Timer</span><small>${timerOn() ? "On: 20 seconds a question, +25% XP" : "Off"}</small></button>`;
  }
  function wireTimerToggle() {
    if ($("#timertg"))
      $("#timertg").onclick = () => {
        localStorage.setItem("fib_timed", timerOn() ? "0" : "1");
        const b = $("#timertg");
        b.outerHTML = timerToggle();
        wireTimerToggle();
        sfx.pop();
      };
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
        ${streak ? `<p class="muted streakline">${ART.icon("flame")}${streak}-day streak</p><p class="muted saverline" title="Play 7 days in a row to earn a streak saver. If you miss a day, it keeps your streak alive.">${saverLine(st)}</p>` : ""}
        ${timerToggle()}
        <div class="dlinks"><button class="ghost" id="dhow">How it works</button><button class="ghost" id="dpast">Past cases</button><button class="ghost" id="dmore">Unlimited &amp; themes</button></div>
        ${A.user ? "" : `<p class="muted small savehint"><button class="linkish" id="dsave">Sign in</button> to keep your streak on every device.</p>`}
      </div>`;
  }

  // ======================= ACCOUNTS =======================
  // Username + password. The session token lives in localStorage; Daily Case history syncs to the
  // account so it follows you to any device, and party games you finish are saved to your profile.
  const A = { view: null, token: localStorage.getItem("fib_token") || "", user: null, profile: null, recovery: null, busy: false, err: "", after: null, partyRows: [], serverRuns: null, friendCount: 0, incoming: 0 };
  try { A.user = JSON.parse(localStorage.getItem("fib_user")) || null; } catch {}
  try { Object.assign(A, JSON.parse(localStorage.getItem("fib_acct_cache")) || {}); } catch {}
  function cacheAccount() {
    localStorage.setItem("fib_acct_cache", JSON.stringify({ partyRows: A.partyRows, serverRuns: A.serverRuns, friendCount: A.friendCount }));
  }

  // ---- rank + badges (same rules as the server, in progress.js) ----
  function myProgress() {
    const runs = A.user && A.serverRuns ? [...A.serverRuns, ...localRuns().filter((r) => !r.synced)] : localRuns();
    return FibProgress.compute({ daily: allCases(), runs, party: A.user ? A.partyRows || [] : [], friends: A.user ? A.friendCount || 0 : 0, maxSavers: maxSavers() });
  }
  const badgeInfo = (id) => FibProgress.BADGES.find((b) => b.id === id);
  // promotion + new badges, one toast at a time
  function celebrate() {
    const g = D.xpGain;
    if (!g) return;
    const msgs = [];
    if (g.rankUp) msgs.push([`Promoted to ${g.rankUp}!`, ART.icon("medal")]);
    for (const id of g.badges) {
      const b = badgeInfo(id);
      if (b) msgs.push([`New badge: ${b.name}`, ART.badge(id)]);
    }
    msgs.forEach(([m, ic], i) => setTimeout(() => { toast(m, ic); sfx.ding(); }, i * 2800));
  }

  async function acctApi(path, body, method) {
    const headers = { "Content-Type": "application/json" };
    if (A.token) headers.Authorization = "Bearer " + A.token;
    let r;
    try {
      r = await fetch(path, { method: method || (body ? "POST" : "GET"), headers, body: body ? JSON.stringify(body) : undefined, cache: "no-store" });
    } catch {
      return { ok: false, error: "Can't reach the lab. Check your connection and try again." };
    }
    let j = {};
    try { j = await r.json(); } catch {}
    if (r.status === 401 && A.token && !/\/api\/(login|signup|reset)$/.test(path) && !/password|delete/.test(path)) signOutLocal(true);
    return { status: r.status, ...j, ok: !!j.ok };
  }
  function setSession(token, user) {
    A.token = token;
    A.user = user;
    localStorage.setItem("fib_token", token);
    localStorage.setItem("fib_user", JSON.stringify(user));
    if (!pendingName && user) { pendingName = user.username.slice(0, 14); localStorage.setItem("fib_name", pendingName); }
    if (ws && ws.readyState === 1) ws.send(JSON.stringify({ type: "auth", token }));
  }
  function signOutLocal(expired) {
    A.token = "";
    A.user = null;
    A.profile = null;
    A.partyRows = [];
    A.serverRuns = null;
    A.friendCount = 0;
    A.incoming = 0;
    localStorage.removeItem("fib_acct_cache");
    localStorage.removeItem("fib_token");
    localStorage.removeItem("fib_user");
    if (ws && ws.readyState === 1) ws.send(JSON.stringify({ type: "auth", token: null }));
    if (expired) toast("You were signed out. Sign in again to keep syncing.");
  }

  // bring the account's Daily history onto this device (and this device's onto the account)
  function mergeIntoLocal(daily) {
    const m = allCases();
    let changed = false;
    for (const [n, srv] of Object.entries(daily || {})) {
      const loc = m[n];
      if (loc && loc.sig === srv.sig && (loc.picks || []).length >= srv.picks.length) {
        if (srv.live && !loc.live) { loc.live = true; changed = true; }
        continue;
      }
      if (loc && loc.sig !== srv.sig && (loc.picks || []).length > srv.picks.length) continue;
      // finished on another device: it already counted in everyone's stats there
      m[n] = { sig: srv.sig, picks: srv.picks, score: srv.score ?? undefined, live: !!srv.live, timed: !!srv.timed, sent: srv.picks.length >= PER_DAY };
      changed = true;
    }
    if (changed) localStorage.setItem("fib_cases", JSON.stringify(m));
    return changed;
  }
  let syncTimer = null;
  async function syncCases(only) {
    if (!A.token) return;
    const all = allCases();
    const cases = only ? { [only]: all[only] } : all;
    const pending = only ? [] : localRuns().filter((x) => !x.synced);
    const r = await acctApi("/api/me/sync", { cases, runs: pending });
    if (!r.ok) return;
    if (pending.length) {
      const ids = new Set(pending.map((x) => x.id));
      saveLocalRuns(localRuns().map((x) => (ids.has(x.id) ? { ...x, synced: true } : x)));
    }
    if (!only) refreshAccountCache();
    A.user = r.user;
    localStorage.setItem("fib_user", JSON.stringify(r.user));
    if (mergeIntoLocal(r.daily)) {
      // another device was further along: refresh what's on screen
      if (D.view && D.n && (D.view === "play" || D.view === "results") && !D.showing) {
        const p = loadProgress(D.n, caseSig(D.qs));
        if (p.picks.length > D.prog.picks.length) {
          D.prog = p;
          if (p.picks.length >= PER_DAY) D.view = "results";
          render();
        }
      } else if (!S && !D.view && !A.view) {
        const card = app.querySelector(".card.daily");
        if (card && bank) { card.outerHTML = dailyCard(); wireDailyCard(); }
      }
    }
  }
  async function refreshAccountCache() {
    const r = await acctApi("/api/me/profile");
    if (!r.ok) return;
    A.profile = r;
    A.user = r.user;
    A.partyRows = r.partyRows || [];
    A.serverRuns = r.runs || [];
    A.friendCount = r.friends || 0;
    cacheAccount();
    const fr = await acctApi("/api/friends?n=" + caseNumber());
    if (fr.ok) {
      A.incoming = fr.incoming.length;
      A.friendCount = fr.friends.length;
      cacheAccount();
      const chip = app.querySelector(".acctbar");
      if (chip && !S && !D.view && !A.view) { chip.innerHTML = acctChip(); wireAcctChip(); }
    }
  }
  function syncSoon(n) {
    if (!A.token) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => syncCases(n), 600);
  }

  function openAccount(view, after) {
    A.view = view;
    A.err = "";
    A.after = after || A.after || null;
    render();
    window.scrollTo(0, 0);
    if (view === "profile") loadProfile();
    if (view === "friends") loadFriends();
    if (view === "settings" && !A.config) loadConfig().then(() => A.view === "settings" && render());
  }
  function closeAccount() {
    const after = A.after;
    A.view = null;
    A.after = null;
    if (after) return after();
    render();
    window.scrollTo(0, 0);
  }
  async function loadProfile() {
    if (!A.token) return openAccount("signin");
    const r = await acctApi("/api/me/profile");
    if (!r.ok) {
      if (!A.token) return openAccount("signin");
      A.err = r.error || "Couldn't load your profile.";
      return A.view === "profile" && render();
    }
    A.user = r.user;
    mergeIntoLocal(r.daily);
    A.profile = r;
    A.partyRows = r.partyRows || [];
    A.serverRuns = r.runs || [];
    A.friendCount = r.friends || 0;
    cacheAccount();
    if (A.view === "profile") render();
  }

  // home top bar: your detective badge on the left (rank + streak at a glance), one menu button on the right
  function acctChip() {
    const st = loadStats();
    const menu = `<button class="acct menu" id="gear" aria-label="Menu and settings">${ART.icon("gear")}<span class="mlabel">Menu</span>${A.incoming ? `<i class="dot" aria-label="${A.incoming} friend request${A.incoming === 1 ? "" : "s"}">${A.incoming}</i>` : ""}</button>`;
    if (!A.user) {
      return `<button class="acct badge out" id="acct"><span class="bavatar">${ART.icon("people")}</span><span class="bmeta"><b>Sign in</b><small>${st.streak ? `${ART.icon("flame")}${st.streak}-day streak` : "Save your streak"}</small></span></button>${menu}`;
    }
    const pg = myProgress();
    return `<button class="acct badge on" id="acct" aria-label="Your detective file">${avatar({ color: lookOf(A.user).color, outfit: lookOf(A.user).outfit }, 32)}<span class="bmeta"><b>${esc(A.user.username)}</b><small>${esc(pg.rank.name)}${st.streak ? ` · ${ART.icon("flame")}${st.streak}` : ""}</small></span></button>${menu}`;
  }
  function wireAcctChip() {
    if ($("#acct")) $("#acct").onclick = () => openAccount(A.user ? "profile" : "signin");
    if ($("#gear")) $("#gear").onclick = () => openAccount("settings");
  }

  // ---- forms ----
  function formShell(title, inner) {
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="aback">← Back</button>
        <div class="pill">${title}</div>
        ${muteBtn()}
      </div>
      ${inner}`;
    $("#aback").onclick = closeAccount;
  }
  function errLine() {
    return `<p class="aerr" role="alert">${A.err ? esc(A.err) : ""}</p>`;
  }
  function busy(btn, on, label) {
    A.busy = on;
    if (btn) { btn.disabled = on; if (label) btn.textContent = label; }
  }
  const val = (id) => ($(id) ? $(id).value : "");
  function showErr(msg) {
    A.err = msg;
    const el = app.querySelector(".aerr");
    if (el) el.textContent = msg;
    sfx.buzz();
  }
  function pwToggle() {
    app.querySelectorAll(".pwshow").forEach((b) => (b.onclick = () => {
      const inp = document.getElementById(b.dataset.for);
      inp.type = inp.type === "password" ? "text" : "password";
      b.textContent = inp.type === "password" ? "Show" : "Hide";
    }));
  }
  const pwField = (id, label, auto) => `
    <label for="${id}">${label}</label>
    <div class="pwrow"><input id="${id}" type="password" maxlength="200" autocomplete="${auto}" /><button type="button" class="ghost pwshow" data-for="${id}">Show</button></div>`;

  function renderSignin() {
    formShell("SIGN IN", `
      <div class="card stack tilt-l">
        <div class="tape"></div>
        <h2>WELCOME BACK, DETECTIVE</h2>
        <form id="aform" class="stack" novalidate>
          <label for="auser">Username</label>
          <input id="auser" type="text" maxlength="16" autocomplete="username" autocapitalize="off" spellcheck="false" value="${esc(A.lastUser || "")}" />
          ${pwField("apass", "Password", "current-password")}
          ${errLine()}
          <button id="ago" type="submit">Sign in</button>
        </form>
        <div class="alinks"><button class="ghost" id="tosignup">Create an account</button><button class="ghost" id="toreset">Forgot password?</button></div>
      </div>`);
    pwToggle();
    $("#tosignup").onclick = () => openAccount("signup");
    $("#toreset").onclick = () => openAccount("reset");
    $("#aform").onsubmit = async (e) => {
      e.preventDefault();
      if (A.busy) return;
      const username = val("#auser").trim(), password = val("#apass");
      A.lastUser = username;
      if (!username || !password) return showErr("Enter your username and password.");
      busy($("#ago"), true, "Signing in…");
      const r = await acctApi("/api/login", { username, password });
      busy($("#ago"), false, "Sign in");
      if (!r.ok) return showErr(r.error || "Couldn't sign in.");
      setSession(r.token, r.user);
      sfx.enter();
      await syncCases();
      toast(`Signed in as ${r.user.username}.`);
      closeAccount();
    };
    if (!("ontouchstart" in window)) $(A.lastUser ? "#apass" : "#auser").focus();
  }

  function renderSignup() {
    formShell("NEW DETECTIVE", `
      <div class="card stack tilt-l">
        <div class="tape"></div>
        <h2>CREATE AN ACCOUNT</h2>
        <p class="muted" style="margin-top:-4px">Keep your streak and stats on every device, and track your party games. No email needed.</p>
        <form id="aform" class="stack" novalidate>
          <label for="auser">Username</label>
          <input id="auser" type="text" maxlength="16" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="3 to 16 letters or numbers" />
          ${pwField("apass", "Password", "new-password")}
          <p class="muted small left">At least 6 characters.</p>
          ${errLine()}
          <button id="ago" type="submit">Create account</button>
        </form>
        <div class="alinks"><button class="ghost" id="tosignin">I already have an account</button></div>
      </div>`);
    pwToggle();
    $("#tosignin").onclick = () => openAccount("signin");
    $("#aform").onsubmit = async (e) => {
      e.preventDefault();
      if (A.busy) return;
      const username = val("#auser").trim(), password = val("#apass");
      if (!/^[A-Za-z0-9_]{3,16}$/.test(username)) return showErr("Usernames are 3 to 16 letters, numbers, or underscores.");
      if (password.length < 6) return showErr("Use at least 6 characters for your password.");
      busy($("#ago"), true, "Creating…");
      const r = await acctApi("/api/signup", { username, password });
      busy($("#ago"), false, "Create account");
      if (!r.ok) return showErr(r.error || "Couldn't create your account.");
      setSession(r.token, r.user);
      await syncCases(); // this device's Daily history becomes the account's
      A.recovery = r.recovery;
      sfx.fanfare();
      openAccount("recovery");
    };
    if (!("ontouchstart" in window)) $("#auser").focus();
  }

  function renderRecovery() {
    formShell("RECOVERY CODE", `
      <div class="card center tilt-l">
        <div class="tape"></div>
        <h2>SAVE THIS CODE</h2>
        <p class="muted">If you ever forget your password, this code is the only way back into your account. We'll only show it once.</p>
        <div class="reccode" id="reccode">${esc(A.recovery || "")}</div>
        <button class="alt" id="copyrec">Copy code</button>
        <p class="muted small">Screenshot it or put it in your notes app.</p>
        <button id="saved">I saved it</button>
      </div>`);
    $("#aback").style.visibility = "hidden";
    $("#copyrec").onclick = async () => {
      const t = A.recovery || "";
      try {
        if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(t); return toast("Copied!"); }
      } catch {}
      toast(copyText(t) ? "Copied!" : "Couldn't copy. Write it down instead.");
    };
    $("#saved").onclick = () => {
      A.recovery = null;
      toast(`You're signed in as ${A.user ? A.user.username : ""}.`);
      if (A.buying) { A.buying = false; closeAccount(); }
      else openAccount("profile");
    };
  }

  function renderReset() {
    formShell("FORGOT PASSWORD", `
      <div class="card stack tilt-l">
        <div class="tape"></div>
        <h2>USE YOUR RECOVERY CODE</h2>
        <p class="muted" style="margin-top:-4px">Enter the code you saved when you made your account, then pick a new password.</p>
        <form id="aform" class="stack" novalidate>
          <label for="auser">Username</label>
          <input id="auser" type="text" maxlength="16" autocomplete="username" autocapitalize="off" spellcheck="false" value="${esc(A.lastUser || "")}" />
          <label for="acode">Recovery code</label>
          <input id="acode" type="text" maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" />
          ${pwField("apass", "New password", "new-password")}
          ${errLine()}
          <button id="ago" type="submit">Reset password</button>
        </form>
        <p class="muted small">Lost your code too? Then the account can't be recovered. You can make a new one.</p>
      </div>`);
    pwToggle();
    $("#aform").onsubmit = async (e) => {
      e.preventDefault();
      if (A.busy) return;
      const username = val("#auser").trim(), recovery = val("#acode"), password = val("#apass");
      A.lastUser = username;
      if (!username || !recovery) return showErr("Enter your username and recovery code.");
      if (password.length < 6) return showErr("Use at least 6 characters for your new password.");
      busy($("#ago"), true, "Checking…");
      const r = await acctApi("/api/reset", { username, recovery, password });
      busy($("#ago"), false, "Reset password");
      if (!r.ok) return showErr(r.error || "Couldn't reset your password.");
      setSession(r.token, r.user);
      await syncCases();
      A.recovery = r.recovery; // the old code is used up, here's a new one
      toast("Password changed. Here's your new recovery code.");
      openAccount("recovery");
    };
  }

  // ---- profile ----
  // stats are worked out from the case history (only cases finished on their own day count)
  function computeStats(cases) {
    const live = Object.entries(cases)
      .map(([n, e]) => ({ n: +n, e }))
      .filter(({ e }) => e && e.live && (e.picks || []).length >= PER_DAY && Number.isInteger(e.score))
      .sort((a, b) => a.n - b.n);
    const st = { played: live.length, streak: 0, best: 0, last: 0, dist: [0, 0, 0, 0, 0, 0, 0, 0], total: 0, top: 0, savers: 0, saved: [] };
    for (const { e } of live) {
      st.dist[e.score]++;
      st.total += e.score;
      st.top = Math.max(st.top, e.score);
    }
    // streak + streak savers (shared rules in progress.js): a missed day uses a saver instead of ending the streak
    const info = FibProgress.streakInfo(live.map(({ n }) => n), caseNumber(), maxSavers());
    st.streak = info.streak;
    st.best = info.best;
    st.savers = info.savers;
    st.saved = info.saved;
    st.last = live.length ? live[live.length - 1].n : 0;
    return st;
  }
  const FIB_COLORS = ["#e4572e", "#f2c14e", "#4caf50", "#3a86ff", "#9b5de5", "#ff8c42", "#17bebb", "#f15bb5", "#8ac926", "#b08968", "#5c6bc0", "#90a4ae"];
  const lookOf = (u) => ({ color: (u && u.color) || "#63b86a", outfit: (u && u.outfit) || "" });
  const OUTFITS = [
    { outfit: "cap", name: "Rookie Cop", need: 4 },
    { outfit: "glass", name: "Magnifier", need: 5 },
    { outfit: "fedora", name: "Fedora", need: 6 },
    { outfit: "full", name: "Lie Detector", need: 7 },
  ];
  function renderProfile() {
    const u = A.user;
    if (!u) return renderSignin();
    const cases = allCases();
    const st = computeStats(cases);
    const today = caseNumber();
    const streak = currentStreak(st, today);
    const P = A.profile && A.profile.party;
    const avg = st.played ? (st.total / st.played).toFixed(1) : "–";
    const maxDist = Math.max(1, ...st.dist);
    const since = new Date(u.created).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    // last 14 cases
    const days = [];
    for (let n = today - 13; n <= today; n++) {
      if (n < 1) { days.push(`<div class="cbar none"><div class="cfill" style="height:0"></div><span class="cs"></span><span class="cn"></span></div>`); continue; }
      const e = cases[n];
      const done = e && (e.picks || []).length >= PER_DAY && Number.isInteger(e.score);
      days.push(`<div class="cbar ${done ? (e.live ? "live" : "late") : "none"}" title="Case #${n}${done ? `: ${e.score}/7` : ""}">
        <div class="cfill" style="height:${done ? Math.max(8, (e.score / PER_DAY) * 100) : 0}%"></div>
        <span class="cs">${done ? e.score : ""}</span><span class="cn">${n}</span></div>`);
    }
    const winPct = P && P.games ? Math.round((P.wins / P.games) * 100) : 0;
    const pg = myProgress();
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="aback">← Home</button>
        <div class="pill">DETECTIVE FILE</div>
        ${muteBtn()}
      </div>
      <div class="card center tilt-l profilehead">
        <div class="tape"></div>
        ${fibFace({ mood: "happy", outfit: lookOf(u).outfit, color: lookOf(u).color, size: 120, cls: "pop" })}
        <div class="pname">${esc(u.username)}</div>
        <div class="prank">${esc(pg.rank.name)}</div>
        <div class="xpbox wide">
          <div class="xprank"><span>${pg.rank.next ? `${pg.xp.toLocaleString()} / ${pg.rank.nextXp.toLocaleString()} XP to ${esc(pg.rank.next)}` : `${pg.xp.toLocaleString()} XP · top rank`}</span></div>
          <div class="xpbar"><i style="width:${pg.rank.pct}%"></i></div>
        </div>
        <p class="muted small">Detective since ${since}</p>
        <button class="alt small-btn center-btn" id="pfriends">${ART.icon("people")}Friends${A.friendCount ? ` (${A.friendCount})` : ""}</button>
      </div>
      <div class="card">
        <h2>BADGES <span class="hcount">${pg.badges.length}/${FibProgress.BADGES.length}</span></h2>
        <div class="badges">
          ${FibProgress.BADGES.map((b) => {
            const got = pg.badges.includes(b.id);
            return `<div class="bdg ${got ? "got" : ""}" title="${esc(b.desc)}"><span class="bi">${got ? ART.badge(b.id) : ART.icon("lock")}</span><b>${esc(b.name)}</b><span class="bd">${esc(b.desc)}</span></div>`;
          }).join("")}
        </div>
        <p class="muted small left" style="margin-top:10px">Unlimited cases: ${pg.counts.unlimited} · Themes finished: ${pg.counts.themes}/${FibProgress.THEMES.length}</p>
      </div>
      <div class="card">
        <h2>DAILY CASES</h2>
        <div class="stats five">
          <div><b>${st.played}</b><span>Played</span></div>
          <div><b>${streak}${streak ? ART.icon("flame") : ""}</b><span>Streak</span></div>
          <div><b>${st.best}</b><span>Best streak</span></div>
          <div><b>${st.dist[7]}</b><span>Perfect</span></div>
          <div><b>${avg}</b><span>Avg score</span></div>
        </div>
        <p class="muted saverrow">${ART.icon("ice", "saver")}Streak savers: <b>${st.savers}</b> of ${maxSavers()} · earn one every 7 days in a row. A missed day uses one instead of ending your streak.${maxSavers() > 2 ? " (Unlimited lets you hold 3.)" : ""}</p>
        <label style="margin-top:14px">Last 14 cases</label>
        <div class="chart">${days.join("")}</div>
        <p class="muted small left legend"><i class="lg live"></i>Played on the day <i class="lg late"></i>Played later</p>
        <label style="margin-top:12px">Scores</label>
        <div class="dist">
          ${st.dist.map((v, s) => `<div class="drow"><span>${s}</span><div class="bar" style="width:${Math.max(6, (v / maxDist) * 100)}%">${v}</div></div>`).join("")}
        </div>
      </div>
      <div class="card lookcard">
        <h2>YOUR LOOK</h2>
        <p class="muted small left" style="margin:-4px 0 10px">Your Fibby in party games. Outfits unlock with high Daily Case scores.</p>
        <label>Color</label>
        <div class="lookcolors">
          ${FIB_COLORS.map((col) => `<button class="lc ${lookOf(u).color === col ? "on" : ""}" data-c="${col}" style="--c:${col}" aria-label="Color ${col}">${avatar({ color: col }, 30)}</button>`).join("")}
        </div>
        <label style="margin-top:12px">Outfit</label>
        <div class="outfits">
          <button class="ofit pick ${!lookOf(u).outfit ? "on" : ""}" data-o="">${fibFace({ mood: "calm", color: lookOf(u).color, size: 62 })}<b>None</b><span>Classic</span></button>
          ${OUTFITS.map((o) => {
            const got = st.top >= o.need;
            const on = lookOf(u).outfit === o.outfit;
            return `<button class="ofit pick ${got ? "got" : "locked"} ${on ? "on" : ""}" data-o="${o.outfit}" ${got ? "" : "aria-disabled=\"true\""}>${fibFace({ mood: got ? "happy" : "calm", outfit: o.outfit, color: got ? lookOf(u).color : "#63b86a", size: 62 })}<b>${o.name}</b><span>${on ? "Wearing" : got ? "Tap to wear" : `Score ${o.need}/7`}</span></button>`;
          }).join("")}
        </div>
      </div>
      <div class="card">
        <h2>PARTY GAMES</h2>
        ${
          !P
            ? `<p class="muted">${A.err ? esc(A.err) : "Loading…"}</p>`
            : !P.games
            ? `<p class="muted">No party games yet. Finish a game with friends while signed in and it'll show up here.</p>`
            : `<div class="stats five">
                <div><b>${P.games}</b><span>Games</span></div>
                <div><b>${P.wins}</b><span>Wins</span></div>
                <div><b>${winPct}%</b><span>Win rate</span></div>
                <div><b>${P.fooled}</b><span>People fooled</span></div>
                <div><b>${P.truths}</b><span>Truths found</span></div>
              </div>
              ${P.bestLie ? `<div class="bestlie"><label>Best lie</label><div class="bl">“${esc(P.bestLie.text)}”</div><span class="muted small">fooled ${P.bestLie.votes} ${P.bestLie.votes === 1 ? "person" : "people"}</span></div>` : ""}
              <label style="margin-top:12px">Recent games</label>
              <div class="recent">${P.recent
                .map((g) => `<div class="rg"><span class="rp ${g.place === 1 ? "win" : ""}">${g.place === 1 ? `${ART.icon("trophy")}1st` : ordinal(g.place)}</span><span>of ${g.players}</span><span class="rs">${g.score} pts</span><span class="rd">${new Date(g.played).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span></div>`)
                .join("")}</div>`
        }
      </div>
      <div class="card stack">
        <h2>ACCOUNT</h2>
        <button class="alt" id="signout">Sign out</button>
        <details class="adet"><summary>Change password</summary>
          <form id="pwform" class="stack" novalidate>
            ${pwField("pcur", "Current password", "current-password")}
            ${pwField("pnew", "New password", "new-password")}
            <p class="aerr" id="pwerr"></p>
            <button type="submit" id="pwgo">Change password</button>
          </form>
        </details>
        <details class="adet"><summary>Delete account</summary>
          <form id="delform" class="stack" novalidate>
            <p class="muted small left">This permanently deletes your account, Daily history, and party stats. Your progress on this device stays.</p>
            ${pwField("dpw", "Password", "current-password")}
            <p class="aerr" id="delerr"></p>
            <button type="submit" id="delgo" class="danger">Delete my account</button>
          </form>
        </details>
      </div>`;
    $("#aback").onclick = closeAccount;
    $("#pfriends").onclick = () => openAccount("friends", () => openAccount("profile"));
    pwToggle();
    const saveLook = async (look) => {
      const prev = A.user;
      A.user = { ...A.user, ...look }; // show it right away
      render();
      const r = await acctApi("/api/me/look", { color: A.user.color, outfit: A.user.outfit || null });
      if (!r.ok) {
        A.user = prev;
        render();
        return toast(r.error || "Couldn't save your look.");
      }
      A.user = r.user;
      localStorage.setItem("fib_user", JSON.stringify(r.user));
      sfx.pop();
    };
    app.querySelectorAll(".lc").forEach((b) => (b.onclick = () => saveLook({ color: b.dataset.c })));
    app.querySelectorAll(".ofit.pick").forEach(
      (b) =>
        (b.onclick = () => {
          if (b.classList.contains("locked")) {
            sfx.buzz();
            return toast(`${b.querySelector("span").textContent} on a Daily Case to unlock this.`);
          }
          saveLook({ outfit: b.dataset.o || null });
        })
    );
    $("#signout").onclick = async () => {
      await acctApi("/api/logout", {});
      signOutLocal();
      toast("Signed out. Your progress stays on this device.");
      closeAccount();
    };
    $("#pwform").onsubmit = async (e) => {
      e.preventDefault();
      const current = val("#pcur"), password = val("#pnew");
      if (password.length < 6) return ($("#pwerr").textContent = "Use at least 6 characters for your new password.");
      $("#pwgo").disabled = true;
      const r = await acctApi("/api/me/password", { current, password });
      $("#pwgo").disabled = false;
      if (!r.ok) return ($("#pwerr").textContent = r.error || "Couldn't change your password.");
      setSession(r.token, A.user);
      $("#pcur").value = $("#pnew").value = "";
      $("#pwerr").textContent = "";
      toast("Password changed. Other devices were signed out.");
    };
    $("#delform").onsubmit = async (e) => {
      e.preventDefault();
      const btn = $("#delgo");
      if (!btn.dataset.armed) {
        btn.dataset.armed = "1";
        btn.textContent = "Tap again to delete forever";
        return;
      }
      btn.disabled = true;
      const r = await acctApi("/api/me/delete", { password: val("#dpw") });
      btn.disabled = false;
      if (!r.ok) {
        delete btn.dataset.armed;
        btn.textContent = "Delete my account";
        return ($("#delerr").textContent = r.error || "Couldn't delete your account.");
      }
      signOutLocal();
      toast("Your account was deleted.");
      closeAccount();
    };
  }
  const ordinal = (n) => n + (["th", "st", "nd", "rd"][((n % 100) - 20) % 10] || ["th", "st", "nd", "rd"][n % 100] || "th");

  // ---- friends ----
  async function loadFriends() {
    if (!A.token) return openAccount("signin");
    const r = await acctApi("/api/friends?n=" + caseNumber());
    if (!r.ok) {
      if (!A.token) return openAccount("signin");
      A.friends = { error: r.error || "Couldn't load your friends." };
    } else {
      A.friends = r;
      A.incoming = r.incoming.length;
      A.friendCount = r.friends.length;
      cacheAccount();
    }
    if (A.view === "friends") render();
  }
  function renderFriends() {
    if (!A.user) return renderSignin();
    const F = A.friends;
    const n = caseNumber();
    const row = (f) => `
      <div class="frow2">
        ${avatar({ color: lookOf(f).color, outfit: lookOf(f).outfit }, 30)}
        <div class="fmeta"><span class="fn">${esc(f.username)}</span><span class="fr">${esc(f.rank ? f.rank.name : "")}${f.streak ? ` · ${f.streak}${ART.icon("flame")}` : ""}</span></div>
        <span class="fs">${f.today && f.today.score != null ? `${f.today.score}/7${f.today.timed ? ART.icon("timer") : ""}` : f.today && f.today.playing ? "playing…" : "not yet"}</span>
        <button class="kick frm" data-u="${esc(f.username)}" aria-label="Remove ${esc(f.username)}">✕</button>
      </div>`;
    const sorted = F && F.friends ? [...F.friends].sort((a, b) => (b.today && b.today.score != null ? b.today.score + 1 : 0) - (a.today && a.today.score != null ? a.today.score + 1 : 0) || b.xp - a.xp) : [];
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="aback">← Back</button>
        <div class="pill">FRIENDS</div>
        ${muteBtn()}
      </div>
      <div class="card stack">
        <h2>ADD A FRIEND</h2>
        <form id="addfr" class="pwrow" novalidate>
          <input id="fruser" type="text" maxlength="16" placeholder="Their username" autocomplete="off" autocapitalize="off" spellcheck="false" />
          <button type="submit" class="pwshow addbtn">Add</button>
        </form>
        <p class="aerr" id="frerr"></p>
      </div>
      ${
        F && F.incoming && F.incoming.length
          ? `<div class="card"><h2>FRIEND REQUESTS</h2>${F.incoming
              .map(
                (u) => `<div class="frow2">${avatar({ color: lookOf(u).color, outfit: lookOf(u).outfit }, 30)}<span class="fn">${esc(u.username)}</span>
                  <button class="small-btn yes" data-u="${esc(u.username)}">Accept</button><button class="ghost small-btn no" data-u="${esc(u.username)}">Decline</button></div>`
              )
              .join("")}</div>`
          : ""
      }
      <div class="card">
        <h2>TODAY'S CASE #${n}</h2>
        ${
          !F
            ? `<p class="muted">Loading…</p>`
            : F.error
            ? `<p class="muted">${esc(F.error)}</p>`
            : sorted.length
            ? `<div class="flist">${sorted.map(row).join("")}</div><p class="muted small left" style="margin-top:8px">Tap ✕ twice to remove a friend.</p>`
            : `<p class="muted">No friends yet. Add them by username, or send a challenge link after a case. When they sign up, add each other here.</p>`
        }
      </div>
      ${F && F.outgoing && F.outgoing.length ? `<p class="muted small center">Waiting on: ${F.outgoing.map((u) => esc(u.username)).join(", ")}</p>` : ""}`;
    $("#aback").onclick = closeAccount;
    $("#addfr").onsubmit = async (e) => {
      e.preventDefault();
      const username = val("#fruser").trim();
      if (!username) return;
      const r = await acctApi("/api/friends/add", { username });
      if (!r.ok) return ($("#frerr").textContent = r.error || "Couldn't add that friend.");
      toast(r.status === "accepted" ? `You and ${r.user.username} are now friends!` : r.status === "already" ? `You're already friends with ${r.user.username}.` : r.status === "pending" ? `Still waiting on ${r.user.username}.` : `Request sent to ${r.user.username}.`);
      sfx.pop();
      loadFriends();
    };
    app.querySelectorAll(".yes, .no").forEach(
      (b) =>
        (b.onclick = async () => {
          const r = await acctApi("/api/friends/respond", { username: b.dataset.u, accept: b.classList.contains("yes") });
          if (!r.ok) toast(r.error || "Couldn't do that.");
          else if (b.classList.contains("yes")) { toast(`You and ${b.dataset.u} are now friends!`); sfx.ding(); }
          loadFriends();
        })
    );
    app.querySelectorAll(".frm").forEach(
      (b) =>
        (b.onclick = async () => {
          if (!b.dataset.armed) {
            b.dataset.armed = "1";
            b.textContent = "Remove?";
            b.classList.add("armed");
            return setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = "✕"; b.classList.remove("armed"); } }, 3000);
          }
          await acctApi("/api/friends/remove", { username: b.dataset.u });
          loadFriends();
        })
    );
  }

  // ======================= UNLIMITED ($5) =======================
  // Free: the Daily every day, past cases, party games, and one case in each theme.
  // Unlimited: endless random cases and every theme as often as you like.
  const hasUnlimited = () => !!(A.user && A.user.unlimited);
  const themeUsed = (id) =>
    localRuns().some((r) => r.kind === "theme" && r.theme === id) || (A.serverRuns || []).some((r) => r.kind === "theme" && r.theme === id);
  const canPlay = (kind, theme) => hasUnlimited() || (kind === "theme" && !themeUsed(theme));
  async function loadConfig() {
    try {
      const r = await fetch("/api/config", { cache: "no-store" });
      A.config = await r.json();
    } catch {
      A.config = A.config || null;
    }
    return A.config;
  }
  function openPaywall(kind, theme) {
    A.view = null;
    D.view = "paywall";
    D.pw = { kind, theme };
    render();
    window.scrollTo(0, 0);
  }
  function renderPaywall() {
    const pw = D.pw || {};
    const t = THEME_INFO[pw.theme] || {};
    const why = pw.kind === "theme" ? `You've used your free ${esc(t.name || "theme")} case.` : "Unlimited cases are part of Fibillion Unlimited.";
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="home">← Home</button>
        <div class="pill">UNLIMITED</div>
        ${muteBtn()}
      </div>
      <div class="card center tilt-l paywall">
        <div class="tape"></div>
        ${fibFace({ mood: "happy", outfit: "full", size: 120, cls: "pop" })}
        <h2>FIBILLION UNLIMITED</h2>
        <p class="muted">${why}</p>
        <div class="pwprice">$5<span>one time · yours forever</span></div>
        <ul class="pwlist">
          <li><b>Unlimited cases</b> whenever you want, as many as you want</li>
          <li><b>Every theme, over and over</b>, including Holiday &amp; Winter</li>
          <li>Hold <b>3 streak savers</b> instead of 2</li>
          <li>Rank up faster and chase the Night Shift and Marathon badges</li>
          <li>Supports a small indie game</li>
        </ul>
        <button id="buy">${A.user ? "Unlock Unlimited · $5" : "Make an account to unlock · $5"}</button>
        <p class="muted small">Always free: the Daily Case every day, past cases, party games, and one case in each theme.</p>
      </div>
      <button class="alt" id="pwback">Not now</button>`;
    $("#buy").onclick = buyUnlimited;
    $("#pwback").onclick = () => (pw.kind ? openThemes() : goHome());
  }
  async function buyUnlimited() {
    if (hasUnlimited()) return toast("You already have Unlimited!");
    const cfg = A.config || (await loadConfig());
    if (!cfg || !cfg.purchases) return toast("Purchases aren't set up yet. Check back soon!");
    if (!A.user) {
      toast("Make a free account first, so your purchase is saved to it.");
      A.buying = true;
      return openAccount("signup", () => { A.buying = false; buyUnlimited(); });
    }
    const btn = $("#buy");
    if (btn) { btn.disabled = true; btn.textContent = "Opening checkout…"; }
    const r = await acctApi("/api/buy/unlimited", {});
    if (r.ok && r.already) {
      A.user.unlimited = true;
      localStorage.setItem("fib_user", JSON.stringify(A.user));
      toast("You already have Unlimited!");
      return goHome();
    }
    if (!r.ok || !r.url) {
      if (btn) { btn.disabled = false; btn.textContent = "Unlock Unlimited · $5"; }
      return toast(r.error || "Couldn't open checkout. Try again.");
    }
    location.href = r.url; // Stripe's secure checkout page
  }
  // back from Stripe: /?purchase=cs_... (paid) or /?purchase=cancel
  async function finishPurchase(session) {
    if (session === "cancel") return toast("No worries. Nothing was charged.");
    if (!A.token) return toast("Sign in to finish unlocking Unlimited.");
    wake.show("Confirming your purchase…");
    let r = null;
    for (let i = 0; i < 5; i++) {
      r = await acctApi("/api/buy/confirm?session=" + encodeURIComponent(session));
      if (r.ok || (r.status && r.status !== 402)) break;
      await new Promise((res) => setTimeout(res, 2000)); // payment still settling
    }
    wake.hide();
    if (!r || !r.ok) return toast((r && r.error) || "We couldn't confirm that purchase yet. If you paid, it'll unlock shortly. Tap Restore purchases in Settings.");
    A.user = r.user;
    localStorage.setItem("fib_user", JSON.stringify(r.user));
    sfx.fanfare();
    shreds();
    toast("Unlimited unlocked! Thanks for supporting Fibillion.");
    if (!S && !D.view && !A.view) render();
  }
  async function restorePurchases() {
    if (!A.token) return openAccount("signin", () => openAccount("settings"));
    const r = await acctApi("/api/me");
    if (!r.ok) return toast(r.error || "Couldn't check your purchases.");
    A.user = r.user;
    localStorage.setItem("fib_user", JSON.stringify(r.user));
    toast(r.user.unlimited ? "Unlimited is unlocked on this device." : "No purchases found on this account.");
    render();
  }

  // ======================= SETTINGS =======================
  function setToggle(id, label, on, desc) {
    return `<button class="toggle stoggle ${on ? "on" : ""}" id="${id}" role="switch" aria-checked="${on}"><span><b class="slabel">${label}</b><small class="sdesc">${desc}</small></span><i class="sw"><b></b></i></button>`;
  }
  function renderSettings() {
    const cfg = A.config;
    const freeLeft = Object.keys(THEME_INFO).filter((id) => !themeUsed(id));
    app.innerHTML = `
      <div class="topbar">
        <button class="ghost back" id="aback">← Back</button>
        <div class="pill">SETTINGS</div>
        ${muteBtn()}
      </div>
      <div class="dsk set-dsk">
      <div class="card stack">
        <h2>DISPLAY &amp; SOUND</h2>
        <div class="nightrow">
          <span><b class="slabel">${ART.icon("moon")}Night Shift</b><small class="sdesc">A dark case room for late-night detective work.</small></span>
          <div class="seg3" role="radiogroup" aria-label="Night Shift">
            ${[["off", "Off"], ["on", "On"], ["auto", "Match phone"]].map(([v, t]) => `<button class="${SET.night === v ? "on" : ""}" data-night="${v}" role="radio" aria-checked="${SET.night === v}">${t}</button>`).join("")}
          </div>
        </div>
        ${setToggle("s_low", `${ART.icon("battery")}Low power mode`, !!SET.lowpower, "Turns off animations and slows the polygraph to save battery.")}
        ${setToggle("s_cb", `${ART.icon("palette")}Colorblind mode`, !!SET.colorblind, "Blue and orange instead of green and red, everywhere.")}
        ${setToggle("s_snd", `${ART.icon("sound")}Sound effects`, !sfx.muted, "Tongue flicks, stamps and the typewriter.")}
        ${canBuzz ? setToggle("s_buzz", `${ART.icon("bolt")}Vibration`, !!SET.buzz, "A little buzz when you catch the fake (and a different one when you don't).") : ""}
        ${setToggle("s_tmr", `${ART.icon("timer")}Timer`, timerOn(), "20 seconds a question, +25% XP.")}
      </div>
      <div class="card stack">
        <h2>ACCOUNT</h2>
        ${
          A.user
            ? `<div class="srow">${avatar({ color: lookOf(A.user).color, outfit: lookOf(A.user).outfit }, 30)}<span>Signed in as <b>${esc(A.user.username)}</b></span></div>
               <div class="morebtns"><button class="alt" id="s_file">Detective file</button><button class="alt" id="s_friends">${ART.icon("people")}Friends${A.incoming ? `<i class="dot">${A.incoming}</i>` : ""}</button></div>
               <button class="ghost" id="s_out">Sign out</button>`
            : `<p class="muted" style="margin:0">Make a free account to keep your streak, rank and badges on every device.</p>
               <div class="morebtns"><button id="s_up">Create account</button><button class="alt" id="s_in">Sign in</button></div>`
        }
      </div>
      <div class="card stack">
        <h2>PURCHASES</h2>
        ${
          hasUnlimited()
            ? `<div class="owned">✓ <b>Fibillion Unlimited</b> is unlocked. Thanks for supporting the game!</div>`
            : `<div class="srow"><span><b>Fibillion Unlimited</b><br><span class="muted small">Endless cases, every theme as often as you like, and an extra streak saver. $5, one time.</span></span></div>
               <button id="s_buy">Unlock Unlimited · $5</button>
               <p class="muted small left">Free theme cases left: ${freeLeft.length ? freeLeft.map((id) => ART.theme(id, 26, "mini")).join("") : "none"}</p>`
        }
        <button class="ghost" id="s_restore">Restore purchases</button>
      </div>
      <div class="card">
        <h2>HELP</h2>
        <p class="muted small left">Purchases are a one-time payment, handled securely by Stripe. Fibillion never sees your card. Unlimited is tied to your account, so sign in on any device to use it.${cfg && cfg.support ? ` Questions or problems: <a href="mailto:${esc(cfg.support)}">${esc(cfg.support)}</a>` : ""}</p>
        <button class="ghost" id="s_how">How to play</button>
      </div>
      </div>`;
    $("#aback").onclick = closeAccount;
    const flip = (id, fn) => ($(id).onclick = () => { fn(); sfx.pop(); render(); });
    flip("#s_low", () => { SET.lowpower = !SET.lowpower; applySettings(); });
    flip("#s_cb", () => { SET.colorblind = !SET.colorblind; applySettings(); });
    document.querySelectorAll("[data-night]").forEach((b) => (b.onclick = () => { SET.night = b.dataset.night; applySettings(); sfx.pop(); render(); }));
    flip("#s_snd", () => sfx.toggle());
    if ($("#s_buzz")) flip("#s_buzz", () => { SET.buzz = !SET.buzz; applySettings(); if (SET.buzz) buzz("good"); });
    flip("#s_tmr", () => localStorage.setItem("fib_timed", timerOn() ? "0" : "1"));
    const back = () => openAccount("settings");
    if ($("#s_file")) $("#s_file").onclick = () => openAccount("profile", back);
    if ($("#s_friends")) $("#s_friends").onclick = () => openAccount("friends", back);
    if ($("#s_out")) $("#s_out").onclick = async () => { await acctApi("/api/logout", {}); signOutLocal(); toast("Signed out. Your progress stays on this device."); render(); };
    if ($("#s_up")) $("#s_up").onclick = () => openAccount("signup", back);
    if ($("#s_in")) $("#s_in").onclick = () => openAccount("signin", back);
    if ($("#s_buy")) $("#s_buy").onclick = buyUnlimited;
    $("#s_restore").onclick = restorePurchases;
    $("#s_how").onclick = () => { A.view = null; D.tutHome = true; D.view = "tut"; render(); };
  }

  function renderAccount() {
    ({ signin: renderSignin, signup: renderSignup, recovery: renderRecovery, reset: renderReset, profile: renderProfile, friends: renderFriends, settings: renderSettings }[A.view] || renderSignin)();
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
      if (A.token) sock.send(JSON.stringify({ type: "auth", token: A.token }));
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
      ? `<div class="pill final lightning">${ART.icon("bolt")}${S.round}/${S.totalRounds} ×2</div>`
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
          ${avatar(p, size)}<span class="nm">${esc(p.name)}${p.host && opts.crown ? ART.icon("crown", "hostmark") : ""}</span>${opts.showDone ? `<span class="ck">${p.done ? "✓" : "…"}</span>` : ""}${opts.kick && p.id !== S.me ? `<button class="kick" data-kick="${p.id}" aria-label="Remove ${esc(p.name)}">✕</button>` : ""}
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
    if (!S && !TV && A.view) {
      renderAccount();
      wireMute();
      return;
    }
    if (!S && !TV && D.view) {
      ({ play: renderDailyPlay, results: renderDailyResults, tut: renderDailyTut, archive: renderArchive, themes: renderThemes, paywall: renderPaywall }[D.view] || renderDailyPlay)();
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

  // tell the player once when a streak saver covered a day they missed
  function noteSavedStreak() {
    const st = loadStats();
    const last = st.saved[st.saved.length - 1];
    if (!st.streak || !last || last < caseNumber() - 3) return;
    if (Number(localStorage.getItem("fib_saver_seen") || 0) >= last) return;
    localStorage.setItem("fib_saver_seen", String(last));
    setTimeout(() => toast(`Streak saved! A streak saver covered Case #${last}. Your ${st.streak}-day streak is still going.`, ART.icon("ice")), 600);
  }

  function renderHome() {
    noteSavedStreak();
    app.innerHTML = `
      <div class="acctbar">${acctChip()}</div>
      <div class="dsk home-dsk">
      <div class="dsk-l">
      <div class="logo">FIB<span>ILLION</span></div>
      <p class="tagline">Four answers are real. One is a lie.</p>
      ${fibby(true)}
      </div>
      <div class="dsk-r">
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
      </div>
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
    wireAcctChip();
    $("#join").onclick = () => {
      if (needName()) return;
      if (joinCode.length !== 4) return toast("Case codes are 4 letters.");
      const s = loadSession();
      go({ type: "join", code: joinCode, name: nameEl.value, pid: s && s.code === joinCode ? s.pid : undefined });
    };
    if (joinCode.length === 4 && !nameEl.value) nameEl.focus();
  }

  function wireDailyCard() {
    if ($("#dsave")) $("#dsave").onclick = () => openAccount("signin");
    $("#daily").onclick = () => openDaily();
    $("#dhow").onclick = () => { D.tutHome = true; D.view = "tut"; render(); window.scrollTo(0, 0); };
    $("#dpast").onclick = openArchive;
    if ($("#dmore")) $("#dmore").onclick = openThemes;
    wireTimerToggle();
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
                <b>${ART.icon("pencil")}Your own pack</b><span>${S.customCount ? `${S.customCount} prompt${S.customCount === 1 ? "" : "s"} · tap to ${S.packs.includes("custom") ? "turn off" : "turn on"}` : "Write prompts about your own group"}</span>
              </button>
              ${S.customCount ? `<button class="ghost small-btn" id="editpack">Edit your pack</button>` : ""}
              <label>Rounds</label>
              <div class="seg">${[4, 6, 8, 10].map((r) => `<button data-r="${r}" class="${r === rounds ? "on" : ""}">${r}</button>`).join("")}</div>
              <button class="toggle ${S.lightningOn ? "on" : ""}" id="lightning"><span>${ART.icon("bolt")}Lightning round</span><small>${S.lightningOn ? "On: one quick round, double points" : "Off"}</small></button>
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
    if (S.lightning) return `<div class="finalstamp lightning"><span class="bolt">${ART.icon("bolt")}</span>LIGHTNING ROUND<small>${S.phase === "write" ? "25 SECONDS · " : ""}DOUBLE POINTS</small></div>`;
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
        if (o.real) { if (isShowScreen() || mineHere) sfx.ding(); if (mineHere) buzz("good"); }
        else if (mineHere) { sfx.buzz(); buzz("bad"); }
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
      const face = fibFace({ mood: happy ? "happy" : "fooled", color: me ? me.color : undefined, outfit: me ? me.outfit || "" : "", size: 58, cls: t - doneAt < 0.6 ? (happy ? "pop" : "wobble") : "" });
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
      ${TV ? "" : `<p class="muted small center">${A.user ? `✓ This game was saved to ${esc(A.user.username)}'s detective file.` : "Sign in from the home screen to save your party games to a profile."}</p>`}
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
          ${live.length ? `<div class="tvsuspects">${live.map((p) => `<div class="tvsus">${avatar(p, 86)}<span>${esc(p.name)}${p.host ? ART.icon("crown", "hostmark") : ""}</span></div>`).join("")}</div>` : `<p class="muted">Nobody yet. Grab your phones!</p>`}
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
  if (!TV && A.token) syncCases();
  // ---- new version? ----
  // After a push, a tab that has been open a while quietly reloads the next time it's on a calm screen
  // (home, settings...), never in the middle of a case or a party game.
  (function watchForUpdates() {
    const meta = document.querySelector('meta[name="fib-version"]');
    const mine = meta && meta.content;
    if (!mine || TV) return;
    let newer = false;
    const calm = () => !S && !A.view && (!D.view || D.view === "themes" || D.view === "archive");
    const check = async () => {
      if (newer) return calm() && location.reload();
      try {
        const r = await fetch("/api/version", { cache: "no-store" });
        const j = await r.json();
        if (j.v && j.v !== mine) { newer = true; if (calm()) location.reload(); }
      } catch {}
    };
    setInterval(check, 5 * 60 * 1000);
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
  })();

  // the little ⓘ next to the crowd stats
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".infobtn");
    if (!b) return;
    e.stopPropagation();
    toast("Includes practice bots while Fibillion is new. They step aside as more people play.");
  });
  // keyboard: A-E (or 1-5) picks an answer, Enter goes to the next question (or closes the case)
  document.addEventListener("keydown", (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = e.target && e.target.closest ? e.target.closest("input, textarea, select") : null;
    if (!tag && /^[a-eA-E1-5]$/.test(e.key)) {
      const k = /\d/.test(e.key) ? +e.key - 1 : e.key.toUpperCase().charCodeAt(0) - 65;
      const btn = document.querySelector(`.dopt[data-k="${k}"]:not([disabled])`);
      if (btn) { e.preventDefault(); btn.classList.add("pressing"); setTimeout(() => btn.click(), 90); }
      return;
    }
    if (e.key !== "Enter") return;
    const t = e.target;
    if (t && t.closest && t.closest("input, textarea, select, button, a")) return; // let focused controls handle their own Enter
    const next = document.getElementById("dnext");
    if (next) { e.preventDefault(); next.click(); }
  });
  if (!TV) loadConfig();
  // back from Stripe checkout
  if (!TV) {
    const pq = new URLSearchParams(location.search).get("purchase");
    if (pq && (pq === "cancel" || /^cs_[A-Za-z0-9_]{6,200}$/.test(pq))) {
      history.replaceState(null, "", "/");
      setTimeout(() => finishPurchase(pq), 300);
    }
  }
  // opened from a challenge link: /?c=12&from=Jack
  if (!TV) {
    const qs = new URLSearchParams(location.search);
    const c = Number(qs.get("c"));
    if (Number.isInteger(c) && c >= 1 && c <= caseNumber()) {
      const from = (qs.get("from") || "").slice(0, 16);
      history.replaceState(null, "", "/");
      openChallenge(c, /^[A-Za-z0-9_]{3,16}$/.test(from) ? from : null);
    }
  }
  // start fetching the case files right away; this also wakes a sleeping server before anyone taps
  if (!TV)
    loadBank()
      .then(() => {
        const card = !S && !D.view && app.querySelector(".card.daily");
        if (card) { card.outerHTML = dailyCard(); wireDailyCard(); }
      })
      .catch(() => {});
})();
