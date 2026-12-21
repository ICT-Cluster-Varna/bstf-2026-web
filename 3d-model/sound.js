// ==== Sound (2026-12-18) ====
// Quiet, real recorded sounds (Pixabay, see sound/CREDITS.txt), kept in the
// background on purpose:
//   - ambient.mp3  a very low pad, looped with crossfades, from the first touch
//   - select.mp3   a soft pop when a stand opens, fly.mp3 a light air whoosh
//                  under the camera flight / walkthrough jumps
//   - tap.mp3      a barely audible click for list / hall / share buttons
//   - tour.mp3     a calm music bed under the 60-second tour (the pad steps
//                  back), cut.mp3 a soft air whoosh on each cut of the tour
// Files are fetched only after the first tap or key (browsers start audio
// only then anyway), ~0.8 MB in all. The button at the bottom right mutes /
// unmutes; the choice is remembered.
// Hooks into the page without changing it: wraps the global _cxTrack() (the
// GTM events the page already sends) and watches #wtFade and window.cxTour.
(() => {
  if (window.CX_EDIT) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const EN = window.LANG === 'en';
  const L = (bg, en) => EN ? en : bg;
  const KEY = 'cx3d_sound', V = '?v=20261218';
  const BASE = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*$/, '') + 'sound/';
  // Levels (0..1). Everything stays in the background.
  const VOL = { ambient: 0.13, ambientUnderTour: 0.04, tour: 0.32, select: 0.3, fly: 0.16, cut: 0.22, tap: 0.18 };
  let muted = false;
  try { muted = localStorage.getItem(KEY) === 'off'; } catch (e) { }

  let ctx = null, master = null, buf = {}, loading = null;
  function init() {
    if (ctx) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ctx.destination);
  }
  function load() {
    if (loading) return loading;
    const get = n => fetch(BASE + n + '.mp3' + V).then(r => r.arrayBuffer())
      .then(a => new Promise((ok, no) => ctx.decodeAudioData(a, ok, no))).then(b => { buf[n] = b; }).catch(() => { });
    // the small ones first, the ambient next, the tour bed last (it is only needed on the tour)
    loading = Promise.all(['select', 'fly', 'tap', 'cut'].map(get)).then(() => get('ambient')).then(() => { ambientOn(); return get('tour'); });
    return loading;
  }
  const t0 = () => ctx.currentTime;
  const ramp = (p, v, d) => { const s = t0(); p.cancelScheduledValues(s); p.setValueAtTime(p.value, s); p.linearRampToValueAtTime(v, s + d); };
  const ready = () => ctx && !muted && ctx.state === 'running';
  function one(name, vol, delay) {
    if (!ready() || !buf[name]) return;
    const s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buf[name]; g.gain.value = vol;
    s.connect(g); g.connect(master); s.start(t0() + (delay || 0));
  }

  // ---- ambient: the 9.7 s pad played as overlapping copies with 2.5 s crossfades (no loop seam)
  let amb = null;                                   // { bus, timer }
  function ambientOn() {
    if (amb || !buf.ambient || !ctx) return;
    const bus = ctx.createGain(); bus.gain.value = 0; bus.connect(master);
    const b = buf.ambient, X = 2.5, step = b.duration - X;
    let next = t0() + 0.05;
    const piece = at => {
      const s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = b; s.connect(g); g.connect(bus);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + X);
      g.gain.setValueAtTime(1, at + b.duration - X); g.gain.linearRampToValueAtTime(0, at + b.duration);
      s.start(at); s.stop(at + b.duration + 0.05);
    };
    const sched = () => { while (next < t0() + step + 1) { piece(next); next += step; } };
    sched();
    amb = { bus, timer: setInterval(sched, 2000) };
    ramp(bus.gain, tourBed ? VOL.ambientUnderTour : VOL.ambient, 5);
  }

  // ---- the 60-second tour
  let tourBed = null, tourPoll = 0;                 // { src, g }
  function tourStart() {
    if (!ready()) return;
    if (amb) ramp(amb.bus.gain, VOL.ambientUnderTour, 1.5);
    const go = () => {
      if (tourBed || !buf.tour || !(window.cxTour && window.cxTour.playing)) return;
      const s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = buf.tour; g.gain.value = 0;
      s.connect(g); g.connect(master); s.start();
      ramp(g.gain, VOL.tour, 1.5);
      tourBed = { s, g };
      s.onended = () => { if (tourBed && tourBed.s === s) tourStop(); };
    };
    if (buf.tour) go(); else load().then(go);
  }
  function tourStop() {
    if (tourBed) {
      const { s, g } = tourBed; tourBed = null;
      ramp(g.gain, 0, 1.6);
      try { s.stop(t0() + 1.7); } catch (e) { }
    }
    if (amb && !muted) ramp(amb.bus.gain, VOL.ambient, 3);
  }
  function watchTour() {
    clearInterval(tourPoll);
    tourPoll = setInterval(() => {
      if (window.cxTour && window.cxTour.playing) return;
      clearInterval(tourPoll); tourPoll = 0; tourStop();
    }, 200);
  }
  const fade = document.getElementById('wtFade');
  if (fade) new MutationObserver(() => {
    if (fade.classList.contains('on') && window.cxTour && window.cxTour.playing) one('cut', VOL.cut);
  }).observe(fade, { attributes: true, attributeFilter: ['class'] });

  // ---- page events -> sounds
  const ON = {
    stand_open: () => { one('fly', VOL.fly); one('select', VOL.select, 0.35); },
    walk_enter: () => one('fly', VOL.fly), hall_walk: () => one('fly', VOL.fly),
    jump: () => one('fly', VOL.fly), photo_spot: () => one('fly', VOL.fly),
    list_open: () => one('tap', VOL.tap), hall_open: () => one('tap', VOL.tap), share: () => one('tap', VOL.tap),
    route: () => one('tap', VOL.tap), walk_route: () => one('tap', VOL.tap), walk_to_stand: () => one('tap', VOL.tap),
    reserve_click: () => one('tap', VOL.tap),
    tour_start: () => { tourStart(); watchTour(); },
  };
  const orig = window._cxTrack;
  if (typeof orig === 'function') {
    window._cxTrack = function (name) {
      const r = orig.apply(this, arguments);
      try { ON[name] && ON[name](); } catch (e) { }
      return r;
    };
  }

  // ---- start / unlock on the first touch
  function wake() {
    init();
    if (muted) return;
    const go = () => { load(); ambientOn(); };
    if (ctx.state === 'running') go();
    else ctx.resume().then(() => { if (ctx.state === 'running') go(); }).catch(() => { });
  }
  const unlock = () => { wake(); if (muted || (ctx && ctx.state === 'running')) ['pointerdown', 'keydown', 'touchend'].forEach(e => removeEventListener(e, unlock, true)); };
  ['pointerdown', 'keydown', 'touchend'].forEach(e => addEventListener(e, unlock, true));
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (!muted) ctx.resume();
  });

  // ---- mute button (bottom right)
  const css = document.createElement('style');
  css.textContent = `
    #cxSound { position: fixed; right: max(14px, env(safe-area-inset-right)); bottom: max(14px, env(safe-area-inset-bottom)); z-index: 45;
      width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer;
      border: 1px solid rgba(26,115,232,.35); background: rgba(255,255,255,.94); color: #0b3954;
      box-shadow: 0 2px 10px rgba(0,0,0,.18); transition: background .2s, border-color .2s, transform .15s; padding: 0; }
    #cxSound:hover { background: #fff; border-color: #1a73e8; }
    #cxSound:active { transform: scale(.94); }
    #cxSound:focus-visible { outline: 2px solid #1a73e8; outline-offset: 3px; }
    #cxSound svg { width: 22px; height: 22px; }
    #cxSound .w, #cxSound .x { transition: opacity .2s; }
    #cxSound[aria-pressed="true"] .w { opacity: 0; }
    #cxSound[aria-pressed="false"] .x { opacity: 0; }
    @media (max-width: 620px), (max-height: 430px) { #cxSound { width: 40px; height: 40px; } #cxSound svg { width: 20px; height: 20px; } }
  `;
  document.head.appendChild(css);
  const btn = document.createElement('button');
  btn.id = 'cxSound'; btn.type = 'button';
  btn.innerHTML = '<svg viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M80 168H32a8 8 0 0 1-8-8V96a8 8 0 0 1 8-8h48l72-56v192Z" fill="currentColor" fill-opacity=".12"/><path d="M80 88v80"/>'
    + '<g class="w"><path d="M192 104a32 32 0 0 1 0 48"/><path d="M216 80a64 64 0 0 1 0 96"/></g>'
    + '<g class="x"><path d="M240 104l-48 48M240 152l-48-48"/></g></svg>';
  function label() {
    btn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    const t = muted ? L('Включи звука', 'Turn sound on') : L('Изключи звука', 'Turn sound off');
    btn.setAttribute('aria-label', t); btn.title = t;
  }
  label();
  btn.addEventListener('click', ev => {
    ev.stopPropagation();
    muted = !muted;
    try { localStorage.setItem(KEY, muted ? 'off' : 'on'); } catch (e) { }
    label();
    init();
    if (muted) ramp(master.gain, 0, 0.3);
    else {
      const on = () => { ramp(master.gain, 1, 0.5); load(); ambientOn(); one('tap', VOL.tap); };
      if (ctx.state === 'running') on(); else ctx.resume().then(on).catch(() => { });
    }
  });
  document.body.appendChild(btn);

  // Keep clear of things that also sit at the bottom right (exit button, legend, cards).
  function dodge() {
    btn.style.bottom = '';
    const B = btn.getBoundingClientRect();
    let lift = 0;
    ['wtExit', 'standLegend', 'standPopup', 'hallCard'].forEach(id => {
      const e = document.getElementById(id);
      if (!e) return;
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height) return;
      if (r.left < B.right && r.right > B.left && r.top < B.bottom && r.bottom > B.top) lift = Math.max(lift, B.bottom - r.top + 10);
    });
    if (lift) btn.style.bottom = Math.round(innerHeight - B.bottom + lift) + 'px';
  }
  addEventListener('resize', dodge);
  setInterval(dodge, 700);
  window.cxSound = { get muted() { return muted; }, get state() { return ctx ? ctx.state : 'none'; }, get loaded() { return Object.keys(buf); }, VOL };   // tests
})();
// ==== /Sound ====
