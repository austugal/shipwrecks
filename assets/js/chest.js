// The entrance scene: a sea chest on an old chart, by candlelight.
import * as THREE from 'three';
import { sfx } from './audio.js';

export const Chest = { scene: new THREE.Scene(), camera: new THREE.PerspectiveCamera(36, 1, 0.1, 100), opening: -1, done: null };
let pivot, glow, rays, candle, flame, key, coins, coinVel, dust, lockPlate, dot, wide = true;

function woodTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#5a361c'; x.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 900; i++) { x.strokeStyle = `rgba(${20 + Math.random() * 60},${10 + Math.random() * 30},5,${0.06 + Math.random() * 0.14})`; x.lineWidth = 1 + Math.random() * 2; const y = Math.random() * 256; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(170, y + Math.random() * 10 - 5, 340, y + Math.random() * 10 - 5, 512, y); x.stroke(); }
  x.fillStyle = 'rgba(15,8,3,0.75)'; for (let y = 0; y < 256; y += 64) x.fillRect(0, y - 2, 512, 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function initChest(parchCanvas) {
  const s = Chest.scene; s.background = new THREE.Color(0x05070b); s.fog = new THREE.Fog(0x05070b, 7, 15);
  const wood = new THREE.MeshStandardMaterial({ map: woodTex(), roughness: 0.82 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd9a531, metalness: 0.85, roughness: 0.32 });
  const iron = new THREE.MeshStandardMaterial({ color: 0x2a2622, metalness: 0.7, roughness: 0.5 });
  const none = new THREE.MeshBasicMaterial({ visible: false });
  // table: the chart itself
  const pt = new THREE.CanvasTexture(parchCanvas); pt.colorSpace = THREE.SRGBColorSpace; pt.anisotropy = 8;
  const table = new THREE.Mesh(new THREE.PlaneGeometry(15, 7.5), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.95 })); table.rotation.x = -Math.PI / 2; table.position.set(1.2, 0, 0.4); s.add(table);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: 0x1a0f08, roughness: 1 })); under.rotation.x = -Math.PI / 2; under.position.y = -0.02; s.add(under);
  const sh = document.createElement('canvas'); sh.width = sh.height = 128; const sx = sh.getContext('2d'), sg = sx.createRadialGradient(64, 64, 10, 64, 64, 64); sg.addColorStop(0, 'rgba(0,0,0,0.8)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.01; s.add(shadow);
  // body
  const chest = new THREE.Group(); s.add(chest);
  chest.add(new THREE.Mesh(new THREE.BoxGeometry(2, 1, 1.2), [wood, wood, none, wood, wood, wood]).translateY(0.5));
  chest.add(new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.94, 1.1), new THREE.MeshStandardMaterial({ color: 0x1c0f07, side: THREE.BackSide })).translateY(0.52));
  [-0.72, 0, 0.72].forEach(x => chest.add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.02, 1.24), x ? iron : gold).translateX(x).translateY(0.5)));
  chest.add(new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.09, 1.25), gold).translateY(0.96));
  chest.add(new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.09, 1.25), iron).translateY(0.05));
  lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.07), gold); lockPlate.position.set(0, 0.72, 0.63); chest.add(lockPlate);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.045, 16), new THREE.MeshBasicMaterial({ color: 0x000000 })); hole.position.set(0, 0.76, 0.667); chest.add(hole);
  chest.add(new THREE.Mesh(new THREE.PlaneGeometry(0.035, 0.1), hole.material).translateX(0).translateY(0.69).translateZ(0.667));
  // treasure
  const mound = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshStandardMaterial({ color: 0xffc233, metalness: 0.9, roughness: 0.28, emissive: 0x7a4a00, emissiveIntensity: 0.6 })); mound.scale.set(0.9, 0.3, 0.5); mound.position.y = 0.72; chest.add(mound);
  const pile = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.07, 0.016, 12), mound.material, 90), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < 90; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()); e.set(Math.random() * 1.2 - 0.6, a, Math.random() * 1.2 - 0.6); q.setFromEuler(e); m4.compose(new THREE.Vector3(Math.cos(a) * r * 0.8, 0.74 + (1 - r * r) * 0.27 + Math.random() * 0.03, Math.sin(a) * r * 0.42), q, new THREE.Vector3(1, 1, 1)); pile.setMatrixAt(i, m4); }
  chest.add(pile);
  [[0.3, 0xd0262e], [-0.42, 0x1fb86b], [0.02, 0x3a7bff]].forEach((j, i) => { const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.075), new THREE.MeshStandardMaterial({ color: j[1], metalness: 0.3, roughness: 0.1, emissive: j[1], emissiveIntensity: 0.5 })); gem.position.set(j[0], 1.0 - Math.abs(j[0]) * 0.2, 0.12 - i * 0.14); chest.add(gem); });
  // lid on a hinge
  pivot = new THREE.Group(); pivot.position.set(0, 1.0, -0.6); chest.add(pivot);
  const half = (r, len, mat, x) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 24, 1, false, 0, Math.PI), mat); m.rotation.z = Math.PI / 2; m.position.set(x, 0, 0.6); pivot.add(m); return m; };
  half(0.6, 2, wood, 0); [-0.72, 0, 0.72].forEach(x => half(0.618, 0.14, x ? iron : gold, x));
  const under2 = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.2), new THREE.MeshStandardMaterial({ color: 0x24130a, side: THREE.DoubleSide })); under2.rotation.x = Math.PI / 2; under2.position.set(0, 0.001, 0.6); pivot.add(under2);
  pivot.add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.06), gold).translateY(0.02).translateZ(1.225));
  // the key
  key = new THREE.Group(); const bow = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.028, 8, 20), gold); bow.position.z = 0.55; bow.rotation.y = Math.PI / 2; key.add(bow);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.5, 8), gold); shaft.rotation.x = Math.PI / 2; shaft.position.z = 0.22; key.add(shaft);
  [0.02, 0.1].forEach(z => key.add(new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.09, 0.05), gold).translateY(-0.05).translateZ(z)));
  key.position.set(0, 0.76, 2.2); key.visible = false; chest.add(key);
  // light
  s.add(new THREE.AmbientLight(0x6f7fa8, 0.5));
  const moon = new THREE.DirectionalLight(0x7fa0ff, 1.1); moon.position.set(3, 4, -3); s.add(moon);
  candle = new THREE.PointLight(0xff9a40, 60, 18, 1.5); candle.position.set(-1.75, 1.25, 1.25); s.add(candle);
  s.add(new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.62, 12), new THREE.MeshStandardMaterial({ color: 0xf3e6c4, emissive: 0xd9a560, emissiveIntensity: 0.9 })).translateX(-1.75).translateY(0.36).translateZ(1.25));
  s.add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.13, 0.06, 20), gold).translateX(-1.75).translateY(0.03).translateZ(1.25));
  const hc = document.createElement('canvas'); hc.width = hc.height = 64; const hx = hc.getContext('2d'), hg = hx.createRadialGradient(32, 32, 0, 32, 32, 32); hg.addColorStop(0, 'rgba(255,220,150,0.9)'); hg.addColorStop(0.3, 'rgba(255,170,70,0.35)'); hg.addColorStop(1, 'rgba(255,150,40,0)'); hx.fillStyle = hg; hx.fillRect(0, 0, 64, 64);
  dot = new THREE.CanvasTexture(hc);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, blending: THREE.AdditiveBlending, depthWrite: false })); halo.scale.setScalar(0.9); halo.position.set(-1.75, 0.76, 1.25); s.add(halo);
  flame = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe9a8, toneMapped: false })); flame.scale.y = 2; flame.position.set(-1.75, 0.74, 1.25); s.add(flame);
  glow = new THREE.PointLight(0xffa93a, 0, 12, 1.6); glow.position.set(0, 1.25, 0.1); s.add(glow);
  const rg = new THREE.CylinderGeometry(2.2, 0.5, 5, 28, 1, true), rc = new Float32Array(rg.attributes.position.count * 3);
  for (let i = 0; i < rg.attributes.position.count; i++) { const v = rg.attributes.position.getY(i) < 0 ? 1 : 0; rc[i * 3] = v; rc[i * 3 + 1] = v * 0.78; rc[i * 3 + 2] = v * 0.32; }
  rg.setAttribute('color', new THREE.BufferAttribute(rc, 3));
  rays = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); rays.position.set(0, 3.3, 0); s.add(rays);
  // flying coins and dust
  const cg = new THREE.BufferGeometry(), cp = new Float32Array(260 * 3); coinVel = new Float32Array(260 * 3); cg.setAttribute('position', new THREE.BufferAttribute(cp, 3));
  coins = new THREE.Points(cg, new THREE.PointsMaterial({ color: 0xffd45a, size: 0.16, map: dot, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); s.add(coins);
  const dg = new THREE.BufferGeometry(), dp = new Float32Array(240 * 3); for (let i = 0; i < 240; i++) { dp[i * 3] = Math.random() * 12 - 6; dp[i * 3 + 1] = Math.random() * 5; dp[i * 3 + 2] = Math.random() * 8 - 4; }
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xffcf9a, size: 0.05, map: dot, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending })); s.add(dust);
  resizeChest();
}
export function resizeChest() { wide = innerWidth > 900; Chest.camera.aspect = innerWidth / innerHeight; Chest.camera.fov = innerWidth < innerHeight ? 50 : 36; Chest.camera.updateProjectionMatrix(); }

export function openChest() {
  return new Promise(res => { Chest.done = res; Chest.opening = 0; key.visible = true; });
}
const back = x => { const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
let lockSnd = false, openSnd = false;
export function updateChest(dt, t) {
  const cam = Chest.camera, o = Chest.opening;
  const fl = 0.85 + 0.1 * Math.sin(t * 11) + 0.08 * Math.sin(t * 23.7); candle.intensity = 60 * fl; flame.scale.set(1, 1.9 + 0.3 * Math.sin(t * 17), 1);
  dust.rotation.y = t * 0.02; dust.position.y = Math.sin(t * 0.2) * 0.2;
  let zoom = 0;
  if (o >= 0) {
    Chest.opening += dt;
    const kt = Math.min(1, o / 0.9); key.position.z = 2.2 - 1.52 * (1 - Math.pow(1 - kt, 3)); key.rotation.z = THREE.MathUtils.smoothstep(o, 1.0, 1.5) * Math.PI / 2;
    if (o > 1.0 && !lockSnd) { lockSnd = true; sfx.lock(); }
    if (o > 1.6 && !openSnd) {
      openSnd = true; sfx.open(); const p = coins.geometry.attributes.position.array;
      for (let i = 0; i < 260; i++) { p[i * 3] = (Math.random() - 0.5) * 1.4; p[i * 3 + 1] = 0.9; p[i * 3 + 2] = (Math.random() - 0.5) * 0.7; coinVel[i * 3] = (Math.random() - 0.5) * 2.6; coinVel[i * 3 + 1] = 2.5 + Math.random() * 4.5; coinVel[i * 3 + 2] = (Math.random() - 0.5) * 2.6 + 0.6; }
    }
    if (o > 1.6) {
      const k = Math.min(1, (o - 1.6) / 1.5); pivot.rotation.x = -1.95 * back(k); key.visible = false; lockPlate.position.y = 0.72 - Math.min(0.5, (o - 1.6) * 3) * 0.06;
      glow.intensity = 42 * Math.min(1, (o - 1.6) / 0.8) * (1 + 0.15 * Math.sin(t * 9)); rays.material.opacity = 0.34 * Math.min(1, (o - 1.7) / 1.2); rays.rotation.y = t * 0.3;
      const p = coins.geometry.attributes.position.array; coins.material.opacity = Math.max(0, 1 - (o - 1.6) / 3.2);
      for (let i = 0; i < 260; i++) { coinVel[i * 3 + 1] -= 6.5 * dt; p[i * 3] += coinVel[i * 3] * dt; p[i * 3 + 1] += coinVel[i * 3 + 1] * dt; p[i * 3 + 2] += coinVel[i * 3 + 2] * dt; }
      coins.geometry.attributes.position.needsUpdate = true;
    }
    zoom = THREE.MathUtils.smoothstep(o, 2.4, 4.6);
    document.getElementById('flash').style.opacity = THREE.MathUtils.smoothstep(o, 3.6, 4.5);
    if (o > 4.6 && Chest.done) { const d = Chest.done; Chest.done = null; d(); }
  }
  const sway = Math.sin(t * 0.25) * 0.35, tx = wide ? 1.25 * (1 - zoom) : 0, d = (wide ? 7.3 : 8.2) * (1 - zoom * 0.62);
  cam.position.set(tx + Math.sin(0.5 + sway * 0.4) * d * 0.62, 2.5 + (wide ? 0 : 0.9) - zoom * 0.4, Math.cos(0.5 + sway * 0.4) * d * 0.86);
  cam.lookAt(tx, 0.75 + zoom * 0.35 - (wide ? 0 : 0.9 * (1 - zoom)), 0);
}
