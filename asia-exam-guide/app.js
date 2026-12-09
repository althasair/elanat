/* دليلكِ إلى لجنتكِ الاختبارية — مدرسة الشيماء الثانوية للبنات
   كل البيانات (الأسماء، أرقام اللجان، المواقع، الدرج) في schoolLayout.json */
(async function () {
  const $ = s => document.querySelector(s);
  const T = window.THREE;

  /* ---------- الأيقونات ---------- */
  const ICON = {
    leaf: '<path d="M5 19c0-8.5 6-14 14-14 0 8.5-6 14-14 14z"/><path d="M5 19l8-8"/>',
    flower: '<circle cx="12" cy="9" r="2.2"/><circle cx="8.6" cy="7.6" r="2.4"/><circle cx="15.4" cy="7.6" r="2.4"/><circle cx="9.5" cy="12" r="2.4"/><circle cx="14.5" cy="12" r="2.4"/><path d="M12 13v8M12 18c-2 0-3.5-1-4-3M12 17c2 0 3.5-1 4-3"/>',
    lavender: '<path d="M12 21V8M8 21c0-4 1-7 2-9M16 21c0-4-1-7-2-9"/><ellipse cx="12" cy="5" rx="1.6" ry="2.2"/><ellipse cx="9.4" cy="9" rx="1.3" ry="2"/><ellipse cx="14.6" cy="9" rx="1.3" ry="2"/>',
    diamond: '<path d="M6 4h12l3.5 5L12 21 2.5 9z"/><path d="M2.5 9h19M9 4l-1.5 5L12 21l4.5-12L15 4"/>',
    chart: '<path d="M4 20h16"/><path d="M6 20v-5M10 20v-8M14 20v-6M18 20v-11"/><path d="M5 11l5-4 4 3 5-5M16 5h3v3"/>',
    cup: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2.2 2.2 0 0 1 0 4.4H16M8 3.5v3M11 3.5v3M14 3.5v3"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
    microscope: '<path d="M9 3l4 7M7.5 4l4 7"/><path d="M11 11a6 6 0 0 1 6 6M5 21h14M7 21v-3h7"/><circle cx="12.5" cy="12" r="1.3"/>',
    desk: '<circle cx="12" cy="5.5" r="2.5"/><path d="M8 13a4 4 0 0 1 8 0"/><path d="M3 13h18v3H3zM5 16v5M19 16v5"/>',
    lift: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M12 3v18M7.5 10l1.75-2.5L11 10M13 14l1.75 2.5L16.5 14"/>',
    stair: '<path d="M3 20h5v-4h4v-4h4V8h5"/>',
    cap: '<path d="M2 9.5l10-5 10 5-10 5z"/><path d="M6 11.5v4.5c3 2.6 9 2.6 12 0v-4.5M22 9.5v5.5"/>',
    box: '<path d="M3 8l9-4 9 4-9 4z"/><path d="M3 8v8l9 4 9-4V8M12 12v8"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="M10 21l2-6 3 3v3M8 12l3-4 4 1 2 4M11 8l-1 6"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    court: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M12 5v14M4 12h16"/>'
  };
  const icon = (k, sw = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICON[k] || ICON.court}</svg>`;
  const okIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9"/></svg>';

  /* ---------- تحميل البيانات ---------- */
  let D;
  try {
    const r = await fetch('schoolLayout.json', { cache: 'no-store' });
    D = await r.json();
  } catch (e) { $('#err').style.display = 'grid'; return; }
  if (!T) { $('#err').style.display = 'grid'; return; }

  const Y = D.levels.upper.y, FH = Y, SL = 0.35;
  const FLOOR = { ground: D.levels.ground.name, upper: D.levels.upper.name };
  const SIDE = { front: 'الجهة الأمامية', back: 'الجهة الخلفية' };
  const C = D.courtyard, V = C.void, O = C.outer;
  const lift = D.elevator, ex = lift.position.x, ez = lift.position.z;
  const LOCS = D.locations;
  const REC = Object.assign({ floor: 'ground', side: 'back', committees: [], type: 'reception' }, D.reception);
  const byId = id => id === 'reception' ? REC : LOCS.find(l => l.id === id);

  $('#badge').textContent = D.meta.disclaimer;
  $('#wDisc').textContent = D.meta.disclaimer;

  /* ---------- أدوات نصية ---------- */
  const nums = l => l.committees.map(c => c.no).sort((a, b) => a - b);
  function range(l) {
    const n = nums(l);
    if (!n.length) return '';
    if (n.length === 1) return 'لجنة ' + n[0];
    const consec = n.every((v, i) => !i || v === n[i - 1] + 1);
    if (n.length === 2) return 'اللجنتان ' + n[0] + ' و' + n[1];
    return consec ? 'اللجان من ' + n[0] + ' إلى ' + n[n.length - 1] : 'اللجان ' + n.join('، ');
  }
  const gl = c => c.special || ('المستوى ' + c.level + (c.track ? ' — ' + c.track : ''));
  function groupsOf(l) {
    const g = [];
    [...l.committees].sort((x, y) => x.no - y.no).forEach(c => {
      const k = gl(c), last = g[g.length - 1];
      if (last && last.k === k) last.nos.push(c.no); else g.push({ k, nos: [c.no], level: c.level, track: c.track, special: c.special });
    });
    return g;
  }
  const feats = l => D.pending.filter(p => p.location === l.id);
  function signHTML(l) {
    const gs = groupsOf(l).map(g => `<div class="gp"><div class="ns">${g.nos.map(n => `<i>${n}</i>`).join('')}</div><div class="lv">${g.level === 12 ? icon('cap', 2) : ''}${esc(g.special ? 'لجنة الدعم' : 'المستوى ' + g.level)}${g.track ? `<em>${esc(g.track)}</em>` : ''}</div></div>`).join('');
    const ft = feats(l).map(p => `<div class="ft">${icon('box', 2)}${esc(p.short || p.name)}</div>`).join('');
    const nm = l.type === 'section' ? 'قسم ' + l.short : l.type === 'reception' ? 'الاستقبال' : (l.short || l.name);
    const rg = range(l);
    return `<div class="sh"><span class="ic">${icon(l.icon)}</span><b>${esc(nm)}</b></div>${rg ? `<div class="cmp">${esc(rg)}</div>` : ''}${gs ? `<div class="gs">${gs}</div>` : ''}${l.type === 'reception' ? '<div class="ft">ابدئي من هنا</div>' : ''}${ft}`;
  }
  const norm = s => (s || '').toString()
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ').trim().toLowerCase();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- المشهد ---------- */
  const cv = $('#cv');
  const renderer = new T.WebGLRenderer({ canvas: cv, antialias: true });
  const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, weak ? 1.5 : 2));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene();
  scene.background = new T.Color('#eee4d2');
  scene.fog = new T.Fog('#eee4d2', 110, 230);
  const cam = new T.PerspectiveCamera(42, 1, 0.1, 600);

  scene.add(new T.HemisphereLight(0xfff8ee, 0xc9b493, 0.85));
  const sun = new T.DirectionalLight(0xfff3df, 0.75);
  sun.position.set(22, 42, 26);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 120 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  scene.add(new T.AmbientLight(0xffffff, 0.18));

  const mat = (c, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.82, metalness: 0.02 }, o));
  function box(w, h, d, m, x, y, z, parent, shadow = true) {
    const me = new T.Mesh(new T.BoxGeometry(w, h, d), m);
    me.position.set(x, y, z);
    me.castShadow = shadow; me.receiveShadow = true;
    parent.add(me);
    return me;
  }

  const base = new T.Group(), upper = new T.Group();
  scene.add(base, upper);

  /* أرضية الموقع */
  const site = new T.Mesh(new T.PlaneGeometry(140, 140), mat('#e6d9bf'));
  site.rotation.x = -Math.PI / 2; site.position.y = -0.03; site.receiveShadow = true;
  base.add(site);

  /* أرضية الساحة ببلاطها وخطوطها العنابية كما في الصور */
  function floorTexture() {
    const W = 1200, H = 960, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = '#f1e6d0'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(170,140,100,.18)'; g.lineWidth = 2;
    for (let x = 0; x <= W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.fillStyle = '#7a2a3a';
    const band = (x, y, w, h) => g.fillRect(x, y, w, h);
    [W * .44, W * .53].forEach(x => band(x, 0, 18, H));
    [H * .42, H * .54].forEach(y => band(0, y, W, 18));
    g.strokeStyle = '#7a2a3a'; g.lineWidth = 12; g.strokeRect(150, 150, W - 300, H - 300);
    g.fillStyle = '#dcc9a6';
    for (let i = 0; i < 40; i++) g.fillRect(170 + i * 22, 170, 8, 8);
    const t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding; t.anisotropy = 4;
    return t;
  }
  const court = new T.Mesh(new T.PlaneGeometry(O.x2 - O.x1, O.z2 - O.z1), mat('#ffffff', { map: floorTexture(), roughness: 0.35, metalness: 0.05 }));
  court.rotation.x = -Math.PI / 2; court.position.y = 0.005; court.receiveShadow = true;
  base.add(court);

  /* الكتل (الأقسام والمعامل والاستقبال) */
  const blocks = [], pickables = [];
  const ivory = '#f4ebda', blue = '#2c6fb7';
  function makeBlock(loc, opts = {}) {
    const lv = loc.floor, b0 = lv === 'upper' ? Y : 0;
    const { x, z } = loc.position, w = loc.size.w, d = loc.size.d;
    const s = loc.side === 'front' ? 1 : -1, faceZ = z + s * d / 2;
    const g = new T.Group();
    const M = {
      body: mat(opts.neutral ? '#e2d7c3' : ivory, { transparent: true }),
      acc: mat(loc.color, { transparent: true, emissive: new T.Color(loc.color), emissiveIntensity: 0 }),
      cap: mat(new T.Color(loc.color).lerp(new T.Color('#ffffff'), 0.18), { transparent: true, emissive: new T.Color(loc.color), emissiveIntensity: 0 }),
      door: mat(blue, { transparent: true, roughness: 0.5 }),
      win: mat('#a8cbe6', { transparent: true, roughness: 0.2, metalness: 0.2, emissive: new T.Color('#5d8db8'), emissiveIntensity: 0.15 })
    };
    const body = box(w, FH, d, M.body, x, b0 + FH / 2, z, g);
    body.userData.loc = loc;
    if (!opts.neutral) pickables.push(body);
    box(w + 0.02, 0.14, d + 0.02, M.cap, x, b0 + FH + 0.07, z, g);
    if (!opts.neutral) {
      const acc = box(w * 0.96, 0.75, 0.08, M.acc, x, b0 + FH - 0.75, faceZ + s * 0.04, g, false);
      acc.userData.loc = loc; pickables.push(acc);
      box(0.08, FH - 0.6, 0.1, M.acc, x - w / 2 + 0.06, b0 + (FH - 0.6) / 2, faceZ + s * 0.05, g, false);
      box(0.08, FH - 0.6, 0.1, M.acc, x + w / 2 - 0.06, b0 + (FH - 0.6) / 2, faceZ + s * 0.05, g, false);
    }
    [-2.9, 2.9].forEach(dx => {
      box(1.35, 2.3, 0.1, M.door, x + dx, b0 + 1.15, faceZ + s * 0.05, g, false);
      box(0.35, 0.5, 0.12, M.win, x + dx + 0.3, b0 + 1.7, faceZ + s * 0.07, g, false);
    });
    box(2.4, 0.95, 0.08, M.win, x, b0 + 1.85, faceZ + s * 0.04, g, false);
    (lv === 'upper' ? upper : base).add(g);
    const anchorY = lv === 'upper' ? Y + FH + 0.35 : 1.9;
    const B = { loc, g, M, lv, faceZ, s, neutral: !!opts.neutral, anchor: new T.Vector3(x, anchorY, faceZ + s * (lv === 'upper' ? 0.2 : 1.2)), face: new T.Vector3(x, b0, faceZ) };
    blocks.push(B);
    return B;
  }
  LOCS.forEach(l => makeBlock(l));
  makeBlock(REC);
  /* أجزاء الجهة الخلفية في الدور الأرضي غير المحددة: كتل محايدة بلا أسماء */
  [-10, 10].forEach(x => makeBlock({ id: 'n' + x, floor: 'ground', side: 'back', position: { x, z: 16 }, size: { w: 10, d: 8 }, color: '#cdbfa6' }, { neutral: true }));

  /* الأعمدة حول الساحة */
  const colM = mat('#efe4cf');
  const colG = new T.CylinderGeometry(0.28, 0.32, Y, 16);
  const colPts = [];
  for (let x = V.x1; x <= V.x2 + 0.01; x += 4) colPts.push([x, V.z1], [x, V.z2]);
  for (let z = V.z1 + 4.5; z < V.z2; z += 4.5) colPts.push([V.x1, z], [V.x2, z]);
  colPts.forEach(([x, z]) => {
    const c = new T.Mesh(colG, colM); c.position.set(x, Y / 2, z); c.castShadow = true; base.add(c);
    const u = new T.Mesh(colG, colM); u.position.set(x, Y + FH / 2, z); u.castShadow = true; upper.add(u);
  });

  /* بلاطة الممرات العلوية المطلة على الساحة (مع فتحة الدرج) */
  const slabM = mat('#efe5d2');
  function slab(x1, x2, z1, z2) {
    box(x2 - x1, SL, z2 - z1, slabM, (x1 + x2) / 2, Y - SL / 2, (z1 + z2) / 2, upper);
  }
  slab(O.x1, O.x2, O.z1, V.z1);
  slab(O.x1, O.x2, V.z2, O.z2);
  [[O.x1, V.x1], [V.x2, O.x2]].forEach(([x1, x2]) => slab(x1, x2, V.z1, V.z2));

  /* الواجهة المزينة باللوحات + الدرابزين الأزرق + الزجاج */
  const banM = mat('#7a2a5c'), railM = mat(blue, { roughness: 0.4, metalness: 0.3 });
  const glassM = mat('#cfe3f2', { transparent: true, opacity: 0.18, roughness: 0.1 });
  function edge(x1, z1, x2, z2) {
    const L = Math.hypot(x2 - x1, z2 - z1), cx = (x1 + x2) / 2, cz = (z1 + z2) / 2, rot = Math.atan2(x2 - x1, z2 - z1);
    [[banM, 0.12, 1.0, Y - 0.55, true], [railM, 0.09, 0.09, Y + 1.05, false], [glassM, 0.04, 1.0, Y + 0.52, false]].forEach(([m, t, h, y, sh]) => {
      const me = new T.Mesh(new T.BoxGeometry(t, h, L), m);
      me.position.set(cx, y, cz); me.rotation.y = rot; me.castShadow = sh; upper.add(me);
    });
  }
  edge(V.x1, V.z1, V.x2, V.z1); edge(V.x1, V.z2, V.x2, V.z2);
  edge(V.x1, V.z1, V.x1, V.z2); edge(V.x2, V.z1, V.x2, V.z2);

  /* فتحات الإضاءة العلوية (شريط زجاجي) وإطار السقف */
  const clerM = mat('#9fc4e4', { transparent: true, opacity: 0.45, emissive: new T.Color('#7fb0dc'), emissiveIntensity: 0.25 });
  const beamM = mat('#e9dcc3');
  const topY = Y + FH;
  [[0, V.z1, V.x2 - V.x1 + 0.6, 0.3], [0, V.z2, V.x2 - V.x1 + 0.6, 0.3]].forEach(([x, z, w, d]) => {
    box(w, 1.0, d * 0.4, clerM, x, topY + 0.5, z, upper, false);
    box(w, 0.25, 0.6, beamM, x, topY + 1.12, z, upper);
  });
  [[V.x1], [V.x2]].forEach(([x]) => {
    box(0.12, 1.0, V.z2 - V.z1, clerM, x, topY + 0.5, 0, upper, false);
    box(0.6, 0.25, V.z2 - V.z1 + 0.6, beamM, x, topY + 1.12, 0, upper);
  });

  /* المصعد: على يسار الاستقبال، ويُفتح في الدور العلوي بين معملي الحوسبة */
  (function () {
    const sh = mat('#e6d3a0', { transparent: true, opacity: 0.5, roughness: 0.3, metalness: 0.2 });
    const dm = mat('#c7cbd1', { roughness: 0.25, metalness: 0.7 });
    const fm = mat('#6d1a36');
    box(2.6, Y + FH, 2.6, sh, ex, (Y + FH) / 2, ez + 1.3, base, false);
    [0, Y].forEach((y0, i) => {
      const g = i ? upper : base;
      box(1.6, 2.4, 0.1, dm, ex, y0 + 1.2, ez + 0.02, g, false);
      box(2.2, 0.25, 0.14, fm, ex, y0 + 2.55, ez + 0.02, g, false);
      box(0.25, 2.6, 0.14, fm, ex - 1.0, y0 + 1.3, ez + 0.02, g, false);
      box(0.25, 2.6, 0.14, fm, ex + 1.0, y0 + 1.3, ez + 0.02, g, false);
    });
  })();

  /* مواد الهيكل: تخفت في وضع المسار حتى يبقى المسار واللجنة وحدهما في الواجهة */
  const STRUCT = [colM, slabM, banM, railM, glassM, clerM, beamM];
  STRUCT.forEach(m => { m.transparent = true; m.userData.o = m.opacity; });

  /* ---------- الكاميرا والتحكم ---------- */
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const orb = { t: new T.Vector3(0, 3.5, -1), r: 54, th: 0.78, ph: 0.98 };
  const START = { t: new T.Vector3(0, 3.5, -1), r: 54, th: 0.78, ph: 0.98 };
  const tour = { pos: new T.Vector3(0, 1.65, 2), yaw: 0, pitch: 0.12 };
  const walk = { on: false, d: 0, dir: new T.Vector3(0, 0, -1), done: false };
  let mode = 'orbit', tw = null, fov0 = 42, fovT = 42, orbRT = 54;
  const dirOf = (yaw, pitch) => new T.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
  const yawOf = (dx, dz) => Math.atan2(-dx, -dz);
  const orbPos = o => {
    const s = Math.sin(o.ph);
    return new T.Vector3(o.t.x + o.r * s * Math.sin(o.th), o.t.y + o.r * Math.cos(o.ph), o.t.z + o.r * s * Math.cos(o.th));
  };
  function applyCam() {
    if (mode === 'orbit') { cam.position.copy(orbPos(orb)); cam.lookAt(orb.t); }
    else if (mode === 'tour') { cam.position.copy(tour.pos); cam.lookAt(tour.pos.clone().add(dirOf(tour.yaw, tour.pitch))); }
  }
  const look = () => mode === 'orbit' ? orb.t.clone()
    : mode === 'tour' ? tour.pos.clone().add(dirOf(tour.yaw, tour.pitch).multiplyScalar(12))
    : cam.position.clone().add(walk.dir.clone().multiplyScalar(12));
  const ease = k => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const wrap = d => { d %= Math.PI * 2; if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
  const angTo = (a, b) => a + wrap(b - a);

  function goOrbit(o, dur = 1300) {
    const to = { t: o.t.clone(), r: o.r, th: o.th, ph: o.ph };
    walk.on = false; fovT = 42; vel.x = vel.y = 0;
    if (mode === 'orbit') {
      to.th = angTo(orb.th, to.th);
      tw = { k: 'o', a: { t: orb.t.clone(), r: orb.r, th: orb.th, ph: orb.ph }, b: to, t0: performance.now(), dur };
    } else {
      tw = { k: 'f', a: { p: cam.position.clone(), l: look() }, b: { p: orbPos(to), l: to.t.clone() }, t0: performance.now(), dur,
        done: () => { mode = 'orbit'; Object.assign(orb, to); orbRT = to.r; setWalkBtn(); } };
    }
    setTourBtn();
  }
  function goTour(pos, yaw, pitch, dur = 1500) {
    walk.on = false; fovT = 58; vel.x = vel.y = 0;
    const to = { p: pos.clone(), l: pos.clone().add(dirOf(yaw, pitch).multiplyScalar(12)) };
    tw = { k: 'f', a: { p: cam.position.clone(), l: look() }, b: to, t0: performance.now(), dur,
      done: () => { mode = 'tour'; tour.pos.copy(pos); tour.yaw = yaw; tour.pitch = pitch; setTourBtn(); setWalkBtn(); } };
  }
  function turnTo(yaw, pitch = tour.pitch) {
    if (mode !== 'tour') return;
    tw = { k: 'y', a: { y: tour.yaw, p: tour.pitch }, b: { y: angTo(tour.yaw, yaw), p: pitch }, t0: performance.now(), dur: 900 };
  }
  function stepTween(now) {
    if (!tw) return;
    const k = Math.min(1, (now - tw.t0) / tw.dur), e = ease(k);
    if (tw.k === 'o') {
      orb.t.lerpVectors(tw.a.t, tw.b.t, e);
      orb.r = tw.a.r + (tw.b.r - tw.a.r) * e; orbRT = orb.r;
      orb.th = tw.a.th + (tw.b.th - tw.a.th) * e;
      orb.ph = tw.a.ph + (tw.b.ph - tw.a.ph) * e;
      applyCam();
    } else if (tw.k === 'y') {
      tour.yaw = tw.a.y + (tw.b.y - tw.a.y) * e; tour.pitch = tw.a.p + (tw.b.p - tw.a.p) * e; applyCam();
    } else {
      cam.position.lerpVectors(tw.a.p, tw.b.p, e);
      cam.lookAt(new T.Vector3().lerpVectors(tw.a.l, tw.b.l, e));
    }
    if (k >= 1) { const d = tw.done; tw = null; if (d) d(); applyCam(); }
  }

  /* إزاحة المشهد حتى لا تغطي البطاقة أو شريط الخطوات المسارَ */
  const off = { x: 0, y: 0, tx: 0, ty: 0 };
  const mob = () => window.innerWidth <= 760;
  function applyProj() {
    const W = window.innerWidth, H = window.innerHeight;
    off.x += (off.tx - off.x) * 0.12; off.y += (off.ty - off.y) * 0.12;
    fov0 += (fovT - fov0) * 0.1;
    const ax = Math.abs(off.x), ay = Math.abs(off.y), fw = W + 2 * ax, fh = H + 2 * ay;
    cam.aspect = fw / fh;
    cam.fov = 2 * Math.atan(Math.tan(fov0 * Math.PI / 360) * fh / H) * 180 / Math.PI;
    cam.setViewOffset(fw, fh, ax - off.x, ay - off.y, W, H);
    cam.updateProjectionMatrix();
  }
  let compassTop = 80; const free = { top: 70, bot: 70 };
  function layoutOffsets() {
    const H = window.innerHeight, hdr = $('header').getBoundingClientRect(), tl = $('#tools').getBoundingClientRect();
    let top = hdr.bottom, bot = Math.max(0, H - tl.top), left = 0;
    const rOn = rb.classList.contains('on') && !rb.classList.contains('hid');
    let ftop = top, fbot = bot;
    if (rOn) { const r = rb.getBoundingClientRect(); if (mob()) fbot = Math.max(bot, H - r.top + 8); else ftop = Math.max(top, r.bottom + 8); }
    free.top = ftop; free.bot = fbot;
    compassTop = ftop + 8;
    if (card.classList.contains('on')) { const r = card.getBoundingClientRect(); if (mob()) bot = Math.max(bot, H - r.top + 8); else left = card.offsetWidth + 18; }
    off.tx = left / 2; off.ty = (top - bot) / 2;
  }
  setInterval(() => { if (!welcome) layoutOffsets(); }, 400);


  /* السحب واللمس والتكبير — مع انسياب (قصور ذاتي) بعد رفع الإصبع */
  const ptr = new Map(), vel = { x: 0, y: 0 };
  let down = null, pinch0 = 0, moved = 0, lastMove = 0;
  function rotate(dx, dy) {
    if (mode === 'orbit') { orb.th -= dx * 0.0065; orb.ph = clamp(orb.ph - dy * 0.005, 0.18, 1.45); }
    else if (mode === 'tour') { const f = fov0 / 60; tour.yaw += dx * 0.0045 * f; tour.pitch = clamp(tour.pitch + dy * 0.0035 * f, -1.0, 1.2); }
    applyCam();
  }
  cv.addEventListener('pointerdown', e => {
    cv.setPointerCapture(e.pointerId);
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = 0; down = { x: e.clientX, y: e.clientY }; vel.x = vel.y = 0;
    if (tw && tw.k === 'y') tw = null;
    if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); }
    hideHint();
  });
  cv.addEventListener('pointermove', e => {
    if (!ptr.has(e.pointerId)) return;
    const p = ptr.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    moved += Math.abs(dx) + Math.abs(dy);
    if (tw || walk.on) return;
    if (ptr.size === 2) {
      const [a, b] = [...ptr.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch0) zoom(pinch0 / d);
      pinch0 = d; return;
    }
    rotate(dx, dy);
    vel.x = vel.x * 0.5 + dx * 0.5; vel.y = vel.y * 0.5 + dy * 0.5; lastMove = performance.now();
  });
  const up = e => {
    if (ptr.size === 1 && down && moved < 7 && e.type === 'pointerup') pick(e.clientX, e.clientY);
    if (performance.now() - lastMove > 90) vel.x = vel.y = 0;
    ptr.delete(e.pointerId); if (ptr.size < 2) pinch0 = 0;
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); hideHint(); if (!tw && !walk.on) zoom(1 + Math.sign(e.deltaY) * Math.min(Math.abs(e.deltaY), 120) * 0.0015); }, { passive: false });
  function zoom(f) {
    if (mode === 'orbit') orbRT = clamp(orbRT * f, 9, 95);
    else if (mode === 'tour') fovT = clamp(fovT * f, 28, 80);
  }
  const ray = new T.Raycaster();
  function pick(x, y) {
    if (walk.on) return;
    const r = cv.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1), cam);
    const vis = pickables.filter(m => m.parent.visible && m.parent.parent.visible);
    const h = ray.intersectObjects(vis, false).find(h => !(floor === 'upper' && h.object.userData.loc.floor === 'ground'));
    if (h) tapLoc(h.object.userData.loc);
  }

  /* ---------- البطاقات العائمة ---------- */
  const labelsEl = $('#labels'), tags = [];
  function addTag(o) {
    const el = document.createElement('div');
    el.className = 'tag' + (o.minor ? ' minor' : '') + (o.html ? ' sign' : '');
    el.style.setProperty('--c', o.color);
    el.innerHTML = o.html || `<span class="tx"><b>${esc(o.name)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</span><span class="ic">${icon(o.icon)}</span>`;
    if (o.loc) el.addEventListener('click', () => tapLoc(o.loc));
    labelsEl.appendChild(el);
    tags.push(Object.assign({ el }, o));
  }
  blocks.filter(b => !b.neutral).forEach(b => addTag({ loc: b.loc, kind: b.loc === REC ? 'rec' : 'loc', level: b.lv, anchor: b.anchor, color: b.loc.color, html: signHTML(b.loc) }));
  addTag({ kind: 'court', level: 'ground', anchor: new T.Vector3(0, 0.4, 0), color: '#6b8f3a', icon: 'court', name: C.name, sub: 'فراغ مفتوح', minor: true });
  addTag({ kind: 'lift', level: 'ground', anchor: new T.Vector3(ex, 2.9, ez - 0.6), color: '#6d1a36', icon: 'lift', name: lift.name, sub: 'إلى الدور العلوي', minor: true });

  /* ---------- الحالة ---------- */
  let floor = 'all', sel = null, selNo = null, selT = null, routeOn = false, R = null;
  const matsOf = b => Object.values(b.M);
  function refreshLook() {
    upper.visible = floor !== 'ground';
    blocks.forEach(b => {
      let op = 1;
      if (routeOn) {
        b.g.visible = b.loc === sel || b.loc === REC;
        op = b.loc === sel ? 1 : 0.45;
      } else {
        b.g.visible = true;
        const gl2 = floor === 'upper' && b.lv === 'ground';
        if (gl2) op = 0.18; else if (sel && sel !== b.loc) op = 0.38;
      }
      matsOf(b).forEach(m => { m.opacity = op; m.depthWrite = op > 0.5; });
      if (sel !== b.loc) { b.M.acc.emissiveIntensity = 0; b.M.cap.emissiveIntensity = 0; }
    });
    STRUCT.forEach(m => { m.opacity = m.userData.o * (routeOn ? 0.28 : 1); m.depthWrite = !routeOn && m.userData.o > 0.5; });
    tags.forEach(t => {
      t.hidden = routeOn ? t.loc !== sel
        : (floor === 'ground' && t.level === 'upper');
      t.el.classList.toggle('dim', !routeOn && !!((floor === 'upper' && t.level === 'ground') || (sel && t.loc !== sel)));
      t.el.classList.toggle('hit', !!(sel && t.loc === sel));
    });
    $('#bGround').classList.toggle('on', floor === 'ground');
    $('#bUpper').classList.toggle('on', floor === 'upper');
  }

  /* ---------- المسار: نقاطه وتعليماته ---------- */
  const nameOf = l => l.type === 'section' ? 'قسم ' + l.short : (l.short || l.name);
  function routeOf(loc) {
    const B = blocks.find(b => b.loc === loc), st = REC.start, lx = loc.position.x;
    const gz = loc.side === 'front' ? V.z1 - 1.5 : V.z2 + 1.5, bz = V.z2 + 1.5, nm = nameOf(loc);
    const P = [], K = [];
    const add = (x, y, z, k) => {
      const v = new T.Vector3(x, y + 0.07, z), l = P[P.length - 1];
      if (l && l.distanceTo(v) < 0.05) { if (k) K[K.length - 1] = k; return; }
      P.push(v); K.push(k || null);
    };
    if (Array.isArray(loc.route) && loc.route.length > 1) {
      loc.route.forEach((p, i) => add(p.x, p.floor === 'upper' ? Y : 0, p.z, i === 0 ? { k: 'start' } : i === loc.route.length - 1 ? { k: 'end' } : { k: 'turn', ctx: '' }));
    } else {
      add(st.x, 0, st.z, { k: 'start' });
      if (loc.floor === 'ground') {
        add(st.x, 0, gz, { k: 'turn', ctx: ' عند نهاية الساحة' });
        add(lx, 0, gz, { k: 'turn', ctx: ' وادخلي ' + nm });
        add(lx, 0, B.faceZ, { k: 'end' });
      } else {
        add(st.x, 0, bz, { k: 'turn', ctx: ' نحو المصعد' });
        add(ex, 0, bz, { k: 'lift-in' });
        add(ex, 0, ez + 0.9, null);
        add(ex, Y, ez + 0.9, { k: 'lift-out' });
        if (loc.side === 'back') {
          add(ex, Y, bz, { k: 'turn', ctx: ' في الممر' });
          add(lx, Y, bz, { k: 'turn', ctx: ' وادخلي ' + nm });
        } else {
          const side = lx <= 0 ? V.x1 - 1.5 : V.x2 + 1.5;
          add(ex, Y, bz, { k: 'turn', ctx: ' في الممر المطل على الساحة' });
          add(side, Y, bz, { k: 'turn', ctx: ' نحو الجهة الأمامية' });
          add(side, Y, gz, { k: 'turn', ctx: '', straight: true });
          add(lx, Y, gz, { k: 'turn', ctx: ' وادخلي ' + nm });
        }
        add(lx, Y, B.faceZ, { k: 'end' });
      }
    }
    const hd = (a, b) => { const v = new T.Vector3(b.x - a.x, 0, b.z - a.z); return v.length() < 0.01 ? null : v.normalize(); };
    function turnWord(i) {
      let hin = null, hout = null;
      for (let j = i; j > 0 && !hin; j--) hin = hd(P[j - 1], P[j]);
      for (let j = i; j < P.length - 1 && !hout; j++) hout = hd(P[j], P[j + 1]);
      if (!hin || !hout) return ['تابعي', 'للأمام'];
      const cr = hin.x * hout.z - hin.z * hout.x, dt = hin.x * hout.x + hin.z * hout.z;
      if (dt < -0.7) return ['استديري للخلف', 'للخلف'];
      if (Math.abs(cr) < 0.3) return ['تابعي للأمام', 'للأمام'];
      return cr < 0 ? ['انعطفي يسارًا', 'يسارًا'] : ['انعطفي يمينًا', 'يمينًا'];
    }
    const D2 = [0];
    for (let i = 1; i < P.length; i++) D2.push(D2[i - 1] + P[i - 1].distanceTo(P[i]));
    const steps = [];
    K.forEach((k, i) => {
      if (!k) return;
      if (k.k === 'start') steps.push({ i, kind: 'start', short: 'الاستقبال', text: 'انطلقي من الاستقبال' + (loc.floor === 'ground' ? ' إلى الأمام عبر الساحة' : ' إلى الممر أمامكِ') });
      else if (k.k === 'lift-in') steps.push({ i, kind: 'lift', short: 'المصعد', text: turnWord(i)[0] + ' وادخلي المصعد، ثم اصعدي إلى الدور العلوي' });
      else if (k.k === 'lift-out') steps.push({ i, kind: 'lift', short: 'الدور العلوي', text: 'اخرجي من المصعد — أنتِ الآن بين معملي الحوسبة' });
      else if (k.k === 'end') steps.push({ i, kind: 'end', short: selT ? selT.title : selNo ? 'لجنة ' + selNo : nm, text: 'وصلتِ إلى ' + nm + (selT ? ' — ' + selT.title : selNo ? ' — لجنة ' + selNo : '') });
      else if (k.straight) steps.push({ i, kind: 'turn', short: 'مستقيم', text: 'امشي في خط مستقيم' });
      else {
        const w = turnWord(i);
        if (w[1] === 'للأمام' && !k.ctx) return;
        steps.push({ i, kind: 'turn', short: w[1], text: w[0] + k.ctx });
      }
    });
    steps.forEach(s => s.d = D2[s.i]);
    return { P, D: D2, L: D2[D2.length - 1], steps, cur: 0 };
  }

  /* ---------- رسم المسار: سجادة عنابية بإطار ذهبي وأسهم ضوئية متحركة ---------- */
  const pathG = new T.Group(); scene.add(pathG);
  const carpetM = mat('#7a1f3d', { roughness: 0.95, emissive: new T.Color('#3a0a18'), emissiveIntensity: 0.35 });
  const goldM = mat('#d9b45c', { roughness: 0.4, metalness: 0.4, emissive: new T.Color('#b8902f'), emissiveIntensity: 0.5 });
  const chevM = new T.MeshBasicMaterial({ color: '#ffe3a1', side: T.DoubleSide, transparent: true, opacity: 0.95 });
  const liftGlow = new T.MeshBasicMaterial({ color: '#f1cf7a', transparent: true, opacity: 0.3, depthWrite: false, side: T.DoubleSide });
  const chevG = (() => {
    const s = new T.Shape();
    s.moveTo(0, 0.32); s.lineTo(0.42, -0.08); s.lineTo(0.27, -0.22); s.lineTo(0, 0.04); s.lineTo(-0.27, -0.22); s.lineTo(-0.42, -0.08); s.lineTo(0, 0.32);
    const g = new T.ShapeGeometry(s); g.rotateX(Math.PI / 2); return g;
  })();
  const beacons = [];
  function clearPath() {
    while (pathG.children.length) pathG.remove(pathG.children[0]);
    beacons.forEach(b => b.el.remove()); beacons.length = 0;
    R = null;
  }
  const isV = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.z - b.z) < 0.05;
  function buildPath(loc) {
    clearPath();
    R = routeOf(loc);
    const P = R.P, segs = [];
    for (let i = 1; i < P.length; i++) segs.push({ a: P[i - 1], b: P[i], l: R.D[i] - R.D[i - 1], s: R.D[i - 1], v: isV(P[i - 1], P[i]) });
    R.segs = segs;
    segs.forEach(sg => {
      const mid = sg.a.clone().lerp(sg.b, 0.5);
      if (sg.v) {
        const c = new T.Mesh(new T.CylinderGeometry(0.62, 0.62, sg.l, 28, 1, true), liftGlow);
        c.position.copy(mid); pathG.add(c); return;
      }
      const g = new T.Group(); g.position.copy(mid);
      const cp = new T.Mesh(new T.BoxGeometry(1.15, 0.03, sg.l), carpetM); cp.receiveShadow = true; g.add(cp);
      [-0.56, 0.56].forEach(x => { const e = new T.Mesh(new T.BoxGeometry(0.08, 0.04, sg.l), goldM); e.position.x = x; g.add(e); });
      g.lookAt(sg.b.x, mid.y, sg.b.z); pathG.add(g);
    });
    for (let i = 1; i < P.length - 1; i++) {
      if (isV(P[i - 1], P[i]) && isV(P[i], P[i + 1])) continue;
      const d = new T.Mesh(new T.CylinderGeometry(0.575, 0.575, 0.03, 32), carpetM); d.position.copy(P[i]); pathG.add(d);
      const r = new T.Mesh(new T.TorusGeometry(0.58, 0.04, 6, 40), goldM); r.rotation.x = Math.PI / 2; r.position.copy(P[i]).add(new T.Vector3(0, 0.02, 0)); pathG.add(r);
    }
    const n = Math.max(4, Math.floor(R.L / 1.6));
    R.chev = [];
    for (let i = 0; i < n; i++) { const c = new T.Mesh(chevG, chevM); pathG.add(c); R.chev.push(c); }
    const end = P[P.length - 1];
    R.ring = new T.Mesh(new T.RingGeometry(0.75, 1.05, 48), new T.MeshBasicMaterial({ color: loc.color, side: T.DoubleSide, transparent: true }));
    R.ring.rotation.x = -Math.PI / 2; R.ring.position.copy(end).add(new T.Vector3(0, 0.05, 0)); pathG.add(R.ring);
    R.beam = new T.Mesh(new T.CylinderGeometry(0.75, 0.75, 9, 32, 1, true), new T.MeshBasicMaterial({ color: loc.color, transparent: true, opacity: 0.22, depthWrite: false, side: T.DoubleSide }));
    R.beam.position.copy(end).add(new T.Vector3(0, 4.5, 0)); pathG.add(R.beam);
    const sR = new T.Mesh(new T.RingGeometry(0.6, 0.85, 40), new T.MeshBasicMaterial({ color: '#6d1a36', side: T.DoubleSide }));
    sR.rotation.x = -Math.PI / 2; sR.position.copy(P[0]).add(new T.Vector3(0, 0.05, 0)); pathG.add(sR);
    R.steps.forEach((s, k) => {
      const el = document.createElement('button');
      el.className = 'bcn ' + s.kind; el.style.setProperty('--c', loc.color);
      el.innerHTML = s.kind === 'end' ? icon('flag', 2.2) : `<b>${k + 1}</b>`;
      el.setAttribute('aria-label', s.text);
      el.onclick = () => { setStep(k); lookAtStep(k); };
      labelsEl.appendChild(el);
      beacons.push({ el, k, anchor: P[s.i].clone().add(new T.Vector3(0, s.kind === 'end' ? 2.4 : 1.4, 0)) });
    });
  }
  const pointAt = d => {
    const sg = R.segs.find(s => d >= s.s && d <= s.s + s.l) || R.segs[R.segs.length - 1];
    return { p: sg.a.clone().lerp(sg.b, sg.l ? clamp((d - sg.s) / sg.l, 0, 1) : 0), sg };
  };
  function animPath(t) {
    if (!R) return;
    const sp = R.L / R.chev.length, ofs = (t * 0.0016) % sp;
    R.chev.forEach((c, i) => {
      const d = (i * sp + ofs) % R.L, { p, sg } = pointAt(d);
      c.position.copy(p).add(new T.Vector3(0, sg.v ? 0 : 0.06, 0));
      c.lookAt(c.position.clone().add(sg.b.clone().sub(sg.a)));
      c.material.opacity = 0.95;
    });
    const s = 1 + 0.22 * Math.sin(t * 0.005);
    R.ring.scale.set(s, s, s);
    R.beam.material.opacity = 0.16 + 0.1 * (0.5 + 0.5 * Math.sin(t * 0.003));
  }

  /* ---------- شريط الخطوات (لا يغطي المسار) ---------- */
  const card = $('#card'), rb = $('#route');
  function supOf() { if (!selNo || !sel) return ''; const c = sel.committees.find(c => c.no === selNo); return c && c.supervisor ? c.supervisor : ''; }
  function showRouteBar() {
    rb.style.setProperty('--c', sel.color);
    const sup = supOf();
    const ri = $('#rIc'); ri.innerHTML = sel.image ? `<img src="${sel.image}" alt="صورة ${esc(nameOf(sel))}">` : icon(sel.icon); ri.classList.toggle('pic', !!sel.image);
    $('#rTitle').textContent = selT ? selT.title : selNo ? 'لجنة ' + selNo : nameOf(sel);
    $('#rSub').textContent = (selT && selT.sub ? selT.sub + ' · ' : '') + (selT || selNo ? nameOf(sel) + ' · ' : '') + FLOOR[sel.floor] + (sup ? ' · المشرفة: ' + sup : '');
    $('#rToday').innerHTML = todayHTML(selNo);
    $('#rSteps').innerHTML = R.steps.map((s, i) => `<li><button data-i="${i}" class="${s.kind}"><b>${i + 1}</b>${esc(s.short)}</button></li>`).join('');
    rb.classList.add('on'); rb.classList.remove('hid');
    setStep(0); setWalkBtn();
  }
  function setStep(i) {
    if (!R) return;
    R.cur = i;
    $('#rNow').innerHTML = `<b>${i + 1}</b><span>${esc(R.steps[i].text)}</span>`;
    [...$('#rSteps').querySelectorAll('button')].forEach((b, k) => { b.classList.toggle('act', k === i); b.classList.toggle('done', k < i); });
    const a = $('#rSteps').querySelector('.act'); if (a && a.scrollIntoView) a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    beacons.forEach(b => b.el.classList.toggle('act', b.k === i));
  }
  function lookAtStep(k) {
    if (!R || walk.on) return;
    const p = R.P[R.steps[k].i];
    if (mode === 'tour') { turnTo(yawOf(p.x - tour.pos.x, p.z - tour.pos.z), clamp(Math.atan2(p.y - tour.pos.y, p.distanceTo(tour.pos)), -0.6, 0.6)); return; }
    goOrbit({ t: p.clone().add(new T.Vector3(0, 1, 0)), r: 20, th: orb.th, ph: 0.95 }, 1000);
  }
  $('#rSteps').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { setStep(+b.dataset.i); lookAtStep(+b.dataset.i); } });
  $('#rInfo').onclick = () => openCard(sel);
  function openLB(src, t) { $('#lbI').src = src; $('#lbT').textContent = t || ''; $('#lb').classList.add('on'); }
  $('#rIc').addEventListener('click', () => { if (sel && sel.image) openLB(sel.image, nameOf(sel) + ' · ' + FLOOR[sel.floor]); });
  document.addEventListener('click', e => { const im = e.target.closest('#card .ph, .dimg'); if (im) openLB(im.src, im.alt.replace(/^(صورة |رسم )/, '')); });
  $('#lbX').onclick = () => $('#lb').classList.remove('on');
  $('#lb').addEventListener('click', e => { if (e.target.id === 'lb') $('#lb').classList.remove('on'); });
  $('#rEnd').onclick = () => endRoute();
  $('#rWalk').onclick = () => walk.on ? stopWalk(false) : startWalk();
  function setWalkBtn() {
    const b = $('#rWalk');
    b.classList.toggle('on', walk.on);
    b.innerHTML = walk.on ? icon('pause', 2.2) + 'إيقاف' : icon('walk', 2) + 'امشي معي';
  }

  /* ---------- «امشي معي»: جولة مرشدة بعين الطالبة على طول المسار ---------- */
  function startWalk() {
    if (!R) return;
    closeCard(); tw = null; vel.x = vel.y = 0;
    mode = 'walk'; walk.on = true; walk.done = false; walk.d = 0; fovT = 66;
    const h = R.segs.find(s => !s.v); walk.dir.set(h.b.x - h.a.x, 0, h.b.z - h.a.z).normalize();
    setStep(0); setWalkBtn(); setTourBtn(); hideHint();
  }
  function stopWalk(arrived) {
    walk.on = false; setWalkBtn();
    if (arrived) { toast('وصلتِ إلى لجنتكِ — بالتوفيق', true, 3200); setStep(R.steps.length - 1); }
    if (sel) focusRoute(sel); else goOrbit(START);
  }
  function stepWalk(dt) {
    if (!R) { walk.on = false; return; }
    const cur = pointAt(walk.d);
    walk.d = Math.min(R.L, walk.d + (cur.sg.v ? 1.6 : 3.1) * dt);
    const { p, sg } = pointAt(walk.d);
    let ahead = null;
    for (let s = 1.5; s <= 6 && !ahead; s += 1.5) {
      const q = pointAt(Math.min(R.L, walk.d + s)).p, v = new T.Vector3(q.x - p.x, 0, q.z - p.z);
      if (v.length() > 0.4) ahead = v.normalize();
    }
    if (!ahead && sg.v) { const nx = R.segs.find(s => s.s > sg.s && !s.v); if (nx) ahead = new T.Vector3(nx.b.x - nx.a.x, 0, nx.b.z - nx.a.z).normalize(); }
    if (ahead) walk.dir.lerp(ahead, 0.07).normalize();
    cam.position.set(p.x, p.y + 1.6, p.z);
    cam.lookAt(p.x + walk.dir.x * 10, p.y + 1.25, p.z + walk.dir.z * 10);
    let k = 0; R.steps.forEach((s, i) => { if (walk.d >= s.d - 1.6) k = i; });
    if (k !== R.cur) setStep(k);
    if (walk.d >= R.L && !walk.done) { walk.done = true; setTimeout(() => { if (walk.on) stopWalk(true); }, 900); }
  }

  /* ---------- البطاقة والتنبيه ---------- */
  let toastT;
  function toast(msg, ok = true, ms = 2800) {
    const el = $('#toast'); el.style.top = mob() ? '' : compassTop + 'px'; el.innerHTML = (ok ? okIcon : '') + esc(msg); el.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms);
  }
  function renderCard(loc) {
    const comm = groupsOf(loc).map(g => `<div class="grade">${g.level === 12 ? icon('cap', 2) : ''}${esc(g.k)}</div><div class="chips">${g.nos.map(n => {
      const c = loc.committees.find(c => c.no === n);
      return `<span class="chip${n === selNo ? ' sel' : ''}">لجنة <b>${n}</b>${c.supervisor ? `<small>${esc(c.supervisor)}</small>` : ''}</span>`;
    }).join('')}</div>`).join('');
    const notes = [];
    if (loc.committees.some(c => c.check)) notes.push('موقع اللجان من 19 إلى 22 في قسم قيمي مأخوذ من الوصف، ويحتاج تأكيدًا قبل اعتماده.');
    if (loc.committees.some(c => c.trackCheck)) notes.push('اللجان من 6 إلى 10 تضم المسار العلمي وجزءًا من الأدبي؛ تُحدَّد أرقام لجان الأدبي بعد تأكيدها.');
    if (loc.orderCheck) notes.push('ترتيب معملي الحوسبة 1 و2 بانتظار التأكيد.');
    const steps = routeOn && R && sel === loc
      ? `<h3>خطوات الوصول</h3><ol class="clist">${R.steps.map((s, i) => `<li class="${i === R.cur ? 'act' : ''}"><b>${i + 1}</b>${esc(s.text)}</li>`).join('')}</ol>`
      : (loc.id !== 'reception' ? `<div class="steps">${(loc.floor === 'upper' ? ['الاستقبال', 'المصعد (يسارًا)', 'الدور العلوي', nameOf(loc)] : ['الاستقبال', 'الساحة', nameOf(loc)]).map(x => `<span>${esc(x)}</span>`).join('<i>←</i>')}</div>` : '');
    card.style.setProperty('--c', loc.color);
    card.innerHTML = `<div class="hd"><div class="ic">${icon(loc.icon)}</div><div><h2>${esc(loc.name)}</h2><p>${FLOOR[loc.floor]} · ${SIDE[loc.side]}</p></div><button class="x" id="cX" aria-label="إغلاق">×</button></div>
      ${loc.image ? `<img class="ph" src="${loc.image}" alt="صورة ${esc(loc.name)}" loading="lazy">` : ''}
      <div class="bd">${comm ? '<h3>اللجان في هذا الموقع</h3>' + comm : ''}
      ${feats(loc).map(h => `<div class="feat">${icon('box', 2)}<span><b>${esc(h.name)}</b><small>${esc(h.note || '')}</small></span></div>`).join('')}
      ${todayHTML(sel === loc ? selNo : null)}
      ${steps}
      <p class="inf">${esc(loc.info || loc.sub || '')}</p>
      ${notes.map(n => `<div class="note">${esc(n)}</div>`).join('')}
      <div class="acts">${loc.id === 'reception' ? '' : routeOn && sel === loc ? '<button class="btn" id="cWalk">امشي معي</button>' : '<button class="btn" id="cPath">المسار من الاستقبال</button>'}<button class="btn ln" id="cClose">إغلاق</button></div></div>`;
    $('#cX').onclick = $('#cClose').onclick = cardClose;
    const bp = $('#cPath'); if (bp) bp.onclick = () => select(loc, { path: true });
    const bw = $('#cWalk'); if (bw) bw.onclick = startWalk;
  }
  function openCard(loc) {
    renderCard(loc); card.classList.add('on');
    if (routeOn && mob()) rb.classList.add('hid');
    requestAnimationFrame(layoutOffsets);
  }
  function closeCard() { card.classList.remove('on'); rb.classList.remove('hid'); layoutOffsets(); }
  function cardClose() {
    closeCard();
    if (!routeOn) { sel = null; selNo = null; refreshLook(); }
  }
  function clearSel() { if (routeOn) endRoute(); else cardClose(); }

  function focusOn(loc) {
    const B = blocks.find(b => b.loc === loc);
    const th = loc.side === 'front' ? (loc.position.x >= 0 ? 0.32 : -0.32) : Math.PI + (loc.position.x >= 0 ? 0.32 : -0.32);
    goOrbit({ t: new T.Vector3(B.face.x, B.face.y + 2.6, B.face.z + B.s * 4), r: 24, th, ph: 1.08 });
  }
  /* يضبط الكاميرا حتى يقع المسار كله في منتصف المساحة الفارغة بين الشريطين */
  function fitOrbit(o, pts) {
    const W = window.innerWidth, H = window.innerHeight, save = { t: orb.t.clone(), r: orb.r, th: orb.th, ph: orb.ph }, m0 = mode;
    const pv = new T.Vector3(), up = new T.Vector3(), rt = new T.Vector3();
    const fy = 1 - (free.top + (H - free.bot - free.top) / 2) / H * 2, fh = (H - free.bot - free.top) / H * 2;
    mode = 'orbit'; cam.clearViewOffset(); cam.aspect = W / H; cam.fov = 42; cam.updateProjectionMatrix();
    for (let it = 0; it < 5; it++) {
      Object.assign(orb, { t: o.t.clone(), r: o.r, th: o.th, ph: o.ph }); applyCam(); cam.updateMatrixWorld();
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      pts.forEach(p => { pv.copy(p).project(cam); x0 = Math.min(x0, pv.x); x1 = Math.max(x1, pv.x); y0 = Math.min(y0, pv.y); y1 = Math.max(y1, pv.y); });
      const h = o.r * Math.tan(21 * Math.PI / 180);
      up.setFromMatrixColumn(cam.matrixWorld, 1); rt.setFromMatrixColumn(cam.matrixWorld, 0);
      o.t.add(up.multiplyScalar(((y0 + y1) / 2 - fy) * h)).add(rt.multiplyScalar(((x0 + x1) / 2) * h * cam.aspect));
      const s = Math.max((x1 - x0) / 1.8, (y1 - y0) / (fh * 0.86));
      if (isFinite(s) && s > 0) o.r = clamp(o.r * clamp(s, 0.7, 1.4), 10, 95);
    }
    Object.assign(orb, save); mode = m0; applyCam(); applyProj();
    return o;
  }
  function focusRoute(loc) {
    if (!R) return focusOn(loc);
    const bx = [Infinity, -Infinity], bz = [Infinity, -Infinity];
    let my = 0;
    R.P.forEach(p => { bx[0] = Math.min(bx[0], p.x); bx[1] = Math.max(bx[1], p.x); bz[0] = Math.min(bz[0], p.z); bz[1] = Math.max(bz[1], p.z); my = Math.max(my, p.y); });
    const ext = Math.max(bx[1] - bx[0], bz[1] - bz[0]);
    const th = loc.side === 'front' ? (loc.position.x <= 0 ? 0.45 : -0.45) : Math.PI + (loc.position.x <= 0 ? -0.45 : 0.45);
    layoutOffsets();
    const o = { t: new T.Vector3((bx[0] + bx[1]) / 2, my / 2 + 1, (bz[0] + bz[1]) / 2), r: ext * (mob() ? 1.15 : 1.05) + (mob() ? 14 : 18), th, ph: 0.8 };
    const end = R.P[R.P.length - 1];
    goOrbit(fitOrbit(o, [...R.P, end.clone().add(new T.Vector3(0, 3, 0))]));
  }
  function tapLoc(loc) {
    if (routeOn) { if (loc === sel) openCard(loc); return; }
    select(loc, { path: false });
  }
  let hashLock = false;
  function setHash(h) { hashLock = true; try { location.hash = h; } catch (e) { } setTimeout(() => { hashLock = false; }, 60); }
  function select(loc, o = {}) {
    if (walk.on) walk.on = false;
    sel = loc; selNo = o.no || null; selT = o.title ? { title: o.title, sub: o.sub || '' } : null;
    if ((loc.floor === 'upper' && floor === 'ground') || (loc.floor === 'ground' && floor === 'upper')) floor = 'all';
    if (o.path && loc.id !== 'reception') {
      routeOn = true;
      card.classList.remove('on');
      buildPath(loc); refreshLook(); showRouteBar();
      layoutOffsets(); focusRoute(loc);
      toast(selNo ? 'تم تحديد موقع لجنتك' : 'تم تحديد الموقع');
      setHash(selNo ? 'c' + selNo : loc.id);
    } else {
      if (routeOn) { routeOn = false; clearPath(); rb.classList.remove('on'); }
      refreshLook(); openCard(loc); focusOn(loc);
    }
    hideHint();
  }
  function goCommittee(n) {
    const s = sheetCom(n);
    if (s) { const l = byId(s.section); if (l) { select(l, { path: true, no: n, title: 'لجنة ' + n, sub: s.class + ' · ' + s.subject }); return true; } }
    const l = LOCS.find(l => l.committees.some(c => c.no === n));
    if (l) { select(l, { path: true, no: n }); return true; }
    return false;
  }
  function showPlace(p) {
    sel = null; routeOn = false; clearPath(); rb.classList.remove('on'); refreshLook();
    card.style.setProperty('--c', '#6d1a36');
    card.innerHTML = `<div class="hd"><div class="ic">${icon('flag')}</div><div><h2>${esc(p.name)}</h2><p>الموقع في المبنى لم يُحدَّد بعد</p></div><button class="x" id="cX" aria-label="إغلاق">×</button></div>${p.image ? `<img class="ph" src="${p.image}" alt="">` : ''}<div class="bd"><p class="inf">${esc(p.note || '')}</p><div class="acts"><button class="btn ln" id="cClose">إغلاق</button></div></div>`;
    card.classList.add('on'); $('#cX').onclick = $('#cClose').onclick = cardClose; requestAnimationFrame(layoutOffsets);
  }
  function endRoute() {
    routeOn = false; walk.on = false; clearPath(); rb.classList.remove('on', 'hid');
    sel = null; selNo = null; card.classList.remove('on');
    refreshLook(); layoutOffsets(); setWalkBtn();
    if (mode === 'walk') goOrbit(START);
    if (location.hash) setHash('');
  }
  function fromHash() {
    const h = location.hash.replace('#', '');
    let m = /^c(\d+)$/.exec(h);
    if (m && goCommittee(+m[1])) return true;
    const l = LOCS.find(l => l.id === h); if (l) { select(l, { path: true }); return true; }
    return false;
  }
  window.addEventListener('hashchange', () => { if (!hashLock) fromHash(); });

  /* ---------- البحث: أين لجنتي؟ ---------- */
  const idx = [];
  [...LOCS, REC].forEach(l => {
    idx.push({ k: norm(l.name + ' ' + (l.short || '')), label: l.name, sub: FLOOR[l.floor] + ' · ' + SIDE[l.side] + (range(l) ? ' · ' + range(l) : ''), loc: l, color: l.color });
    l.committees.forEach(c => idx.push({ no: c.no, k: norm('لجنه ' + c.no + ' ' + gl(c)), label: 'لجنة ' + c.no, sub: gl(c) + ' — ' + l.name + ' · ' + FLOOR[l.floor], loc: l, color: l.color }));
  });
  D.pending.forEach(p => {
    const l = p.location ? byId(p.location) : null;
    idx.push({ k: norm(p.name + ' ' + (p.note || '') + (p.id === 'handover' ? ' استلام تسليم صناديق' : '') + (p.id === 'gym' ? ' منازل رياضيه' : '')), label: p.name, sub: l ? l.name + ' · ' + FLOOR[l.floor] : 'الموقع في المبنى لم يُحدَّد بعد', loc: l, pending: !l, p, color: l ? l.color : '#a8926a' });
  });
  const q = $('#q'), sg = $('#sugg');
  let res = [], act = 0;
  function search() {
    const s = norm(q.value);
    if (!s) { sg.classList.remove('on'); return; }
    const digits = s.replace(/\D/g, '');
    res = idx.map(e => {
      let sc = 0;
      if (digits && e.no !== undefined) sc = String(e.no) === digits ? 100 : String(e.no).startsWith(digits) ? 40 : 0;
      if (!sc) { const w = s.replace(/^(قسم|معمل|لجنه)\s*/, ''); if (w && e.k.includes(w)) sc = e.no === undefined ? 60 : 20; }
      return [sc, e];
    }).filter(a => a[0] > 0).sort((a, b) => b[0] - a[0] || (a[1].no || 0) - (b[1].no || 0)).slice(0, 8).map(a => a[1]);
    act = 0;
    sg.innerHTML = res.length ? res.map((e, i) => `<button role="option" data-i="${i}" class="${i === 0 ? 'act' : ''}" style="--c:${e.color}"><span class="dot"></span><span><b>${esc(e.label)}</b><small>${esc(e.sub)}</small></span></button>`).join('')
      : '<div class="none">لم نجد نتيجة. جرّبي رقم اللجنة (من 1 إلى 25) أو اسم القسم.</div>';
    sg.classList.add('on');
  }
  function choose(e) {
    sg.classList.remove('on'); q.blur();
    if (e.pending) { showPlace(e.p); return; }
    q.value = e.label;
    if (e.no) goCommittee(e.no); else select(e.loc, { path: true });
  }
  q.addEventListener('input', search);
  q.addEventListener('focus', () => { if (q.value) search(); });
  q.addEventListener('keydown', e => {
    if (!sg.classList.contains('on') || !res.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); act = (act + (e.key === 'ArrowDown' ? 1 : res.length - 1)) % res.length;
      [...sg.children].forEach((c, i) => c.classList.toggle('act', i === act));
    } else if (e.key === 'Enter') { e.preventDefault(); choose(res[act]); }
    else if (e.key === 'Escape') sg.classList.remove('on');
  });
  sg.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) { e.preventDefault(); choose(res[+b.dataset.i]); } });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.search')) sg.classList.remove('on'); });

  /* ---------- الخريطة المبسطة ---------- */
  function planSVG(level) {
    const sx = x => (x + 15) * 10, sz = z => (z + 20) * 6;
    const rect = (l, fill, txt, sub, id, dash) => {
      const x = sx(l.position.x - l.size.w / 2) + 2, y = sz(l.position.z - l.size.d / 2) + 2, w = l.size.w * 10 - 4, h = l.size.d * 6 - 4;
      return `<g ${id ? `data-id="${id}"` : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}" ${dash ? 'stroke="#a8926a" stroke-dasharray="4 3"' : ''}/>
        <text x="${x + w / 2}" y="${y + h / 2 - (sub ? 3 : -4)}" text-anchor="middle" font-size="12.5" font-weight="800" fill="${dash ? '#8a7a5c' : '#fff'}">${esc(txt)}</text>
        ${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle" font-size="9.5" fill="#fff" opacity=".92">${esc(sub)}</text>` : ''}</g>`;
    };
    let s = `<svg viewBox="-8 -22 316 290" font-family="Tajawal,sans-serif" direction="rtl">`;
    s += `<text x="150" y="-8" text-anchor="middle" font-size="10" fill="#7d6a70">▲ الجهة الأمامية</text>`;
    s += `<rect x="${sx(O.x1)}" y="${sz(O.z1)}" width="${(O.x2 - O.x1) * 10}" height="${(O.z2 - O.z1) * 6}" fill="${level === 'upper' ? '#efe5d2' : '#f3ead7'}" rx="4"/>`;
    s += level === 'upper'
      ? `<rect x="${sx(V.x1)}" y="${sz(V.z1)}" width="${(V.x2 - V.x1) * 10}" height="${(V.z2 - V.z1) * 6}" fill="#fffdf8" stroke="${blue}" stroke-width="2" rx="3"/><text x="150" y="${sz(0) + 4}" text-anchor="middle" font-size="11" fill="#7d6a70">فراغ الساحة (مفتوح للأسفل)</text>`
      : `<line x1="${sx(-0.6)}" y1="${sz(O.z1)}" x2="${sx(-0.6)}" y2="${sz(O.z2)}" stroke="#7a2a3a" stroke-width="2" opacity=".5"/><line x1="${sx(O.x1)}" y1="${sz(0)}" x2="${sx(O.x2)}" y2="${sz(0)}" stroke="#7a2a3a" stroke-width="2" opacity=".5"/><text x="150" y="${sz(-3)}" text-anchor="middle" font-size="12" font-weight="700" fill="#5a1530">ساحة المدرسة</text>`;
    LOCS.filter(l => l.floor === level).forEach(l => {
      const g = groupsOf(l), x = sx(l.position.x - l.size.w / 2) + 2, y = sz(l.position.z - l.size.d / 2) + 2, w = l.size.w * 10 - 4, h = l.size.d * 6 - 4, cx = x + w / 2;
      const nm = l.short || l.name, f = feats(l).length;
      s += `<g data-id="${l.id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${l.color}"/>`;
      if (!g.length) { s += `<text x="${cx}" y="${y + h / 2 + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${esc(nm)}</text></g>`; return; }
      s += `<text x="${cx}" y="${y + 13}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${esc(nm)}${f ? ' ▣' : ''}</text>`;
      s += `<text x="${cx}" y="${y + 28}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" direction="rtl">${g.map(q => q.nos.join(' ')).join('  |  ')}</text>`;
      s += `<text x="${cx}" y="${y + 40}" text-anchor="middle" font-size="8.5" fill="#fff" opacity=".95">${esc(g.map(q => q.special ? 'لجنة الدعم' : 'م' + q.level + (q.track ? ' ' + q.track : '') + (q.level === 12 ? ' 🎓' : '')).join('  |  '))}</text></g>`;
    });
    if (level === 'ground') {
      s += rect(REC, REC.color, 'الاستقبال', 'نقطة البداية', 'reception');
      [-10, 10].forEach(x => s += rect({ position: { x, z: 16 }, size: { w: 10, d: 8 } }, '#f1eadb', 'غير محدد', '', '', true));
    }
    s += `<rect x="${sx(ex - 1.6)}" y="${sz(ez) - 9}" width="32" height="17" rx="4" fill="#6d1a36" stroke="#e2cc94"/><text x="${sx(ex)}" y="${sz(ez) + 3}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">مصعد</text>`;
    s += `<text x="150" y="${sz(O.z2) + 44 + 18}" text-anchor="middle" font-size="10" fill="#7d6a70">▼ جهة الاستقبال</text></svg>`;
    return s;
  }
  function openMap() {
    $('#plans').innerHTML = `<div class="plan"><h3>${FLOOR.upper} (${D.levels.upper.alt})</h3>${planSVG('upper')}</div><div class="plan"><h3>${FLOOR.ground} (${D.levels.ground.alt})</h3>${planSVG('ground')}</div>`;
    const pend = D.pending.filter(p => !p.location).map(p => p.name).join('، ');
    $('#mLegend').textContent = D.meta.disclaimer + '. للوصول إلى الدور العلوي: المصعد على يسار الاستقبال، ويُفتح بين معملي الحوسبة. ترتيب معملي الحوسبة 1 و2 بانتظار التأكيد.' + (pend ? ' لم يُحدَّد بعد مقر: ' + pend + '.' : '') + ' الرمز ▣ = مقر فتح صناديق الاختبارات ومتابعة سير اختبارات الثانوية العامة (قسم السدرة).' + ' اضغطي على أي موقع لعرض المسار إليه.';
    $('#map').classList.add('on');
  }
  $('#plans').addEventListener('click', e => {
    const g = e.target.closest('[data-id]'); if (!g) return;
    $('#map').classList.remove('on'); select(byId(g.dataset.id), { path: g.dataset.id !== 'reception' });
  });
  $('#mClose').onclick = () => $('#map').classList.remove('on');
  $('#map').addEventListener('click', e => { if (e.target.id === 'map') $('#map').classList.remove('on'); });

  /* ---------- اليوم: مادة الاختبار والمراقِبات (تُعبّأ لاحقًا من جدول الاختبارات والمراقبة) ---------- */
  const todayISO = () => { const d = new Date(Date.now() + (180 + new Date().getTimezoneOffset()) * 60000); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const sheetToday = () => ((D.exams || {}).days || []).find(d => d.date === todayISO());
  function sheetCom(no) {
    const s = sheetToday(); if (!s) return null;
    const c = s.committees.find(c => c.no === no), b = c && s.blocks.find(b => no >= b.from && no <= b.to);
    return c && b ? Object.assign({ section: b.section, sheet: s }, c) : null;
  }
  // first name + family name only (keeps أبو/عبد/بن… attached)
  const SN_STOP = ['أم', 'ام', 'أبو', 'ابو', 'عبد', 'بنت', 'بن', 'آل', 'ال'];
  function shortName(n) {
    const w = String(n || '').trim().split(/\s+/); if (w.length <= 2) return w.join(' ');
    const first = [w[0]]; let i = 1; if (SN_STOP.includes(w[0])) { first.push(w[1]); i = 2; }
    const last = [w[w.length - 1]]; if (w.length - 2 >= i && SN_STOP.includes(w[w.length - 2])) last.unshift(w[w.length - 2]);
    return [...first, ...last].join(' ');
  }
  function todayHTML(no) {
    const c = no && sheetCom(no);
    if (!c) return '';
    // invigilator names stay hidden until check-in opens (6:00 on the exam day, or as the admin set it)
    const okInv = window.INV_OK ? window.INV_OK(c.sheet.date) : new Date(Date.now() + (180 + new Date().getTimezoneOffset()) * 60000) >= new Date(c.sheet.date + 'T06:00:00');
    return `<div class="today"><em>اليوم</em><span>${icon('book', 2)}<b>${esc(c.subject)}</b> · ${esc(c.class)}</span><span>${esc(c.sheet.time || '')}</span>${okInv ? `<span>${icon('eye', 2)}المراقِبات: <b>${esc(c.inv.map(x => shortName(x.name)).join('، '))}</b></span>` : ''}</div>`;
  }


  /* ---------- بوصلة الجولة 360°: شريط يُظهر ما حولكِ وأين يقع ---------- */
  const comp = $('#compass');
  const compItems = [...LOCS, REC, { id: 'lift', name: lift.name, short: lift.name, position: lift.position, color: '#6d1a36', icon: 'lift' }].map(l => {
    const b = document.createElement('button');
    b.style.setProperty('--c', l.color);
    b.innerHTML = `<span class="ic">${icon(l.icon)}</span>${esc(l.type === 'section' ? l.short : (l.short || l.name))}`;
    comp.appendChild(b);
    const it = { l, b, rel: 0 };
    b.onclick = () => {
      const yt = yawOf(l.position.x - tour.pos.x, l.position.z - tour.pos.z);
      if (Math.abs(it.rel) < 0.12 && l.committees) tapLoc(l); else turnTo(yt, 0.12);
    };
    return it;
  });
  const SPAN = Math.PI * 0.62;
  function updCompass() {
    const on = mode === 'tour' && !tw;
    comp.classList.toggle('on', on);
    if (!on) return;
    comp.style.top = compassTop + 'px';
    compItems.forEach(it => {
      const l = it.l, rel = wrap(yawOf(l.position.x - tour.pos.x, l.position.z - tour.pos.z) - tour.yaw);
      it.rel = rel;
      const vis = Math.abs(rel) < SPAN && (!routeOn || l === sel || l === REC || (l.id === 'lift' && sel.floor === 'upper'));
      it.b.style.display = vis ? '' : 'none';
      if (vis) { it.b.style.left = (50 - rel / SPAN * 50) + '%'; it.b.style.opacity = 1 - Math.abs(rel) / SPAN * 0.65; it.b.classList.toggle('mid', Math.abs(rel) < 0.12); }
    });
  }

  /* ---------- سهم ذكي يشير إلى لجنتكِ حين تكون خارج الشاشة ---------- */
  const pt = $('#ptr');
  pt.onclick = () => {
    if (!R) return;
    const e = R.P[R.P.length - 1];
    if (mode === 'tour') turnTo(yawOf(e.x - tour.pos.x, e.z - tour.pos.z), 0.05); else focusRoute(sel);
  };
  const pv = new T.Vector3();
  function updPointer(W, H) {
    if (!routeOn || !R || walk.on || tw) { pt.classList.remove('on'); return; }
    pv.copy(R.P[R.P.length - 1]).add(new T.Vector3(0, 1.5, 0)).project(cam);
    let x = pv.x, y = pv.y; const behind = pv.z > 1;
    if (behind) { x = -x; y = -y; }
    if (!behind && Math.abs(x) < 0.85 && Math.abs(y) < 0.75) { pt.classList.remove('on'); return; }
    const m = Math.max(Math.abs(x) / 0.84, Math.abs(y) / 0.62, 0.001);
    x /= m; y /= m;
    pt.classList.add('on');
    pt.style.transform = `translate(${(x * 0.5 + 0.5) * W}px,${(-y * 0.5 + 0.5) * H}px) translate(-50%,-50%)`;
    pt.querySelector('svg').style.transform = `rotate(${-Math.atan2(y, x) * 180 / Math.PI}deg)`;
  }

  /* ---------- الأزرار ---------- */
  const tourAt = new T.Vector3(0, 1.65, 2);
  function setTourBtn() { $('#bTour').classList.toggle('on', mode === 'tour' || !!(tw && tw.k === 'f' && tw.b.p.distanceTo(tourAt) < 0.1)); }
  function setHint(t) { const h = $('#hint'); h.textContent = t; h.style.opacity = 1; }
  function hideHint() { $('#hint').style.opacity = 0; }
  $('#bFind').onclick = () => { q.focus(); q.select(); };
  $('#bRec').onclick = () => {
    goTour(new T.Vector3(REC.start.x, 1.65, V.z2 + 2.5), 0, 0.16);
    setHint('أنتِ عند الاستقبال · اسحبي للنظر حولكِ');
  };
  $('#bTour').onclick = () => {
    if (mode === 'tour' && tour.pos.distanceTo(tourAt) < 0.1) { goOrbit(routeOn && sel ? START : START); if (routeOn) setTimeout(() => focusRoute(sel), 1350); return; }
    goTour(tourAt, 0, 0.14);
    setTimeout(setTourBtn, 50);
    setHint('جولة 360°: اسحبي للنظر حولكِ · اضغطي اسمًا في الشريط العلوي لتلتفتي إليه');
  };
  $('#bGround').onclick = () => {
    floor = floor === 'ground' ? 'all' : 'ground'; refreshLook();
    goOrbit(floor === 'ground' ? { t: new T.Vector3(0, 1.5, -3), r: 44, th: 0.7, ph: 0.92 } : START);
  };
  $('#bUpper').onclick = () => {
    floor = floor === 'upper' ? 'all' : 'upper'; refreshLook();
    goOrbit(floor === 'upper' ? { t: new T.Vector3(0, Y + 1.5, 0), r: 50, th: 0.7, ph: 0.85 } : START);
  };
  $('#bFront').onclick = () => goOrbit({ t: new T.Vector3(0, 4.6, -12), r: 40, th: 0, ph: 1.2 });
  $('#bBack').onclick = () => goOrbit({ t: new T.Vector3(0, 4.6, 12), r: 40, th: Math.PI, ph: 1.2 });
  $('#bReset').onclick = () => { if (routeOn && sel) focusRoute(sel); else goOrbit(START); };
  $('#bMap').onclick = openMap;
  $('#bMore').onclick = e => { e.stopPropagation(); const t = $('#tools'), on = t.classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', String(on)); setTimeout(layoutOffsets, 30); };
  $('#tools').addEventListener('click', e => { const b = e.target.closest('.tb'); if (b && b.id !== 'bMore' && $('#tools').classList.contains('open')) { $('#tools').classList.remove('open'); setTimeout(layoutOffsets, 30); } });
  $('#bLabels').onclick = e => {
    const on = document.body.classList.toggle('nolabels');
    e.currentTarget.classList.toggle('on', !on); e.currentTarget.setAttribute('aria-pressed', String(!on));
  };
  $('#bFull').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (e) { toast('ملء الشاشة غير متاح في هذا العرض — افتحي الرابط مباشرة في المتصفح', false, 3500); }
  };
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || document.activeElement === q) return;
    if ($('#map').classList.contains('on')) $('#map').classList.remove('on');
    else if (walk.on) stopWalk(false);
    else if (card.classList.contains('on')) cardClose();
    else if (routeOn) endRoute();
  });

  /* شاشة الترحيب */
  let welcome = true;
  function closeWelcome(dur) {
    welcome = false; $('#welcome').classList.add('off'); document.body.classList.remove('wel');
    if (dur) goOrbit(START, dur);
    setTimeout(() => { $('#welcome').style.display = 'none'; layoutOffsets(); }, 800);
  }
  $('#bStart').onclick = () => closeWelcome(0);
  function openWelcome() {
    if (walk.on) stopWalk(false);
    welcome = true; const w = $('#welcome'); w.style.display = ''; requestAnimationFrame(() => w.classList.remove('off')); document.body.classList.add('wel'); w.scrollTop = 0;
  }
  $('.brand').addEventListener('click', openWelcome);

  /* إشعار التحديث */
  setInterval(async () => {
    try {
      const r = await fetch('schoolLayout.json', { cache: 'no-store' });
      const j = await r.json();
      if (j.meta.version !== D.meta.version) $('#upd').classList.add('on');
    } catch (e) { }
  }, 180000);

  /* ---------- الحلقة ---------- */
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    START.r = w < 700 ? 76 : 54;
    if (mode === 'orbit' && !tw && welcome) { orb.r = START.r; orbRT = orb.r; }
    layoutOffsets();
  }
  window.addEventListener('resize', resize);
  resize();
  Object.assign(orb, { t: START.t.clone(), r: START.r, th: START.th, ph: START.ph }); orbRT = orb.r;
  applyCam();
  refreshLook();

  const v = new T.Vector3();
  let last = performance.now(), lastFull = null, fc = 0;
  const wEl = document.getElementById('welcome');
  function frame(t) {
    requestAnimationFrame(frame);
    // the 3D scene is fully covered by the welcome page or the invigilators panel: skip drawing to keep phones responsive
    if (document.body.classList.contains('stOn') || (welcome && wEl && !wEl.classList.contains('off'))) { last = t; return; }
    const dt = Math.min(0.05, (t - last) / 1000); last = t;
    stepTween(t);
    if (walk.on) stepWalk(dt);
    else if (!tw && !ptr.size) {
      if (Math.abs(vel.x) + Math.abs(vel.y) > 0.05) { rotate(vel.x, vel.y); vel.x *= 0.93; vel.y *= 0.93; }
      if (mode === 'orbit' && Math.abs(orbRT - orb.r) > 0.01) { orb.r += (orbRT - orb.r) * 0.18; applyCam(); }
    } else if (mode === 'orbit' && !tw && Math.abs(orbRT - orb.r) > 0.01) { orb.r += (orbRT - orb.r) * 0.18; applyCam(); }
    applyProj();
    animPath(t);
    if (sel) {
      const B = blocks.find(b => b.loc === sel);
      if (B) { const k = 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.004)); B.M.acc.emissiveIntensity = k; B.M.cap.emissiveIntensity = k; }
    }
    renderer.render(scene, cam);
    const W = window.innerWidth, H = window.innerHeight;
    const place = (el, anchor, hidden, mid) => {
      v.copy(anchor).project(cam);
      const offs = hidden || v.z > 1 || v.x < -1.2 || v.x > 1.2 || v.y < -1.2 || v.y > 1.2;
      el.style.display = offs ? 'none' : '';
      if (!offs) el.style.transform = `translate(${(v.x * 0.5 + 0.5) * W}px,${(-v.y * 0.5 + 0.5) * H}px) translate(-50%,${mid ? '-50%' : '-100%'})`;
    };
    const full = mode !== 'orbit' || orb.r < 34;
    if (full !== lastFull) { lastFull = full; labelsEl.classList.toggle('full', full); }
    fc++;
    const items = [];
    tags.forEach(tg => items.push({ el: tg.el, a: tg.anchor, hid: tg.hidden, pr: tg.el.classList.contains('hit') ? 3 : tg.minor ? 0 : 1 }));
    beacons.forEach(b => items.push({ el: b.el, a: b.anchor, hid: walk.on && b.k !== R.cur, mid: true, pr: (b.k === R.cur || b.el.classList.contains('end')) ? 4 : 2 }));
    items.forEach(it => {
      v.copy(it.a).project(cam);
      it.off = it.hid || v.z > 1 || v.x < -1.2 || v.x > 1.2 || v.y < -1.2 || v.y > 1.2;
      it.x = (v.x * 0.5 + 0.5) * W; it.y = (-v.y * 0.5 + 0.5) * H; it.z = v.z;
      if (!it.off && (fc % 20 === 1 || !it.el._w)) { it.el.style.display = ''; it.el._w = it.el.offsetWidth; it.el._h = it.el.offsetHeight; }
    });
    items.sort((p, q) => q.pr - p.pr || p.z - q.z);
    const placed = [];
    items.forEach(it => {
      if (it.off) { it.el.style.display = 'none'; return; }
      const w = it.el._w || 40, h = it.el._h || 30, x0 = it.x - w / 2, y0 = it.mid ? it.y - h / 2 : it.y - h;
      const hit = placed.some(r => x0 < r[2] + 4 && x0 + w > r[0] - 4 && y0 < r[3] + 4 && y0 + h > r[1] - 4);
      it.el.style.display = '';
      it.el.classList.toggle('occ', hit);
      it.el.style.transform = `translate(${it.x}px,${it.y}px) translate(-50%,${it.mid ? '-50%' : '-100%'})`;
      if (!hit) placed.push([x0, y0, x0 + w, y0 + h]);
    });
    updCompass();
    updPointer(W, H);
  }
  requestAnimationFrame(frame);

  /* واجهة لبوابة المراقبات (staff.js) */
  window.GUIDE = { D, LOCS, byId, icon, esc, norm, toast, nameOf, FLOOR, closeWelcome: () => { if (welcome) closeWelcome(0); },
    route: n => { if (welcome) closeWelcome(0); goCommittee(n); },
    state: () => ({ sel, selNo, selT, routeOn }),
    signHTML, range,
    tour3d: () => { goTour(tourAt, 0, 0.14); setTimeout(setTourBtn, 50); setHint('جولة 360°: اسحبي للنظر حولكِ'); },
    routeTo: (sec, title, sub) => { const l = byId(sec); if (!l) return; if (welcome) closeWelcome(0); select(l, { path: true, title, sub }); } };
  window.dispatchEvent(new Event('guide-ready'));

  /* رابط مباشر للجنة (مثل ‎#c7) — يصلح لرمز QR على بطاقة الطالبة */
  if (location.hash && location.hash !== '#staff' && fromHash()) closeWelcome(0);
})();
