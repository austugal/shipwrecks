// Things that move on the map: galleons on the trade routes, and the monsters of the old charts.
import * as THREE from 'three';
import { G, ll2v } from './globe.js';
import { LEGENDS } from './data-lore.js';

const D2R = Math.PI / 180;
export const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0.05, flatShading: true }, o));

function sailTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = kind === 'pirate' ? '#15151a' : kind === 'ghost' ? '#9ff5d0' : '#f1e4c2'; x.fillRect(0, 0, 128, 128);
  x.strokeStyle = 'rgba(0,0,0,0.12)'; for (let i = 16; i < 128; i += 16) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 128); x.stroke(); }
  if (kind === 'cross') { x.fillStyle = '#b3171d'; x.fillRect(54, 22, 20, 84); x.fillRect(22, 54, 84, 20); [[64, 22], [64, 106], [22, 64], [106, 64]].forEach(p => { x.beginPath(); x.arc(p[0], p[1], 15, 0, 7); x.fill(); }); x.fillStyle = '#f1e4c2'; x.fillRect(60, 34, 8, 60); x.fillRect(34, 60, 60, 8); }
  if (kind === 'burgundy') { x.strokeStyle = '#b3171d'; x.lineWidth = 12; x.beginPath(); x.moveTo(20, 20); x.lineTo(108, 108); x.moveTo(108, 20); x.lineTo(20, 108); x.stroke(); }
  if (kind === 'pirate') { x.fillStyle = '#e9e9e9'; x.beginPath(); x.arc(64, 54, 22, 0, 7); x.fill(); x.fillRect(52, 66, 24, 16); x.fillStyle = '#15151a'; x.beginPath(); x.arc(55, 52, 6, 0, 7); x.arc(73, 52, 6, 0, 7); x.fill(); x.strokeStyle = '#e9e9e9'; x.lineWidth = 7; x.beginPath(); x.moveTo(30, 92); x.lineTo(98, 112); x.moveTo(98, 92); x.lineTo(30, 112); x.stroke(); }
  if (kind === 'junk') { x.fillStyle = '#a3382a'; x.fillRect(0, 0, 128, 128); x.strokeStyle = '#4a120c'; x.lineWidth = 4; for (let i = 14; i < 128; i += 22) { x.beginPath(); x.moveTo(0, i); x.lineTo(128, i); x.stroke(); } }
  if (kind === 'voc') { x.fillStyle = '#e87a1c'; x.fillRect(0, 0, 128, 40); x.fillStyle = '#1f4fa0'; x.fillRect(0, 88, 128, 40); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeGalleon(kind = 'cross') {
  const g = new THREE.Group(), ghost = kind === 'ghost';
  const wood = ghost ? new THREE.MeshBasicMaterial({ color: 0x66ffc2, transparent: true, opacity: 0.45, depthWrite: false }) : std(kind === 'pirate' ? 0x2a2019 : kind === 'junk' ? 0x4a2a1a : 0x6b4424);
  const dark = ghost ? wood : std(0x3a2414), gold = ghost ? wood : std(0xd9a938, { metalness: 0.6, roughness: 0.35 });
  const hg = new THREE.BoxGeometry(2.4, 0.5, 0.74, 12, 2, 2), p = hg.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / 1.2; let y = p.getY(i), z = p.getZ(i);
    z *= x > 0 ? 1 - Math.pow(x, 2.2) * 0.94 : 1 - Math.pow(-x, 3) * 0.3;
    if (y < 0) z *= 0.5;
    y += x * x * (y > 0 ? 0.3 : 0.1);
    p.setXYZ(i, p.getX(i), y, z);
  }
  hg.computeVertexNormals(); g.add(new THREE.Mesh(hg, wood));
  const band = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.06, 0.78), gold); band.position.y = 0.2; g.add(band);
  const stern = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.62), dark); stern.position.set(-0.92, 0.62, 0); g.add(stern);
  const fore = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, 0.42), dark); fore.position.set(0.72, 0.5, 0); g.add(fore);
  const sprit = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.9, 6), dark); sprit.rotation.z = -1.15; sprit.position.set(1.45, 0.62, 0); g.add(sprit);
  const sailMat = ghost ? new THREE.MeshBasicMaterial({ color: 0x9fffd8, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false })
    : new THREE.MeshStandardMaterial({ map: sailTex(kind), side: THREE.DoubleSide, roughness: 0.9 });
  const plain = ghost ? sailMat : new THREE.MeshStandardMaterial({ map: sailTex(kind === 'pirate' ? 'pirate0' : 'plain'), color: kind === 'pirate' ? 0x222226 : 0xffffff, side: THREE.DoubleSide, roughness: 0.9 });
  [[-0.5, 1.5, 0.8], [0.12, 1.95, 1.0], [0.78, 1.35, 0.72]].forEach((m, k) => {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, m[1], 6), dark); mast.position.set(m[0], 0.25 + m[1] / 2, 0); g.add(mast);
    [[0.62, 0.42, 1], [0.3, 0.82, 0.62]].forEach((s, j) => {
      const w = m[2] * s[2] * 1.15, h = m[1] * s[0] * 0.62, sg = new THREE.PlaneGeometry(w, h, 6, 4), sp = sg.attributes.position;
      for (let i = 0; i < sp.count; i++) sp.setZ(i, 0.2 * Math.cos(sp.getX(i) / w * Math.PI) * (0.5 + 0.5 * Math.cos(sp.getY(i) / h * Math.PI)));
      sg.computeVertexNormals();
      const sail = new THREE.Mesh(sg, k === 1 && j === 0 ? sailMat : plain); sail.rotation.y = Math.PI / 2; sail.position.set(m[0] + 0.03, 0.25 + m[1] * s[1], 0); g.add(sail);
    });
  });
  if (!ghost) { const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.16), new THREE.MeshBasicMaterial({ color: kind === 'pirate' ? 0x111111 : kind === 'voc' ? 0xe87a1c : 0xc8102e, side: THREE.DoubleSide })); flag.position.set(-0.03, 2.28, 0); g.add(flag); }
  return g;
}

function arc(a, b, out) {
  const th = Math.acos(THREE.MathUtils.clamp(a.dot(b), -1, 1)), n = Math.max(2, Math.ceil(th / (1.2 * D2R)));
  for (let i = 0; i < n; i++) { const t = i / n; out.push(a.clone().multiplyScalar(Math.sin((1 - t) * th)).addScaledVector(b, Math.sin(t * th)).divideScalar(Math.sin(th))); }
}
const ROUTES = [
  { kind: 'cross', pts: [[38.7, -9.1], [28, -17], [14, -25], [-8, -30], [-30, -18], [-37, 8], [-36, 22], [-26, 37], [-14, 42], [2, 52], [15.4, 73.6]] },
  { kind: 'burgundy', pts: [[14.5, 120.6], [20, 127], [34, 150], [40, -175], [39, -140], [30, -122], [17, -101.5]] },
  { kind: 'burgundy', pts: [[19.4, -95.5], [24, -90], [23.6, -82.6], [26, -79.5], [32, -72], [38, -45], [38.6, -29], [36.4, -7]] },
  { kind: 'voc', pts: [[53.3, 4.2], [48, -8], [30, -20], [5, -26], [-25, -28], [-37, -5], [-35.5, 18], [-41, 50], [-40, 90], [-28, 106], [-7, 105.5]] },
  { kind: 'cross', pts: [[38.5, -9.6], [20, -22], [2, -29], [-12.5, -37.5]] },
  { kind: 'pirate', pts: [[-17, 50.5], [-13, 51], [-11, 46], [-14, 43.5], [-20, 42.5], [-25, 45], [-26, 49], [-20, 51]] },
  { kind: 'pirate', pts: [[36.5, 4], [37.5, 8], [35.5, 14], [33.5, 16], [34, 20], [36, 17], [38, 10], [37, 3]] },
  { kind: 'junk', pts: [[21.5, 114], [19, 113], [17, 110.5], [14, 111], [12, 113.5], [15, 117], [19, 118], [21.5, 116]] },
  { kind: 'junk', pts: [[24, 119], [27, 122], [31, 124], [33, 128], [30, 127], [26, 122.5]] },
  { kind: 'pirate', pts: [[25.3, -77], [22.5, -75], [20.4, -73.6], [18.5, -75.5], [17.6, -77], [19.5, -80], [22, -84.5], [25, -80.5], [26.5, -77.5]] }
];
function addRoutes() {
  const m = new THREE.Matrix4(), f = new THREE.Vector3(), r = new THREE.Vector3(), sc = new THREE.Vector3(0.026, 0.026, 0.026);
  const lineMat = new THREE.LineDashedMaterial({ color: 0xffdf8a, dashSize: 0.012, gapSize: 0.012, transparent: true, opacity: 0, depthWrite: false });
  ROUTES.forEach((R, ri) => {
    const path = []; const v = R.pts.map(p => ll2v(p[0], p[1]));
    for (let i = 0; i < v.length - 1; i++) arc(v[i], v[i + 1], path); path.push(v[v.length - 1]);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(path.map(p => p.clone().multiplyScalar(1.004))), lineMat); line.computeLineDistances(); G.scene.add(line);
    const ship = makeGalleon(R.kind); ship.matrixAutoUpdate = false; ship.visible = false; G.scene.add(ship);
    let u = Math.random() * (path.length - 2), dir = 1;
    G.tick.push((dt, t) => {
      ship.visible = G.reveal > 0.85; lineMat.opacity = 0.42 * THREE.MathUtils.smoothstep(G.reveal, 0.6, 1);
      u += dir * dt * 0.9; if (u >= path.length - 1.01) { u = path.length - 1.01; dir = -1; } if (u <= 0) { u = 0; dir = 1; }
      const i = Math.floor(u), a = path[i], b = path[i + 1], pos = a.clone().lerp(b, u - i).normalize();
      f.subVectors(b, a).multiplyScalar(dir).normalize(); f.addScaledVector(pos, -f.dot(pos)).normalize(); r.crossVectors(f, pos);
      const roll = Math.sin(t * 1.3 + ri) * 0.07; const up = pos.clone().addScaledVector(r, roll).normalize(); r.crossVectors(f, up);
      m.makeBasis(f, up, r).scale(sc).setPosition(pos.multiplyScalar(1.003 + Math.sin(t * 1.7 + ri * 2) * 0.0006)); ship.matrix.copy(m);
    });
  });
}

// A limb made of nested joints. Rotating each joint a little makes the whole thing writhe.
export function limb(n, len, r0, r1, mat) {
  const root = new THREE.Group(), joints = []; let parent = root;
  for (let i = 0; i < n; i++) {
    const a = r0 + (r1 - r0) * (i / n), b = r0 + (r1 - r0) * ((i + 1) / n), j = new THREE.Group();
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(b, a, len, 7), mat); seg.position.y = len / 2; j.add(seg);
    j.position.y = i ? len : 0; parent.add(j); parent = j; joints.push(j);
  }
  root.userData.joints = joints; root.userData.tip = parent; return root;
}
export function creature(kind, col) {
  const g = new THREE.Group(); let anim = () => {};
  if (kind === 'kraken') {
    const mat = std(0xb23a2e), arms = [];
    for (let i = 0; i < 7; i++) { const a = limb(6, 0.3, 0.11, 0.02, mat), th = i / 7 * 6.283; a.position.set(Math.cos(th) * 0.45, -0.1, Math.sin(th) * 0.45); a.rotation.y = -th; arms.push(a); g.add(a); }
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), mat); head.scale.set(1, 0.7, 1); head.position.y = -0.02; g.add(head);
    [-1, 1].forEach(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffe36a })); e.position.set(0.24, 0.12, 0.13 * s); g.add(e); });
    anim = t => arms.forEach((a, k) => a.userData.joints.forEach((j, i) => { j.rotation.z = (i ? 0.22 : -0.5) + Math.sin(t * 1.4 + i * 0.7 + k * 1.3) * 0.3; }));
  } else if (kind === 'serpent') {
    const mat = std(0x2f9a5c), humps = [];
    for (let i = 0; i < 4; i++) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.3 - i * 0.03, 0.09 - i * 0.012, 7, 14, Math.PI), mat); h.position.set(-i * 0.56, 0, 0); humps.push(h); g.add(h); }
    const neck = limb(4, 0.22, 0.09, 0.07, mat); neck.position.set(0.5, -0.1, 0); g.add(neck);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.36, 7), mat); head.rotation.z = -1.9; head.position.set(0.12, 0.2, 0); neck.userData.tip.add(head);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffe36a })); eye.position.set(0.08, 0.26, 0.07); neck.userData.tip.add(eye);
    anim = t => { humps.forEach((h, i) => { h.position.y = -0.08 + Math.sin(t * 2 - i * 1.2) * 0.09; }); neck.userData.joints.forEach((j, i) => { j.rotation.z = -0.12 + Math.sin(t * 1.5 + i) * 0.1; }); };
  } else if (kind === 'mermaid') {
    const mat = std(0x24b3a6, { metalness: 0.4, roughness: 0.4 }), tail = limb(5, 0.2, 0.1, 0.035, mat); g.add(tail);
    [-1, 1].forEach(s => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.34, 5), mat); f.scale.z = 0.3; f.rotation.z = s * 1.0; f.position.set(-s * 0.13, 0.26, 0); tail.userData.tip.add(f); });
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.26), std(0x6f6a62)); rock.position.set(0.5, -0.08, 0.1); g.add(rock);
    anim = t => { const k = (Math.sin(t * 0.9) + 1) / 2; tail.position.y = -0.75 + k * 0.7; tail.userData.joints.forEach((j, i) => { j.rotation.z = Math.sin(t * 2.4 + i * 0.8) * 0.28; }); };
  } else if (kind === 'whirl') {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.translate(128, 128); x.lineCap = 'round';
    for (let a = 0; a < 5; a++) { x.rotate(6.283 / 5); x.beginPath(); for (let i = 0; i < 120; i++) { const r = i, th = i * 0.055; x.lineTo(Math.cos(th) * r, Math.sin(th) * r); } x.strokeStyle = 'rgba(235,250,255,0.75)'; x.lineWidth = 5; x.stroke(); }
    const gr = x.createRadialGradient(0, 0, 0, 0, 0, 40); gr.addColorStop(0, 'rgba(2,10,24,1)'); gr.addColorStop(1, 'rgba(2,10,24,0)'); x.fillStyle = gr; x.fillRect(-128, -128, 256, 256);
    const t2 = new THREE.CanvasTexture(c); t2.colorSpace = THREE.SRGBColorSpace;
    const d = new THREE.Mesh(new THREE.CircleGeometry(0.8, 40), new THREE.MeshBasicMaterial({ map: t2, transparent: true, depthWrite: false })); d.rotation.x = -Math.PI / 2; d.position.y = 0.02; g.add(d);
    anim = t => { d.rotation.z = t * 1.6; };
  } else if (kind === 'storm') {
    const mat = std(0x5a6480, { roughness: 1, emissive: 0x141a2c }), cloud = new THREE.Group();
    [[0, 0, 0, 0.42], [0.4, 0.05, 0.1, 0.32], [-0.4, 0, -0.1, 0.34], [0.1, 0.25, -0.1, 0.3], [-0.15, -0.05, 0.3, 0.3], [0.25, -0.02, -0.32, 0.28]].forEach(b => { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(b[3], 1), mat); s.position.set(b[0], b[1], b[2]); cloud.add(s); });
    cloud.position.y = 0.75; g.add(cloud);
    const eyes = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffcf4a })); e.position.set(0.1, 0.66, 0.2 * s - 0.02); e.position.z += 0.42; g.add(e); return e; });
    const bolt = new THREE.Line(new THREE.BufferGeometry().setFromPoints([[0, 0.5], [0.1, 0.33], [-0.04, 0.24], [0.08, 0.1], [0, 0]].map(p => new THREE.Vector3(p[0], p[1], 0))), new THREE.LineBasicMaterial({ color: 0xcfe8ff })); g.add(bolt);
    anim = t => { cloud.rotation.y = t * 0.2; bolt.visible = Math.sin(t * 7.3) * Math.sin(t * 2.9) > 0.72; bolt.rotation.y = t * 3; const b = 0.75 + 0.25 * Math.sin(t * 3); eyes.forEach(e => e.scale.setScalar(b)); };
  } else if (kind === 'whale') {
    const mat = std(col || 0xf2f2ee), w = new THREE.Group(), b = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 8), mat); b.scale.set(2.3, 0.85, 0.9); w.add(b);
    const tail = limb(3, 0.2, 0.14, 0.05, mat); tail.rotation.z = Math.PI / 2; tail.position.set(-0.7, 0, 0); w.add(tail);
    [-1, 1].forEach(s => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 4), mat); f.scale.x = 0.3; f.rotation.x = s * 1.3; f.position.set(0, 0.2, s * 0.14); tail.userData.tip.add(f); });
    const spout = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.5, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0xdff4ff, transparent: true, opacity: 0.7, depthWrite: false })); spout.rotation.z = Math.PI; spout.position.set(0.45, 0.5, 0); w.add(spout); g.add(w);
    anim = t => { const k = Math.sin(t * 0.7); w.position.y = -0.12 + k * 0.14; w.rotation.z = k * 0.12; tail.userData.joints.forEach((j, i) => { j.rotation.x = Math.sin(t * 2 + i) * 0.3; }); const sp = Math.max(0, Math.sin(t * 0.7 - 1)); spout.scale.set(sp, sp * 1.4, sp); spout.visible = sp > 0.05; };
  } else if (kind === 'turtle') {
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 6, 0, 6.3, 0, 1.6), std(0x4f6a44)); sh.scale.y = 0.5; g.add(sh); const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), std(0x6a8a55)); head.position.set(0.85, 0.02, 0); g.add(head);
    [[-0.2, 0.1], [0.25, -0.2], [0.1, 0.3]].forEach(p => { const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.4, 5), std(0x6b4a2a)); tr.position.set(p[0], 0.5, p[1]); g.add(tr); const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(0.18, 0), std(0x2f8a3a)); cr.position.set(p[0], 0.75, p[1]); g.add(cr); });
    anim = t => { g.position.y = -0.1 + Math.sin(t * 0.5) * 0.07; head.position.y = 0.02 + Math.sin(t * 0.9) * 0.05; };
  } else { // ghost ship or St Elmo's fire
    const ship = makeGalleon(kind === 'fire' ? 'cross' : 'ghost'); ship.scale.setScalar(0.4); g.add(ship);
    const fires = kind === 'fire' ? [[-0.25, 0.92], [0.06, 1.14], [0.39, 0.84]].map(p => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0x8fdcff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); f.position.set(p[0], p[1], 0); g.add(f); return f; }) : [];
    anim = t => { ship.position.y = Math.sin(t * 1.2) * 0.03; ship.rotation.x = Math.sin(t * 0.9) * 0.06; g.rotation.y = t * 0.12; fires.forEach((f, i) => f.scale.setScalar(0.7 + 0.6 * Math.abs(Math.sin(t * 9 + i * 2)))); };
  }
  g.userData.anim = anim; return g;
}

export function initLife() {
  addRoutes();
  const halo = new THREE.MeshBasicMaterial({ color: 0xb48cff, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false });
  LEGENDS.forEach(L => {
    const up = ll2v(L.lat, L.lng), east = new THREE.Vector3(-Math.sin(L.lng * D2R), 0, -Math.cos(L.lng * D2R)), south = new THREE.Vector3().crossVectors(east, up);
    const holder = new THREE.Group(); holder.matrixAutoUpdate = false;
    holder.matrix.makeBasis(east, up, south).scale(new THREE.Vector3(0.075, 0.075, 0.075)).setPosition(up.clone().multiplyScalar(1.002));
    const c = creature(L.kind); holder.add(c);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.0, 40), halo); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; holder.add(ring);
    holder.visible = false; G.scene.add(holder); G.legends.push({ v: up, data: L });
    G.tick.push((dt, t) => { holder.visible = G.reveal > 0.9; if (holder.visible) { c.userData.anim(t + L.lat); ring.scale.setScalar(1 + 0.12 * Math.sin(t * 2 + L.lng)); } });
  });
}
