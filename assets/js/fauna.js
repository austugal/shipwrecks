// The animals the explorers met, and the islands where treasure is said to lie.
import * as THREE from 'three';
import { G, ll2v } from './globe.js';
import { std, limb, creature } from './life.js';

// [id, name, kind, lat, lng, where, text, colour?]
export const FAUNA = [
['hanno','Hanno the Elephant','elephant',19,77,'India','In 1514 King Manuel I of Portugal sent the Pope a white elephant from India. Hanno walked from the port to Rome, knelt before Leo X and sprayed the cardinals with water. He became the most famous animal in Europe.',0xb9bcc4],
['rhino','Dürer\'s Rhinoceros','rhino',23,71.5,'Gujarat','A gift from a sultan to Afonso de Albuquerque. It reached Lisbon in 1515, the first rhinoceros in Europe for a thousand years. The king sent it on to the Pope, and the ship was wrecked off Italy. Albrecht Dürer drew it from a description without ever seeing it.'],
['tusker','Forest Elephants','elephant',7,-6,'West Africa','More than a hundred tusks lay in the wreck of the Bom Jesus. Their DNA was read in 2020. They came from 17 different herds of West African forest elephants, most of which no longer exist.',0x8d8f98],
['lion','The Lion Mountains','lion',9.3,-12,'Sierra Leone','In 1462 the Portuguese pilot Pedro de Sintra heard thunder roaring around a range of hills and named them Serra Leoa, the Lioness Mountains. The country still carries the name.'],
['giraffe','The Emperor\'s Giraffe','giraffe',-3.2,39.5,'Malindi','Europeans were not the only explorers. In 1414 a giraffe from Malindi sailed to China with the treasure fleets of Admiral Zheng He. The court declared it a qilin, a creature of good omen.'],
['camel','The Gold Caravans','camel',21,2,'Sahara','For centuries the gold of Mali crossed the desert on camels. Portugal\'s caravels were built to go around them by sea. Within a lifetime, the caravel had beaten the caravan.'],
['bear','The Bear and the Sable','bear',60,95,'Siberia','Russian fur hunters crossed the whole of Siberia in sixty years, chasing the sable, whose pelts they called soft gold. They reached the Pacific in 1639.',0x6b4423],
['polar','Barentsz and the Ice Bears','bear',76,60,'Novaya Zemlya','Willem Barentsz went looking for a northern route to China in 1596 and was frozen in. His crew spent the winter in a hut built from the ship, fighting off polar bears with pikes.',0xf2f4f5],
['tiger','Tigers of the Delta','tiger',22,89.5,'Sundarbans','Boatmen in the mangrove delta of Bengal learned that these tigers swim. They still do, and fishermen still wear masks on the backs of their heads to confuse them.'],
['dragon','Here Be Dragons','lizard',-8.55,119.5,'Komodo','Mapmakers drew dragons where knowledge ran out. In 1910 a Dutch officer investigated rumours of a land crocodile in the Indies and found a lizard three metres long. Sometimes the map was right.'],
['roo','The Kangaroo','kangaroo',-15.46,145.1,'Endeavour River','Cook\'s Endeavour struck the Great Barrier Reef in 1770 and was beached for repairs. His men saw an animal that moved in great leaps. The Guugu Yimithirr people called it gangurru.'],
['wallaby','Pelsaert\'s Wallaby','kangaroo',-28.45,113.7,'Houtman Abrolhos','Waiting to hang the Batavia mutineers in 1629, Commander Pelsaert took careful notes on a small hopping animal that carried its young in a pouch. It is one of the first European descriptions of an Australian marsupial.',0x8a6a4a],
['penguin','The Birds That Bray','penguin',-34.2,22.1,'Mossel Bay','Vasco da Gama\'s diarist described them in 1497: birds as big as ducks that cannot fly, because they have no feathers on their wings, and that bray like donkeys. African penguins still do.'],
['emperor','Emperor Penguins','penguin',-70,-48,'Weddell Sea','Shackleton\'s men lived on the ice for months after Endurance was crushed. Penguin was on the menu most days.'],
['dodo','The Dodo','dodo',-20.2,57.5,'Mauritius','Dutch sailors landed on Mauritius in 1598 and found a fat, fearless bird that could not fly. Ships\' rats, pigs and hungry crews did the rest. The last dodo was seen in 1662.'],
['tortoise','Giant Tortoises','tortoise',-0.6,-90.5,'Galápagos','A bishop drifting off course found these islands in 1535 and named them for their tortoises. Whalers and pirates stacked them alive in the hold. They could live a year without food or water, which made them the perfect ship\'s larder.'],
['parrot','Land of Parrots','parrot',-12,-45,'Brazil','On the first map to show Brazil, drawn in 1502, the country is marked with three huge red macaws. For years sailors simply called it Terra dos Papagaios.'],
['llama','The Silver Trains','llama',-19.6,-66.5,'Potosí','The richest silver mine in history sat four kilometres up in the Andes. Every bar came down to the sea on the back of a llama. Each animal carried about 30 kilos and refused to carry more.'],
['bison','Cabeza de Vaca\'s Cows','bison',31,-99,'Texas','Shipwrecked on the Gulf coast in 1528, Álvar Núñez Cabeza de Vaca walked for eight years to reach Mexico. He was the first European to describe the bison: "cows with small horns and very long hair".'],
['beaver','The Beaver','beaver',50.5,-80,'Hudson Bay','Europe wanted felt hats. Felt needed beaver fur. That one fashion paid for the exploration of Canada, river by river, for two hundred years.'],
['cod','The Cod Banks','cod',45.5,-50.5,'Grand Banks','Cabot\'s crew reported fish so thick that they could be hauled up in baskets. Basque, Portuguese, French and English boats crossed the Atlantic every spring for five centuries to catch them.'],
['whale','The Sperm Whale','whale',-12,-112,'Pacific whaling grounds','Whale oil lit the lamps of the world. Hunting it took ships like the Essex farther from home than any merchantman went. Sometimes the whale won.',0x3d4a5c],
['seacow','Steller\'s Sea Cow','whale',54.8,167.5,'Bering Island','When Bering\'s ship was wrecked in 1741, the naturalist Georg Steller found a gentle sea mammal eight metres long grazing on kelp. Fur hunters followed his report. Twenty-seven years later the last one was dead.',0x6a5a4a],
['koala','The Koala','koala',-30.5,152.2,'New South Wales','The first Europeans in Sydney took ten years to notice it, asleep in the gum trees. An early report called it a kind of sloth. It is neither sloth nor bear.'],
['shark','The Great White','shark',-35.3,137.2,'Great Australian Bight','Matthew Flinders, charting the south coast in 1802, caught sharks so large his crew could not haul them aboard. Sailors called every shark a sea dog until the 1500s. The word shark arrived with the Atlantic slave ships and nobody is sure from which language.'],
['spider','The Funnel-web','spider',-33.2,150.4,'Blue Mountains','Convicts and settlers around Sydney Cove learned fast that Australia keeps some of its dangers small. The Sydney funnel-web is among the most venomous spiders on Earth.'],
['snake','The Taipan','snake',-22.5,142.5,'Outback Queensland','The inland taipan carries the most toxic venom of any snake. It was described in 1879, then not seen again by science for ninety years.'],
['croc','The Saltwater Crocodile','lizard',-12.6,132.4,'Arnhem Land','Phillip Parker King charted the northern rivers in 1818 and named one the Alligator River. They were crocodiles, up to six metres long, and they also swim in the sea.'],
['emu','The Emu','penguin',-33,120,'Western Australia','Dutch sailors from the wrecked Vergulde Draeck and Zuytdorp must have met them. Willem de Vlamingh, searching for survivors in 1697, reported giant bird tracks on the shore.',0x5a4a3a],
['kiwi','The Moa','dodo',-44,170,'New Zealand','A flightless bird three metres tall. Polynesian voyagers reached New Zealand around 1300 and within two centuries the moa was gone. Its bones were not recognised until 1839.'],
['orang','The Orangutan','bear',1,113.5,'Borneo','Its name is Malay for person of the forest. A Dutch doctor in Batavia described one in 1641 and reported the local belief that it could talk but chose not to, to avoid being put to work.',0xc0602a],
['panda','The Giant Panda','bear',31,103.5,'Sichuan','Unknown to Europe until 1869, when a French missionary was shown a black and white skin.',0xf4f1e6],
['jaguar','The Jaguar','tiger',-4,-62,'Amazon','Francisco de Orellana drifted the whole length of the Amazon in 1542, the first European to do so. His friar recorded tigers on the banks. They were jaguars.'],
['albatross','The Albatross','albatross',-57,-66,'Cape Horn','In 1719 an officer on a privateer rounding the Horn shot a black albatross, hoping it would change the wind. Coleridge read the story and wrote The Rime of the Ancient Mariner.']
].map(r => ({ id: r[0], name: r[1], kind: r[2], lat: r[3], lng: r[4], where: r[5], text: r[6], col: r[7] }));

const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
const at = (m, x, y, z) => { m.position.set(x, y, z); return m; };
const DARK = std(0x1c1a18), WHITE = std(0xf4f1e6), EYE = new THREE.MeshBasicMaterial({ color: 0x111111 });

// A four-legged body. Everything else is bolted on to it.
function quad(c, o = {}) {
  const g = new THREE.Group(), m = std(c), L = o.L || 1, H = o.H || 0.5, W = o.W || 0.45, leg = o.leg || 0.35, t = o.t || 0.14, hs = o.hs || 0.3, neck = o.neck || 0;
  const body = at(box(L, H, W, m), 0, leg + H / 2, 0); g.add(body); const legs = [];
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(s => { const l = at(box(t, leg, t, m), s[0] * L * 0.38, leg / 2, s[1] * W * 0.32); legs.push(l); g.add(l); });
  const head = new THREE.Group(); head.position.set(L / 2 + hs * 0.25 + neck * 0.3, leg + H * (o.hy || 0.8) + neck, 0); head.add(box(hs * 1.1, hs * 0.9, hs * 0.9, m)); g.add(head);
  if (neck) { const n = at(box(t * 1.2, neck + H * 0.4, t * 1.3, m), L / 2 - 0.02 + neck * 0.15, leg + H * 0.6 + neck / 2, 0); n.rotation.z = -0.3; g.add(n); }
  [-1, 1].forEach(s => head.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), EYE), hs * 0.45, hs * 0.15, s * hs * 0.46)));
  const tail = at(box(0.05, o.tail || 0.25, 0.05, m), -L / 2 - 0.02, leg + H * 0.7, 0); tail.rotation.z = -0.5; g.add(tail);
  return { g, m, body, head, legs, tail, L, H, W, leg, hs };
}
const walk = (q, t, f = 1) => { q.head.rotation.z = Math.sin(t * 1.3 * f) * 0.12; q.tail.rotation.z = -0.5 + Math.sin(t * 3 * f) * 0.3; };

function animal(A) {
  const k = A.kind; let q, anim;
  if (k === 'elephant') {
    q = quad(A.col, { L: 1.1, H: 0.7, W: 0.6, leg: 0.42, t: 0.2, hs: 0.44, hy: 0.7 });
    const trunk = limb(5, 0.15, 0.09, 0.04, q.m); trunk.position.set(q.hs * 0.55, -0.1, 0); trunk.rotation.z = Math.PI + 0.1; q.head.add(trunk);
    [-1, 1].forEach(s => { q.head.add(at(box(0.05, 0.42, 0.34, q.m), -0.08, 0, s * 0.36)); const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.3, 6), WHITE); tusk.rotation.z = -2.2; q.head.add(at(tusk, q.hs * 0.55, -0.22, s * 0.14)); });
    anim = t => { walk(q, t); trunk.userData.joints.forEach((j, i) => { j.rotation.z = Math.sin(t * 1.5 + i * 0.6) * 0.18; }); };
  } else if (k === 'rhino') {
    q = quad(0x8a8478, { L: 1.15, H: 0.6, W: 0.55, leg: 0.3, t: 0.2, hs: 0.4, hy: 0.55 });
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 6), WHITE); horn.rotation.z = -0.4; q.head.add(at(horn, q.hs * 0.5, q.hs * 0.55, 0)); q.g.add(at(box(0.5, 0.08, 0.6, std(0x6f6a60)), 0.1, q.leg + q.H, 0));
  } else if (k === 'bear') {
    q = quad(A.col, { L: 0.95, H: 0.55, W: 0.5, leg: 0.28, t: 0.18, hs: 0.34, hy: 0.75 }); q.head.add(at(box(0.16, 0.14, 0.16, q.m), q.hs * 0.6, -0.06, 0));
    [-1, 1].forEach(s => q.head.add(at(box(0.08, 0.08, 0.06, q.m), -0.05, q.hs * 0.5, s * 0.13)));
  } else if (k === 'lion' || k === 'tiger') {
    q = quad(k === 'lion' ? 0xc9a15a : 0xe08a2a, { L: 1, H: 0.42, W: 0.38, leg: 0.34, t: 0.11, hs: 0.3, tail: 0.5 });
    if (k === 'lion') q.g.add(at(box(0.3, 0.5, 0.48, std(0x6e4a1e)), q.L / 2 - 0.05, q.leg + q.H * 0.7, 0));
    else [-0.3, -0.05, 0.2].forEach(x => q.g.add(at(box(0.06, q.H + 0.02, q.W + 0.02, DARK), x, q.leg + q.H / 2, 0)));
  } else if (k === 'camel' || k === 'llama' || k === 'giraffe') {
    const o = { camel: [0xcfa66a, { L: 1, H: 0.42, leg: 0.55, t: 0.1, neck: 0.4, hs: 0.24 }], llama: [0xefe6d2, { L: 0.75, H: 0.38, leg: 0.42, t: 0.1, neck: 0.42, hs: 0.2 }], giraffe: [0xe0b050, { L: 0.8, H: 0.42, leg: 0.75, t: 0.09, neck: 0.95, hs: 0.2 }] }[k];
    q = quad(o[0], o[1]);
    if (k === 'camel') { const h = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), q.m); h.scale.y = 1.1; q.g.add(at(h, -0.05, q.leg + q.H + 0.08, 0)); }
    if (k === 'giraffe') [[0.2, 0.9], [-0.2, 1.0], [0, 1.1], [0.42, 1.45], [0.5, 1.8]].forEach((p, i) => q.g.add(at(box(0.14, 0.12, i < 3 ? q.W + 0.02 : 0.15, std(0x8a5a22)), p[0], p[1], 0)));
  } else if (k === 'bison') {
    q = quad(0x4a3220, { L: 1.05, H: 0.5, W: 0.48, leg: 0.3, t: 0.14, hs: 0.34, hy: 0.45 }); q.g.add(at(box(0.5, 0.36, 0.52, std(0x33220f)), 0.28, q.leg + q.H + 0.08, 0));
    [-1, 1].forEach(s => { const h = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.16, 5), WHITE); h.rotation.x = s * 0.9; q.head.add(at(h, 0, q.hs * 0.5, s * 0.2)); });
  } else if (k === 'beaver' || k === 'lizard') {
    q = k === 'beaver' ? quad(0x6b4423, { L: 0.7, H: 0.3, W: 0.36, leg: 0.1, t: 0.1, hs: 0.24 }) : quad(0x5d7a45, { L: 1.2, H: 0.22, W: 0.34, leg: 0.12, t: 0.1, hs: 0.22, hy: 0.6 });
    const tl = k === 'beaver' ? box(0.4, 0.05, 0.24, DARK) : limb(5, 0.2, 0.09, 0.02, q.m); tl.position.set(-q.L / 2 - (k === 'beaver' ? 0.18 : 0), q.leg + 0.1, 0); if (k === 'lizard') tl.rotation.z = Math.PI / 2;
    q.g.add(tl); anim = t => { walk(q, t); if (k === 'lizard') tl.userData.joints.forEach((j, i) => { j.rotation.x = Math.sin(t * 2 + i) * 0.25; }); else tl.rotation.z = Math.sin(t * 4) * 0.2; };
  }
  if (q) { const g = q.g; g.userData.anim = anim || (t => { walk(q, t); g.position.y = Math.abs(Math.sin(t * 1.2)) * 0.015; }); return g; }

  const g = new THREE.Group();
  if (k === 'kangaroo') {
    const m = std(A.col || 0xb8763a), body = box(0.3, 0.6, 0.28, m); body.rotation.z = -0.5; g.add(at(body, 0, 0.5, 0)); g.add(at(box(0.2, 0.18, 0.16, m), 0.28, 0.9, 0));
    [-1, 1].forEach(s => { g.add(at(box(0.05, 0.16, 0.04, m), 0.24, 1.06, s * 0.06)); g.add(at(box(0.4, 0.1, 0.1, m), 0.08, 0.05, s * 0.14)); g.add(at(box(0.12, 0.3, 0.1, m), -0.02, 0.24, s * 0.14)); g.add(at(box(0.16, 0.05, 0.05, m), 0.24, 0.6, s * 0.1)); });
    const tail = limb(4, 0.2, 0.07, 0.03, m); tail.rotation.z = 1.9; tail.position.set(-0.2, 0.26, 0); g.add(tail);
    g.userData.anim = t => { const h = Math.max(0, Math.sin(t * 3.2)); g.position.y = h * 0.28; g.rotation.z = -h * 0.12; };
  } else if (k === 'penguin' || k === 'dodo' || k === 'parrot') {
    const c = A.col || { penguin: 0x16181d, dodo: 0x8c8f96, parrot: 0xd0262e }[k], m = std(c), b = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), m); b.scale.set(k === 'dodo' ? 1.15 : 0.85, k === 'dodo' ? 1 : 1.35, 0.9); g.add(at(b, 0, 0.42, 0));
    if (k === 'penguin') { const w = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), WHITE); w.scale.set(0.5, 1.3, 0.75); g.add(at(w, 0.13, 0.4, 0)); }
    const head = at(new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), m), k === 'dodo' ? 0.26 : 0.04, k === 'dodo' ? 0.74 : 0.84, 0); g.add(head);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(k === 'dodo' ? 0.08 : 0.05, k === 'dodo' ? 0.3 : 0.16, 6), std(k === 'parrot' ? 0x222222 : 0xe8a020)); beak.rotation.z = -Math.PI / 2 - (k === 'penguin' ? 0 : 0.5); head.add(at(beak, 0.17, -0.02, 0));
    [-1, 1].forEach(s => { head.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), k === 'penguin' ? new THREE.MeshBasicMaterial({ color: 0xffffff }) : EYE), 0.09, 0.05, s * 0.1)); g.add(at(box(0.05, 0.16, 0.05, std(0xe8a020)), 0.02, 0.08, s * 0.1));
      const wing = at(box(0.2, 0.34, 0.04, k === 'parrot' ? std(0x1f55c0) : m), -0.02, 0.45, s * 0.24); wing.userData.s = s; g.add(wing); });
    if (k === 'parrot') { const tl = box(0.36, 0.05, 0.1, std(0x1f55c0)); tl.rotation.z = 0.7; g.add(at(tl, -0.3, 0.3, 0)); }
    g.userData.anim = t => { g.rotation.z = Math.sin(t * 5) * 0.09; g.children.forEach(c => { if (c.userData.s) c.rotation.x = c.userData.s * (0.15 + Math.max(0, Math.sin(t * 2.5)) * (k === 'penguin' ? 0.9 : 0.5)); }); head.rotation.y = Math.sin(t * 0.8) * 0.5; };
  } else if (k === 'tortoise') {
    const m = std(0x6a7a4a), sh = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 6, 0, 6.3, 0, 1.6), std(0x4f5a34)); sh.scale.y = 0.8; g.add(at(sh, 0, 0.14, 0));
    const head = at(box(0.2, 0.16, 0.16, m), 0.52, 0.22, 0); g.add(head); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(s => g.add(at(box(0.14, 0.16, 0.14, m), s[0] * 0.3, 0.08, s[1] * 0.3)));
    g.userData.anim = t => { head.position.x = 0.46 + Math.sin(t * 0.7) * 0.07; g.position.x = Math.sin(t * 0.3) * 0.1; };
  } else if (k === 'cod') {
    const m = std(0xb9c4c0, { metalness: 0.6, roughness: 0.3 }), fish = new THREE.Group(), b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), m); b.scale.set(2, 0.8, 0.5); fish.add(b);
    const tl = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.26, 4), m); tl.rotation.z = -Math.PI / 2; tl.scale.z = 0.2; fish.add(at(tl, -0.48, 0, 0)); fish.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), EYE), 0.28, 0.04, 0.09));
    const f2 = fish.clone(); g.add(fish, f2);
    g.userData.anim = t => [fish, f2].forEach((f, i) => { const a = (t * 1.4 + i * 2.1) % 4.2, u = a / 1.6; f.visible = u < 1; f.position.set(-0.6 + u * 1.2 + i * 0.2, Math.sin(u * Math.PI) * 0.7 - 0.05, i * 0.5 - 0.25); f.rotation.z = (0.5 - u) * 2; });
  } else if (k === 'albatross') {
    const m = std(0x2a2c33), bird = new THREE.Group(), b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), m); b.scale.x = 2.2; bird.add(b);
    const wings = [-1, 1].map(s => { const p = new THREE.Group(), w = at(box(0.16, 0.025, 0.75, m), 0, 0, s * 0.38); p.add(w); bird.add(p); p.userData.s = s; return p; });
    bird.add(at(box(0.12, 0.03, 0.03, std(0xe8a020)), 0.3, 0, 0)); g.add(bird);
    g.userData.anim = t => { bird.position.set(Math.cos(t * 0.7) * 0.9, 0.9 + Math.sin(t * 1.1) * 0.1, Math.sin(t * 0.7) * 0.9); bird.rotation.y = -t * 0.7 - Math.PI / 2; bird.rotation.x = 0.3; wings.forEach(w => { w.rotation.x = w.userData.s * Math.sin(t * 2.2) * 0.35; }); };
  } else if (k === 'koala') {
    const m = std(0x9a9ea6), tr = std(0x7a5a3a); g.add(at(box(0.12, 1.3, 0.12, tr), 0, 0.65, 0)); const cr = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), std(0x6f9a58)); g.add(at(cr, 0, 1.45, 0));
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), m); g.add(at(b, 0.2, 0.7, 0)); const h = new THREE.Group(); h.add(new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), m)); [-1, 1].forEach(s => h.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), m), 0, 0.1, s * 0.14))); h.add(at(box(0.06, 0.08, 0.06, DARK), 0.14, -0.02, 0)); g.add(at(h, 0.24, 0.95, 0));
    g.userData.anim = t => { h.rotation.y = Math.sin(t * 0.6) * 0.6; cr.rotation.y = t * 0.1; };
  } else if (k === 'shark') {
    const m = std(0x55606e), p = new THREE.Group(), fin = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 3), m); fin.scale.z = 0.25; fin.rotation.z = -0.25; p.add(at(fin, 0.8, 0.16, 0)); const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), m); b.scale.set(2.6, 0.5, 0.7); p.add(at(b, 0.8, -0.06, 0)); g.add(p);
    g.userData.anim = t => { p.rotation.y = -t * 0.8; fin.position.y = 0.14 + Math.sin(t * 2) * 0.04; };
  } else if (k === 'spider') {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), DARK); b.scale.set(1.3, 0.8, 1); g.add(at(b, -0.12, 0.2, 0)); g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), DARK), 0.16, 0.18, 0)); const legs = [];
    for (let i = 0; i < 8; i++) { const s = i < 4 ? 1 : -1, a = (i % 4 - 1.5) * 0.5, l = limb(2, 0.26, 0.03, 0.015, DARK); l.position.set(0.1, 0.2, s * 0.08); l.rotation.set(s * 1.0, -a * s, 0); l.userData.joints[1].rotation.x = s * 1.5; legs.push(l); g.add(l); }
    g.userData.anim = t => { legs.forEach((l, i) => { l.userData.joints[0].rotation.x = Math.sin(t * 6 + i * 1.7) * 0.15; }); g.position.x = Math.sin(t * 0.8) * 0.2; };
  } else if (k === 'snake') {
    const s = limb(9, 0.16, 0.055, 0.02, std(0xa8843a)); s.rotation.z = -Math.PI / 2; s.position.set(-0.6, 0.06, 0); g.add(s); s.userData.joints[0].add(at(box(0.12, 0.1, 0.1, std(0x8a6a2a)), 0, -0.04, 0));
    g.userData.anim = t => { s.userData.joints.forEach((j, i) => { j.rotation.x = Math.sin(t * 3 - i * 0.9) * 0.45; }); };
  } else return creature('whale', A.col);
  return g;
}

function island() {
  const g = new THREE.Group(); const sand = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 8), std(0xe6cf8a)); sand.scale.y = 0.22; g.add(at(sand, 0, -0.02, 0));
  const trunk = limb(4, 0.22, 0.05, 0.035, std(0x6b4a2a)); trunk.position.set(-0.25, 0.08, -0.1); trunk.userData.joints.forEach(j => { j.rotation.z = -0.12; }); g.add(trunk);
  const leaves = []; for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.5, 4), std(0x2f8a3a)); l.scale.z = 0.3; const p = new THREE.Group(); l.position.y = 0.25; p.rotation.set(0, i / 6 * 6.28, 0); const p2 = new THREE.Group(); p2.rotation.z = 1.9; p2.add(l); p.add(p2); p.position.y = 0.22; trunk.userData.tip.add(p); leaves.push(p2); }
  const gold = std(0xffc233, { metalness: 0.8, roughness: 0.3, emissive: 0x8a5a00, emissiveIntensity: 0.7 });
  g.add(at(box(0.3, 0.2, 0.2, std(0x6b3a1a)), 0.2, 0.2, 0.1)); const coins = at(box(0.26, 0.06, 0.16, gold), 0.2, 0.32, 0.1); g.add(coins);
  const x = new THREE.Group(); [0.78, -0.78].forEach(r => { const b = box(0.4, 0.02, 0.08, std(0xc8102e)); b.rotation.y = r; x.add(b); }); g.add(at(x, -0.1, 0.14, 0.38));
  g.userData.anim = t => { leaves.forEach((l, i) => { l.rotation.z = 1.9 + Math.sin(t * 1.6 + i) * 0.08; }); coins.scale.y = 1 + Math.abs(Math.sin(t * 2)) * 0.6; };
  return g;
}

function place(obj, lat, lng, scale, spin) {
  const up = ll2v(lat, lng), a = lng * Math.PI / 180, east = new THREE.Vector3(-Math.sin(a), 0, -Math.cos(a)), south = new THREE.Vector3().crossVectors(east, up);
  const h = new THREE.Group(); h.matrixAutoUpdate = false; h.matrix.makeBasis(east, up, south).scale(new THREE.Vector3(scale, scale, scale)).setPosition(up.clone().multiplyScalar(1.002));
  obj.rotation.y = spin; h.add(obj); h.visible = false; G.scene.add(h);
  G.tick.push((dt, t) => { h.visible = G.reveal > 0.9; if (h.visible) obj.userData.anim(t + lat); });
  return up;
}
export function initFauna(places) {
  G.fauna = [];
  FAUNA.forEach((A, i) => { const v = place(animal(A), A.lat, A.lng, A.kind === 'whale' ? 0.045 : 0.03, (i * 1.7) % 6.28); G.fauna.push({ v, data: A }); });
  places.filter(p => p.type === 'treasure').forEach((p, i) => place(island(), p.lat, p.lng, 0.045, i));
}
