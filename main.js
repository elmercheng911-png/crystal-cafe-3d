// 09 晶體稜光 · Crystal Cafe — three.js walkable replica
import * as THREE from 'three';
import { Sky } from 'three/addons/Sky.js';
import { Reflector } from 'three/addons/Reflector.js';
import { mergeGeometries } from 'three/addons/BufferGeometryUtils.js';

const Q = new URLSearchParams(location.search);
const SHOT = Q.has('shot');
const MOBILE = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
if (SHOT) document.body.classList.add('shot');

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: SHOT });
renderer.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.5 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = +(Q.get('exp') || 0.72);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(MOBILE ? 70 : 62, innerWidth / innerHeight, 0.1, 3000);
camera.rotation.order = 'YXZ';

// ---------- sky + environment (golden hour) ----------
const sunDir = new THREE.Vector3(0.8, 0.05, -0.6).normalize();
const sky = new Sky(); sky.scale.setScalar(2500);
const su = sky.material.uniforms;
su.turbidity.value = 3.5; su.rayleigh.value = 3.0; su.mieCoefficient.value = 0.006; su.mieDirectionalG.value = 0.86;
su.sunPosition.value.copy(sunDir);
scene.add(sky);
const pmrem = new THREE.PMREMGenerator(renderer);
{
  const envScene = new THREE.Scene();
  const s2 = new Sky(); s2.scale.setScalar(1000); s2.material.uniforms.sunPosition.value.copy(sunDir);
  for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) s2.material.uniforms[k].value = su[k].value;
  envScene.add(s2);
  const g = new THREE.Mesh(new THREE.CircleGeometry(900, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5a5a50 }));
  g.position.y = -2; envScene.add(g);
  scene.environment = pmrem.fromScene(envScene, 0.02).texture;
}
scene.environmentIntensity = 0.5;
scene.fog = new THREE.Fog(0xcdb9a6, 90, 420);

const sun = new THREE.DirectionalLight(0xffa868, 2.0);
sun.position.copy(sunDir).multiplyScalar(80);
sun.castShadow = true;
sun.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 10, far: 200 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
scene.add(sun);
scene.add(new THREE.HemisphereLight(0x8fa6d8, 0x5a4c3e, 0.3));

// ---------- procedural textures ----------
function canvasTex(w, h, draw, repeat = 1, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const paving = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#9c968c'; g.fillRect(0, 0, w, h);
  const rows = 8; const rh = h / rows;
  for (let r = 0; r < rows; r++) {
    let x = (r % 2) * -64;
    while (x < w) {
      const sw = 96 + Math.floor(rnd() * 3) * 32; const v = 182 + rnd() * 18;
      g.fillStyle = `rgb(${v},${v - 5},${v - 14})`; g.fillRect(x + 2, r * rh + 2, sw - 4, rh - 4);
      for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * 0.05})`; g.fillRect(x + rnd() * sw, r * rh + rnd() * rh, 3, 3); }
      x += sw;
    }
  }
});
const floorTex = canvasTex(512, 512, (g, w, h) => {
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = 226 + rnd() * 12; g.fillStyle = `rgb(${v},${v - 6},${v - 16})`; g.fillRect(i * s, j * s, s, s);
    for (let k = 0; k < 6; k++) { g.strokeStyle = `rgba(150,130,110,${0.05 + rnd() * 0.06})`; g.lineWidth = 1 + rnd() * 2; g.beginPath(); g.moveTo(i * s + rnd() * s, j * s); g.bezierCurveTo(i * s + rnd() * s, j * s + s * .3, i * s + rnd() * s, j * s + s * .7, i * s + rnd() * s, j * s + s); g.stroke(); }
    g.strokeStyle = 'rgba(140,130,120,.18)'; g.lineWidth = 1.5; g.strokeRect(i * s, j * s, s, s);
  }
});
const terrazzo = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#f7f6f3'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) { g.strokeStyle = `rgba(150,150,160,${0.08 + rnd() * 0.1})`; g.lineWidth = 0.6 + rnd() * 1.4; g.beginPath(); let x = rnd() * w, y = rnd() * h; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rnd() - 0.3) * 90; y += (rnd() - 0.5) * 60; g.lineTo(x, y); } g.stroke(); }
  // faint facets
  for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '160,150,140'},${0.05 + rnd() * 0.06})`; g.beginPath(); g.moveTo(rnd() * w, rnd() * h); g.lineTo(rnd() * w, rnd() * h); g.lineTo(rnd() * w, rnd() * h); g.fill(); }
  for (let i = 0; i < 500; i++) { const c = [[180, 175, 168], [140, 135, 130], [205, 196, 182], [120, 120, 125]][Math.floor(rnd() * 4)]; g.fillStyle = `rgb(${c})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 0.6 + rnd() * 2.2, 0, 7); g.fill(); }
});
const woodTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#9a6a40'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${rnd() > .5 ? '70,40,20' : '190,140,90'},${0.15 + rnd() * 0.2})`; g.lineWidth = 0.5 + rnd() * 2; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rnd() * 8 - 4, w * .6, y + rnd() * 8 - 4, w, y + rnd() * 6 - 3); g.stroke(); }
});
const grassTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#4c6a32'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { const v = rnd(); g.fillStyle = `rgba(${60 + v * 60},${90 + v * 60},${30 + v * 20},.5)`; g.fillRect(rnd() * w, rnd() * h, 1.5, 3); }
}, 80);

const leafTex = canvasTex(256, 256, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) {
    const x = w / 2 + (rnd() - 0.5) * w * 0.9 * Math.sqrt(rnd()) * 1.1, y = h / 2 + (rnd() - 0.5) * h * 0.9 * Math.sqrt(rnd()) * 1.1;
    const dx = x - w / 2, dy = y - h / 2; if (dx * dx + dy * dy > (w * 0.47) ** 2) continue;
    const v = rnd(); g.fillStyle = `rgb(${50 + v * 70},${80 + v * 70},${30 + v * 25})`;
    g.save(); g.translate(x, y); g.rotate(rnd() * 6.28); g.beginPath(); g.ellipse(0, 0, 7 + rnd() * 4, 3 + rnd() * 2, 0, 0, 7); g.fill(); g.restore();
  }
});
leafTex.wrapS = leafTex.wrapT = THREE.ClampToEdgeWrapping;
// ---------- materials ----------
const M = {
  steel: new THREE.MeshStandardMaterial({ color: 0xe6e8ec, metalness: 0.8, roughness: 0.28 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf3f2ef, roughness: 0.55, side: THREE.DoubleSide }),
  ceiling: new THREE.MeshStandardMaterial({ color: 0xf6f1e8, roughness: 0.7 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeef4f6, metalness: 0.0, roughness: 0.03, transparent: true, opacity: 0.16, envMapIntensity: 1.6, side: THREE.DoubleSide, depthWrite: false, specularIntensity: 1, ior: 1.5 }),
  rail: new THREE.MeshPhysicalMaterial({ color: 0xe8f2f0, roughness: 0.05, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  floor: new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.16, metalness: 0.0 }),
  paving: new THREE.MeshStandardMaterial({ map: paving, roughness: 0.75 }),
  grass: new THREE.MeshStandardMaterial({ map: grassTex, roughness: 1 }),
  terrazzo: new THREE.MeshStandardMaterial({ map: terrazzo, roughness: 0.12, color: 0xffffff }),
  glow: new THREE.MeshBasicMaterial({ color: 0xffd9a0 }),
  wood: new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.45 }),
  fabric: new THREE.MeshStandardMaterial({ color: 0xe7dcc8, roughness: 0.95 }),
  fabric2: new THREE.MeshStandardMaterial({ color: 0xd9c9ad, roughness: 0.95 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 1, roughness: 0.15 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2b2e, roughness: 0.5, metalness: 0.4 }),
  door: new THREE.MeshStandardMaterial({ color: 0xb59a7a, roughness: 0.6 }),
  wall: new THREE.MeshStandardMaterial({ color: 0xece7df, roughness: 0.8 }),
  pot: new THREE.MeshStandardMaterial({ color: 0xd8d2c8, roughness: 0.6 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x4f7a3a, roughness: 0.8 }),
  leaf2: new THREE.MeshStandardMaterial({ color: 0x6f8f3e, roughness: 0.85 }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x4a4038, roughness: 0.95 }),
  lamp: new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffc070, emissiveIntensity: 4 }),
  shade: new THREE.MeshStandardMaterial({ color: 0xf4e6cc, emissive: 0xffb866, emissiveIntensity: 1.2, side: THREE.DoubleSide }),
  stone: new THREE.MeshStandardMaterial({ color: 0xc9c4ba, roughness: 0.7 }),
  foliage: new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 }),
  facet: new THREE.MeshStandardMaterial({ color: 0xf7f3ec, roughness: 0.6, flatShading: true, side: THREE.DoubleSide, emissive: 0x5a4024, emissiveIntensity: 0.6 }),
};

// ---------- merge buckets ----------
const buckets = new Map();
function put(geo, mat, x = 0, y = 0, z = 0, ry = 0, sx = 1, sy = 1, sz = 1) {
  const g = (geo.index ? geo.toNonIndexed() : geo.clone());
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(sx, sy, sz));
  g.applyMatrix4(m);
  if (!buckets.has(mat)) buckets.set(mat, []);
  buckets.get(mat).push(g);
}
function flush(cast = true) {
  for (const [mat, list] of buckets) {
    const mesh = new THREE.Mesh(mergeGeometries(list), mat);
    mesh.castShadow = cast && !mat.transparent && mat !== M.lamp; mesh.receiveShadow = !mat.transparent;
    scene.add(mesh);
  }
  buckets.clear();
}

// ---------- colliders ----------
const segs = [], circles = [], walkables = [];
function seg(ax, az, bx, bz, y0 = -1, y1 = 99) { segs.push({ ax, az, bx, bz, y0, y1 }); }
function rectCol(x0, z0, x1, z1, y0 = -1, y1 = 99) { seg(x0, z0, x1, z0, y0, y1); seg(x1, z0, x1, z1, y0, y1); seg(x1, z1, x0, z1, y0, y1); seg(x0, z1, x0, z0, y0, y1); }
function circ(x, z, r, y0 = -1, y1 = 99) { circles.push({ x, z, r, y0, y1 }); }

// ---------- building shell ----------
const F2 = 4.8; // second floor level
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// ground ring (20 x 20 m footprint, irregular crystal facets)
const G = [[-10, 9.6], [-4.6, 10], [1.4, 9.4], [6.5, 10], [10, 9.0], [9.5, 1.5], [10, -6], [7.5, -10], [0.5, -9.6], [-6, -10], [-10, -8.5], [-9.4, 0.5]].map(([x, z]) => V(x, 0, z));
const n = G.length;
// mid ring: between ground points, pushed outward, varied heights (crystal kinks)
const midPush = [0.9, 2.0, 1.0, 1.3, 0.9, 1.2, 0.8, 1.1, 0.9, 1.2, 0.8, 1.3];
const midH = [5.6, 4.6, 6.0, 5.0, 6.3, 5.2, 6.0, 4.9, 5.8, 5.1, 6.2, 5.0];
const Mr = G.map((g, i) => { const a = G[i], b = G[(i + 1) % n]; const m = a.clone().add(b).multiplyScalar(0.5); const d = V(m.x, 0, m.z).normalize(); m.addScaledVector(d, midPush[i]); m.y = midH[i]; return m; });
// top ring: lower eaves, pulled in
const topH = [9.4, 8.6, 9.8, 8.4, 9.6, 8.7, 9.2, 8.3, 9.5, 8.6, 9.9, 8.5];
const T = Mr.map((m, i) => { const a = Mr[i], b = Mr[(i + 1) % n]; const t = a.clone().add(b).multiplyScalar(0.5); t.multiplyScalar(0.9); t.y = topH[i]; return t; });
// sharp crystal peaks around a low central valley (crown of crystals like the board)
const peaks = [V(-2.2, 17.8, 4.2), V(-8.2, 13.8, 2.2), V(7.6, 15.0, 3.8), V(5.4, 13.4, -6.6), V(-5.8, 12.8, -7.0)];
const VC = V(0.2, 10.6, -1.2);
const tris = []; // {a,b,c,kind}
for (let i = 0; i < n; i++) {
  const j = (i + 1) % n;
  tris.push({ a: G[i], b: G[j], c: Mr[i], kind: 'glass' });
  tris.push({ a: Mr[i], b: Mr[j], c: G[j], kind: 'glass' });
  tris.push({ a: Mr[i], b: Mr[j], c: T[i], kind: 'glass' });
  tris.push({ a: T[i], b: T[(i + n - 1) % n], c: Mr[i], kind: 'glass' });
}
const nearestPeak = (p) => { let bi = 0, bd = 1e9; peaks.forEach((q, k) => { const d = (q.x - p.x) ** 2 + (q.z - p.z) ** 2; if (d < bd) { bd = d; bi = k; } }); return bi; };
const edgePeak = [];
for (let i = 0; i < n; i++) { const a = T[i], b = T[(i + 1) % n]; edgePeak.push(nearestPeak(a.clone().add(b).multiplyScalar(0.5))); }
const faceN = (a, b, c) => b.clone().sub(a).cross(c.clone().sub(a)).normalize();
for (let i = 0; i < n; i++) {
  const a = T[i], b = T[(i + 1) % n], P = peaks[edgePeak[i]];
  let nn = faceN(a, b, P); if (nn.y < 0) nn.negate();
  tris.push({ a, b, c: P, kind: (nn.z < -0.05 || Math.abs(nn.x) > 0.5) ? 'solid' : 'glass', roof: true });
}
for (let i = 0; i < n; i++) {
  const j = (i + 1) % n;
  if (edgePeak[i] !== edgePeak[j]) {
    tris.push({ a: T[j], b: peaks[edgePeak[i]], c: VC, kind: 'solid', roof: true });
    tris.push({ a: T[j], b: VC, c: peaks[edgePeak[j]], kind: 'solid', roof: true });
  }
}
// peaks that own no edge are dropped implicitly
const glassPos = [], solidPos = [], beamSegs = [];
const segKey = new Set();
function addBeam(p, q, r) { const k = [p, q].map(v => v.toArray().map(x => x.toFixed(2)).join(',')).sort().join('|'); if (segKey.has(k)) return; segKey.add(k); beamSegs.push([p, q, r]); }
const ctr = V(0, 8, 0);
for (const t of tris) {
  const { a, b, c } = t;
  if (t.kind === 'solid') {
    // overhanging shell: enlarge around centroid + lift slightly outward
    const cen = a.clone().add(b).add(c).multiplyScalar(1 / 3);
    const nrm = b.clone().sub(a).cross(c.clone().sub(a)).normalize(); if (nrm.dot(cen.clone().sub(ctr)) < 0) nrm.negate();
    const pivot = t.roof && t.c !== VC && peaks.includes(t.c) && !(t.b === VC || t.a === VC) ? t.c : cen;
    const ex = v => v.clone().sub(pivot).multiplyScalar(pivot === cen ? 1.1 : 1.2).add(pivot).addScaledVector(nrm, 0.25);
    solidPos.push(...ex(a).toArray(), ...ex(b).toArray(), ...ex(c).toArray());
  } else if (t.roof) {
    // white cap near the peak (folded-paper shell), glass below
    const u = 0.42, A = c.clone().lerp(a, u), B = c.clone().lerp(b, u);
    const cen = a.clone().add(b).add(c).multiplyScalar(1 / 3);
    const nrm = faceN(a, b, c); if (nrm.dot(cen.clone().sub(ctr)) < 0) nrm.negate();
    const off = v => v.clone().addScaledVector(nrm, 0.22);
    const Ae = c.clone().lerp(a, u + 0.04), Be = c.clone().lerp(b, u + 0.04);
    solidPos.push(...off(c.clone().addScaledVector(c.clone().sub(cen).normalize(), 0.5)).toArray(), ...off(Ae).toArray(), ...off(Be).toArray());
    glassPos.push(...A.toArray(), ...a.toArray(), ...b.toArray(), ...A.toArray(), ...b.toArray(), ...B.toArray());
    addBeam(A, B, 0.1);
  } else glassPos.push(...a.toArray(), ...b.toArray(), ...c.toArray());
  addBeam(a, b, 0.16); addBeam(b, c, 0.16); addBeam(c, a, 0.16);
  const L = Math.max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a));
  const s = Math.max(1, Math.round(L / (t.kind === 'solid' ? 4.5 : 3.4)));
  const P = (i, j) => a.clone().addScaledVector(b.clone().sub(a), i / s).addScaledVector(c.clone().sub(a), j / s);
  for (let i = 0; i <= s; i++) for (let j = 0; i + j < s; j++) {
    if (j > 0) addBeam(P(i, j), P(i + 1, j), 0.055);
    if (i > 0) addBeam(P(i, j), P(i, j + 1), 0.055);
    if (i + j + 1 < s || true) { if (!(i + j + 1 === s && false)) { const p1 = P(i + 1, j), p2 = P(i, j + 1); if (!(i + j + 1 === s)) addBeam(p1, p2, 0.055); } }
  }
}
function triMesh(pos, mat) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); scene.add(m); return m;
}
const glassMesh = triMesh(glassPos, M.glass); glassMesh.renderOrder = 2;
const solidMesh = triMesh(solidPos, M.white); solidMesh.castShadow = true; solidMesh.receiveShadow = true;
{ // instanced beams
  const cyl = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true); cyl.translate(0, 0.5, 0);
  const im = new THREE.InstancedMesh(cyl, M.steel, beamSegs.length);
  const up = V(0, 1, 0), m4 = new THREE.Matrix4(), qt = new THREE.Quaternion();
  beamSegs.forEach(([p, q, r], i) => { const d = q.clone().sub(p); const L = d.length(); qt.setFromUnitVectors(up, d.normalize()); m4.compose(p, qt, V(r, L, r)); im.setMatrixAt(i, m4); });
  im.castShadow = true; im.receiveShadow = true; scene.add(im);
  const nodes = new Map(); beamSegs.forEach(([p, q, r]) => { if (r > 0.1) for (const v of [p, q]) nodes.set(v.toArray().map(x => x.toFixed(2)).join(), v); });
  const sph = new THREE.IcosahedronGeometry(0.24, 1); const ni = new THREE.InstancedMesh(sph, M.steel, nodes.size); let k = 0;
  for (const v of nodes.values()) { m4.makeTranslation(v.x, v.y, v.z); ni.setMatrixAt(k++, m4); } scene.add(ni);
}
// slice wall triangles at a height -> segments (collision + slab outline)
function sliceSegs(h) {
  const out = [];
  for (const t of tris) {
    const vs = [t.a, t.b, t.c]; const pts = [];
    for (let i = 0; i < 3; i++) { const p = vs[i], q = vs[(i + 1) % 3]; if ((p.y - h) * (q.y - h) < 0) { const u = (h - p.y) / (q.y - p.y); pts.push([p.x + (q.x - p.x) * u, p.z + (q.z - p.z) * u]); } }
    if (pts.length === 2) out.push(pts);
  }
  return out;
}
function slice(h, y0, y1, gap) {
  for (let [[ax, az], [bx, bz]] of sliceSegs(h)) {
    if (gap && az > 8 && bz > 8) {
      const lo = Math.min(ax, bx), hi = Math.max(ax, bx);
      if (hi > gap[0] && lo < gap[1]) { const zat = x => az + (bz - az) * (x - ax) / (bx - ax); if (lo < gap[0]) seg(lo, zat(lo), gap[0], zat(gap[0]), y0, y1); if (hi > gap[1]) seg(gap[1], zat(gap[1]), hi, zat(hi), y0, y1); continue; }
    }
    seg(ax, az, bx, bz, y0, y1);
  }
}
const DOOR = [-3.4, 0.0];
slice(0.9, -0.5, 3.0, DOOR);
slice(F2 + 1.0, F2 - 0.5, F2 + 3.5);
// slab outline = shell cross-section at F2 (sorted by angle), inset a little
const SLAB = (() => { const pts = []; for (const s of sliceSegs(F2)) for (const p of s) pts.push(p); pts.sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])); const o = []; for (const p of pts) { const l = o[o.length - 1]; if (!l || Math.hypot(l[0] - p[0], l[1] - p[1]) > 0.05) o.push(p); } return o.map(([x, z]) => V(x * 0.995, F2, z * 0.995)); })();

// ---------- floors ----------
const toShape = (pts) => new THREE.Shape(pts.map(p => new THREE.Vector2(p.x, -p.z)));
const VOID = [[-4, 1], [1, -5], [5.5, -3], [6, 1.5], [2.5, 5.5], [-2, 5.8]].map(([x, z]) => V(x, 0, z));
{
  const g1 = new THREE.ShapeGeometry(toShape(G)).rotateX(-Math.PI / 2);
  const uv = g1.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4.8, uv.getY(i) / 4.8);
  const f1 = new THREE.Mesh(g1, M.floor); f1.position.y = 0.03; f1.receiveShadow = true; scene.add(f1); walkables.push(f1);
  const sh = toShape(SLAB); sh.holes.push(new THREE.Path([...VOID].reverse().map(p => new THREE.Vector2(p.x, -p.z))));
  const slabG = new THREE.ExtrudeGeometry(sh, { depth: 0.35, bevelEnabled: false }); slabG.rotateX(-Math.PI / 2);
  const slab = new THREE.Mesh(slabG, M.ceiling); slab.position.y = F2 - 0.35; slab.castShadow = slab.receiveShadow = true; scene.add(slab);
  const topG = new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2);
  const uv2 = topG.attributes.uv; for (let i = 0; i < uv2.count; i++) uv2.setXY(i, uv2.getX(i) / 4.8, uv2.getY(i) / 4.8);
  const f2 = new THREE.Mesh(topG, M.floor); f2.position.y = F2 + 0.005; f2.receiveShadow = true; scene.add(f2); walkables.push(f2);
  // white fascia band on slab edge (outside) + void edge
  const fasc = []; for (let i = 0; i < SLAB.length; i++) { const a = SLAB[i], b = SLAB[(i + 1) % SLAB.length]; fasc.push(a.x, F2 - 0.55, a.z, b.x, F2 - 0.55, b.z, b.x, F2 + 0.1, b.z, a.x, F2 - 0.55, a.z, b.x, F2 + 0.1, b.z, a.x, F2 + 0.1, a.z); }
  triMesh(fasc, M.white);
}
// void railing on 2F (glass) with gap for landing
const ST = { cx: 1.2, cz: 0.3, r: 2.6, w: 1.4, a0: THREE.MathUtils.degToRad(5), a1: THREE.MathUtils.degToRad(225), N: 26 };
const dEnd = V(Math.cos(ST.a1), 0, Math.sin(ST.a1)), tEnd = V(-Math.sin(ST.a1), 0, Math.cos(ST.a1));
const landC = V(ST.cx, 0, ST.cz).addScaledVector(dEnd, 2.75).addScaledVector(tEnd, 0.45);
function railPanel(ax, az, bx, bz, y, h = 1.05) {
  const p = [ax, y, az, bx, y, bz, bx, y + h, bz, ax, y, az, bx, y + h, bz, ax, y + h, az];
  put(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)).setAttribute('normal', new THREE.Float32BufferAttribute(new Array(18).fill(0), 3)), M.rail);
  const d = Math.hypot(bx - ax, bz - az); const top = new THREE.CylinderGeometry(0.025, 0.025, d, 6).rotateZ(Math.PI / 2);
  put(top, M.chrome, (ax + bx) / 2, y + h, (az + bz) / 2, -Math.atan2(bz - az, bx - ax));
}
{
  for (let i = 0; i < VOID.length; i++) {
    const a = VOID[i], b = VOID[(i + 1) % VOID.length];
    // gap where landing meets
    const ab = b.clone().sub(a), L = ab.length(); ab.normalize();
    const proj = landC.clone().sub(a).dot(ab); const perp = Math.abs(landC.clone().sub(a).cross(ab).y);
    if (perp < 2.0 && proj > 0 && proj < L) {
      const g0 = proj - 0.95, g1 = proj + 0.95;
      const P = s => a.clone().addScaledVector(ab, s);
      if (g0 > 0) { const q = P(g0); railPanel(a.x, a.z, q.x, q.z, F2); seg(a.x, a.z, q.x, q.z, F2 - 0.3, F2 + 3); }
      if (g1 < L) { const q = P(g1); railPanel(q.x, q.z, b.x, b.z, F2); seg(q.x, q.z, b.x, b.z, F2 - 0.3, F2 + 3); }
    } else { railPanel(a.x, a.z, b.x, b.z, F2); seg(a.x, a.z, b.x, b.z, F2 - 0.3, F2 + 3); }
  }
}

// ---------- stair (sculptural white, curved, glass balustrade) ----------
{
  const { cx, cz, r, w, a0, a1, N } = ST; const rise = F2 / N; const da = (a1 - a0) / N;
  const ri = r - w / 2, ro = r + w / 2;
  const treads = [];
  for (let k = 1; k < N; k++) {
    const aa = a0 + (k - 1) * da, ab = a0 + k * da, h = k * rise;
    const sh = new THREE.Shape();
    const pts = [[ri, aa], [ro, aa], [ro, ab], [ri, ab]].map(([rr, an]) => new THREE.Vector2(cx + rr * Math.cos(an), -(cz + rr * Math.sin(an))));
    sh.setFromPoints(pts);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false }).rotateX(-Math.PI / 2);
    g.translate(0, h - 0.06, 0); treads.push(g);
    // side colliders
    const P = (rr, an) => [cx + rr * Math.cos(an), cz + rr * Math.sin(an)];
    for (const rr of [ri, ro]) { const [x0, z0] = P(rr, aa), [x1, z1] = P(rr, ab); seg(x0, z0, x1, z1, h - 2.0, h + 1.0); }
  }
  const tm = new THREE.Mesh(mergeGeometries(treads.map(g => g.index ? g.toNonIndexed() : g)), M.white); tm.castShadow = tm.receiveShadow = true; scene.add(tm); walkables.push(tm);
  // stringers + underside + balustrade ribbons
  const S = 60, under = [], glassR = [];
  const hAt = t => t * F2 * (N - 1) / N;
  for (let s = 0; s < S; s++) {
    const t0 = s / S, t1 = (s + 1) / S; const an0 = a0 + t0 * (a1 - a0 - da), an1 = a0 + t1 * (a1 - a0 - da);
    const h0 = hAt(t0 * (N - 1) / (N - 1)), h1 = hAt(t1);
    const P = (rr, an, y) => [cx + rr * Math.cos(an), y, cz + rr * Math.sin(an)];
    const quad = (A, B, C, D, arr) => arr.push(...A, ...B, ...C, ...A, ...C, ...D);
    for (const rr of [ri - 0.04, ro + 0.04]) {
      quad(P(rr, an0, h0 - 0.45), P(rr, an1, h1 - 0.45), P(rr, an1, h1 + 0.12), P(rr, an0, h0 + 0.12), under);
      quad(P(rr, an0, h0 + 0.12), P(rr, an1, h1 + 0.12), P(rr, an1, h1 + 1.1), P(rr, an0, h0 + 1.1), glassR);
    }
    quad(P(ri - 0.04, an0, h0 - 0.45), P(ro + 0.04, an0, h0 - 0.45), P(ro + 0.04, an1, h1 - 0.45), P(ri - 0.04, an1, h1 - 0.45), under);
  }
  const ug = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(under, 3)); ug.computeVertexNormals();
  const um = new THREE.Mesh(ug, M.white); um.castShadow = true; um.receiveShadow = true; scene.add(um);
  const gg = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(glassR, 3)); gg.computeVertexNormals();
  const gm = new THREE.Mesh(gg, M.rail); gm.renderOrder = 3; scene.add(gm);
  // landing
  const lw = 1.9, ll = 1.6;
  const lg = new THREE.BoxGeometry(ll, 0.35, lw);
  const land = new THREE.Mesh(lg, M.white); land.position.set(landC.x, F2 - 0.175, landC.z); land.rotation.y = -Math.atan2(tEnd.z, tEnd.x); land.castShadow = land.receiveShadow = true; scene.add(land); walkables.push(land);
  const L0 = V(ST.cx, 0, ST.cz).addScaledVector(dEnd, 1.8);
  const corner = (s, t) => L0.clone().addScaledVector(dEnd, s).addScaledVector(tEnd, t);
  const c1 = corner(0, -0.35), c2 = corner(0, 1.25), c3 = corner(1.9, 1.25);
  seg(c1.x, c1.z, c2.x, c2.z, F2 - 2, F2 + 1); seg(c2.x, c2.z, c3.x, c3.z, F2 - 2, F2 + 1);
  railPanel(c1.x, c1.z, c2.x, c2.z, F2); railPanel(c2.x, c2.z, c3.x, c3.z, F2);
}

// ---------- interior: service rooms, columns ----------
function rooms(x0, x1, z0, z1, y, h, divs) {
  put(new THREE.BoxGeometry(x1 - x0, h, z1 - z0), M.wall, (x0 + x1) / 2, y + h / 2, (z0 + z1) / 2);
  rectCol(x0, z0, x1, z1, y - 0.5, y + 3);
  const xs = [x0, ...divs, x1];
  for (let i = 0; i < xs.length - 1; i++) {
    const mx = (xs[i] + xs[i + 1]) / 2;
    put(new THREE.BoxGeometry(0.95, 2.2, 0.06), M.door, mx, y + 1.1, z1 + 0.03);
    put(new THREE.BoxGeometry(0.04, 0.3, 0.04), M.chrome, mx + 0.35, y + 1.05, z1 + 0.08);
    if (i > 0) put(new THREE.BoxGeometry(0.05, h, 0.05), M.dark, xs[i], y + h / 2, z1 + 0.02);
  }
  put(new THREE.BoxGeometry(x1 - x0 + 0.1, 0.08, z1 - z0 + 0.1), M.dark, (x0 + x1) / 2, y + h, (z0 + z1) / 2);
}
rooms(-0.5, 8.6, -9.2, -5.3, 0, 3.4, [2.6, 5.6]);
rooms(0.4, 7.6, -9.2, -5.7, F2, 3.0, [3.0, 5.2]);
for (const [x, z] of [[-3.5, -2.6], [-3.0, 7.4], [4.6, 7.4], [6.9, -4.4], [8.0, 2.6], [-6.9, -6.4], [-1.4, -4.9]]) {
  put(new THREE.CylinderGeometry(0.13, 0.13, 9.6, 14), M.chrome, x, 4.8, z); circ(x, z, 0.2);
}
// faceted white ceiling (1F) like the board
{
  const pos = [], st = 2.5, hgt = {};
  const H = (i, j) => { const k = i + ',' + j; if (!(k in hgt)) hgt[k] = F2 - 0.4 - rnd() * 0.45; return hgt[k]; };
  for (let i = -5; i < 5; i++) for (let j = -5; j < 5; j++) {
    const x0 = i * st, z0 = j * st, x1 = x0 + st, z1 = z0 + st;
    const qs = [[x0, z0, H(i, j)], [x1, z0, H(i + 1, j)], [x1, z1, H(i + 1, j + 1)], [x0, z1, H(i, j + 1)]];
    for (const tr of (i + j) % 2 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]]) {
      const cx = tr.reduce((a, k) => a + qs[k][0], 0) / 3, cz = tr.reduce((a, k) => a + qs[k][1], 0) / 3;
      if (pointInPoly(cx, cz, VOID) || !pointInPoly(cx, cz, SLAB)) continue;
      for (const k of tr) pos.push(qs[k][0], qs[k][2], qs[k][1]);
    }
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, M.facet); m.receiveShadow = true; scene.add(m);
}
// ceiling downlights 1F (under slab) + 2F floor lamps later
for (let x = -8; x <= 8; x += 3.2) for (let z = -8; z <= 8; z += 3.2) {
  const inVoid = pointInPoly(x, z, VOID); if (inVoid) continue;
  put(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 12), M.lamp, x, F2 - 0.88, z);
}
function pointInPoly(x, z, poly) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if (((a.z > z) !== (b.z > z)) && (x < (b.x - a.x) * (z - a.z) / (b.z - a.z) + a.x)) c = !c; } return c; }

// ---------- bar ----------
{
  const outline = [[-8.6, -1.1], [-6.2, -0.5], [-4.5, 6.0], [-5.5, 6.7], [-7.0, 1.0], [-8.7, 0.25]];
  const sh = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, -z)));
  const body = new THREE.ExtrudeGeometry(sh, { depth: 1.0, bevelEnabled: false }).rotateX(-Math.PI / 2);
  const uv = body.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2, uv.getY(i) / 2);
  put(body, M.terrazzo, 0, 0.03, 0);
  const top = new THREE.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.02, bevelSegments: 1 }).rotateX(-Math.PI / 2);
  put(top, M.terrazzo, 0, 1.03, 0);
  { const gs = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.0, bevelSegments: 1 }).rotateX(-Math.PI / 2); put(gs, M.glow, 0, 0.98, 0); put(gs, M.glow, 0, 0.04, 0); }
  for (let i = 0; i < outline.length; i++) { const [ax, az] = outline[i], [bx, bz] = outline[(i + 1) % outline.length]; seg(ax, az, bx, bz, -0.5, 2.5); }
  // espresso machines on the counter
  for (const [x, z, ry] of [[-7.4, -0.55, -0.25], [-6.6, -0.35, -0.25]]) {
    put(new THREE.BoxGeometry(0.75, 0.42, 0.5), M.chrome, x, 1.32, z, ry);
    put(new THREE.BoxGeometry(0.7, 0.06, 0.45), M.dark, x, 1.56, z, ry);
    for (const o of [-0.2, 0.2]) put(new THREE.CylinderGeometry(0.04, 0.04, 0.12, 8), M.dark, x + o, 1.16, z + 0.3, 0);
  }
  put(new THREE.CylinderGeometry(0.14, 0.12, 0.45, 12), M.dark, -6.0, 1.32, 1.8); // grinder
  for (let i = 0; i < 4; i++) put(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 10), M.terrazzo, -5.6 + i * 0.15, 1.15, 3.2 + i * 0.6);
  // back counter + shelves along left glass
  put(new THREE.BoxGeometry(0.7, 0.95, 6.5), M.terrazzo, -9.15, 0.5, 2.0); rectCol(-9.5, -1.3, -8.8, 5.3);
  for (const y of [1.6, 2.1]) put(new THREE.BoxGeometry(0.35, 0.04, 4.2), M.wood, -9.25, y, 2.0);
  // pendant globes over bar
  for (let i = 0; i < 4; i++) { const x = -7.3 + i * 0.55, z = 0.3 + i * 1.6; put(new THREE.CylinderGeometry(0.006, 0.006, 2.2, 4), M.dark, x, 3.35, z); put(new THREE.SphereGeometry(0.17, 16, 12), M.lamp, x, 2.2, z); }
}

// ---------- furniture ----------
function table(x, z, r = 0.4, y = 0) {
  put(new THREE.CylinderGeometry(r, r, 0.04, 24), M.wood, x, y + 0.75, z);
  put(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 8), M.chrome, x, y + 0.37, z);
  put(new THREE.CylinderGeometry(0.22, 0.24, 0.03, 16), M.chrome, x, y + 0.02, z);
  circ(x, z, r * 0.6, y - 0.5, y + 2);
}
const backG = new THREE.CylinderGeometry(0.26, 0.26, 0.36, 16, 1, true, Math.PI * 0.55, Math.PI * 0.9);
function chair(x, z, face, y = 0) { // face = angle chair looks toward
  const ry = face;
  put(new THREE.CylinderGeometry(0.25, 0.23, 0.12, 16), M.fabric, x, y + 0.45, z);
  put(backG, M.fabric, x, y + 0.68, z, ry);
  for (const [dx, dz] of [[0.15, 0.15], [-0.15, 0.15], [0.15, -0.15], [-0.15, -0.15]]) put(new THREE.CylinderGeometry(0.012, 0.012, 0.4, 5), M.dark, x + dx, y + 0.2, z + dz);
  circ(x, z, 0.24, y - 0.5, y + 2);
}
function tableSet(x, z, nCh = 4, y = 0, rot = 0) {
  table(x, z, 0.42, y);
  for (let i = 0; i < nCh; i++) { const a = rot + i * Math.PI * 2 / nCh; const cx = x + Math.cos(a) * 0.72, cz = z + Math.sin(a) * 0.72; chair(cx, cz, Math.atan2(x - cx, z - cz) * 1 + Math.PI, y); }
}
function armchair(x, z, ry, y = 0, mat = M.fabric) {
  const g = (w, h, d, ox, oy, oz) => { const b = new THREE.BoxGeometry(w, h, d); b.translate(ox, oy, oz); put(b, mat, x, y, z, ry); };
  g(0.85, 0.42, 0.8, 0, 0.21, 0); g(0.85, 0.45, 0.16, 0, 0.62, -0.32); g(0.14, 0.24, 0.8, 0.36, 0.52, 0); g(0.14, 0.24, 0.8, -0.36, 0.52, 0);
  circ(x, z, 0.45, y - 0.5, y + 2);
}
function sofa(x, z, ry, y = 0, len = 2.0) {
  const g = (w, h, d, ox, oy, oz, m = M.fabric2) => { const b = new THREE.BoxGeometry(w, h, d); b.translate(ox, oy, oz); put(b, m, x, y, z, ry); };
  g(len, 0.42, 0.85, 0, 0.21, 0); g(len, 0.45, 0.18, 0, 0.62, -0.34); g(0.16, 0.25, 0.85, len / 2 - 0.08, 0.52, 0); g(0.16, 0.25, 0.85, -len / 2 + 0.08, 0.52, 0);
  const c = Math.cos(ry), s = Math.sin(ry);
  for (const o of [-len / 3, 0, len / 3]) circ(x + c * o, z - s * o, 0.42, y - 0.5, y + 2);
}
function floorLamp(x, z, y = 0) {
  put(new THREE.CylinderGeometry(0.14, 0.16, 0.03, 12), M.dark, x, y + 0.02, z);
  put(new THREE.CylinderGeometry(0.012, 0.012, 1.5, 6), M.dark, x, y + 0.77, z);
  put(new THREE.CylinderGeometry(0.17, 0.22, 0.28, 18, 1, true), M.shade, x, y + 1.6, z);
  circ(x, z, 0.18, y - 0.5, y + 2);
}
function plant(x, z, y = 0, big = 1) {
  put(new THREE.CylinderGeometry(0.22 * big, 0.17 * big, 0.45 * big, 14), M.pot, x, y + 0.225 * big, z);
  for (let i = 0; i < 5; i++) { const a = rnd() * 6.28, rr = rnd() * 0.18 * big; put(new THREE.IcosahedronGeometry((0.22 + rnd() * 0.12) * big, 0), i % 2 ? M.leaf : M.leaf2, x + Math.cos(a) * rr, y + (0.6 + rnd() * 0.9) * big, z + Math.sin(a) * rr, rnd() * 3); }
  put(new THREE.CylinderGeometry(0.02, 0.025, 0.9 * big, 5), M.trunk, x, y + 0.7 * big, z);
  circ(x, z, 0.25 * big, y - 0.5, y + 2);
}
function rectTable(x, z, y = 0) {
  put(new THREE.BoxGeometry(0.75, 0.04, 0.75), M.wood, x, y + 0.75, z);
  put(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 8), M.chrome, x, y + 0.37, z);
  put(new THREE.BoxGeometry(0.45, 0.02, 0.45), M.chrome, x, y + 0.01, z);
  chair(x - 0.7, z, -Math.PI / 2, y); chair(x + 0.7, z, Math.PI / 2, y); circ(x, z, 0.4, y - 0.5, y + 2);
}
// 1F (PLAN 1F)
for (const [x, z] of [[-7.2, -7.2], [-4.3, -7.4], [-7.4, -4.2], [-4.6, -4.6]]) tableSet(x, z, 3, 0, rnd() * 3);
for (const z of [-2.6, -0.6, 1.4, 3.6]) rectTable(8.2, z);
for (const [x, z] of [[1.4, 7.4], [3.5, 8.3], [6.3, 8.2], [-7.0, 8.2]]) tableSet(x, z, 3, 0, 0.5);
for (const [x, z] of [[-1.6, 3.2]]) tableSet(x, z, 2, 0, 0);
armchair(5.7, 5.0, 2.4); armchair(7.4, 6.1, -2.6);
tableSet(-3.0, 0.9, 2, 0, 1.2); tableSet(3.4, -4.1, 2, 0, 0); tableSet(-3.4, -6.0, 3, 0, 0.4);
for (const [x, z] of [[-9.0, -8.8], [9.0, -4.2], [9.0, 5.6], [8.8, 9.0], [0.6, 8.9], [-4.4, 9.2], [-9.2, 6.4], [-9.0, -5.8], [-2.2, -9.0], [5.6, 4.0], [-2.0, 8.7]]) plant(x, z, 0, 1.15);
// 2F (PLAN 2F)
for (const [x, z] of [[-7.4, -7.6], [-4.4, -7.8], [-1.8, -7.8]]) tableSet(x, z, 2, F2, 0);
for (const z of [-3.0, -0.6, 1.8, 4.2]) { rectTable(8.3, z, F2); }
for (const [x, z] of [[-8.0, -3.6], [-7.8, -0.4], [-7.6, 3.0]]) { table(x, z, 0.36, F2); armchair(x - 0.1, z - 0.9, 0.2, F2); armchair(x + 0.05, z + 0.9, Math.PI - 0.2, F2); floorLamp(x - 1.1, z + 0.3, F2); }
sofa(-0.6, 8.6, Math.PI, F2, 2.2); table(-0.6, 7.6, 0.4, F2); armchair(-2.6, 7.4, Math.PI - 1.2, F2); armchair(1.4, 7.4, Math.PI + 1.2, F2); floorLamp(1.2, 9.0, F2); floorLamp(-2.6, 8.9, F2);
tableSet(4.7, 5.0, 2, F2, 0.8); table(-6.0, 7.0, 0.36, F2); armchair(-6.9, 6.6, 1.9, F2); armchair(-5.1, 6.4, -1.9, F2); plant(-3.6, 5.2, F2, 1.0); plant(6.6, 1.6, F2, 1.0); floorLamp(-8.4, 7.6, F2);
sofa(4.4, 8.6, Math.PI, F2, 2.0); table(4.4, 7.6, 0.38, F2); armchair(6.2, 7.0, Math.PI + 1.0, F2); floorLamp(6.4, 8.8, F2);
for (const [x, z] of [[-9.0, -9.0], [9.0, -5.0], [9.2, 6.2], [8.6, 9.0], [-9.2, 5.6], [-9.0, 8.8], [-5.0, 9.4], [2.6, 9.4], [-1.2, -9.3], [-9.3, -5.6]]) plant(x, z, F2, 1.1);
flush();

// interior warm lights
const ilights = MOBILE ? [[-6, 2.8, 2], [3, 2.8, 6], [-3, F2 + 2.4, 6], [-6, F2 + 2.4, -2]] : [[-6.5, 2.8, 2.5], [-5, 2.8, -6], [3, 2.8, 7], [7.5, 2.8, -1], [-6, F2 + 2.6, -1], [2, F2 + 2.6, 7.5], [7.5, F2 + 2.6, 0], [-3, F2 + 2.6, -7]];
for (const [x, y, z] of ilights) { const l = new THREE.PointLight(0xffd3a1, MOBILE ? 50 : 34, 15, 1.3); l.position.set(x, y, z); scene.add(l); }

// ---------- FLOW CAFE sign ----------
{
  const tex = canvasTex(1024, 192, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#fff6e6'; g.shadowColor = '#ffcf8a'; g.shadowBlur = 18;
    g.font = '500 112px "Helvetica Neue",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.letterSpacing = '18px'; g.fillText('FLOW CAFE', w / 2, h / 2 + 4);
  });
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping; tex.repeat.set(1, 1);
  let zs = 0; for (let i = 0; i < SLAB.length; i++) { const p = SLAB[i], q = SLAB[(i + 1) % SLAB.length]; if ((p.x + 1.7) * (q.x + 1.7) <= 0 && p.z > 5) { zs = p.z + (q.z - p.z) * (-1.7 - p.x) / (q.x - p.x || 1e-6); } }
  const ang = 0;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 0.95), new THREE.MeshStandardMaterial({ color: 0x1d1f23, roughness: 0.35, metalness: 0.6 }));
  const sgn = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 0.88), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false }));
  const pos = V(-1.7, F2 - 1.05, zs - 0.25);
  const zf = G[1].z + (G[2].z - G[1].z) * ((-1.7 - G[1].x) / (G[2].x - G[1].x));
  for (const m of [back, sgn]) { m.position.copy(pos); m.rotation.y = ang; scene.add(m); }
  sgn.position.z += 0.02;
  // door frame
  put(new THREE.BoxGeometry(3.0, 0.12, 0.12), M.steel, -1.7, 2.6, zf);
  for (const x of [-3.2, -1.7, -0.2]) put(new THREE.BoxGeometry(0.1, 2.6, 0.1), M.steel, x, 1.3, zf);
  flush();
}

// ---------- plaza, pool, trees, bollards ----------
{
  const grass = new THREE.Mesh(new THREE.CircleGeometry(600, 48).rotateX(-Math.PI / 2), M.grass); grass.position.y = -0.02; grass.receiveShadow = true; scene.add(grass); walkables.push(grass);
  const pg = new THREE.PlaneGeometry(64, 56).rotateX(-Math.PI / 2); const uv = pg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 64 / 6, uv.getY(i) * 56 / 6);
  const plaza = new THREE.Mesh(pg, M.paving); plaza.position.set(2, 0, 4); plaza.receiveShadow = true; scene.add(plaza); walkables.push(plaza);
  // reflecting pool along the front (right of entrance, like the board)
  const px0 = 0.6, px1 = 30, pz0 = 12.4, pz1 = 21;
  const w = px1 - px0, d = pz1 - pz0;
  const refl = new Reflector(new THREE.PlaneGeometry(w, d), { textureWidth: MOBILE ? 512 : 1024, textureHeight: MOBILE ? 512 : 1024, color: 0x6f7f86, clipBias: 0.003 });
  refl.rotation.x = -Math.PI / 2; refl.position.set((px0 + px1) / 2, 0.06, (pz0 + pz1) / 2); scene.add(refl);
  const curb = (x, z, sx, sz) => put(new THREE.BoxGeometry(sx, 0.22, sz), M.stone, x, 0.11, z);
  curb((px0 + px1) / 2, pz0 - 0.15, w + 0.6, 0.3); curb((px0 + px1) / 2, pz1 + 0.15, w + 0.6, 0.3); curb(px0 - 0.15, (pz0 + pz1) / 2, 0.3, d); curb(px1 + 0.15, (pz0 + pz1) / 2, 0.3, d);
  rectCol(px0 - 0.3, pz0 - 0.3, px1 + 0.3, pz1 + 0.3, -1, 1);
  // bollards
  const bol = (x, z) => { put(new THREE.CylinderGeometry(0.08, 0.1, 0.75, 10), M.dark, x, 0.375, z); put(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 10), M.lamp, x, 0.7, z); circ(x, z, 0.12); };
  for (let x = 2; x <= 26; x += 4) bol(x, pz0 - 0.7);
  for (let z = 13; z <= 33; z += 4) { bol(-6.5, z); bol(-0.3, z + 1); }
  for (let x = -26; x <= -12; x += 4) bol(x, 13);
  // trees (stylised: trunk + clustered canopy)
  const card = new THREE.PlaneGeometry(1, 1);
  const tree = (x, z, s) => {
    const H = 3.6 * s;
    put(new THREE.CylinderGeometry(0.1 * s, 0.2 * s, H, 7), M.trunk, x, H / 2, z);
    for (let i = 0; i < 4; i++) { const a = rnd() * 6.28; const br = new THREE.CylinderGeometry(0.03 * s, 0.07 * s, 1.6 * s, 5).rotateZ(0.6).translate(0.45 * s, 0.4 * s, 0); put(br, M.trunk, x, H * 0.85, z, a); }
    const R0 = 2.4 * s;
    for (let i = 0; i < 26; i++) {
      const u = rnd() * 6.28, v = Math.acos(2 * rnd() - 1), rr = R0 * (0.35 + 0.65 * Math.cbrt(rnd()));
      const px = x + Math.sin(v) * Math.cos(u) * rr, py = H + 1.2 * s + Math.cos(v) * rr * 0.75, pz = z + Math.sin(v) * Math.sin(u) * rr;
      const g = card.clone().rotateX((rnd() - 0.5) * 2.4).rotateZ((rnd() - 0.5) * 1.2); const sc = (1.6 + rnd() * 1.2) * s;
      put(g, M.foliage, px, py, pz, rnd() * 6.28, sc, sc, sc);
    }
    circ(x, z, 0.3 * s);
  };
  const tpos = [[-17, 6, 1.4], [-19, -4, 1.6], [-16, -14, 1.5], [-6, -19, 1.7], [6, -18, 1.6], [16, -15, 1.5], [22, -10, 1.7], [21, 11, 1.4], [-24, 12, 1.3], [24, 22, 1.2], [-13, -22, 1.3], [12, -24, 1.4], [-28, -8, 1.6], [28, -10, 1.5], [-22, 22, 1.2], [30, 6, 1.4], [-30, 4, 1.5], [0, -26, 1.6], [-34, 18, 1.3], [33, 18, 1.2]];
  for (const [x, z, s] of tpos) tree(x, z, s);
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = 45 + rnd() * 60; tree(Math.cos(a) * r, Math.sin(a) * r, 1.5 + rnd()); }
  // low hedges / planters near facade
  for (const [x, z, sx] of [[-14, 10, 5], [-14, -2, 5], [14, -2, 5]]) put(new THREE.BoxGeometry(sx, 0.6, 1.0), M.leaf, x, 0.3, z);
  flush();
}

// ---------- soft golden-hour clouds ----------
{
  const ct = canvasTex(256, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 28; i++) { const x = w * (0.15 + rnd() * 0.7), y = h * (0.45 + (rnd() - 0.5) * 0.4), r = 18 + rnd() * 30; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  });
  ct.wrapS = ct.wrapT = THREE.ClampToEdgeWrapping;
  for (let i = 0; i < 16; i++) {
    const a = rnd() * 6.28, d = 700 + rnd() * 400;
    const mat = new THREE.SpriteMaterial({ map: ct, color: new THREE.Color().setHSL(0.07 + rnd() * 0.04, 0.55, 0.82 + rnd() * 0.1), transparent: true, depthWrite: false, fog: false, opacity: 0.85 });
    const sp = new THREE.Sprite(mat); sp.position.set(Math.cos(a) * d, 120 + rnd() * 220, Math.sin(a) * d); const sc = 380 + rnd() * 380; sp.scale.set(sc, sc * 0.4, 1); scene.add(sp);
  }
}

// ---------- player / controls ----------
const player = { x: -4, y: 0, z: 26, yaw: 0, pitch: 0, vy: 0 };
const EYE = 1.62, R = 0.3;
const SPOTS = { ext: [-4, 0, 26, -0.08, 0.05], f1: [-1.7, 0, 8.0, 0.25, 0], f2: [-6.2, F2, -1.6, -1.3, -0.05] };
function go(k) { const s = SPOTS[k]; Object.assign(player, { x: s[0], y: s[1], z: s[2], yaw: s[3], pitch: s[4], vy: 0 }); }
go('ext');
document.querySelectorAll('#btns button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); go(b.dataset.go); }));
const keys = {};
addEventListener('keydown', e => { keys[e.code] = true; });
addEventListener('keyup', e => { keys[e.code] = false; });
const startEl = document.getElementById('start');
document.getElementById('go').addEventListener('click', e => { e.stopPropagation(); startEl.style.display = 'none'; if (!MOBILE) renderer.domElement.requestPointerLock?.(); else document.getElementById('joy').style.display = 'block'; });
renderer.domElement.addEventListener('click', () => { if (!MOBILE && document.pointerLockElement !== renderer.domElement) renderer.domElement.requestPointerLock?.(); });
addEventListener('mousemove', e => { if (document.pointerLockElement === renderer.domElement) { player.yaw -= e.movementX * 0.0022; player.pitch = THREE.MathUtils.clamp(player.pitch - e.movementY * 0.0022, -1.4, 1.4); } });
// touch: joystick (left) + look (right)
const joy = document.getElementById('joy'), knob = document.getElementById('knob');
let joyId = null, lookId = null, jx = 0, jz = 0, lx = 0, ly = 0;
addEventListener('touchstart', e => {
  for (const t of e.changedTouches) {
    if (t.target.closest && (t.target.closest('#btns') || t.target.closest('#start'))) continue;
    if (t.clientX < innerWidth * 0.45 && joyId === null) { joyId = t.identifier; const r = joy.getBoundingClientRect(); joy.dataset.cx = r.left + r.width / 2; joy.dataset.cy = r.top + r.height / 2; moveJoy(t); }
    else if (lookId === null) { lookId = t.identifier; lx = t.clientX; ly = t.clientY; }
  }
}, { passive: true });
function moveJoy(t) { let dx = t.clientX - joy.dataset.cx, dy = t.clientY - joy.dataset.cy; const m = Math.hypot(dx, dy), mx = 50; if (m > mx) { dx *= mx / m; dy *= mx / m; } jx = dx / mx; jz = dy / mx; knob.style.transform = `translate(${dx}px,${dy}px)`; }
addEventListener('touchmove', e => { for (const t of e.changedTouches) { if (t.identifier === joyId) moveJoy(t); if (t.identifier === lookId) { player.yaw -= (t.clientX - lx) * 0.005; player.pitch = THREE.MathUtils.clamp(player.pitch - (t.clientY - ly) * 0.005, -1.3, 1.3); lx = t.clientX; ly = t.clientY; } } }, { passive: true });
addEventListener('touchend', e => { for (const t of e.changedTouches) { if (t.identifier === joyId) { joyId = null; jx = jz = 0; knob.style.transform = ''; } if (t.identifier === lookId) lookId = null; } });
addEventListener('touchcancel', () => { joyId = lookId = null; jx = jz = 0; knob.style.transform = ''; });

const ray = new THREE.Raycaster(); const down = V(0, -1, 0);
function groundAt(x, y, z) { ray.set(V(x, y + 0.45, z), down); ray.far = 40; const h = ray.intersectObjects(walkables, false)[0]; return h ? h.point.y : -1; }
function collide(p) {
  for (let it = 0; it < 3; it++) {
    for (const s of segs) {
      if (p.y < s.y0 || p.y >= s.y1) continue;
      const dx = s.bx - s.ax, dz = s.bz - s.az; const L2 = dx * dx + dz * dz || 1e-9;
      let u = ((p.x - s.ax) * dx + (p.z - s.az) * dz) / L2; u = Math.max(0, Math.min(1, u));
      const cx = s.ax + dx * u, cz = s.az + dz * u; const ex = p.x - cx, ez = p.z - cz; const d = Math.hypot(ex, ez);
      if (d < R && d > 1e-6) { p.x = cx + ex / d * R; p.z = cz + ez / d * R; }
    }
    for (const c of circles) {
      if (p.y < c.y0 || p.y >= c.y1) continue;
      const ex = p.x - c.x, ez = p.z - c.z, d = Math.hypot(ex, ez), m = c.r + R;
      if (d < m && d > 1e-6) { p.x = c.x + ex / d * m; p.z = c.z + ez / d * m; }
    }
  }
}
window.__game = { player, go, segs, circles };

// ---------- loop ----------
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
const clock = new THREE.Clock();
let frames = 0;
function applyShotCam() {
  const c = (Q.get('cam') || '').split(',').map(Number), l = (Q.get('look') || '').split(',').map(Number);
  if (c.length === 3) { camera.position.set(...c); if (l.length === 3) camera.lookAt(...l); if (Q.get('fov')) { camera.fov = +Q.get('fov'); camera.updateProjectionMatrix(); } return true; }
  return false;
}
function update(dt) {
    let fx = 0, fz = 0;
    if (keys.KeyW || keys.ArrowUp) fz -= 1; if (keys.KeyS || keys.ArrowDown) fz += 1;
    if (keys.KeyA || keys.ArrowLeft) fx -= 1; if (keys.KeyD || keys.ArrowRight) fx += 1;
    fx += jx; fz += jz;
    const m = Math.hypot(fx, fz); if (m > 1) { fx /= m; fz /= m; }
    const sp = (keys.ShiftLeft || keys.ShiftRight || Math.hypot(jx, jz) > 0.95) ? 4.6 : 2.3;
    const s = Math.sin(player.yaw), c = Math.cos(player.yaw);
    const steps = 3;
    for (let k = 0; k < steps; k++) {
      player.x += (fx * c + fz * s) * sp * dt / steps; player.z += (-fx * s + fz * c) * sp * dt / steps;
      collide(player);
    }
    player.vy -= 9.8 * dt; player.y += player.vy * dt;
    const gy = groundAt(player.x, player.y - player.vy * dt, player.z);
    if (player.y <= gy) { player.y = gy; player.vy = 0; }
    if (player.y < -5) go('ext');
    camera.position.set(player.x, player.y + EYE, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0);
  }

window.__game.update = update; window.__game.keys = keys;
function tick() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!(SHOT && applyShotCam())) update(dt);
  renderer.render(scene, camera);
  if (++frames === 3) { document.getElementById('loading').style.display = 'none'; window.__ready = true; }
  requestAnimationFrame(tick);
}
tick();
