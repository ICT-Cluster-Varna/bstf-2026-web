/* CONNEXUS 2027 homepage hero — "X portal" motion (2026-12-01). Styles: shared/hero-x.css.
   - the trailer loop plays inside the brand X (CSS mask); the X rests in .cx-xh-xslot
   - scroll (smoothed): small push, then an expo "snap" that zooms the X around its centre to full screen,
     while its diamond-shaped middle opens from the same point; the text leaves fast; a trailer button pops in
   - phones get the vertical cut; reduced-motion / save-data get a still frame; a pause button is always there
   - "watch the trailer" opens the full trailer with sound in a lightbox (vertical cut on portrait phones) */
(function () {
  var root = document.querySelector('.cx-xh');
  if (!root) return;
  var EN = (document.documentElement.lang || '').indexOf('en') === 0;
  var T = EN
    ? { pause: 'Pause background video', play: 'Play background video', close: 'Close', dialog: 'CONNEXUS 2026 trailer' }
    : { pause: 'Пауза на видеото във фона', play: 'Пусни видеото във фона', close: 'Затвори', dialog: 'Трейлър на CONNEXUS 2026' };

  var track = root.querySelector('.cx-xh-track'), stage = root.querySelector('.cx-xh-stage');
  var portal = root.querySelector('.cx-xh-portal'), video = portal.querySelector('video');
  var slot = root.querySelector('.cx-xh-xslot'), text = root.querySelector('.cx-xh-text'), stats = root.querySelector('.cx-xh-stats');
  var shade = root.querySelector('.cx-xh-shade'), cta = root.querySelector('.cx-xh-cta'), pauseBtn = root.querySelector('.cx-xh-pause');

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  // layout breakpoints mirror shared/hero-x.css
  var STACKED = matchMedia('(max-width: 760px), (max-width: 1100px) and (orientation: portrait)');
  var PORTRAIT = matchMedia('(max-width: 1100px) and (orientation: portrait)');   // vertical cuts of the videos
  var STILL = matchMedia('(max-height: 500px) and (orientation: landscape)');      // phone sideways: no scroll zoom
  var phone = function () { return STACKED.matches };
  var AR = 382 / 364; // viewBox of the X mask (XURL below)
  var DIAMOND = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M50 0L100 50L50 100L0 50Z'/%3E%3C/svg%3E\")";
  var XURL = 'url("/images/connexus-x-mask.svg?v=20261201")';
  // the loop fills the whole stage; .cx-xh-veil (blur + dark tint, strength in hero-x.css) covers it
  // everywhere except the X and its opening diamond, so the video is sharp only inside the X
  var veil = document.createElement('div');
  veil.className = 'cx-xh-veil'; veil.setAttribute('aria-hidden', 'true');
  portal.parentNode.insertBefore(veil, portal.nextSibling);
  portal.style.webkitMaskImage = 'none'; portal.style.maskImage = 'none';

  // ---------- background video ----------
  var userPaused = reduce || saveData, inView = true, lbOpen = false;
  function wantPlay() { return !userPaused && inView && !lbOpen && !document.hidden }
  function wantedSrc() { return PORTRAIT.matches ? video.dataset.srcMobile : video.dataset.src }
  // iOS: muted + inline must be true as properties before play(); in Low Power Mode iOS refuses
  // autoplay, so the first touch/click on the page starts the loop instead
  video.muted = true; video.defaultMuted = true; video.playsInline = true;
  var waitingGesture = false;
  function onGesture() {
    document.removeEventListener('touchstart', onGesture, true); document.removeEventListener('click', onGesture, true);
    waitingGesture = false; if (wantPlay() && video.paused) start();
  }
  function start() {
    var p = video.play();
    if (p && p.catch) p.catch(function () {
      if (waitingGesture) return; waitingGesture = true;
      document.addEventListener('touchstart', onGesture, { capture: true, passive: true }); document.addEventListener('click', onGesture, true);
    });
  }
  video.addEventListener('loadeddata', function () { if (wantPlay() && video.paused) start() });
  function sync() {
    if (wantPlay()) {
      if (!video.getAttribute('src')) video.src = wantedSrc();
      start();
    } else video.pause();
    pauseBtn.classList.toggle('is-paused', !wantPlay() && userPaused);
    pauseBtn.setAttribute('aria-label', userPaused ? T.play : T.pause);
    pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
  }
  video.poster = PORTRAIT.matches ? video.dataset.posterMobile : video.dataset.poster;
  // rotating a phone/tablet swaps to the matching cut, keeping the position in the loop
  function onOrient() {
    video.poster = PORTRAIT.matches ? video.dataset.posterMobile : video.dataset.poster;
    if (!video.getAttribute('src') || video.getAttribute('src') === wantedSrc()) return;
    var t = video.currentTime; video.src = wantedSrc();
    video.addEventListener('loadedmetadata', function f() { video.removeEventListener('loadedmetadata', f); try { video.currentTime = t % (video.duration || 1) } catch (e) {} });
    sync();
  }
  if (PORTRAIT.addEventListener) PORTRAIT.addEventListener('change', onOrient); else if (PORTRAIT.addListener) PORTRAIT.addListener(onOrient);
  pauseBtn.addEventListener('click', function () { userPaused = !userPaused; sync() });
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { inView = e[0].isIntersecting; sync() }).observe(track);
  if (document.readyState === 'complete') sync(); else addEventListener('load', sync);

  // ---------- scroll choreography ----------
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x }
  function seg(x, a, b) { return clamp((x - a) / (b - a)) }
  function expoInOut(x) { return x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2 }
  function expoOut(x) { return x >= 1 ? 1 : 1 - Math.pow(2, -10 * x) }
  function backOut(x) { var c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2) }
  // veil mask = whole stage minus (X + diamond): the full-frame layer on top is XOR-ed with the two below
  function setMask(img, size, pos) {
    veil.style.webkitMaskImage = img; veil.style.maskImage = img;
    veil.style.webkitMaskSize = size; veil.style.maskSize = size;
    veil.style.webkitMaskPosition = pos; veil.style.maskPosition = pos;
  }
  veil.style.webkitMaskRepeat = 'no-repeat'; veil.style.maskRepeat = 'no-repeat';
  veil.style.webkitMaskComposite = 'xor, source-over'; veil.style.maskComposite = 'exclude, add';

  var t0 = performance.now(), sp = 0, rest = null;
  function measure() {
    var r = slot.getBoundingClientRect(), s = stage.getBoundingClientRect();
    var h = Math.min(r.height, r.width / AR) * (phone() ? .9 : .94);
    rest = { cx: r.left - s.left + r.width / 2, cy: r.top - s.top + r.height / 2, h: h };
  }
  addEventListener('resize', function () { measure(); if (reduce) requestAnimationFrame(frame) });

  function frame(now) {
    if (!rest) measure();
    var W = stage.clientWidth, H = stage.clientHeight;
    var range = track.offsetHeight - H;
    var p = reduce || STILL.matches || range <= 0 ? 0 : clamp(-track.getBoundingClientRect().top / range);
    sp += (p - sp) * .16; if (Math.abs(p - sp) < .0005) sp = p;
    var ie = reduce ? 1 : expoOut(clamp((now - t0) / 1100));                     // load-in
    var ant = Math.sin(Math.PI * seg(sp, 0, .16)) * .05 + seg(sp, 0, .16) * .02; // small push before the snap
    var z = expoInOut(seg(sp, .1, .52));                                          // the snap
    var mv = expoOut(seg(sp, .08, .4));                                           // drift to the centre
    var h = rest.h * (1.25 - .25 * ie) * (1 + ant) * (1 + z * 32), w = h * AR;
    var tx = rest.cx + (W / 2 - rest.cx) * mv, ty = rest.cy + (H / 2 - rest.cy) * mv;
    var R = Math.pow(seg(sp, .14, .4), 2) * Math.hypot(W, H) * 1.05;              // diamond opening
    var q = expoOut(seg(sp, .38, .48));                                           // whole frame by the end
    setMask('linear-gradient(#000, #000), ' + XURL + ', ' + DIAMOND,
      '100% 100%, ' + w + 'px ' + h + 'px, ' + 2 * R + 'px ' + 2 * R + 'px',
      '0 0, ' + (tx - w / 2) + 'px ' + (ty - h / 2) + 'px, ' + (tx - R) + 'px ' + (ty - R) + 'px');
    veil.style.opacity = 1 - q;                                                   // gone once the video is full screen
    veil.style.visibility = q > .999 ? 'hidden' : '';
    portal.style.opacity = ie;

    var out = expoOut(seg(sp, .02, .16));                                         // text exits fast
    text.style.opacity = 1 - out;
    text.style.transform = 'translateY(' + (-out * 60) + 'px) scale(' + (1 - out * .04) + ')';
    text.style.filter = out > .01 ? 'blur(' + (out * 6) + 'px)' : '';
    var so = expoOut(seg(sp, 0, .1));
    stats.style.opacity = 1 - so; stats.style.transform = 'translateY(' + so * 30 + 'px)';
    text.style.visibility = out > .99 ? 'hidden' : ''; stats.style.visibility = so > .99 ? 'hidden' : '';

    var pop = seg(sp, .58, .7);
    cta.style.opacity = clamp(pop * 1.6);
    cta.style.transform = 'translateX(-50%) scale(' + (.82 + .18 * backOut(pop)) + ')';
    cta.classList.toggle('is-on', pop > .3);
    shade.style.opacity = q;
    if (!reduce) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // ---------- trailer lightbox ----------
  var lb, lbVideo, lastFocus, wentFull = false;
  function openTrailer(btn) {
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'cx-xh-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', T.dialog);
      lb.innerHTML = '<button type="button" class="cx-xh-lb-close" aria-label="' + T.close + '">✕</button><video controls playsinline preload="none"></video>';
      document.body.appendChild(lb);
      lbVideo = lb.querySelector('video');
      lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.cx-xh-lb-close')) closeTrailer() });
      document.addEventListener('keydown', function (e) { if (lbOpen && e.key === 'Escape') closeTrailer() });
      // leaving the phone's native full screen player closes the lightbox too
      lbVideo.addEventListener('webkitendfullscreen', function () { if (lbOpen) closeTrailer() });
      document.addEventListener('fullscreenchange', function () { if (lbOpen && wentFull && !document.fullscreenElement) closeTrailer() });
    }
    // the subtitled trailer exists only in 16:9, so a phone held upright plays it in the native
    // full-screen player (rotate for full size) instead of a small strip in the middle of the screen
    var phoneUpright = matchMedia('(max-width: 760px) and (orientation: portrait)').matches;
    var src = btn.dataset.trailer;
    if (lbVideo.getAttribute('src') !== src) lbVideo.src = src;
    lastFocus = btn; lbOpen = true; wentFull = false; sync();
    lb.classList.add('is-open'); document.documentElement.classList.add('cx-xh-lock');
    lb.querySelector('.cx-xh-lb-close').focus();
    lbVideo.currentTime = 0; var p = lbVideo.play(); if (p && p.catch) p.catch(function () {});
    if (phoneUpright) {
      try {
        if (lbVideo.requestFullscreen) {
          lbVideo.requestFullscreen().then(function () {
            wentFull = true; if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(function () {});
          }).catch(function () {});
        } else if (lbVideo.webkitEnterFullscreen) { lbVideo.webkitEnterFullscreen(); wentFull = true }   // iPhone
      } catch (e) {}
    }
    if (window.dataLayer) window.dataLayer.push({ event: 'hero_trailer_play', trailer_variant: phoneUpright ? 'phone-fullscreen' : 'lightbox' });
  }
  function closeTrailer() {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
    lbVideo.pause(); lb.classList.remove('is-open'); document.documentElement.classList.remove('cx-xh-lock');
    lbOpen = false; sync(); if (lastFocus) lastFocus.focus();
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-trailer]');
    if (b) { e.preventDefault(); openTrailer(b) }
  });
})();
