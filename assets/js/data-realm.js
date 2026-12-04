// First landfalls, colonies and mysteries, plus the missions and events of the campaign.
// Row: [id, type (landfall / colony / mystery), name, flag, year label, lat, lng, who, text]
export const PLACES = [
['meadows','landfall','L\'Anse aux Meadows','Other','c. 1021',51.6,-55.53,'Norse sailors','The first Europeans in the Americas were Vikings. They built eight turf halls at the tip of Newfoundland, repaired their ships and left. Tree rings cut with iron tools date the camp to the year 1021, almost five centuries before Columbus.'],
['guanahani','landfall','Guanahani','Spain','12 October 1492',24.05,-74.5,'Christopher Columbus','After 36 days at sea a lookout on the Pinta saw white sand in the moonlight. Columbus believed he had reached Asia. He never changed his mind.'],
['cabot','landfall','Cabot\'s Landfall','England','24 June 1497',48.7,-53.1,'John Cabot','A Venetian sailing for England in one small ship, the Matthew. He went ashore once, saw snares and a fire pit, met nobody and claimed the land. The exact place is still argued over. He vanished on his next voyage.'],
['lavrador','landfall','Terra do Lavrador','Portugal','1498',54.5,-57.3,'João Fernandes Lavrador','A farmer from the Azores who went exploring with a royal licence. Lavrador means landholder. His nickname is still on the map: Labrador.'],
['cortereal','landfall','Terra Nova','Portugal','1500',47.6,-52.7,'Gaspar Corte-Real','Portugal\'s claim to the north. Corte-Real charted the coast and its endless cod. Portuguese fishermen worked the Grand Banks for the next 450 years. Their word for cod, bacalhau, was once a name for Newfoundland itself.'],
['cartier','landfall','Gaspé','France','24 July 1534',48.83,-64.48,'Jacques Cartier','He raised a ten-metre cross with the arms of France. Chief Donnacona came out in a canoe to object. Cartier asked the name of the country and was told "kanata", the village. The name stuck.'],
['ponce','landfall','La Florida','Spain','2 April 1513',28.6,-80.6,'Juan Ponce de León','The first known European landing on the mainland of the future United States. He named it for the Easter season, Pascua Florida. The fountain of youth was added to his story after his death.'],
['verrazzano','landfall','New York Bay','France','17 April 1524',40.6,-74.05,'Giovanni da Verrazzano','A Florentine sailing for France anchored in the Narrows and described "a very agreeable place" full of people in canoes. He left the next day. It was 85 years before another European came back.'],
['cabrilho','landfall','San Miguel (San Diego)','Spain','28 September 1542',32.67,-117.24,'João Rodrigues Cabrilho','The first European on the coast of California, sailing for Spain. He has long been called Portuguese, though papers found in 2015 suggest he was born in Spain. He died on the voyage and lies buried on an island that has never been identified.'],
['hawaii','landfall','Waimea, Kauai','England','20 January 1778',21.95,-159.67,'James Cook','The first documented European landing in Hawaii. Cook returned a year later and was killed at Kealakekua Bay. Some old Spanish charts show islands at this latitude, which may record a sighting by Juan Gaetano in 1555. It has never been proved.'],
['duyfken','landfall','Cape York','Netherlands','26 February 1606',-12.2,141.9,'Willem Janszoon','The first recorded Europeans to set foot in Australia came in a tiny Dutch scout ship, the Duyfken. Janszoon thought he was still in New Guinea. He charted 320 km of coast, lost men in a fight with the Wik people and sailed away.'],
['torres','landfall','Torres Strait','Spain','October 1606',-10.5,142.2,'Luís Vaz de Torres','Months after Janszoon, a pilot sailing for Spain threaded the reef-choked strait between Australia and New Guinea. He must have seen the Australian coast. Spain kept his report secret for 150 years.'],
['hartog','landfall','Cape Inscription','Netherlands','25 October 1616',-25.48,112.97,'Dirk Hartog','He nailed a flattened pewter dinner plate to a post to say he had been there. It is the oldest European object found in Australia and is kept in Amsterdam.'],
['tasman','landfall','Van Diemen\'s Land','Netherlands','1 December 1642',-43.0,147.9,'Abel Tasman','The surf was too rough for the boat, so the ship\'s carpenter swam ashore and planted the flag. Tasman then discovered New Zealand, where four of his men were killed in Golden Bay, and sailed all the way round Australia without seeing it.'],
['cook','landfall','Botany Bay','England','29 April 1770',-34.0,151.2,'James Cook','Two Gweagal men stood on the rocks and warned the boats away. Cook landed regardless. Joseph Banks collected so many unknown plants that the bay was named for them.'],
['mendonca','mystery','The Secret Voyage','Portugal','1522?',-37.6,149.9,'Cristóvão de Mendonça','Did the Portuguese chart Australia 250 years before Cook? French maps of the 1540s show a great land called Jave la Grande, copied from lost Portuguese charts. Its coast looks strangely like eastern Australia. Mendonça left Malacca with three caravels in 1521 to look for the Isles of Gold. There the trail ends. Most historians are not convinced. Nobody has disproved it.'],
['kilwa','mystery','The Kilwa Coins','Other','found 1944',-11.2,136.7,'Maurie Isenberg','A bored radar operator fishing on Marchinbar Island picked nine coins out of the sand. Five were minted in Kilwa, an East African sultanate, up to 900 years ago. Nobody knows how they reached northern Australia. A wreck? Traders from Makassar? The Portuguese, who sacked Kilwa in 1505?'],
['carronade','mystery','The Carronade Island Guns','Other','found 1916',-13.93,126.6,'HMAS Encounter','Two bronze guns were found standing upright in the sand of a tiny island off the Kimberley. For decades they were held up as proof of a Portuguese landing. Laboratory tests settled it: they are Southeast Asian swivel guns, probably left by Makassan fishermen around 1800.'],
['timor','colony','Lifau, Timor','Portugal','c. 1515',-9.2,124.3,'Portuguese traders','They came for white sandalwood, worth its weight in silver in China. Dominican friars followed and built a settlement at Lifau. Portugal stayed in East Timor for 460 years, longer than anywhere else in Asia except Macau.'],
['banda','landfall','The Spice Islands','Portugal','1512',-4.52,129.9,'António de Abreu','The whole point of the Age of Discovery was to reach these few small islands, the only place on Earth where nutmeg and cloves grew. Abreu got there within months of the fall of Malacca. His captain Francisco Serrão was shipwrecked, stayed, and wrote letters to his friend Magellan.'],
['brazil','landfall','Porto Seguro','Portugal','22 April 1500',-16.4,-39.06,'Pedro Álvares Cabral','On his way to India with thirteen ships, Cabral swung wide into the Atlantic and found a mountain. He stayed ten days, held a mass on the beach and sent one ship home with the news.'],
['tanegashima','landfall','Tanegashima','Portugal','1543',30.6,131.0,'Portuguese merchants','A Chinese junk carrying three Portuguese was blown ashore on a small Japanese island. The local lord bought their two matchlock guns. Within a year his smiths had copied them. Within thirty, Japan had more firearms than any country in Europe.'],
['dias','landfall','Mossel Bay','Portugal','3 February 1488',-34.18,22.14,'Bartolomeu Dias','A storm blew him south for thirteen days. When he turned east and found no land, then north and found a coast running east, he knew he had passed the end of Africa without seeing it.'],
['calicut','landfall','Calicut','Portugal','20 May 1498',11.38,75.72,'Vasco da Gama','The first man ashore was asked by two Tunisian merchants, in Spanish, "What the devil brought you here?" He answered: "We came to seek Christians and spices."'],
['homonhon','landfall','The Philippines','Spain','16 March 1521',10.73,125.72,'Ferdinand Magellan','A Portuguese captain in Spanish service, three ships left of five. Six weeks later he was killed on the beach at Mactan by the warriors of Lapulapu. One ship, the Victoria, got home with 18 men and the first proof that the world is round.'],
['goa','colony','Goa','Portugal','1510',15.5,73.9,'Afonso de Albuquerque','Capital of the Portuguese State of India for 450 years. At its height "Golden Goa" was bigger than Lisbon. Every India ship was bound here.'],
['malacca','colony','Malacca','Portugal','1511',2.19,102.25,'Afonso de Albuquerque','Whoever holds Malacca, a Portuguese wrote, has his hand on the throat of Venice. Every spice bound for Europe passed through this strait. The fort gate still stands.'],
['macau','colony','Macau','Portugal','1557',22.19,113.54,'Portuguese merchants','A fishing village leased from China that became the only door between China and Japan. One great ship a year carried silk to Nagasaki and came back full of silver. Portugal handed it back in 1999, the last European colony in Asia.'],
['batavia','colony','Batavia','Netherlands','1619',-6.13,106.81,'Jan Pieterszoon Coen','Headquarters of the Dutch East India Company, the first great corporation. Today it is Jakarta.'],
['jamestown','colony','Jamestown','England','1607',37.21,-76.78,'The Virginia Company','The first English colony in America to survive, barely. In the winter of 1609 the settlers ate their horses, then their shoes. The fleet sent to save them was scattered by a hurricane. See the Sea Venture.'],
['quebec','colony','Québec','France','1608',46.81,-71.2,'Samuel de Champlain','A wooden fort where the great river narrows. Of 28 men, 8 lived through the first winter.'],
['cocos','treasure','Cocos Island','Pirates','1820',5.53,-87.06,'The Treasure of Lima','With rebels at the gates, the Spanish of Lima loaded the cathedral\'s gold onto a British ship, the Mary Dear. Her captain cut the guards\' throats and is said to have buried it all here. More than 300 expeditions have dug for it. One hunter stayed 19 years.'],
['oak','treasure','Oak Island','Pirates','since 1795',44.51,-64.29,'The Money Pit','Three boys found a hollow in the ground and started digging. They hit a layer of logs every three metres. People have been digging ever since, and the shaft has flooded every time. Six of them have died. Nobody knows what is down there, if anything.'],
['gardiners','treasure','Gardiners Island','Pirates','1699',41.09,-72.1,'Captain Kidd','The only pirate treasure known for certain to have been buried. Kidd left gold, silver and rubies here on his way to clear his name in Boston. The governor dug it up and used it as evidence to hang him.'],
['norman','treasure','Norman Island','Pirates','1750',18.32,-64.62,'The mutineers of the Guadalupe','A Spanish galleon\'s crew ran off with 55 chests of silver and buried them in the sea caves here. Most was recovered within months. Robert Louis Stevenson heard the story from a relative and wrote Treasure Island.'],
['stemarie','treasure','Île Sainte-Marie','Pirates','1690s',-17.0,49.85,'The pirate republic','A thousand pirates lived on this island off Madagascar, raiding the Mughal treasure ships. Their cemetery is still there, with a skull and crossbones on one of the stones.'],
['labuse','treasure','Mahé, Seychelles','Pirates','1730',-4.62,55.45,'La Buse\'s cryptogram','Olivier Levasseur took a Portuguese treasure ship carrying the Viceroy of Goa and a cross of gold and diamonds. On the gallows he is said to have thrown a coded note into the crowd and shouted: find my treasure, whoever can understand it. The cipher has never been solved.'],
['tortuga','treasure','Tortuga','Pirates','1630',20.05,-72.8,'The Brethren of the Coast','A turtle-shaped rock off Hispaniola where French and English hunters turned buccaneer. They took their name from the boucan, the frame they smoked meat on.'],
['portroyal','treasure','Port Royal','England','7 June 1692',17.94,-76.84,'The wickedest city on Earth','The richest town in the Americas, built by pirates on a spit of sand. At 11:43 in the morning an earthquake turned the sand to liquid and two thirds of the city slid into the harbour. A pocket watch found on the seabed stopped at that minute.'],
['crusoe','treasure','Robinson Crusoe Island','Spain','1704',-33.64,-78.85,'Alexander Selkirk','A Scottish sailor quarrelled with his captain and asked to be put ashore. He lived here alone for four years and four months and gave Daniel Defoe his most famous character. A treasure of Spanish gold is also said to be buried on the island.'],
['trindade','treasure','Trindade','Pirates','1821',-20.5,-29.32,'The treasure of the Cathedral','A volcanic rock a thousand kilometres off Brazil. A dying pirate swore that the church plate of Lima lay buried under a landslide here. An English expedition dug for three months in 1889 and found land crabs.'],
['sydney','colony','Sydney Cove','England','26 January 1788',-33.86,151.21,'Arthur Phillip','Eleven ships, 1,400 people, 15,000 miles. La Pérouse sailed into Botany Bay six days later, exchanged polite visits and sailed off to be wrecked. See La Boussole.']
];

const box = (a, b, c, d) => w => w.lat >= a && w.lat <= b && w.lng >= c && w.lng <= d;
// n: target count. f: filter over logged wrecks, or a function of the save state.
export const MISSIONS = [
{ id: 'm1', t: 'Sign the Articles', d: 'Log your first 10 wrecks.', n: 10, f: () => true, g: 50 },
{ id: 'm2', t: 'Carreira da Índia', d: 'Log 8 Portuguese wrecks.', n: 8, f: w => w.flag === 'Portugal', g: 80 },
{ id: 'm3', t: 'The Plate Fleet', d: 'Log 8 Spanish gold or silver wrecks.', n: 8, f: w => w.flag === 'Spain' && (w.cargo === 'Gold' || w.cargo === 'Silver'), g: 80 },
{ id: 'm4', t: 'Terra Australis', d: 'Log 8 wrecks around Australia and New Zealand.', n: 8, f: box(-52, -9, 110, 180), g: 100 },
{ id: 'm5', t: 'Under the Black Flag', d: 'Log 5 pirate wrecks.', n: 5, f: w => w.flag === 'Pirates', g: 80 },
{ id: 'm6', t: 'Graveyard of the Pacific', d: 'Log 6 wrecks on the Pacific coast of the Americas.', n: 6, f: box(-56, 60, -140, -69.9), g: 80 },
{ id: 'm7', t: 'First Footprints', d: 'Visit 10 landfalls, colonies or mysteries.', n: 10, s: S => S.places.length, g: 80 },
{ id: 'm8', t: 'Here Be Monsters', d: 'Uncover 6 legends of the deep.', n: 6, s: S => S.legends.length, g: 80 },
{ id: 'm9', t: 'The Whole Story', d: 'Finish all 8 chapters of the Voyage.', n: 8, s: S => S.chapters.length, g: 150 },
{ id: 'm10', t: 'Pass the Exam', d: 'Score 6 or more in the Captain\'s Exam.', n: 6, s: S => S.best.quiz || 0, g: 60 },
{ id: 'm12', t: 'The Royal Menagerie', d: 'Chart 15 animals, wonders, mountains or lost places.', n: 15, s: S => S.fauna.length, g: 80 },
{ id: 'm13', t: 'X Marks the Spot', d: 'Visit 5 treasure islands.', n: 5, s: S => S.places.filter(id => PLACES.some(p => p[0] === id && p[1] === 'treasure')).length, g: 100 },
{ id: 'm11', t: 'Royal Cartographer', d: 'Log 100 wrecks.', n: 100, f: () => true, g: 300 }
];

// Each option lists its possible outcomes. One is drawn at random.
export const EVENTS = [
{ t: 'A Storm Gathers', x: 'The glass is falling fast and the sky to the west has gone the colour of slate. The bosun looks at you.', o: [
  { l: 'Reef the sails and ride it out', r: [[10, 'Slow, wet and safe. The crew respect a careful captain.']] },
  { l: 'Run before the wind', r: [[45, 'You outrun the storm and gain two days. A cheer goes up.'], [-20, 'A topmast goes over the side. Repairs are not cheap.']] }] },
{ t: 'Singing off the Bow', x: 'The night watch swear they can hear women singing, somewhere out past the reef.', o: [
  { l: 'Steer well clear', r: [[15, 'A wise choice. At dawn you see the rocks you missed.']] },
  { l: 'Follow the sound', r: [[-25, 'Manatees. And a reef. You scrape off with a damaged rudder.'], [30, 'You find a sheltered cove, fresh water and turtles for the pot.']] }] },
{ t: 'The Stranger\'s Map', x: 'In a harbour tavern, a one-eyed man offers a stained chart. He says it shows where a galleon went down. Twenty doubloons.', o: [
  { l: 'Buy the map', r: [[60, 'It is real. You fish up a chest of blackened silver.'], [-20, 'It shows an island that does not exist.'], [-20, 'On closer study it is a map of his aunt\'s vegetable garden.']] },
  { l: 'Keep your purse shut', r: [[5, 'You buy the crew a round instead. Morale improves.']] }] },
{ t: 'Scurvy', x: 'Gums are bleeding and old wounds are opening. The surgeon has heard that lemons help. The purser says lemons are expensive.', o: [
  { l: 'Buy every lemon in port', r: [[25, 'Within a week the sick are on their feet. You have a crew again.']] },
  { l: 'Press on. It will pass', r: [[-25, 'It does not pass. You bury six men before the next landfall.']] }] },
{ t: 'Sail Ho!', x: 'A ship on the horizon, closing fast. No flag yet.', o: [
  { l: 'Run out the guns', r: [[40, 'Pirates, and badly led. They strike after one broadside.'], [-25, 'A navy frigate. The captain is not amused, and fines you.']] },
  { l: 'Show them your stern', r: [[10, 'You lose them at dusk in a rain squall.']] }] },
{ t: 'Crossing the Line', x: 'You are about to cross the Equator. The old hands are dressing one of their number as King Neptune and eyeing the cabin boys.', o: [
  { l: 'Let them have their ceremony', r: [[20, 'Buckets, tar and a great deal of shouting. The crew have not been so happy in weeks.']] },
  { l: 'Forbid it. There is work to do', r: [[-10, 'The work is done, slowly, in sullen silence.']] }] },
{ t: 'A Bottle in the Waves', x: 'The lookout spots a green glass bottle, corked and sealed with wax, rolling in the swell.', o: [
  { l: 'Haul it aboard', r: [[50, 'Inside, a rolled chart with a cross marked in brown ink.'], [10, 'A letter to a sweetheart in Plymouth. You promise to post it.'], [5, 'Seawater, and a very surprised crab.']] },
  { l: 'Leave it', r: [[0, 'It bobs astern and is gone. You wonder about it for years.']] }] },
{ t: 'Whispers Below Deck', x: 'The cook warns you that the crew are grumbling. Six months out, and no treasure yet.', o: [
  { l: 'Share out some gold now', r: [[-15, 'Costly, but the muttering stops overnight.']] },
  { l: 'Promise them the next wreck', r: [[30, 'They believe you. Luckily you are right.'], [-30, 'They do not believe you. You wake to find the longboat gone.']] }] }
];

export const IDEAS = {
  'Portugal': ['Kingdom of Portugal', 'Feitorias', 'A chain of forts and trading posts from Brazil to Japan.'],
  'Spain': ['Crown of Castile', 'Flota de Indias', 'Two armed treasure fleets a year, for two and a half centuries.'],
  'England': ['Kingdom of England', 'Wooden Walls', 'The navy that started late and finished first.'],
  'Netherlands': ['Dutch Republic', 'The Company', 'The VOC: 4,700 ships and the first shares ever sold.'],
  'France': ['Kingdom of France', 'Voyages of Science', 'Explorers who sailed with botanists and astronomers.'],
  'Pirates': ['The Brethren of the Coast', 'No Prey, No Pay', 'Elected captains, written articles, equal shares.']
};
