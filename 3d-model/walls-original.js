// The building as in the hotel's own 3D plan (2026-12-17): facade with window bays, restaurant outline, halls up to the glass,
// rooms under the closed roofs. Every size is from the architects' drawing (data.js), checked on the hotel's picture to about 0.2 m.
// data.js, layout.js and stands.js stay as they are: this file changes the lists while the page builds the hall.
// ?walls=0 = the walls before. DWG millimetres, y up.
window.CXW = (() => {
  if (/[?&]walls=0\b/.test(location.search)) return null;
  const W = { ver: '20261217b' };
  // ---- facade: piers every 6 m; between them the glass stands 0.57 m further out; a low parapet in front of it ----
  const IN = 815, OUT = 650, GL = 870, DR = 600;     // half width of a pier inside / outside, glass line, curtain line (from the axis line)
  const NX = [30, 36, 42, 48, 54, 60, 66, 72, 78, 84, 90, 96].map(v => v * 1000), SX = [42, 48, 54, 60, 66, 72, 78, 84, 90, 96].map(v => v * 1000), EY = [0, -6, -12, -18, -24, -30].map(v => v * 1000);
  // a strip along a facade: outside edge there, inside edge back. f(a, d) = point at `a` along the facade, `d` outwards from the axis line
  const strip = (axes, end, f, pin, first) => {
    const o = [], i = [];
    axes.forEach((a, k) => {
      const b = k + 1 < axes.length ? axes[k + 1] : end, s = Math.sign(b - a);
      if (!k) { o.push(f(a - s * first, 300)); i.push(f(a - s * first, -pin(a))); }
      o.push(f(a + s * OUT, 300), f(a + s * OUT, GL), f(b - s * OUT, GL), f(b - s * OUT, 300));
      i.push(f(a + s * IN, -pin(a)), f(a + s * IN, DR), f(b - s * IN, DR), f(b - s * IN, -pin(b)));
    });
    return { o, i };
  };
  const close = (s, oEnd, iEnd) => [...s.o, ...oEnd, ...iEnd, ...s.i.reverse()];
  const SN = strip(NX, 102000, (a, d) => [a, d], a => a >= 84000 ? 600 : 90, IN), SE = strip(EY, -36000, (a, d) => [102000 + d, a], () => 615, 200), SS = strip(SX, 102000, (a, d) => [a, -36000 - d], () => 635, IN);
  const north = close(SN, [[102300, 300]], [[102300, -815], [101185, -815]]);
  const east = close(SE, [[102300, -36300]], [[101185, -36300], [101185, -35185]]);
  const south = close(SS, [[102300, -36300]], [[102300, -35185], [101185, -35185]]);
  W.facade = [north, east, south];
  // ---- closed rooms: same rooms as before, true outlines ----
  const ROOM = {
    0: [[-2570, -9330], [5900, -9330], [5900, -25000], [-2475, -25000], [-2570, -24000]],
    1: [[5450, -5700], [29150, -5700], [29150, 300], [36000, 620], [36000, -11000], [25000, -11000], [25000, -18300], [5450, -18300]],
    2: [[36000, 620], [78100, 620], [78100, -12250], [62070, -12250], [62070, -8600], [57930, -8600], [57930, -12250], [54100, -12250], [54100, -12050], [36000, -12050]],
    3: north, 4: east, 5: south,
    15: [[-2570, -24000], [4050, -24000], [4050, -36075], [-1640, -36075], [-2475, -24600]],
    20: [[35825, -30605], [37300, -30605], [37300, -32700], [38030, -32700], [38030, -36300], [35825, -36300]],
    24: [[-2570, -9330], [-1270, -9330], [-1270, -24000], [-2570, -24000]],
  };
  W.zones = Z => {
    const n = Z.length; for (const k in ROOM) Z[k] = ROOM[k];
    Z.push([[83540, -30660], [90400, -30660], [90400, -36640], [83540, -36640]],                       // side room south of the spiral stair: closed, flat walls on both sides (owner 2026-12-15), now up to the facade
      [[41900, -35200], [42710, -35200], [42710, -36300], [41900, -36300]],                            // corner at the south-west end of hall Bulgaria
      [[29850, -38440], [30450, -38440], [30450, -42600], [29850, -42600]],                            // wall of the stair beside the terrace
      [[90305, -5595], [91070, -5595], [91070, -11853], [91330, -11853], [91330, -12243], [90280, -12243], [90280, -7400], [90305, -7400]],   // case of the folding wall between Varna and the corridor
      [[90300, -31020], [90990, -31020], [90990, -31660], [90560, -31660], [90560, -32610], [90300, -32610]], [[90300, -34420], [90560, -34420], [90560, -35370], [90980, -35370], [90980, -36640], [90300, -36640]]);   // casings on the west wall of Cherno More
    W.solid = [3, 4, 5, 9, 10, 11, 13, 14, n + 2, n + 3, n + 4, n + 5]; W.all = Z;                                          // these are walls, not rooms: no roof inside them
    return Z;
  };
  // ---- floor: up to the glass; the second piece is the glazed terrace of the restaurant ----
  // shadow of the building on the grey backdrop: its outline instead of a picture from above. fx = canvas S x S px, L metres wide, centre cx, cz
  W.shadow = (fx, S, L, cx, cz) => {
    const X = x => ((x - 51000) / 1000 - cx + L / 2) * S / L, Y = y => (-(y + 21000) / 1000 - cz + L / 2) * S / L;
    fx.clearRect(0, 0, S, S); fx.fillStyle = 'rgb(11,42,60)';
    [...W.fl, ...W.all, ...W.low.slab.map(([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]])].forEach(P => { fx.beginPath(); P.forEach(([x, y], i) => fx[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); fx.fill(); });
  };
  // the backdrop lies 0.35 m below the carpet: open it under the stairwell, or it covers the steps. g = its canvas
  W.well = (g, S, L, cx, cz, treads) => {
    const X = x => ((x - 51000) / 1000 - cx + L / 2) * S / L, Y = y => (-(y + 21000) / 1000 - cz + L / 2) * S / L, e = treads[treads.length - 1], P = [...treads.map(t => [t[2], t[3]]), [e[0], e[1]], [treads[0][0], treads[0][1]]];
    g.save(); g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1; g.lineWidth = 0.8 * S / L; g.lineJoin = 'round'; g.beginPath(); P.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](X(x), Y(y))); g.closePath(); g.fill(); g.stroke(); g.restore();
  };
  W.floors = F => {
    F[0] = [[29150, 300], ...SN.o, [102300, 300], ...SE.o, [102300, -36300], ...SS.o.slice().reverse(), [41185, -36250], [-1630, -36250], [-2475, -24600], [-2570, -24000], [-2570, -9330], [5450, -9330], [5450, -5700], [29150, -5700]];
    F[1] = [[-1630, -36250], [30800, -36250], [30800, -38440], [30450, -38440], [30450, -42600], [-1150, -42600]]; F.length = 2; W.fl = F;
  };
  W.carpet = h => {   // [x0, y0, x1, y1] of the hall carpets
    const b = h.b; if (b[0] === 43000) h.b = [42710, -24000, 77685, -36600]; else if (b[1] === -1000) h.b = [90360, 600, 102600, -12000]; else if (b[1] === -18300) h.b = [90200, -18300, 102600, -36600]; else if (b[1] === -1150) h.b = [78425, 600, 86400, -7135];
    return h;
  };
  W.rooms = R => { R.bul[1] = -36900; R.varna[2] = R.odessos[2] = R.chm[2] = 102900; R.varna[3] = R.galata[3] = 900; R.chm[1] = -36900; };
  // ---- walls: the "temporary partition, stage 2" in front of the windows goes, so do the parapets drawn as full walls and the roof line of the restaurant ----
  const near = (a, b) => Math.abs(a - b) < 30;
  W.walls = L => L.filter(([x1, y1, x2, y2]) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, l = Math.hypot(x1 - x2, y1 - y2);
    if (l > 10000 && (near(y1, y2) && [-34850, -35000, -1150, -1000].some(v => near(my, v)) || near(x1, x2) && [100850, 101000].some(v => near(mx, v)))) return false;
    if (near(x1, -3225) && near(x2, -3225) || near(y1, -45225) && near(y2, -45225) || near(x1, 32050) && near(x2, 32050) || near(y1, -39500) && near(y2, -39500)) return false;
    if ((my > -5750 && mx < 29300) || (my < -36600 && mx > 29000)) return false;   // window boxes of the kitchen, outer stair
    return !(my > 400 || mx > 102350);
  });
  // ---- glass: the restaurant looks out on three sides ----
  const REST = [[-1600, -36600, -1150, -42600], [-1150, -42600, 29850, -42600], [30800, -38440, 30800, -36250], [30450, -38440, 30800, -38440], [30650, -36200, 35200, -36200]];
  W.glass = L => L.filter(([x1, y1, x2, y2]) => { const x = (x1 + x2) / 2, y = (y1 + y2) / 2; return !(y > -1200 || y < -35900 || x > 101300 || x < 30000); }).concat(REST);
  // ---- columns: the restaurant's stand in the open, so they are drawn from above too ----
  W.columns = g => g.children.forEach(m => { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, x = (b.min.x + b.max.x) / 2 * 1000 + 51000, y = -(b.min.z + b.max.z) / 2 * 1000 - 21000; if (x < 31000 && y < -23000) m.userData.small = false; });
  // ---- restaurant tables that stood in a column: [x, z as drawn, shift x, shift z (m), turn (degrees)], chairs go with their table (tools/top.py reads this line too) ----
  const TABLES = [[-33.3, 19.7, -0.2, -0.35, -20], [-20.8, 2.4, 0.25, -0.5, 10], [-20, 9.6, 0, 0, -25], [-26.8, 16.5, 0.05, 0.25, -15], [-45.3, 20, -0.4, -0.5, 0], [-27.7, 2.2, -0.1, -0.1, 15], [-38, 2.7, 0.15, 0.05, 10], [-33.8, 16.4, 0, 0, -10], [-37.3, 20.1, 0, 0, 10], [-23.3, 16.1, -0.05, 0, 10], [-21.5, 16.6, -0.1, 0, 5]];
  W.table = (x, z) => TABLES.find(t => Math.hypot(t[0] - x, t[1] - z) < 0.02);
  W.tables = L => L.forEach(t => { const m = W.table(t[0], t[1]); if (m) { t[0] += m[2]; t[1] += m[3]; t[2] += m[4] * Math.PI / 180; } });
  W.seats = I => {   // rows [x, y, z, turn] of the modelled furniture
    const tab = [...(I.rest_table_navy || []), ...(I.rest_table_sand || [])], at = tab.map(t => [t[0], t[2]]);
    const go = (p, [x, z]) => { const m = W.table(x, z); if (!m) return; const r = m[4] * Math.PI / 180, s = Math.sin(r), c = Math.cos(r), a = p[0] - x, b = p[2] - z; p[0] = x + m[2] + a * c + b * s; p[2] = z + m[3] - a * s + b * c; p[3] += r; };
    (I.rest_chair || []).forEach(p => { let n = null, d = 9; at.forEach(q => { const e = Math.hypot(q[0] - p[0], q[1] - p[2]); if (e < d) { d = e; n = q; } }); if (n) go(p, n); });
    tab.forEach((t, i) => go(t, at[i]));
  };
  // ---- windows on the outside of the closed wing: [x1, y1, x2, y2] (the bays of the three facades are added by rule) ----
  W.windows = [[12300, -5700, 17700, -5700], [19000, -5700, 21100, -5700], [26800, -5700, 28900, -5700], [29150, -5500, 29150, -900], [-2440, -25200, -2160, -28900], [-2030, -30800, -1720, -35000]];
  W.doors = [[67870, 870, 70150, 870], [86980, 870, 88700, 870], [86980, 600, 88700, 600]];   // the last one is the same door seen from the corridor
  const bay = (axes, end, f) => axes.forEach((a, k) => { const b = k + 1 < axes.length ? axes[k + 1] : end, s = Math.sign(b - a); W.windows.push([...f(a + s * OUT), ...f(b - s * OUT)]); });
  bay(NX, 102000, a => [a, GL]); bay(EY, -36000, a => [102000 + GL, a]); bay(SX, 102000, a => [a, -36000 - GL]);
  // curtains on the inside, only in rooms one can enter: [x1, y1, x2, y2, outward x, outward y]
  W.drapes = [];
  SX.forEach(a => { if (a !== 84000) W.drapes.push([a + IN, -36000 - DR, a + 6000 - IN, -36000 - DR, 0, -1]); });
  [[78000, 0], [84000, 86400], [90000, 0], [96000, 0]].forEach(([a, e]) => W.drapes.push([a + IN, DR, e || a + 6000 - IN, DR, 0, 1]));
  EY.forEach(a => W.drapes.push([102000 + DR, a - IN, 102000 + DR, a - 6000 + IN, 1, 0]));
  // ---- low parapets (0.9 m, 0.3 m thick) and the slabs behind them: [x0, y0, x1, y1, height] ----
  const PAR = 900, box = [], slab = [];
  const par = (x0, y0, x1, y1, open) => {   // rectangle, `open` = the side of the building
    const t = 300; slab.push([x0, y0, x1, y1]);
    if (open !== 's') box.push([x0, y0, x1, y0 + t, PAR]); if (open !== 'n') box.push([x0, y1 - t, x1, y1, PAR]); if (open !== 'w') box.push([x0, y0, x0 + t, y1, PAR]); if (open !== 'e') box.push([x1 - t, y0, x1, y1, PAR]);
  };
  SX.forEach(a => par(a + 650, -38600, a + 5350, -36870, 'n')); par(36640, -38600, 41350, -36250, 'n');
  [30, 36, 42, 48, 54, 60, 90, 96].forEach(v => par(v * 1000 + 650, 870, v * 1000 + 5350, 2600, 's'));
  slab.push([66650, 870, 89350, 2600]); box.push([68400, 2300, 89350, 2600, PAR], [89050, 870, 89350, 2300, PAR]);
  EY.forEach(a => par(102870, a - 5350, 104600, a - 650, 'w'));
  par(27400, -5600, 29150, -870, 'e'); par(21100, -5700, 26800, -4900, 's');
  slab.push([1000, -9330, 3500, -6950]);   // under the outside steps behind the north wall
  W.low = { box, slab };
  W.notch = [...NX, 102000].map(a => [a - OUT, 300, a + OUT, 900]).concat([...EY, -36000].map(a => [102300, a - OUT, 102900, a + OUT]), [...SX, 102000].map(a => [a - OUT, -36900, a + OUT, -36300]));   // in front of the piers: outside
  // old wall lines that are now inside a facade pier: no shadow of theirs on the floor beside it
  W.inPier = (x, y) => W.facade.some(P => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; });
  // ---- what a visitor can not walk through besides the walls: curtains, piers, terrace glazing, outside doors ----
  W.stops = [...W.facade.flatMap(P => P.map((p, i) => [...p, ...P[(i + 1) % P.length]])), ...W.drapes.map(d => d.slice(0, 4)), ...REST, ...W.doors];
  W.blocked = (x1, y1, x2, y2) => {   // plan mm; looks 0.35 m further than the step, like the wall check
    const l = Math.hypot(x2 - x1, y2 - y1); if (l < 1) return false;
    const dx = (x2 - x1) * (1 + 350 / l), dy = (y2 - y1) * (1 + 350 / l);
    return W.stops.some(([a, b, c, d]) => { const ex = c - a, ey = d - b, D = dx * ey - dy * ex; if (Math.abs(D) < 1e-6) return false; const t = ((a - x1) * ey - (b - y1) * ex) / D, u = ((a - x1) * dy - (b - y1) * dx) / D; return t >= 0 && t <= 1 && u >= 0 && u <= 1; });
  };
  W.outline = [[-2570, -9330], [5450, -9330], [5450, -5700], [29150, -5700], [29150, 300]];
  // ---- meshes that belong to no old group ----
  W.build = ({ T, scene, groups, WX, WZ, H, S, drapeTex, aniso }) => {
    const P = [], C = [], c = new T.Color(); const FY = -0.075, GR = -0.35;
    const quad = (a, b, d, e, hex) => { c.setHex(hex); P.push(...a, ...b, ...d, ...a, ...d, ...e); for (let i = 0; i < 6; i++) C.push(c.r, c.g, c.b); };
    const bx = (x0, y0, x1, y1, h0, h1, top, side) => {   // plan rectangle, heights in metres
      const X0 = WX(Math.min(x0, x1)), X1 = WX(Math.max(x0, x1)), Z0 = WZ(Math.max(y0, y1)), Z1 = WZ(Math.min(y0, y1));
      quad([X0, h1, Z1], [X1, h1, Z1], [X1, h1, Z0], [X0, h1, Z0], top);
      quad([X0, h0, Z1], [X1, h0, Z1], [X1, h1, Z1], [X0, h1, Z1], side); quad([X1, h0, Z0], [X0, h0, Z0], [X0, h1, Z0], [X1, h1, Z0], side);
      quad([X1, h0, Z1], [X1, h0, Z0], [X1, h1, Z0], [X1, h1, Z1], side); quad([X0, h0, Z0], [X0, h0, Z1], [X0, h1, Z1], [X0, h1, Z0], side);
    };
    slab.forEach(([a, b, d, e]) => bx(a + 15, b + 15, d - 15, e - 15, GR, FY - 0.01, 0x8d8a84, 0xa9a59d));
    // foot of the two eastern corners: the hall carpets run to the curtains and would stick out under the corner piers
    [[102290, -815, 102620, 620], [101185, 290, 102290, 620], [102290, -36620, 102620, -35185], [101185, -36620, 102290, -36290]].forEach(q => bx(...q, GR, -0.06, 0xb9b5ad, 0xb9b5ad));
    box.forEach(([a, b, d, e, h]) => bx(a, b, d, e, GR, h / 1000, 0xdcd8d0, 0xc9c4ba));
    // plinth of the building down to the ground
    [[...W.outline, [30000 - IN, 300]], SN.o, SE.o, SS.o, [[35200, -36300], [41185, -36300]], [[-2570, -9330], [-2570, -24000], [-2475, -24600], [-1640, -36075]], [[29850, -42600], [30450, -42600], [30450, -38440]]].forEach(L => { for (let i = 0; i + 1 < L.length; i++) {
      const [x1, y1] = L[i], [x2, y2] = L[i + 1]; quad([WX(x1), GR, WZ(y1)], [WX(x2), GR, WZ(y2)], [WX(x2), 0.002, WZ(y2)], [WX(x1), 0.002, WZ(y1)], 0xb9b5ad); } });
    // restaurant glazing: base, posts about every metre, rail at 1.1 m, head
    const bar = (a, b, h0, h1, th, hex) => {
      const x0 = WX(a[0]), z0 = WZ(a[1]), x1 = WX(b[0]), z1 = WZ(b[1]), L = Math.hypot(x1 - x0, z1 - z0) || 1, nx = -(z1 - z0) / L * th / 2, nz = (x1 - x0) / L * th / 2;
      const p = [[x0 + nx, z0 + nz], [x1 + nx, z1 + nz], [x1 - nx, z1 - nz], [x0 - nx, z0 - nz]];
      quad([p[0][0], h1, p[0][1]], [p[1][0], h1, p[1][1]], [p[2][0], h1, p[2][1]], [p[3][0], h1, p[3][1]], hex);
      for (let k = 0; k < 4; k++) { const q = p[k], r = p[(k + 1) % 4]; quad([q[0], h0, q[1]], [r[0], h0, r[1]], [r[0], h1, r[1]], [q[0], h1, q[1]], hex); }
    };
    REST.forEach(([x1, y1, x2, y2]) => {
      const a = [x1, y1], b = [x2, y2], L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / 1000)), FR = 0xd9d7d2;
      bar(a, b, GR, 0.12, 0.16, 0xb9b5ad); bar(a, b, 1.08, 1.12, 0.05, FR); bar(a, b, H - 0.14, H, 0.14, FR);
      for (let i = 0; i <= n; i++) { const t = i / n, p = [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t], ux = (x2 - x1) / L * 30, uy = (y2 - y1) / L * 30; bar([p[0] - ux, p[1] - uy], [p[0] + ux, p[1] + uy], 0.12, H - 0.14, 0.09, FR); }
    });
    // glass door at the end of the corridor beside Galata: dark panes in a pale frame
    quad([WX(86980), FY, WZ(580)], [WX(88700), FY, WZ(580)], [WX(88700), 2.5, WZ(580)], [WX(86980), 2.5, WZ(580)], 0x2b3640);
    [86980, 87840, 88700].forEach(x => bx(x - 40, 530, x + 40, 590, FY, 2.5, 0xd9d7d2, 0xd9d7d2)); [[FY, 0.12], [0.98, 1.04], [2.42, 2.5]].forEach(([a, b]) => bx(86940, 530, 88740, 590, a, b, 0xd9d7d2, 0xd9d7d2));
    const mesh = (pos, col, mat, name) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); if (col) g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.name = name; m.raycast = () => { }; scene.add(m); return m; };
    // in the evening view the parapets and the terrace frame get a little light of the sky, or they would be black
    const lm = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); W.sky = { value: 0 };
    lm.onBeforeCompile = sh => { sh.uniforms.cxwSky = W.sky; sh.fragmentShader = 'uniform float cxwSky;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', 'vec3 cxwN = inverseTransformDirection(normal, viewMatrix); outgoingLight += diffuseColor.rgb * cxwSky * (0.75 + 0.35 * cxwN.y + 0.12 * cxwN.x + 0.16 * cxwN.z);\n#include <opaque_fragment>'); };
    W.lowMesh = mesh(P, C, lm, 'cxw-low');
    // outside of the closed wing and the bays for the plain look (2027, ?top=0): pale walls and dark glass instead of walnut
    P.length = C.length = 0;
    const skin = (x1, y1, x2, y2, h0, h1, hex, off) => {
      const ax = WX(x1), az = WZ(y1), bx2 = WX(x2), bz = WZ(y2), L = Math.hypot(bx2 - ax, bz - az) || 1, nx = -(bz - az) / L * off, nz = (bx2 - ax) / L * off;
      [1, -1].forEach(s => quad([ax + nx * s, h0, az + nz * s], [bx2 + nx * s, h0, bz + nz * s], [bx2 + nx * s, h1, bz + nz * s], [ax + nx * s, h1, az + nz * s], hex));
    };
    const closed = [...W.outline, [30650, 300]].concat(); for (let i = 0; i + 1 < closed.length; i++) skin(...closed[i], ...closed[i + 1], FY, H, 0xcfcac0, 0.01);
    [strip(NX, 102000, (a, d) => [a, d], () => 0, IN), strip(EY, -36000, (a, d) => [102000 + d, a], () => 0, 200), strip(SX, 102000, (a, d) => [a, -36000 - d], () => 0, IN)].forEach(s => { for (let i = 0; i + 1 < s.o.length; i++) skin(...s.o[i], ...s.o[i + 1], FY, H, 0xcfcac0, 0.01); });
    W.windows.forEach(w => skin(...w, 0.1, 2.75, 0x33475a, 0.02));
    W.skin = mesh(P, C, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), 'cxw-skin'); W.skin.userData.cxwSkin = true;
    // curtains: heavy lined cloth in deep folds from wall to wall in front of the glass (hotel photos), hung from inside the ceiling down to the carpet
    const p = [], uv = [], cc = [], ix = [], rows = [[-0.072, 1.12], [1.1, 1], [2.9, 0.78], [H, 0.7]], N = 10; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    W.drapes.forEach(([x1, y1, x2, y2, ox, oy]) => {
      const ax = WX(x1), az = WZ(y1), L = Math.hypot(WX(x2) - ax, WZ(y2) - az), ux = (WX(x2) - ax) / L, uz = (WZ(y2) - az) / L, n = Math.round(L / 0.19);
      const w = Array.from({ length: n }, () => 0.8 + 0.4 * rnd()), sum = w.reduce((q, v) => q + v, 0), amp = w.map(() => 0.05 + 0.022 * rnd()), base = p.length / 3, pts = [], tint = oy < 0 && x1 < 73000 ? [0.42, 0.56, 1.0] : [1, 1, 1]; let at = 0;   // the blue light of the main hall
      w.forEach((v, k) => { const l = v / sum * L; for (let j = k ? 1 : 0; j <= N; j++) { const f = j / N * 2 * Math.PI, c0 = (1 - Math.cos(f)) / 2; pts.push([at + l * j / N - Math.sin(2 * f) * l * 0.055, c0, amp[k]]); } at += l; });
      // c0 = 0 in the valley against the glass, 1 on the crest towards the room
      rows.forEach(([h, g0]) => pts.forEach(([q, c0, am]) => {
        const d = 0.02 + am * 2 * c0 * g0, t = Math.min(L, Math.max(0, q)), v = (0.30 + 0.70 * Math.pow(c0, 0.8)) * (h > 2.8 ? 0.86 : 1);
        p.push(ax + ux * t - ox * d, h, az + uz * t + oy * d); uv.push(q / 0.32, h / 0.32); cc.push(v * tint[0], v * tint[1], v * tint[2]);
      }));
      const m = pts.length; for (let r = 0; r + 1 < rows.length; r++) for (let i = 0; i + 1 < m; i++) { const q = base + r * m + i; ix.push(q, q + 1, q + m + 1, q, q + m + 1, q + m); }
    });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new T.Float32BufferAttribute(cc, 3)); g.setIndex(ix); g.computeVertexNormals();
    // woven cloth, about 32 cm a tile
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const k2 = cv.getContext('2d'), im = k2.createImageData(128, 128);
    for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const v = 214 + ((x + (y >> 1)) % 4 < 2 ? 12 : -12) + (y % 2 ? 5 : -5) + (rnd() - 0.5) * 34, i = (y * 128 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    k2.putImageData(im, 0, 0); const ct = new T.CanvasTexture(cv); ct.colorSpace = T.SRGBColorSpace; ct.wrapS = ct.wrapT = T.RepeatWrapping; ct.anisotropy = 4; drapeTex.dispose();
    W.drapeMesh = new T.Mesh(g, new T.MeshLambertMaterial({ map: ct, color: 0xb4b6c2, vertexColors: true, side: T.DoubleSide })); W.drapeMesh.name = 'cxw-drapes'; W.drapeMesh.raycast = () => { }; scene.add(W.drapeMesh);
  };
  return W;
})();
