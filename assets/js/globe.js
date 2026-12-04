// The world: a globe that starts as an old chart and wakes into a living map.
import * as THREE from 'three';
import { paintWorld, paintParchment, paintMask, paintClouds } from './paint.js';
import { WRECKS, NATIONS, S } from './state.js';

const D2R = Math.PI / 180;
export const ll2v = (lat, lng, r = 1) => { const a = lat * D2R, b = lng * D2R; return new THREE.Vector3(Math.cos(a) * Math.cos(b) * r, Math.sin(a) * r, -Math.cos(a) * Math.sin(b) * r); };
export const v2ll = v => { const n = v.clone().normalize(); return { lat: Math.asin(n.y) / D2R, lng: Math.atan2(-n.z, n.x) / D2R }; };
export const kmBetween = (a, b) => Math.acos(Math.min(1, ll2v(a.lat, a.lng).dot(ll2v(b.lat, b.lng)))) * 6371;

export const G = {
  scene: new THREE.Scene(), camera: null, cam: { lat: 30, lng: -18, dist: 3.4 }, tgt: { lat: 30, lng: -18, dist: 3.4 },
  reveal: 0, year: 2030, shift: 0, shiftTgt: 0, idle: 0, auto: true, enabled: false, legends: [], places: [], onPick: null, onHover: null, tick: []
};
let renderer, globeMat, markerMat, markers, clouds, beacon, sunLight, flags, maskData;
export function isLand(lat, lng) { const x = Math.min(2047, Math.max(0, Math.floor((lng + 180) / 360 * 2048))), y = Math.min(1023, Math.max(0, Math.floor((90 - lat) / 180 * 1024))); return maskData[(y * 2048 + x) * 4] > 128; }
const ray = new THREE.Raycaster(), unit = new THREE.Sphere(new THREE.Vector3(), 1);
const show = new Float32Array(WRECKS.length).fill(1), pos = WRECKS.map(w => ll2v(w.lat, w.lng));

const GLOBE_VS = `varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const GLOBE_FS = `uniform sampler2D uWorld,uParch,uMask; uniform float uReveal,uTime; uniform vec3 uSun,uOrigin;
varying vec2 vUv; varying vec3 vN; varying vec3 vP;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec3 n=normalize(vN); vec3 V=normalize(cameraPosition-vP);
  vec3 world=texture2D(uWorld,vUv).rgb; vec3 parch=texture2D(uParch,vUv).rgb; float land=texture2D(uMask,vUv).r;
  float diff=max(dot(n,uSun),0.);
  float sh=noise(vUv*vec2(2600.,1300.)+uTime*.9)*noise(vUv*vec2(1500.,750.)-uTime*.7);
  vec3 H=normalize(uSun+V); float spec=pow(max(dot(n,H),0.),50.)*(1.-land);
  vec3 w=world*(.34+.86*diff); w+=vec3(1.,.92,.74)*spec*(.55+sh*.5); w+=(1.-land)*sh*.05*diff;
  vec3 p=parch*(.62+.46*diff);
  float ang=acos(clamp(dot(normalize(vP),uOrigin),-1.,1.))/3.14159;
  float nz=noise(vUv*vec2(60.,30.))*.6+noise(vUv*vec2(190.,95.))*.4;
  float e=uReveal*1.3-ang+(nz-.5)*.14;
  float k=smoothstep(0.,.03,e);
  vec3 col=mix(p,w,k);
  float burn=smoothstep(-.03,0.,e)*(1.-smoothstep(0.,.06,e));
  col+=vec3(1.,.66,.2)*burn*1.5*step(.001,uReveal)*step(uReveal,.995);
  float fr=pow(1.-max(dot(n,V),0.),3.);
  col+=mix(vec3(.45,.3,.12),vec3(.22,.55,.95),k)*fr*.55;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}`;
const MARK_VS = `attribute vec3 aColor; attribute float aYear,aPhase,aShow,aFound; uniform float uYear,uTime,uProj,uDpr;
varying vec3 vC; varying float vA; varying float vF;
void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); float vis=aShow*step(aYear,uYear);
  float recent=1.-smoothstep(0.,22.,uYear-aYear); float pulse=1.+.12*sin(uTime*2.2+aPhase);
  float px=clamp(.021*uProj/-mv.z,5.5*uDpr,17.*uDpr);
  gl_PointSize=px*pulse*(1.+recent*1.6)*vis; vC=mix(aColor,vec3(1.),recent*.6); vA=vis*smoothstep(-.02,.14,dot(normalize(position),normalize(cameraPosition-position))); vF=aFound; gl_Position=projectionMatrix*mv; }`;
const MARK_FS = `varying vec3 vC; varying float vA; varying float vF;
void main(){ if(vA<.02) discard; float d=length(gl_PointCoord-.5); if(d>.5) discard;
  vec3 border=mix(vec3(.03,.05,.08),vec3(1.,.8,.25),vF);
  vec3 col=mix(border,vC,smoothstep(.39,.34,d)); col+=vec3(1.)*smoothstep(.17,0.,d)*.6;
  gl_FragColor=vec4(col,smoothstep(.5,.45,d)*vA);
  #include <colorspace_fragment>
}`;

function tex(canvas, srgb) {
  const t = new THREE.CanvasTexture(canvas); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); t.wrapS = THREE.RepeatWrapping; return t;
}
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

export function initGlobe(r, parchCanvas) {
  renderer = r;
  const big = Math.min(renderer.capabilities.maxTextureSize, window.innerWidth < 800 ? 2048 : 4096);
  const cw = mk(big, big / 2), cm = mk(2048, 1024), cc = mk(2048, 1024);
  paintWorld(cw); paintMask(cm); paintClouds(cc); maskData = cm.getContext('2d').getImageData(0, 0, 2048, 1024).data;
  G.camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.05, 200);
  globeMat = new THREE.ShaderMaterial({ vertexShader: GLOBE_VS, fragmentShader: GLOBE_FS, uniforms: {
    uWorld: { value: tex(cw, true) }, uParch: { value: tex(parchCanvas, true) }, uMask: { value: tex(cm, false) },
    uReveal: { value: 0 }, uTime: { value: 0 }, uSun: { value: new THREE.Vector3(1, 0.4, 0.6).normalize() }, uOrigin: { value: ll2v(38.7, -9.1) } } });
  G.scene.add(new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), globeMat));
  // atmosphere
  G.scene.add(new THREE.Mesh(new THREE.SphereGeometry(1.13, 64, 48), new THREE.ShaderMaterial({ side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 vN; void main(){ vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 vN; void main(){ float i=pow(clamp(-dot(normalize(vN),vec3(0.,0.,1.))*2.25,0.,1.),2.6); gl_FragColor=vec4(.32,.62,1.,1.)*i*.9; }' })));
  clouds = new THREE.Mesh(new THREE.SphereGeometry(1.012, 64, 48), new THREE.MeshBasicMaterial({ map: tex(cc, true), transparent: true, opacity: 0, depthWrite: false }));
  G.scene.add(clouds);
  // stars
  const sp = new Float32Array(3000 * 3), sc = new Float32Array(3000 * 3);
  for (let i = 0; i < 3000; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(60); v.toArray(sp, i * 3); const b = 0.25 + Math.random() * 0.75; sc[i * 3] = b; sc[i * 3 + 1] = b * 0.95; sc[i * 3 + 2] = b * (0.8 + Math.random() * 0.3); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('color', new THREE.BufferAttribute(sc, 3));
  G.scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.9 })));
  // lights for the ships and creatures
  G.scene.add(new THREE.HemisphereLight(0xcfe8ff, 0x1a2a3a, 1.4)); sunLight = new THREE.DirectionalLight(0xfff0d0, 2.4); G.scene.add(sunLight);
  // markers
  const n = WRECKS.length, P = new Float32Array(n * 3), C = new Float32Array(n * 3), Yr = new Float32Array(n), Ph = new Float32Array(n), Fo = new Float32Array(n), col = new THREE.Color();
  WRECKS.forEach((w, i) => { pos[i].clone().multiplyScalar(1.005).toArray(P, i * 3); col.set((NATIONS[w.flag] || NATIONS.Other).c); col.toArray(C, i * 3); Yr[i] = w.year; Ph[i] = Math.random() * 6.28; Fo[i] = S.found.includes(w.id) ? 1 : 0; });
  const mg = new THREE.BufferGeometry();
  mg.setAttribute('position', new THREE.BufferAttribute(P, 3)); mg.setAttribute('aColor', new THREE.BufferAttribute(C, 3)); mg.setAttribute('aYear', new THREE.BufferAttribute(Yr, 1));
  mg.setAttribute('aPhase', new THREE.BufferAttribute(Ph, 1)); mg.setAttribute('aShow', new THREE.BufferAttribute(show, 1)); mg.setAttribute('aFound', new THREE.BufferAttribute(Fo, 1));
  markerMat = new THREE.ShaderMaterial({ vertexShader: MARK_VS, fragmentShader: MARK_FS, transparent: true, depthWrite: false, uniforms: { uYear: { value: 2030 }, uTime: { value: 0 }, uProj: { value: 1000 }, uDpr: { value: renderer.getPixelRatio() } } });
  markers = new THREE.Points(mg, markerMat); markers.frustumCulled = false; markers.renderOrder = 5; markers.visible = false; G.scene.add(markers);
  // selection beacon
  beacon = new THREE.Group(); beacon.visible = false;
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.028, 0.034, 48), new THREE.MeshBasicMaterial({ color: 0xffd76a, side: THREE.DoubleSide, transparent: true, depthWrite: false }));
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.012, 0.32, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc94a, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.rotation.x = Math.PI / 2; beam.position.z = 0.16; beacon.add(ring, beam); beacon.userData.ring = ring; G.scene.add(beacon);
  bindInput(); resizeGlobe();
}

export function resizeGlobe() {
  if (!G.camera) return; G.camera.aspect = innerWidth / innerHeight; G.camera.fov = innerWidth < innerHeight ? 52 : 38; G.camera.updateProjectionMatrix();
  markerMat.uniforms.uProj.value = renderer.domElement.height / (2 * Math.tan(G.camera.fov * D2R / 2));
}
export function setFilter(fn) { WRECKS.forEach((w, i) => { show[i] = fn(w) ? 1 : 0; }); markers.geometry.attributes.aShow.needsUpdate = true; }
export function setFound(w) { const a = markers.geometry.attributes.aFound; a.array[w.i] = 1; a.needsUpdate = true; }
export function showMarkers(v) { markers.visible = v; if (flags) flags.visible = v; }
// Pennants for landfalls, colonies and mysteries.
export function addPlaces(list) {
  const n = list.length, P = new Float32Array(n * 3), C = new Float32Array(n * 3), col = new THREE.Color();
  list.forEach((p, i) => { const v = ll2v(p.lat, p.lng); G.places.push({ v, data: p }); v.clone().multiplyScalar(1.006).toArray(P, i * 3); col.set(p.type === 'mystery' ? '#b48cff' : (NATIONS[p.flag] || NATIONS.Other).c); col.toArray(C, i * 3); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('aColor', new THREE.BufferAttribute(C, 3));
  flags = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: markerMat.uniforms,
    vertexShader: `attribute vec3 aColor; uniform float uProj,uDpr,uYear; varying vec3 vC; varying float vA;
      void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(.05*uProj/-mv.z,15.*uDpr,34.*uDpr)*step(1440.,uYear); vC=aColor;
      vA=smoothstep(-.02,.14,dot(normalize(position),normalize(cameraPosition-position))); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 vC; varying float vA;
      void main(){ vec2 p=gl_PointCoord; float a=0.; vec3 c=vec3(.08,.05,.02);
      if(p.x>.44&&p.x<.52&&p.y>.06&&p.y<.56){a=1.; c=vec3(.95,.82,.45);} // pole
      float t=(p.x-.52)/.44; if(t>0.&&t<1.&&abs(p.y-.2)<.15*(1.-t)+.015){a=1.; c=abs(p.y-.2)<.15*(1.-t)-.03&&t>.06?vC:vec3(.05,.04,.03);} // pennant
      float d=length(p-vec2(.48,.56)); if(d<.09){a=1.; c=d<.055?vec3(1.):vec3(.05,.04,.03);} // foot
      if(a<.5) discard; gl_FragColor=vec4(c,vA);
      #include <colorspace_fragment>
      }` }));
  flags.frustumCulled = false; flags.renderOrder = 6; flags.visible = false; G.scene.add(flags);
}
export function flyTo(lat, lng, dist) { G.tgt.lat = lat; G.tgt.lng = lng; if (dist) G.tgt.dist = dist; G.idle = 0; }
export function select(lat, lng) {
  if (lat == null) { beacon.visible = false; return; }
  beacon.position.copy(ll2v(lat, lng, 1.006)); beacon.lookAt(beacon.position.clone().multiplyScalar(2)); beacon.visible = true;
}
export function isVisible(i) { return show[i] > 0 && WRECKS[i].year <= G.year; }

function hit(x, y) {
  const rc = renderer.domElement.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2((x - rc.left) / rc.width * 2 - 1, -((y - rc.top) / rc.height) * 2 + 1), G.camera);
  const p = ray.ray.intersectSphere(unit, new THREE.Vector3()); if (!p) return null;
  const out = { ll: v2ll(p) }, k = G.cam.dist / 3;
  let best = Math.cos(4.2 * D2R * k);
  for (const L of G.legends) { const d = p.dot(L.v); if (d > best) { best = d; out.legend = L.data; } }
  if (out.legend) return out;
  best = Math.cos(2.4 * D2R * k); for (const A of (G.fauna || [])) { const d = p.dot(A.v); if (d > best) { best = d; out.animal = A.data; } }
  if (out.animal && G.reveal > 0.9) return out; out.animal = null;
  best = Math.cos(1.9 * D2R * k);
  for (let i = 0; i < pos.length; i++) { if (show[i] < 0.5 || WRECKS[i].year > G.year) continue; const d = p.dot(pos[i]); if (d > best) { best = d; out.wreck = WRECKS[i]; } }
  if (flags && flags.visible) for (const F of G.places) { const d = p.dot(F.v); if (d > best) { best = d; out.place = F.data; out.wreck = null; } }
  return out;
}
function bindInput() {
  const el = renderer.domElement, pts = new Map(); let moved = 0, pinch = 0, lastHover = 0;
  el.addEventListener('pointerdown', e => { if (!G.enabled) return; el.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; G.idle = 0; });
  el.addEventListener('pointermove', e => {
    if (!G.enabled) return;
    const p = pts.get(e.pointerId);
    if (!p) { const t = performance.now(); if (t - lastHover > 60 && G.onHover) { lastHover = t; G.onHover(hit(e.clientX, e.clientY), e.clientX, e.clientY); } return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; G.idle = 0;
    if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) G.tgt.dist = THREE.MathUtils.clamp(G.tgt.dist * pinch / d, 1.3, 5.2); pinch = d; moved = 99; return; }
    moved += Math.abs(dx) + Math.abs(dy); const k = 0.11 * G.cam.dist;
    G.tgt.lng -= dx * k; G.tgt.lat = THREE.MathUtils.clamp(G.tgt.lat + dy * k, -82, 82);
  });
  const up = e => { if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); pinch = 0; if (moved < 6 && G.onPick) G.onPick(hit(e.clientX, e.clientY)); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => { pts.delete(e.pointerId); pinch = 0; });
  el.addEventListener('wheel', e => { if (!G.enabled) return; e.preventDefault(); G.tgt.dist = THREE.MathUtils.clamp(G.tgt.dist * Math.exp(e.deltaY * 0.0012), 1.3, 5.2); G.idle = 0; }, { passive: false });
}

const tmp = new THREE.Vector3(), right = new THREE.Vector3(), upv = new THREE.Vector3();
export function updateGlobe(dt, t) {
  const c = G.cam, g = G.tgt, k = 1 - Math.exp(-dt * 3.2);
  G.idle += dt; if (G.auto && G.enabled && G.idle > 7 && !beacon.visible) g.lng += dt * 1.6;
  let dl = g.lng - c.lng; dl = ((dl + 540) % 360) - 180; g.lng = c.lng + dl;
  c.lng += dl * k; c.lat += (g.lat - c.lat) * k; c.dist += (g.dist - c.dist) * k;
  // close in, the camera drops to an oblique view over the sea, like a strategy game board
  const z = 1 - THREE.MathUtils.smoothstep(c.dist, 1.4, 2.8), tl = Math.max(-80, c.lat - 21 * z);
  G.camera.position.copy(ll2v(tl, c.lng, c.dist)); G.camera.up.set(0, 1, 0); G.camera.lookAt(ll2v(c.lat, c.lng, 0.93 * z));
  G.shift += (G.shiftTgt - G.shift) * k;
  if (Math.abs(G.shift) > 0.5) G.camera.setViewOffset(innerWidth, innerHeight, G.shift, 0, innerWidth, innerHeight); else if (G.camera.view && G.camera.view.enabled) G.camera.clearViewOffset();
  // the sun rides with the camera so the face we look at is always lit
  G.camera.getWorldDirection(tmp); right.crossVectors(tmp, G.camera.up).normalize(); upv.crossVectors(right, tmp);
  const sun = globeMat.uniforms.uSun.value; sun.copy(tmp).multiplyScalar(-0.62).addScaledVector(right, 0.62).addScaledVector(upv, 0.42).normalize(); sunLight.position.copy(sun).multiplyScalar(5);
  globeMat.uniforms.uTime.value = t; globeMat.uniforms.uReveal.value = G.reveal;
  markerMat.uniforms.uTime.value = t; markerMat.uniforms.uYear.value = G.year;
  clouds.rotation.y = t * 0.006; clouds.material.opacity = 0.5 * THREE.MathUtils.smoothstep(G.reveal, 0.5, 1) * THREE.MathUtils.smoothstep(c.dist, 1.5, 2.6);
  if (beacon.visible) { const s = 1 + 0.35 * Math.sin(t * 3); beacon.scale.setScalar(Math.min(1.2, c.dist / 2.6)); beacon.userData.ring.scale.setScalar(s); beacon.userData.ring.material.opacity = 1.2 - s * 0.5; }
  for (const f of G.tick) f(dt, t);
}
