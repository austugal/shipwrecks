// Geography and lost places: mountains, volcanoes, drowned cities, vanished treasures, more wonders.
import * as THREE from 'three';
import { G, ll2v } from './globe.js';
import { std } from './life.js';
import { wonder } from './scenery.js';

// [id, cat, name, kind, lat, lng, where, text, scale]
export const GEO = [
['himalaya','mountain','The Himalaya','range',28.6,85.5,'Roof of the world','The highest mountains on Earth, still rising five millimetres a year. In 1624 the Portuguese Jesuit António de Andrade crossed them disguised as a pilgrim and became the first European to reach Tibet. Everest was worked out to be the tallest in 1852 by an Indian mathematician, Radhanath Sikdar, who never saw it up close.',0.085],
['andes','mountain','The Andes','range',-32.65,-70.0,'South America','The longest mountain chain in the world, 7,000 km from the Caribbean to Cape Horn. The Inca ran a road along the top of it. The silver that filled the Spanish galleons was dug out of its side.',0.07],
['alps','mountain','The Alps','peaks',45.9,7.6,'Europe','In 218 BC Hannibal marched an army and 37 elephants over these passes to attack Rome from behind. Historians still argue about which pass he used.',0.045],
['kili','mountain','Kilimanjaro','peak',-3.07,37.35,'East Africa','In 1848 the missionary Johannes Rebmann reported a mountain with snow on it, three degrees from the Equator. The geographers of London told him it was impossible and that he had seen white rock.',0.05],
['rockies','mountain','The Rocky Mountains','peaks',39.5,-106.5,'North America','Lewis and Clark reached them in 1805 expecting a short carry to a river running west. They found range after range of snow and nearly starved getting across.',0.055],
['atlas','mountain','The Atlas Mountains','peaks',31.1,-7.9,'Morocco','The Greeks said the Titan Atlas stood here holding up the sky. The ocean beyond him took his name: the Atlantic.',0.045],
['table','mountain','Table Mountain','mesa',-33.6,18.9,'Cape of Good Hope','The first European to climb it was the Portuguese admiral António de Saldanha in 1503. He went up to work out where he was. For three centuries its flat top told sailors they had reached the turning point of the world.',0.03],
['fuji','mountain','Mount Fuji','peak',35.36,138.73,'Japan','A near-perfect cone, sacred for a thousand years. It last erupted in 1707 and covered Edo, a hundred kilometres away, in ash.',0.04],
['pico','mountain','Pico','peak',38.47,-28.4,'Azores','The highest mountain in Portugal rises straight out of the mid-Atlantic. Homebound India ships steered for its summit, visible above the clouds from 150 km away.',0.03],
['yellowstone','volcano','Yellowstone','caldera',44.43,-110.59,'Wyoming','A supervolcano. Its last great eruption, 640,000 years ago, buried half of North America in ash. The whole park sits inside the crater, which is why the ground steams.',0.05],
['toba','volcano','Toba','caldera',2.68,98.88,'Sumatra','The largest eruption of the last two million years happened here about 74,000 years ago. The hole it left is a lake 100 km long.',0.05],
['tambora','volcano','Tambora','volcano',-8.25,118.0,'Sumbawa','April 1815: the most powerful eruption in recorded history. Its ash dimmed the sun around the world. In Europe 1816 was the year without a summer. Trapped indoors by the rain, Mary Shelley wrote Frankenstein.',0.045],
['krakatoa','volcano','Krakatoa','volcano',-6.1,105.42,'Sunda Strait','On 27 August 1883 the island blew itself apart with a sound heard 4,800 km away. The waves killed 36,000 people and carried a steamship, the Berouw, more than a kilometre inland.',0.04],
['vesuvius','volcano','Vesuvius','volcano',40.82,14.43,'Bay of Naples','AD 79. Pliny the Elder, admiral of the Roman fleet, launched his galleys across the bay to rescue the people of Pompeii. He died on the beach. His nephew\'s letter about it is the first eyewitness account of an eruption.',0.035],
['thera','volcano','Thera','caldera',36.4,25.4,'Santorini','Around 1600 BC this island exploded and its centre sank into the sea. The wave struck Minoan Crete, the great sea power of the age. Many think the memory of it became the story of Atlantis.',0.035],
['teide','volcano','Teide','volcano',28.27,-16.64,'Tenerife','Columbus passed it in August 1492 on his way out and noted in his log that the mountain was throwing out great flames. His crew took it as a bad omen.',0.035],
['pelee','volcano','Mount Pelée','volcano',14.81,-61.17,'Martinique','On 8 May 1902 a cloud of burning gas rolled down onto the port of Saint-Pierre and killed 28,000 people in two minutes. Sixteen ships burned at anchor. One, the Roddam, cut her cable and escaped.',0.035],
['erebus','volcano','Mount Erebus','volcano',-77.53,167.15,'Antarctica','James Clark Ross found a volcano erupting in the ice in 1841 and named it for his ship. That ship, HMS Erebus, later vanished with Franklin in the Arctic.',0.05],
['maunaloa','volcano','Mauna Loa','volcano',19.48,-155.6,'Hawaii','The largest active volcano on Earth. Measured from the seabed it is taller than Everest. Polynesian navigators found these islands by following the flight of birds.',0.05],
['taupo','volcano','Taupō','caldera',-38.8,175.9,'New Zealand','A supervolcano hiding under a lake. Its eruption around AD 232 turned the sky red as far away as Rome and China. Nobody lived in New Zealand to see it.',0.04],
['atlantis','lost','Atlantis','sea',33.5,-21,'Beyond the Pillars of Hercules','Plato described it around 360 BC: a great island power that sank in a single day and night, nine thousand years before his time. He is the only source. Most scholars think he made it up to teach a lesson about pride. People have looked for it everywhere from Spain to Antarctica.',0.06],
['antillia','lost','The Isle of Seven Cities','sea',33,-45,'Mid-Atlantic','Portuguese legend said that when the Moors conquered Iberia in 714, seven bishops sailed west and founded seven cities on an island called Antillia. It was drawn on charts for a century. When real islands were found, they were named the Antilles.',0.045],
['hybrasil','lost','Hy-Brasil','sea',51.5,-15.5,'West of Ireland','A round island hidden in mist that showed itself one day in every seven years. It stayed on Admiralty charts until 1865.',0.04],
['lyonesse','lost','Lyonesse','sea',49.98,-5.95,'Off Cornwall','A kingdom of 140 churches that sank in one night, leaving a single rider on a white horse to outrun the sea. The Isles of Scilly really were one larger island until rising seas divided it, and at low tide old field walls still run out under the water.',0.035],
['heracleion','lost','Thonis-Heracleion','sea',31.3,30.1,'Bay of Aboukir','A real one. Egypt\'s greatest port before Alexandria slid into the sea about 1,200 years ago and was forgotten. Franck Goddio found it in 2000 under ten metres of water, with 64 ships and statues five metres tall.',0.035],
['pavlopetri','lost','Pavlopetri','sea',36.52,22.99,'Laconia, Greece','The oldest drowned town yet found, five thousand years old, with streets, courtyards and tombs four metres under water. It was spotted in 1967.',0.03],
['yonaguni','lost','The Yonaguni Monument','sea',24.43,123.01,'Ryukyu Islands','A diver looking for sharks in 1986 found what looked like a stepped pyramid 25 metres down. A lost civilisation, or sandstone that happens to break in straight lines? Most geologists say sandstone.',0.035],
['eldorado','lost','El Dorado','gold',4.98,-73.78,'Lake Guatavita','El Dorado was a man: a Muisca chief covered in gold dust who dived into this lake as an offering. Spaniards cut a notch in the crater rim in 1580 to drain it. The notch is still there. So is most of the gold.',0.04],
['cibola','lost','The Seven Cities of Gold','land',35.07,-108.85,'New Mexico','A shipwrecked sailor\'s tale sent Coronado north in 1540 with 300 soldiers to find Cíbola. He found the adobe towns of the Zuni, glowing gold only at sunset.',0.04],
['cityz','lost','The Lost City of Z','land',-12.5,-53.5,'Mato Grosso','Colonel Percy Fawcett walked into the jungle in 1925 to find an ancient city and was never seen again. A hundred people died looking for him. Earthworks of large settlements have since been mapped in the same region.',0.04],
['prester','lost','The Kingdom of Prester John','land',9.0,38.75,'Ethiopia','For 400 years Europe believed in a Christian priest-king beyond the lands of Islam. Portugal sent Pêro da Covilhã to find him in 1487. He reached Ethiopia, found a Christian emperor and was so valued that he was never allowed to leave.',0.04],
['sebastiao','lost','The Sleeping King','land',35.0,-5.9,'Alcácer Quibir','King Sebastião of Portugal rode into battle in Morocco in 1578 and was never seen again. For centuries the Portuguese held that he would return on a foggy morning to save the kingdom. The longing has a name: Sebastianismo.',0.035],
['anian','lost','The Strait of Anián','sea',71,-128,'Arctic Canada','For 300 years mapmakers drew a clear channel across the top of America. Hundreds of men died looking for it. The Northwest Passage exists, and until recently it was frozen solid.',0.04],
['llanganates','lost','The Inca Ransom','gold',-1.15,-78.2,'Llanganates, Ecuador','Atahualpa filled a room with gold to buy his life. When the Spanish killed him anyway, his general Rumiñahui is said to have hidden 750 tons of it in these mountains. A written guide to the hiding place exists. Nobody has made it work.',0.04],
['montezuma','lost','Montezuma\'s Gold','gold',19.75,-98.7,'Valley of Mexico','On the Sad Night of 1520 the Spaniards fled Tenochtitlan loaded with loot. Hundreds drowned in the canals, dragged down by the gold in their pockets. Most of the treasure was never recovered.',0.035],
['kingjohn','lost','King John\'s Jewels','gold',52.8,0.2,'The Wash, England','In 1216 the royal baggage train took a short cut across a tidal estuary and the tide came in. The crown jewels of England went into the mud. The coast has since moved, so they now lie somewhere under farmland.',0.035],
['amber','lost','The Amber Room','gold',54.71,20.51,'Königsberg','A whole room panelled in amber and gold, a gift to Peter the Great. German troops packed it into crates in 1941. It was last seen in Königsberg castle in 1945.',0.035],
['yamashita','lost','Yamashita\'s Gold','gold',16.4,120.6,'Luzon','War loot said to be buried in tunnels in the Philippines in 1945. No hoard has ever been proved to exist, which has stopped nobody from digging.',0.035],
['dutchman','lost','The Lost Dutchman\'s Mine','gold',33.43,-111.37,'Superstition Mountains','A prospector named Jacob Waltz died in 1891 with a box of rich gold ore under his bed and a set of directions nobody could follow.',0.035],
['kruger','lost','The Kruger Millions','gold',-25.5,31.0,'Transvaal','As the British closed in on Pretoria in 1900, the gold reserves of the Boer republic left town by train. What happened next is one of South Africa\'s favourite arguments.',0.035],
['toplitz','lost','Lake Toplitz','gold',47.64,13.93,'Austrian Alps','In the last days of the war the SS sank crates in this black mountain lake. Divers in 1959 found millions in forged British banknotes. The rumoured gold has never turned up.',0.03],
['petra','wonder','Petra','temple',30.33,35.44,'Jordan','A city carved into rose-red cliffs by Arab traders who grew rich on incense caravans. The outside world forgot it for 600 years until a Swiss traveller talked his way in, in disguise, in 1812.',0.04],
['colosseum','wonder','The Colosseum','arena',41.89,12.49,'Rome','Roman writers say that for its opening in AD 80 the arena was flooded and warships fought a sea battle inside it.',0.035],
['parthenon','wonder','The Parthenon','temple',37.97,23.73,'Athens','It stood almost whole for 2,100 years. In 1687 the Ottomans were storing gunpowder in it when a Venetian shell came through the roof.',0.035],
['pharos','wonder','The Lighthouse of Alexandria','tower',31.21,29.89,'Egypt','A hundred metres tall, with a fire at the top that ships could see a day\'s sail away. Earthquakes brought it down by the 1300s. Divers found its blocks on the harbour floor in 1994.',0.04],
['borobudur','wonder','Borobudur','steps',-7.61,110.2,'Java','The largest Buddhist monument on Earth. Among its carvings are ocean-going ships with outriggers, the kind that carried Indonesians to Madagascar. It lay under volcanic ash and jungle until 1814.',0.04],
['lalibela','wonder','Lalibela','steps',12.03,39.04,'Ethiopia','Eleven churches cut downwards into solid rock. The Portuguese priest Francisco Álvares saw them in the 1520s and wrote: "I weary of writing more about these buildings, because it seems to me that I shall not be believed."',0.035],
['alhambra','wonder','The Alhambra','tower',37.18,-3.59,'Granada','The last Moorish palace in Spain surrendered on 2 January 1492. Columbus was in the crowd. Three months later, in the same city, he got his ships.',0.03],
['sagres','wonder','Sagres','pillar',37.0,-8.95,'The end of Europe','The windswept cape where Prince Henry the Navigator lived and planned. The famous school of navigation is mostly legend. The voyages he paid for were real.',0.03]
].map(r => ({ id: r[0], cat: r[1], name: r[2], kind: r[3], lat: r[4], lng: r[5], where: r[6], text: r[7], scale: r[8] }));

const at = (m, x, y, z) => { m.position.set(x, y, z); return m; };
const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
function peak(g, x, z, h, r, rock, snow) {
  const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), rock); c.rotation.y = x * 3; g.add(at(c, x, h / 2, z));
  if (snow) g.add(at(new THREE.Mesh(new THREE.ConeGeometry(r * 0.38, h * 0.36, 6), snow), x, h * 0.83, z));
}
function build(A) {
  const g = new THREE.Group(), k = A.kind, rock = std(0x7d7468), snow = std(0xffffff, { emissive: 0x556070 }); let anim = () => {};
  if (k === 'range') [[-1.1, 0.1, 0.8, 0.5], [-0.6, -0.15, 1.1, 0.55], [0, 0.05, 1.5, 0.62], [0.55, -0.1, 1.15, 0.55], [1.1, 0.12, 0.85, 0.5], [-0.3, 0.3, 0.7, 0.45], [0.35, 0.32, 0.75, 0.45], [1.6, 0, 0.6, 0.4], [-1.6, 0, 0.6, 0.4]].forEach(p => peak(g, p[0], p[1], p[2], p[3], rock, snow));
  else if (k === 'peaks') [[-0.5, 0, 0.8, 0.45], [0, 0.1, 1.1, 0.5], [0.5, -0.05, 0.75, 0.42], [0.1, -0.35, 0.6, 0.4]].forEach(p => peak(g, p[0], p[1], p[2], p[3], rock, snow));
  else if (k === 'peak') peak(g, 0, 0, 1.3, 0.75, std(0x6a6258), snow);
  else if (k === 'mesa') { g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.85, 0.6, 7), rock), 0, 0.3, 0)); const cl = new THREE.Mesh(new THREE.SphereGeometry(0.6, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, depthWrite: false })); cl.scale.y = 0.18; g.add(at(cl, 0, 0.68, 0)); anim = t => { cl.position.x = Math.sin(t * 0.4) * 0.15; }; }
  else if (k === 'volcano' || k === 'caldera') {
    const cal = k === 'caldera', dark = std(0x3a3230), lava = new THREE.MeshBasicMaterial({ color: 0xff6a1a });
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(cal ? 0.75 : 0.22, cal ? 1.1 : 0.85, cal ? 0.3 : 1.0, 9, 1, true), dark), 0, cal ? 0.15 : 0.5, 0));
    const pool = new THREE.Mesh(new THREE.CircleGeometry(cal ? 0.74 : 0.21, 12), lava); pool.rotation.x = -Math.PI / 2; g.add(at(pool, 0, cal ? 0.2 : 0.97, 0));
    if (!cal) [0.6, 2.4, 4.4].forEach(a => { const s = box(0.05, 0.7, 0.03, lava); s.position.set(Math.cos(a) * 0.36, 0.62, Math.sin(a) * 0.36); s.lookAt(0, 1.9, 0); s.rotateX(Math.PI / 2); g.add(s); });
    const sm = new THREE.MeshBasicMaterial({ color: cal ? 0xf2f2f2 : 0x8a8580, transparent: true, opacity: 0.7, depthWrite: false }), puffs = [0, 1, 2, 3].map(i => { const p = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), sm); g.add(p); return p; });
    anim = t => { pool.material.color.setHSL(0.05 + 0.03 * Math.sin(t * 3), 1, 0.5 + 0.1 * Math.sin(t * 5)); puffs.forEach((p, i) => { const u = (t * 0.3 + i / 4) % 1; p.position.set((cal ? Math.cos(i * 2) * 0.4 : 0) + u * 0.35, (cal ? 0.25 : 1.0) + u * 1.1, cal ? Math.sin(i * 2) * 0.4 : 0); p.scale.setScalar(0.5 + u * 1.3); p.visible = u < 0.92; }); };
  } else if (k === 'sea' || k === 'land' || k === 'gold') {
    const st = std(k === 'sea' ? 0x8fb8b0 : 0xd9c9a4); [[-0.4, -0.2, 0.9], [0, -0.3, 0.6], [0.4, -0.15, 1.0], [0.3, 0.3, 0.45], [-0.3, 0.3, 0.7]].forEach(p => { g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, p[2], 7), st), p[0], p[2] / 2 - (k === 'sea' ? 0.15 : 0), p[1])); });
    const fallen = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 7), st); fallen.rotation.z = 1.5; g.add(at(fallen, 0, 0.08, 0.05)); g.add(at(box(0.5, 0.1, 0.24, st), 0.2, k === 'sea' ? 0.82 : 0.97, -0.22));
    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), new THREE.MeshBasicMaterial({ color: k === 'gold' ? 0xffd45a : k === 'sea' ? 0x7fe8ff : 0xfff0b0, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(orb);
    if (k === 'gold') { g.add(at(box(0.34, 0.2, 0.22, std(0x6b3a1a)), 0, 0.1, 0.42)); g.add(at(box(0.3, 0.07, 0.18, std(0xffc233, { metalness: 0.8, roughness: 0.3, emissive: 0x8a5a00 })), 0, 0.23, 0.42)); }
    if (k === 'sea') { const ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.9, 24), new THREE.MeshBasicMaterial({ color: 0xcff4ff, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; g.add(ring); g.userData.ring = ring; }
    anim = t => { orb.position.y = 1.35 + Math.sin(t * 2) * 0.1; orb.rotation.y = t * 2; if (g.userData.ring) g.userData.ring.scale.setScalar(0.8 + ((t * 0.4) % 1) * 0.6); };
  } else if (k === 'temple') { const st = std(A.id === 'petra' ? 0xc97a5a : 0xeee6d2); g.add(at(box(1.1, 0.1, 0.6, st), 0, 0.05, 0)); for (let i = 0; i < 6; i++) [-0.24, 0.24].forEach(z => g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.5, 6), st), -0.45 + i * 0.18, 0.35, z))); g.add(at(box(1.1, 0.08, 0.6, st), 0, 0.64, 0)); g.add(at(box(0.9, 0.09, 0.44, st), 0, 0.72, 0)); g.add(at(box(0.6, 0.08, 0.28, st), 0, 0.8, 0)); }
  else if (k === 'arena') { const st = std(0xe0d2b4); g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.5, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xe0d2b4, side: THREE.DoubleSide, flatShading: true })), 0, 0.25, 0)); g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.06, 20), st), 0, 0.5, 0)); const sand = new THREE.Mesh(new THREE.CircleGeometry(0.58, 20), std(0x2a6f9a)); sand.rotation.x = -Math.PI / 2; g.add(at(sand, 0, 0.12, 0)); g.scale.z = 0.8; }
  else return wonder(k);
  g.userData.anim = anim; return g;
}

export function initGeo() {
  const D2R = Math.PI / 180, items = [];
  GEO.forEach((A, i) => {
    const up = ll2v(A.lat, A.lng), a = A.lng * D2R, east = new THREE.Vector3(-Math.sin(a), 0, -Math.cos(a)), south = new THREE.Vector3().crossVectors(east, up), s = A.scale || 0.04;
    const h = new THREE.Group(), o = build(A); h.matrixAutoUpdate = false; if (A.cat === 'volcano') o.scale.setScalar(0.72); h.matrix.makeBasis(east, up, south).scale(new THREE.Vector3(s, s, s)).setPosition(up.clone().multiplyScalar(1.001));
    if (A.kind !== 'range') o.rotation.y = i * 0.9; h.add(o); h.visible = false; G.scene.add(h); G.fauna.push({ v: up, data: A }); items.push([h, o, A.lat]);
  });
  G.tick.push((dt, t) => { const v = G.reveal > 0.9; items.forEach(it => { it[0].visible = v; if (v && it[1].userData.anim) it[1].userData.anim(t + it[2]); }); });
}
