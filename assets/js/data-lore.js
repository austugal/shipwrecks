// Story chapters, legends of the sea, and question pools.

export const CHAPTERS = [
{ id:'c1', n:'I', title:'The Edge of the Map', year:'1497', place:'Lisbon', lat:38.7, lng:-9.1, dist:2.1,
  text:[
   'On the eighth of July 1497, four ships slip down the Tagus. The crowd on the bank is praying. Most of them expect never to see these men again.',
   'Beyond Cape Bojador the old maps stop. Sailors say the sea boils there and the sun turns men to ash. Vasco da Gama goes anyway. He is gone two years, loses two ships and more than half his crew, and comes home with pepper worth sixty times the cost of the voyage.',
   'After that, nothing can stop them. For three centuries the ships go out. A great many do not come back. This is their story.' ],
  fact:'Of about 170 men who sailed with da Gama, around 55 returned.' },
{ id:'c2', n:'II', title:'The Cape of Storms', year:'1533', place:'Cape of Good Hope', lat:-31, lng:17, dist:2.0, focus:'Bom Jesus',
  text:[
   'The road to India runs past the bottom of Africa, where two oceans collide. Bartolomeu Dias named it the Cape of Storms. His king renamed it Good Hope, because kings do not sail there.',
   'In 1533 the Bom Jesus leaves Lisbon heavy with gold coin and German copper and vanishes. In 2008 a geologist mining diamonds on the Namibian shore picks up a strange green ingot. Under the sand lies the ship, with 2,000 gold coins and more than a hundred elephant tusks.',
   'Dias himself is here too. The cape he discovered drowned him in the year 1500.' ],
  fact:'The copper ingots on the Bom Jesus poisoned the sand around her, which kept marine worms from eating the hull.' },
{ id:'c3', n:'III', title:'The River of Silver', year:'1622', place:'The Florida Straits', lat:25, lng:-80, dist:1.9, focus:'Nuestra Señora de Atocha',
  text:[
   'Every year the mountains of Peru and Mexico are emptied into the holds of Spanish galleons. The fleets gather at Havana and run for home through the Florida Straits. They must leave before the hurricanes. Often they are late.',
   'September 1622. The Atocha carries so much silver that loading her took two months. The storm finds her on the second day. She goes down with 260 people and 40 tonnes of treasure.',
   'A chicken farmer named Mel Fisher looks for her for sixteen years. Every morning he tells his crew the same thing: today is the day. On 20 July 1985, it is.' ],
  fact:'In 1715 a single hurricane sank eleven treasure ships in one night. Coins still wash up on that Florida beach after storms.' },
{ id:'c4', n:'IV', title:'Under the Black Flag', year:'1717', place:'The Caribbean', lat:24, lng:-76, dist:2.0, focus:'Whydah Gally',
  text:[
   'Where there is treasure there are thieves. For one wild decade the pirates of Nassau rule the Caribbean. They elect their captains, share the loot by contract and pay compensation for a lost limb.',
   'Sam Bellamy takes 53 ships in a single year. His prize is the Whydah, a slave ship he turns into a pirate flagship. In April 1717 a storm throws her onto Cape Cod with the plunder of fifty vessels aboard. Two men survive.',
   'She was found in 1984. The ship\'s bell settled every argument. It reads: THE WHYDAH GALLY 1716.' ],
  fact:'Blackbeard grounded his flagship Queen Anne\'s Revenge in 1718, possibly on purpose, to cheat his own crew of their share.' },
{ id:'c5', n:'V', title:'The Longest Voyage', year:'1565', place:'The Pacific Ocean', lat:30, lng:-160, dist:2.6, focus:'Santo Cristo de Burgos',
  text:[
   'For 250 years one or two ships a year cross the largest ocean on Earth, from Manila to Acapulco. They carry silk, porcelain and spice east and American silver west. It is the first trade route to circle the globe.',
   'The eastward crossing takes six months. There is nowhere to stop. The crew drink rain and bury their friends at sea.',
   'In 1693 the Santo Cristo de Burgos never arrives. For three centuries the people of the Oregon coast find beeswax and blue china on the beach and tell stories of a treasure ship. In 2022 her timbers were pulled from a sea cave.' ],
  fact:'The navigator who found the route home across the Pacific, Andrés de Urdaneta, was a friar.' },
{ id:'c6', n:'VI', title:'The Unknown South Land', year:'1629', place:'Houtman Abrolhos', lat:-27, lng:116, dist:2.0, focus:'Batavia',
  text:[
   'The Dutch find a faster road to the Indies: ride the roaring westerlies across the bottom of the world, then turn north. Turn too late and a wall of reef is waiting. Nobody yet knows that a continent stands behind it.',
   'June 1629. The Batavia strikes at night. Her commander sails for help. While he is gone a failed apothecary named Jeronimus Cornelisz takes control of the castaways and murders 125 of them. A soldier, Wiebbe Hayes, builds a small stone fort and holds out.',
   'Hayes\'s fort is still standing. It is the oldest European building in Australia.' ],
  fact:'Abrolhos comes from Portuguese. Sailors read it as "abre os olhos": keep your eyes open.' },
{ id:'c7', n:'VII', title:'Here Be Monsters', year:'Always', place:'The Deep', lat:-34.4, lng:18.5, dist:2.3, legend:'adamastor',
  text:[
   'Men who spend months on a black ocean see things. A giant rising out of a storm cloud. Women singing in the surf. An arm, thick as a mast, reaching over the rail.',
   'The mapmakers drew them all in the empty spaces. Some were whales, squid and manatees. Some were fear. A few have never been explained.',
   'Look for the creatures on your globe. Every one of them has a story, and inside every story there is a small piece of truth.' ],
  fact:'The giant squid is real. It grows to 13 metres and was first filmed alive in the deep in 2012.' },
{ id:'c8', n:'VIII', title:'What the Sea Keeps', year:'Today', place:'The Ocean Floor', lat:41.7, lng:-49.9, dist:2.4, focus:'RMS Titanic',
  text:[
   'There are thought to be three million shipwrecks on the floor of the world\'s oceans. Fewer than one in a hundred has been explored.',
   'Robots now dive where no person can. They found Titanic in 1985, Bismarck in 1989, HMAS Sydney in 2008 and Shackleton\'s Endurance in 2022, upright under the Antarctic ice with her name still shining on the stern.',
   'Every wreck is a moment stopped in time. The rest are still down there, waiting. The globe is yours now, Captain.' ],
  fact:'More history lies on the seabed than in all the museums of the world put together.' }
];

// kind picks the 3D creature drawn on the globe.
export const LEGENDS = [
{ id:'adamastor', name:'Adamastor', kind:'storm', lat:-36.5, lng:17.5, where:'Cape of Good Hope', origin:'Portugal, 1572',
  tale:'In the epic poem Os Lusíadas a black cloud rises before da Gama\'s fleet and takes the shape of a giant with a beard of mud and yellow teeth. He is Adamastor, the spirit of the Cape, and he curses every ship that dares to pass him with wreck and ruin.',
  truth:'Luís de Camões invented him, yet the curse was real enough. The Cape coast holds more than 2,000 wrecks. Camões knew the sea well: he survived a shipwreck himself, swimming ashore, the story goes, with his manuscript held above the waves.' },
{ id:'kraken', name:'The Kraken', kind:'kraken', lat:67, lng:4, where:'Norwegian Sea', origin:'Norway, 13th century',
  tale:'Fishermen said the sea would suddenly grow shallow and thick with fish. That meant the Kraken was rising beneath the boat. It was big enough to be mistaken for an island, and when it sank again the whirlpool swallowed everything.',
  truth:'The giant squid, Architeuthis, reaches 13 metres and has the largest eyes of any animal. Dead ones have washed up in Norway for centuries. No one filmed a living one in the deep until 2012.' },
{ id:'dutchman', name:'The Flying Dutchman', kind:'ghost', lat:-37.5, lng:23, where:'Off the Cape', origin:'Sailors\' tale, 1700s',
  tale:'Captain Van der Decken swore he would round the Cape in a storm if it took until Judgement Day. Something took him at his word. His ship still beats against the wind, glowing, and to see her is the worst of omens.',
  truth:'In 1881 a midshipman on HMS Bacchante logged a glowing phantom ship off Australia. He later became King George V. The likely cause is a superior mirage, which lifts the image of a distant ship above the horizon.' },
{ id:'mermaid', name:'Mermaids', kind:'mermaid', lat:19.9, lng:-70.4, where:'Hispaniola', origin:'Worldwide',
  tale:'Half woman, half fish, with a voice no sailor could resist. Those who followed the singing steered onto the rocks.',
  truth:'On 9 January 1493 Columbus wrote that he saw three mermaids rise from the sea, and that they were "not as beautiful as they are painted". He had seen manatees. Their scientific order is still named Sirenia.' },
{ id:'serpent', name:'The Great Sea Serpent', kind:'serpent', lat:-24.7, lng:9.4, where:'South Atlantic', origin:'HMS Daedalus, 1848',
  tale:'On 6 August 1848 the captain and officers of a Royal Navy frigate watched a creature 18 metres long swim past with its head held a metre above the water. It stayed in view for twenty minutes.',
  truth:'Captain M\'Quhae filed an official report and never withdrew it. Candidates include a giant oarfish, a whale and a line of swimming seals. The oarfish grows to 8 metres and looks every bit the part.' },
{ id:'charybdis', name:'Scylla and Charybdis', kind:'whirl', lat:38.25, lng:15.63, where:'Strait of Messina', origin:'Greece, 8th century BC',
  tale:'On one side a six-headed monster that snatched sailors from the deck. On the other a whirlpool that drank the sea three times a day. Odysseus had to choose which to pass. He chose the monster and lost six men.',
  truth:'The Strait of Messina has real whirlpools, raised by tides that run in opposite directions. They are dangerous to small boats to this day.' },
{ id:'caleuche', name:'El Caleuche', kind:'ghost', lat:-42.6, lng:-74.6, where:'Chiloé, Chile', origin:'Chilote legend',
  tale:'A ship of light sails the channels of Chiloé at night, full of music. Her crew are the drowned, brought aboard by sea spirits to live for ever at an endless party. She can dive beneath the waves and vanish in a moment.',
  truth:'The tale may remember real ships. One theory points to a Dutch vessel, the Calanche, lost in these waters in the 1600s.' },
{ id:'mahogany', name:'The Mahogany Ship', kind:'ghost', lat:-38.36, lng:142.38, where:'Warrnambool, Australia', origin:'Victoria, 1836',
  tale:'Shipwrecked sealers walking the dunes found an ancient hull of dark timber, far from the water and unlike any ship they knew. Dozens of people reported it over fifty years. Then the sand moved, and it was gone.',
  truth:'One theory makes her a Portuguese caravel from a secret voyage by Cristóvão de Mendonça in 1522, which would put the Portuguese in Australia 250 years before Cook. It has never been proved. The wreck is still out there under the dunes, and people still search.' },
{ id:'triangle', name:'The Bermuda Triangle', kind:'whirl', lat:26.5, lng:-70.5, where:'Western Atlantic', origin:'United States, 1964',
  tale:'Ships and aircraft enter and are never heard from again. Compasses spin. Radios die. The USS Cyclops vanished here with 306 men and left no trace.',
  truth:'The name was invented by a magazine writer in 1964. Insurers charge no extra to cross it. It is simply one of the busiest and stormiest stretches of sea on Earth.' },
{ id:'umibozu', name:'Umibōzu', kind:'storm', lat:33, lng:139.5, where:'Seas of Japan', origin:'Japan, Edo period',
  tale:'On a calm night a smooth black head as tall as a mountain rises from flat water. It asks for a ladle. Give it one and it will fill your boat with the sea. Wise sailors hand over a ladle with no bottom.',
  truth:'Sudden rogue waves and fast-building squalls on a quiet sea are real, and both can sink a small boat in seconds.' },
{ id:'elmo', name:'St Elmo\'s Fire', kind:'fire', lat:-8, lng:-28, where:'Mid-Atlantic', origin:'Recorded by Pigafetta, 1520',
  tale:'In the worst of the storm a blue flame appears at the masthead and burns without heat. Magellan\'s men wept with relief. They believed their saint had come to stand watch over the ship.',
  truth:'It is plasma. A strong electric field in a thunderstorm makes the air glow around pointed objects like masts.' },
{ id:'mocha', name:'Mocha Dick', kind:'whale', lat:-38.4, lng:-75.5, where:'Mocha Island, Chile', origin:'Whalers\' reports, 1810 to 1838',
  tale:'A white sperm whale, old and scarred, with barnacles on his head. He was said to have fought off a hundred whaleboats and to carry twenty harpoons in his back. He attacked on sight and came to the aid of other whales.',
  truth:'He was real. An account of his death was printed in 1839. Twelve years later Herman Melville changed one word of his name.' },
{ id:'brendan', name:'The Island That Swam', kind:'turtle', lat:50, lng:-32, where:'North Atlantic', origin:'Ireland, 9th century',
  tale:'Saint Brendan and his monks landed on a bare black island to celebrate Easter. When they lit a fire to cook, the island shuddered and began to move. They had been camping on the back of the great fish Jasconius.',
  truth:'The Voyage of Brendan may hold memories of real Irish journeys to the Faroes and Iceland. In 1976 Tim Severin sailed a leather boat from Ireland to Newfoundland to prove it could be done.' },
{ id:'bakunawa', name:'Bakunawa', kind:'serpent', lat:11, lng:123.6, where:'Visayan Sea, Philippines', origin:'Visayan myth',
  tale:'A sea dragon so in love with the seven moons that it rose from the deep and swallowed six of them. When it comes for the last one, the people beat drums and pots until it spits the moon back out.',
  truth:'It is how the islanders explained an eclipse. Magellan\'s chronicler Pigafetta was in these waters in 1521 and recorded the local dread of them.' },
{ id:'lusca', name:'The Lusca', kind:'kraken', lat:24.5, lng:-77.8, where:'Blue holes of Andros', origin:'Bahamas',
  tale:'Half shark, half octopus, as long as a schooner. It lives in the bottomless blue holes of Andros and drags swimmers and small boats under with one sudden pull.',
  truth:'The blue holes are flooded caves. When the tide turns they suck water down with real force, strong enough to pull a boat into a whirlpool.' },
{ id:'taniwha', name:'Taniwha', kind:'serpent', lat:-41.2, lng:174.5, where:'Cook Strait, New Zealand', origin:'Māori tradition',
  tale:'Great water beings that live in deep pools, river bends and dangerous currents. Some devour canoes. Others are guardians: the taniwha Tuhirangi guided the navigator Kupe across the strait.',
  truth:'From 1888 a real dolphin named Pelorus Jack met ships at this strait and escorted them for 24 years. Many Māori knew him as Tuhirangi come back.' },
{ id:'locker', name:'Davy Jones\'s Locker', kind:'kraken', lat:30, lng:-42, where:'The bottom of the sea', origin:'English sailors, 1726',
  tale:'Davy Jones is the fiend who rules the spirits of the deep. He sits in the rigging before hurricanes and wrecks. His locker is the seabed, where drowned sailors and sunken ships are kept.',
  truth:'Nobody knows who Davy Jones was. The name first appears in print in 1726, in a book by Daniel Defoe.' }
];

// Captain's Exam. a = index of the correct option.
export const QUIZ = [
{ q:'Which cape did Bartolomeu Dias first name the Cape of Storms?', o:['Cape Horn','Cape of Good Hope','Cape Verde','Cape Cod'], a:1, x:'King João II renamed it, hoping it opened the way to India.' },
{ q:'What does a mariner\'s astrolabe measure?', o:['Depth of water','Speed of the ship','Height of the sun or a star above the horizon','Direction of north'], a:2, x:'That angle gives the ship\'s latitude.' },
{ q:'What cargo made the "Beeswax Wreck" of Oregon famous?', o:['Beeswax and porcelain','Gold bars','Tea','Cannon'], a:0, x:'She was the Manila galleon Santo Cristo de Burgos, lost in 1693.' },
{ q:'Which disease killed more sailors than storms and battles combined?', o:['Malaria','Plague','Scurvy','Cholera'], a:2, x:'Caused by a lack of vitamin C on long voyages.' },
{ q:'What did Columbus really see when he reported three mermaids?', o:['Seals','Dolphins','Manatees','Driftwood'], a:2, x:'He added that they were not as beautiful as painted.' },
{ q:'Australia\'s oldest known shipwreck, the Tryall, sank in which year?', o:['1522','1622','1770','1788'], a:1, x:'An English East India Company ship, lost off Western Australia.' },
{ q:'Which ship was hunting the Bounty mutineers when she sank on the Great Barrier Reef?', o:['HMS Sirius','HMS Endeavour','HMS Pandora','HMS Beagle'], a:2, x:'The prisoners were kept in a cage nicknamed Pandora\'s Box.' },
{ q:'Where was the 1533 Portuguese ship Bom Jesus found in 2008?', o:['On a beach in Brazil','In a diamond mine on the coast of Namibia','In Lisbon harbour','Under a car park in Goa'], a:1, x:'The sea had been pushed back by miners searching for diamonds.' },
{ q:'What proved that the Whydah wreck was a real pirate ship?', o:['A treasure map','A skull and crossbones flag','The ship\'s bell, with her name on it','A parrot skeleton'], a:2, x:'THE WHYDAH GALLY 1716.' },
{ q:'For how long did the Manila galleons cross the Pacific?', o:['25 years','100 years','250 years','500 years'], a:2, x:'From 1565 to 1815.' },
{ q:'Which Shakespeare play was inspired by the wreck of the Sea Venture on Bermuda?', o:['Hamlet','The Tempest','Othello','Macbeth'], a:1, x:'All 150 castaways survived and built new ships.' },
{ q:'What was a "piece of eight"?', o:['A cannonball','A Spanish silver coin','A slice of ship\'s biscuit','A sail'], a:1, x:'The Spanish dollar, worth eight reales. It became the first world currency.' },
{ q:'How deep does the Titanic lie?', o:['380 metres','1,200 metres','3,800 metres','9,000 metres'], a:2, x:'Nearly four kilometres down.' },
{ q:'The word "Abrolhos" on Australian and Brazilian charts comes from which language?', o:['Dutch','Portuguese','Latin','Malay'], a:1, x:'Sailors read it as "abre os olhos", open your eyes.' },
{ q:'Who was the Flying Dutchman\'s most famous royal witness?', o:['Queen Victoria','The future King George V','Napoleon','Henry the Navigator'], a:1, x:'He logged the sighting as a midshipman in 1881.' },
{ q:'What is the real animal behind the legend of the Kraken?', o:['Blue whale','Giant squid','Great white shark','Manta ray'], a:1, x:'Architeuthis, up to 13 metres long.' },
{ q:'Which giant guards the Cape in the Portuguese epic Os Lusíadas?', o:['Adamastor','Poseidon','Goliath','Atlas'], a:0, x:'Written by Luís de Camões, published in 1572.' },
{ q:'Why did the Swedish warship Vasa sink in 1628?', o:['Enemy fire','She hit a rock','She was top-heavy and rolled over','Fire in the galley'], a:2, x:'She sailed about 1,300 metres.' },
{ q:'Which ship did Ernest Shackleton lose to the Antarctic ice?', o:['Discovery','Endurance','Terra Nova','Fram'], a:1, x:'Found in 2022, 3,008 metres down.' },
{ q:'How many shipwrecks are thought to lie on the ocean floor?', o:['About 3,000','About 30,000','About 300,000','About 3 million'], a:3, x:'A UNESCO estimate. Almost all are unexplored.' },
{ q:'Which navigation problem did the 1707 wreck of HMS Association push Britain to solve?', o:['Finding longitude','Finding latitude','Measuring depth','Predicting tides'], a:0, x:'The Longitude Act followed in 1714.' },
{ q:'What is the oldest European building in Australia?', o:['Sydney Opera House','A fort built by survivors of the Batavia','A Portuguese chapel','Captain Cook\'s cottage'], a:1, x:'Wiebbe Hayes built it in 1629 on West Wallabi Island.' }
];

// Entrance trials.
export const GATE_PLACES = [
{ q:'Mark the cape where Bartolomeu Dias first turned east into the Indian Ocean, in 1488.', lat:-34.4, lng:18.5, name:'Cape of Good Hope' },
{ q:'Mark the strait Magellan found in 1520, the passage from the Atlantic to the Pacific.', lat:-53.5, lng:-70.9, name:'Strait of Magellan' },
{ q:'Mark the city where every Portuguese voyage to India began.', lat:38.7, lng:-9.1, name:'Lisbon' },
{ q:'Mark the coast where the Batavia was wrecked in 1629, on the western edge of the unknown South Land.', lat:-28.5, lng:113.8, name:'Western Australia' },
{ q:'Mark the island harbour where the Spanish treasure fleets gathered before sailing home.', lat:23.1, lng:-82.4, name:'Havana, Cuba' },
{ q:'Mark Goa, the capital of Portuguese India.', lat:15.5, lng:73.8, name:'Goa' },
{ q:'Mark Manila, home port of the galleons that crossed the Pacific.', lat:14.6, lng:120.9, name:'Manila' }
];
export const GATE_WORDS = [
{ w:'LISBOA', clue:'The city on the Tagus where the voyages began, in its own language.' },
{ w:'BATAVIA', clue:'The Dutch capital of the East Indies, and a ship wrecked on Australian reefs.' },
{ w:'CARAVEL', clue:'The small, fast ship that carried the first explorers down the coast of Africa.' },
{ w:'ASTROLABE', clue:'The brass instrument a pilot held up to the sun.' },
{ w:'MAGELLAN', clue:'His fleet was the first to sail around the world. He did not finish the voyage.' },
{ w:'GALLEON', clue:'The great treasure ship of Spain.' },
{ w:'DOUBLOON', clue:'A Spanish gold coin, and a pirate\'s favourite word.' }
];
export const GATE_STARS = [
{ alt:39, port:'Lisbon', others:['Cape Verde','Bergen'] },
{ alt:15, port:'Cape Verde', others:['Lisbon','Bergen'] },
{ alt:60, port:'Bergen', others:['Lisbon','Havana'] },
{ alt:23, port:'Havana', others:['Bergen','Lisbon'] }
];
