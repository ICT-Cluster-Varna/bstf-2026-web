// ==== Laptop trackpad (2026-12-21) ====
// A trackpad sends the same "wheel" events as a mouse, but a stream of small
// ones (and its pinch arrives as Ctrl + wheel). Treated as wheel notches they
// made the plan zoom crawl under a pinch, left no way to move the plan without
// a right-button drag, and in the walkthrough queued metres of walking that
// kept gliding long after the fingers had stopped.
// This file takes the wheel over, the way maps do it:
//   plan         two fingers = move the plan, pinch = zoom at the pointer,
//                Shift / Alt + two fingers = turn and tilt
//   walkthrough  two fingers up / down = walk, sideways = turn, pinch = zoom,
//                Shift / Alt + two fingers = look around (also up and down)
//   mouse wheel  still zooms the plan (now in a short glide, the same step at
//                any screen density) and still walks in the walkthrough
// Safari on a Mac sends a trackpad pinch as gesture events only: handled too.
(() => {
  if (window.CX_EDIT || typeof ctrl === 'undefined' || typeof THREE === 'undefined') return;
  const dom = renderer.domElement;
  const clamp = THREE.MathUtils.clamp;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const P = new THREE.Vector3(), vR = new THREE.Vector3(), vF = new THREE.Vector3(), off = new THREE.Vector3(), sph = new THREE.Spherical();

  // ---- mouse wheel or trackpad? decided at the start of a gesture, kept while it lasts ----
  let pad = false, lastEv = 0;
  function isPad(ev) {
    const fresh = ev.timeStamp - lastEv > 400; lastEv = ev.timeStamp;
    if (ev.deltaMode !== 0) return (pad = false);                       // lines / pages: a wheel
    const notch = typeof ev.wheelDeltaY === 'number'
      ? ev.wheelDeltaY !== 0 && ev.wheelDeltaY % 120 === 0 && !ev.deltaX   // Chrome, Safari, Edge: a wheel reports whole notches
      : Math.abs(ev.deltaY) >= 50 && Number.isInteger(ev.deltaY) && !ev.deltaX;
    if (fresh) pad = !notch; else if (!notch) pad = true;
    return pad;
  }

  const PAN = 0.45;                                                     // the plan moves a little less than the fingers ask (the system already speeds a swipe up)
  // ---- plan ----
  const inPlan = () => !isWalkthrough && ctrl.enabled && (mode === '3d' || mode === 'top');
  let gestureEnd = 0;
  function touchPlan() {                                                // the same signals a drag gives (stops a view tween, shows "whole hall")
    if (!gestureEnd) ctrl.dispatchEvent({ type: 'start' });
    clearTimeout(gestureEnd); gestureEnd = setTimeout(() => { gestureEnd = 0; ctrl.dispatchEvent({ type: 'end' }); }, 220);
  }
  function groundAt(x, y, out) {                                        // the floor point under the pointer (or the view centre)
    const r = dom.getBoundingClientRect();
    ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, cam);
    if (!ray.ray.intersectPlane(ground, out) || out.distanceTo(cam.position) > ctrl.maxDistance * 3) out.copy(ctrl.target);
    return out;
  }
  // The view centre stays over the hall (a few metres of margin), so the plan cannot be lost off-screen.
  function keepOverHall(tx, tz) {
    const t = ctrl.target, m = 6;
    const x0 = Math.min(FIT.x0, FIT.x1) - m, x1 = Math.max(FIT.x0, FIT.x1) + m, z0 = Math.min(FIT.z0, FIT.z1) - m, z1 = Math.max(FIT.z0, FIT.z1) + m;
    const x = clamp(t.x, Math.min(x0, tx), Math.max(x1, tx)), z = clamp(t.z, Math.min(z0, tz), Math.max(z1, tz));   // never a jump if it already was outside
    cam.position.x += x - t.x; cam.position.z += z - t.z; t.x = x; t.z = z;
  }
  function zoomAt(p, f) {                                               // f < 1 closer, f > 1 farther; p stays under the pointer
    const r = cam.position.distanceTo(ctrl.target);
    f = clamp(r * f, ctrl.minDistance, ctrl.maxDistance) / r;
    if (Math.abs(f - 1) < 1e-5) return false;
    const tx = ctrl.target.x, tz = ctrl.target.z;
    cam.position.sub(p).multiplyScalar(f).add(p); ctrl.target.sub(p).multiplyScalar(f).add(p);
    keepOverHall(tx, tz); ctrl.update(); markDirty();
    return true;
  }
  function panBy(dx, dy) {                                              // the floor follows the fingers
    off.copy(cam.position).sub(ctrl.target);
    const r = off.length(), k = 2 * r * Math.tan(cam.fov * Math.PI / 360) / Math.max(200, dom.clientHeight);
    vR.setFromMatrixColumn(cam.matrix, 0); vR.y = 0;
    vF.setFromMatrixColumn(cam.matrix, 1); vF.y = 0;
    if (vF.lengthSq() < 1e-6) vF.setFromMatrixColumn(cam.matrix, 2).negate().setY(0);
    vR.normalize(); vF.normalize();
    const tilt = Math.max(0.35, off.y / r);                             // looking flat, a pixel covers more floor
    const tx = ctrl.target.x, tz = ctrl.target.z;
    vR.multiplyScalar(dx * k * PAN).addScaledVector(vF, -dy * k * PAN / tilt);
    cam.position.add(vR); ctrl.target.add(vR);
    keepOverHall(tx, tz); ctrl.update(); markDirty();
  }
  function turnBy(dx, dy) {
    off.copy(cam.position).sub(ctrl.target); sph.setFromVector3(off);
    sph.theta += dx * 0.002;
    sph.phi = clamp(sph.phi + dy * 0.002, Math.max(0.05, ctrl.minPolarAngle), Math.max(0.05, ctrl.maxPolarAngle));
    cam.position.copy(ctrl.target).add(off.setFromSpherical(sph));
    ctrl.update(); markDirty();
  }
  // Mouse wheel: each notch is a fixed step, walked off in a short glide.
  let glide = 0, glideRaf = 0, glideT = 0; const glideP = new THREE.Vector3();
  function glideStep(now) {
    const dt = Math.min(0.05, (now - glideT) / 1000); glideT = now;
    const st = Math.abs(glide) < 0.004 ? glide : glide * (1 - Math.exp(-dt * 16));
    glide -= st;
    if (!inPlan() || !zoomAt(glideP, Math.exp(st)) || !glide) { glide = 0; glideRaf = 0; return; }
    glideRaf = requestAnimationFrame(glideStep);
  }

  // ---- walkthrough ----
  function walkBy(st) {                                                 // metres forward (+) or back (-), sliding along walls
    if (_wtPath) { _wtPath = null; _routeHide(); }
    wtMoving = false; _wtWheel = 0;
    const dx = -Math.sin(wtEuler.y) * st, dz = -Math.cos(wtEuler.y) * st, px = cam.position.x, pz = cam.position.z;
    if (_canMoveTo(px + dx, pz + dz)) { cam.position.x += dx; cam.position.z += dz; }
    else if (_canMoveTo(px + dx, pz)) cam.position.x += dx;
    else if (_canMoveTo(px, pz + dz)) cam.position.z += dz;
    markDirty();
  }
  function lookBy(ay, ax) {
    if (_wtPath) _wtPath.free = true;
    _wtTurn = null;
    _wtLook.y += ay; _wtLook.x += ax; markDirty();
  }
  function wtZoomBy(f) { _wtZoom = clamp(_wtZoom * f, 0.4, 1); _wtApplyFov(); }

  window.addEventListener('wheel', ev => {
    if (ev.target !== dom) return;
    const p = isPad(ev);
    let dx = clamp(ev.deltaX, -60, 60), dy = clamp(ev.deltaY, -60, 60);   // one event never jumps far (fast swipes, inertia)

    if (isWalkthrough) {
      if (!p) return;                                                   // a real wheel keeps the page's own handler
      ev.preventDefault(); ev.stopImmediatePropagation();
      if (wtAnimating) return;
      if (ev.ctrlKey) { wtZoomBy(Math.exp(clamp(dy, -25, 25) * 0.0014)); return; }       // pinch
      const k = THREE.MathUtils.degToRad(cam.fov) / Math.max(300, innerHeight) * 0.55;
      if (ev.shiftKey || ev.altKey) { lookBy(-dx * k, -dy * k); return; }
      if (Math.abs(dx) < Math.abs(dy) * 0.5) dx = 0; else if (Math.abs(dy) < Math.abs(dx) * 0.5) dy = 0;   // a straight swipe stays straight
      if (dx) lookBy(-dx * k, 0);
      if (dy) walkBy(-dy * 0.0045);
      return;
    }

    if (!inPlan()) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    touchPlan();
    if (ev.ctrlKey || ev.metaKey) {                                     // pinch, or Ctrl + wheel
      zoomAt(groundAt(ev.clientX, ev.clientY, P), Math.exp(p ? clamp(dy, -25, 25) * 0.0014 : Math.sign(dy) * 0.06));
    } else if ((ev.shiftKey || ev.altKey) && mode === '3d' && ctrl.enableRotate) {
      turnBy(dx, dy);
    } else if (p) {
      panBy(dx, dy);
    } else {                                                            // mouse wheel
      const px = ev.deltaMode === 1 ? ev.deltaY * 33 : ev.deltaMode === 2 ? ev.deltaY * 400 : ev.deltaY;
      glide = clamp(glide + Math.sign(px) * Math.min(Math.abs(px), 240) / 100 * 0.06, -0.5, 0.5);
      groundAt(ev.clientX, ev.clientY, glideP);
      if (!glideRaf) { glideT = performance.now(); glideRaf = requestAnimationFrame(glideStep); }
    }
  }, { capture: true, passive: false });

  // Safari on a Mac: the trackpad pinch (no touch screen there, so this never doubles a finger pinch).
  if (!navigator.maxTouchPoints) {
    let s0 = 1;
    dom.addEventListener('gesturestart', ev => { s0 = ev.scale || 1; });
    dom.addEventListener('gesturechange', ev => {
      const s = ev.scale || 1, f = s0 / s; s0 = s;
      if (isWalkthrough) { if (!wtAnimating) wtZoomBy(f); }
      else if (inPlan()) { touchPlan(); zoomAt(groundAt(ev.clientX, ev.clientY, P), f); }
    });
  }

  // The walkthrough help names the trackpad next to the mouse.
  if (matchMedia('(pointer: fine)').matches) {
    const en = window.LANG === 'en';
    const add = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent += ' · ' + txt; };
    add('whLook', en ? 'trackpad: two fingers sideways' : 'тъчпад: два пръста настрани');
    add('whWalk', en ? 'trackpad: two fingers up / down' : 'тъчпад: два пръста нагоре / надолу');
  }
})();
