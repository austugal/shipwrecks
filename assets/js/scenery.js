// The living board: forests, cities with patrols, and the wonders the explorers found.
import * as THREE from 'three';
import { G, ll2v, isLand } from './globe.js';
import { std } from './life.js';

const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const at = (m, x, y, z) => { m.position.set(x, y, z); return m; };
const D2R = Math.PI / 180;

export const WONDERS = [
['giza','The Pyramids of Giza','pyramids',29.98,31.13,'Egypt','They were already four thousand years old when the first caravel left Lisbon. Until 1311 the Great Pyramid was the tallest building on Earth.'],
['mayor','Tenochtitlan','steps',19.43,-99.13,'Mexico','When Cortés arrived in 1519 the Aztec capital stood on an island in a lake, with causeways, aqueducts and floating gardens. It was larger than any city in Spain. Two years later it was rubble.'],
['chichen','Chichén Itzá','steps',20.68,-88.57,'Yucatán','The Maya built this pyramid as a calendar: 365 steps, one for each day. At the equinox the setting sun draws a serpent of light down its staircase.'],
['wall','The Great Wall','wall',40.4,116.5,'China','Most of the wall that stands today was built by the Ming, in the same century the Portuguese reached Macau. China was looking north to the steppe. The visitors came from the sea.'],
['taj','The Taj Mahal','dome',27.17,78.04,'India','Finished in 1653 by the Mughal emperor Shah Jahan as a tomb for his wife. European jewel merchants who saw it rising wrote that twenty thousand men were at work on it.'],
['moai','The Moai','moai',-27.12,-109.35,'Rapa Nui','The Dutch captain Jacob Roggeveen sighted the island on Easter Sunday 1722 and could not understand how people without tall timber had raised statues ten metres high.'],
['henge','Stonehenge','henge',51.18,-1.83,'England','Five thousand years old. Some of its stones were dragged 240 km from Wales, possibly by people who already knew how to move heavy loads by boat.'],
['angkor','Angkor Wat','towers',13.41,103.87,'Cambodia','The largest religious building in the world. A Portuguese friar, António da Madalena, reached it in 1586 and wrote that it was "so extraordinary that it cannot be described with a pen".'],
['machu','Machu Picchu','steps',-13.16,-72.55,'Peru','The Spanish conquered the Inca empire and never found this city in the clouds. It stayed off every map until 1911.'],
['uluru','Uluru','rock',-25.34,131.04,'Australia','Sacred to the Anangu for tens of thousands of years. No European saw it until 1873, a century after Cook. The centre of Australia was the last great blank on the map.'],
['padrao','The Padrão of Cape Cross','pillar',-21.77,13.95,'Namibia','Portuguese captains carried stone pillars topped with a cross and planted one at the farthest point they reached. Diogo Cão set this one up in 1486. Each new pillar was a little farther down the map.'],
['belem','The Tower of Belém','tower',38.69,-9.22,'Lisbon','Built between 1514 and 1519 to guard the mouth of the Tagus. It was the last piece of home a sailor saw on the way out, and the first on the way back, if he came back.'],
['zimbabwe','Great Zimbabwe','henge',-20.27,30.93,'Zimbabwe','A city of granite walls eleven metres high, built without mortar. Portuguese traders on the coast heard of it in 1531 and decided it must be the mines of King Solomon. It was built by the ancestors of the Shona.']
].map(r => ({ id: r[0], name: r[1], kind: r[2], lat: r[3], lng: r[4], where: r[5], text: r[6], cat: 'wonder' }));

export function wonder(k) {
  const g = new THREE.Group(), stone = std(0xd9c08a), grey = std(0x9a9a94);
  if (k === 'pyramids') [[0, 0, 0.5], [0.75, 0.3, 0.42], [-0.6, -0.5, 0.3]].forEach(p => { const c = new THREE.Mesh(new THREE.ConeGeometry(p[2] * 1.05, p[2] * 1.3, 4), stone); c.rotation.y = 0.78; g.add(at(c, p[0], p[2] * 0.65, p[1])); });
  else if (k === 'steps') { for (let i = 0; i < 5; i++) g.add(at(box(1.1 - i * 0.2, 0.16, 1.1 - i * 0.2, std(i === 4 ? 0xb3402e : 0xbfb49a)), 0, 0.08 + i * 0.16, 0)); g.add(at(box(0.14, 0.82, 0.3, std(0x8c8474)), 0.5, 0.36, 0)); }
  else if (k === 'wall') { for (let i = -4; i <= 4; i++) { const s = at(box(0.42, 0.22, 0.12, grey), i * 0.4, 0.11 + Math.sin(i * 1.3) * 0.05, Math.sin(i * 0.9) * 0.25); s.rotation.y = -Math.cos(i * 0.9) * 0.5; g.add(s); if (i % 2 === 0) g.add(at(box(0.18, 0.42, 0.18, grey), i * 0.4, 0.21, Math.sin(i * 0.9) * 0.25)); } }
  else if (k === 'dome') { const w = std(0xf4f1e6); g.add(at(box(0.8, 0.3, 0.8, w), 0, 0.15, 0)); const d = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), w); d.scale.y = 1.25; g.add(at(d, 0, 0.52, 0)); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(s => g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.75, 6), w), s[0] * 0.55, 0.37, s[1] * 0.55))); }
  else if (k === 'moai') [-0.45, 0, 0.45].forEach((x, i) => { const m = new THREE.Group(); m.add(at(box(0.2, 0.5, 0.18, grey), 0, 0.25, 0)); m.add(at(box(0.24, 0.3, 0.24, grey), 0.02, 0.62, 0)); m.add(at(box(0.08, 0.14, 0.08, grey), 0.15, 0.58, 0)); if (i === 1) m.add(at(box(0.2, 0.12, 0.2, std(0x8a3a2a)), 0.02, 0.83, 0)); g.add(at(m, 0, 0, x)); });
  else if (k === 'henge') for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; g.add(at(box(0.12, 0.42, 0.18, grey), Math.cos(a) * 0.6, 0.21, Math.sin(a) * 0.6)); if (i % 3 === 0) { const l = at(box(0.14, 0.09, 0.5, grey), Math.cos(a + 0.35) * 0.6, 0.46, Math.sin(a + 0.35) * 0.6); l.rotation.y = -a - 0.35; g.add(l); } }
  else if (k === 'towers') { g.add(at(box(1.1, 0.16, 1.1, grey), 0, 0.08, 0)); [[0, 0, 0.9], [0.4, 0.4, 0.55], [0.4, -0.4, 0.55], [-0.4, 0.4, 0.55], [-0.4, -0.4, 0.55]].forEach(p => g.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.15, p[2], 7), grey), p[0], 0.16 + p[2] / 2, p[1]))); }
  else if (k === 'rock') { const r = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 8), std(0xb5482a)); r.scale.set(1.3, 0.38, 0.7); g.add(r); }
  else if (k === 'pillar') { g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.8, 8), stone), 0, 0.4, 0)); g.add(at(box(0.2, 0.2, 0.2, stone), 0, 0.85, 0)); g.add(at(box(0.05, 0.34, 0.05, stone), 0, 1.1, 0)); g.add(at(box(0.05, 0.05, 0.22, stone), 0, 1.14, 0)); }
  else { const w = std(0xe9dfc4); g.add(at(box(0.5, 0.3, 0.6, w), -0.2, 0.15, 0)); g.add(at(box(0.34, 0.9, 0.34, w), 0.2, 0.45, 0)); g.add(at(box(0.42, 0.08, 0.42, w), 0.2, 0.92, 0)); g.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 4), std(0xb3402e)), 0.2, 1.06, 0)); }
  return g;
}

// [name, lat, lng, style (0 Europe, 1 adobe and domes, 2 eastern roofs), size, soldier colour]
const CITIES = [['Lisbon',38.75,-9.0,0,5,0x2fbf71],['Seville',37.4,-5.9,0,4,0xf4c430],['London',51.5,-0.2,0,5,0xe5484d],['Amsterdam',52.4,4.9,0,4,0xff8a1f],['Venice',45.4,12.3,0,4,0xc9b88c],['Paris',48.8,2.4,0,4,0x5b9dff],['Constantinople',41.0,29.0,1,5,0xc77dff],['Cairo',30.1,31.4,1,4,0xc77dff],['Moscow',55.7,37.6,0,4,0xc9b88c],['Timbuktu',16.8,-3.0,1,3,0xc9b88c],
['Elmina',5.1,-1.3,0,2,0x2fbf71],['Luanda',-8.8,13.3,0,2,0x2fbf71],['Cape Town',-33.9,18.5,0,3,0xff8a1f],['Mozambique',-15.0,40.6,0,2,0x2fbf71],['Zanzibar',-6.2,39.2,1,3,0xc9b88c],['Hormuz',27.1,56.4,1,3,0x2fbf71],['Goa',15.45,74.0,0,4,0x2fbf71],['Delhi',28.6,77.2,1,5,0xc9b88c],['Calicut',11.2,75.9,1,3,0xc9b88c],['Malacca',2.25,102.3,0,3,0x2fbf71],
['Batavia',-6.3,106.9,0,4,0xff8a1f],['Macau',22.3,113.4,2,3,0x2fbf71],['Beijing',39.9,116.3,2,5,0xc9b88c],['Nagasaki',32.8,130.0,2,3,0xc9b88c],['Kyoto',35.0,135.7,2,4,0xc9b88c],['Manila',14.6,121.1,0,3,0xf4c430],['Dili',-8.6,125.6,0,2,0x2fbf71],['Sydney',-33.85,151.0,0,3,0xe5484d],['Hobart',-42.9,147.3,0,2,0xe5484d],['Perth',-31.95,116.0,0,2,0xe5484d],
['Québec',46.9,-71.3,0,3,0x5b9dff],['Boston',42.4,-71.2,0,3,0xe5484d],['New Amsterdam',40.8,-74.1,0,3,0xff8a1f],['Jamestown',37.3,-76.9,0,2,0xe5484d],['St Augustine',29.9,-81.4,0,2,0xf4c430],['Havana',23.0,-82.3,0,4,0xf4c430],['Veracruz',19.2,-96.3,0,3,0xf4c430],['Mexico',19.3,-99.3,0,4,0xf4c430],['Cartagena',10.3,-75.4,0,3,0xf4c430],['Panama',9.0,-79.5,0,2,0xf4c430],
['Lima',-12.0,-77.0,0,4,0xf4c430],['Cusco',-13.5,-71.9,1,3,0xc9b88c],['Potosí',-19.5,-65.7,0,3,0xf4c430],['Salvador',-12.9,-38.6,0,4,0x2fbf71],['Rio de Janeiro',-22.8,-43.3,0,3,0x2fbf71],['Buenos Aires',-34.5,-58.5,0,3,0xf4c430],['Nassau',25.0,-77.4,0,2,0xf2f2f2],['Port Royal',18.0,-76.7,0,2,0xe5484d],['Acapulco',16.9,-99.8,0,2,0xf4c430],['Honolulu',21.4,-157.9,1,2,0xc9b88c]];

function city(c, mats) {
  const g = new THREE.Group(), st = c[3], n = 3 + c[4] * 2;
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.18 + Math.sqrt(i) * 0.2, w = 0.2 + (i % 3) * 0.05, h = 0.16 + (i % 2) * 0.08, x = Math.cos(a) * r, z = Math.sin(a) * r;
    g.add(at(box(w, h, w * 0.8, mats.wall[st]), x, h / 2, z));
    if (st === 1) { if (i % 4 === 0) { const d = new THREE.Mesh(new THREE.SphereGeometry(w * 0.4, 8, 6), mats.roof[1]); g.add(at(d, x, h, z)); } }
    else { const rf = new THREE.Mesh(new THREE.ConeGeometry(w * (st === 2 ? 0.95 : 0.78), st === 2 ? 0.1 : 0.16, 4), mats.roof[st]); rf.rotation.y = 0.785; g.add(at(rf, x, h + (st === 2 ? 0.05 : 0.08), z)); } }
  const tw = at(box(0.14, 0.55, 0.14, mats.wall[st]), 0, 0.275, 0); g.add(tw); const sp = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 4), mats.roof[st]); sp.rotation.y = 0.785; g.add(at(sp, 0, 0.68, 0));
  // a patrol that never stops
  const pm = std(c[5]), patrol = new THREE.Group(), R = 0.35 + Math.sqrt(n) * 0.2;
  for (let i = 0; i < 2 + (c[4] > 3 ? 1 : 0); i++) { const p = new THREE.Group(); p.add(at(box(0.07, 0.14, 0.06, pm), 0, 0.11, 0)); p.add(at(box(0.06, 0.06, 0.06, mats.skin), 0, 0.21, 0)); p.add(at(box(0.012, 0.3, 0.012, mats.dark), 0.05, 0.18, 0)); p.add(at(box(0.03, 0.04, 0.03, mats.dark), -0.02, 0.02, 0.015)); p.add(at(box(0.03, 0.04, 0.03, mats.dark), 0.02, 0.02, -0.015));
    p.position.set(R, 0, 0); const h = new THREE.Group(); h.rotation.y = i * 0.45; h.add(p); patrol.add(h); }
  g.add(patrol); g.userData.anim = t => { patrol.rotation.y = t * 0.35; patrol.children.forEach((h, i) => { h.children[0].position.y = Math.abs(Math.sin(t * 6 + i)) * 0.03; }); };
  return g;
}

function place(obj, lat, lng, scale, spin) {
  const up = ll2v(lat, lng), a = lng * D2R, east = new THREE.Vector3(-Math.sin(a), 0, -Math.cos(a)), south = new THREE.Vector3().crossVectors(east, up);
  const h = new THREE.Group(); h.matrixAutoUpdate = false; h.matrix.makeBasis(east, up, south).scale(new THREE.Vector3(scale, scale, scale)).setPosition(up.clone().multiplyScalar(1.001));
  obj.rotation.y = spin; h.add(obj); h.visible = false; G.scene.add(h); return { h, up };
}

export function initScenery() {
  const holders = [];
  WONDERS.forEach((W, i) => { const p = place(wonder(W.kind), W.lat, W.lng, 0.04, i); G.fauna.push({ v: p.up, data: W }); holders.push(p.h); });
  const mats = { wall: [std(0xeadfc8), std(0xd9bd8a), std(0xcfc4ae)], roof: [std(0xb3402e), std(0xe6d7b0), std(0x3a4a52)], skin: std(0xe0b890), dark: std(0x2a2019) }, cities = [];
  CITIES.forEach((c, i) => { const g = city(c, mats), p = place(g, c[1], c[2], 0.03, i * 1.3); holders.push(p.h); cities.push(g); });
  // forests: thousands would be nicer, hundreds keep every laptop smooth
  let s = 4242; const R = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const N = 1100, cone = new THREE.InstancedMesh(new THREE.ConeGeometry(0.5, 1.5, 5), std(0xffffff), N), ball = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.55, 0), std(0xffffff), N);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), yAxis = new THREE.Vector3(0, 1, 0), col = new THREE.Color(); let nc = 0, nb = 0, tries = 0;
  while (nc + nb < N && tries++ < 40000) {
    const lat = Math.asin(R() * 1.72 - 0.86) / D2R, lng = R() * 360 - 180, al = Math.abs(lat);
    if (!isLand(lat, lng) || lat < -56 || lat > 70 || (lng > -60 && lng < -15 && lat > 59)) continue;
    const desert = (al > 15 && al < 32 && ((lng > -17 && lng < 60 && lat > 0) || (lng > 115 && lng < 145 && lat < 0) || (lng > 10 && lng < 25 && lat < 0))) || (lat > 36 && lat < 48 && lng > 55 && lng < 110);
    if (desert && R() > 0.06) continue;
    const up = ll2v(lat, lng), sz = 0.009 + R() * 0.007, pine = al > 44 || (al > 30 && R() < 0.3); q.setFromUnitVectors(yAxis, up);
    m.compose(up.clone().multiplyScalar(1 + sz * (pine ? 0.7 : 0.75)), q, new THREE.Vector3(sz, sz, sz));
    if (pine) { cone.setMatrixAt(nc, m); cone.setColorAt(nc++, col.setHSL(0.36 + R() * 0.05, 0.45, 0.2 + R() * 0.08)); }
    else { ball.setMatrixAt(nb, m); ball.setColorAt(nb++, col.setHSL(al < 23 ? 0.33 + R() * 0.05 : 0.27 + R() * 0.07, 0.55, al < 23 ? 0.24 + R() * 0.08 : 0.3 + R() * 0.1)); }
  }
  cone.count = nc; ball.count = nb; [cone, ball].forEach(o => { o.frustumCulled = false; o.visible = false; G.scene.add(o); holders.push(o); });
  G.tick.push((dt, t) => { const v = G.reveal > 0.9; holders.forEach(h => { h.visible = v; }); if (v && G.cam.dist < 3) cities.forEach((c, i) => c.userData.anim(t + i)); });
}
