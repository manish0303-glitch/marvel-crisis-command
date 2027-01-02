// 36 Marvel Comics Trump Cards across 6 balanced standard dimensions:
// PWR (Power), CMB (Combat), INT (Intellect), HRT (Heart/Empathy), STL (Stealth), MYS (Mystic/Cosmic)

window.DIMENSIONS = [
  { key: 'pwr', label: 'Power', short: 'PWR', color: '#e63946', desc: 'Raw strength, energy output, and durability' },
  { key: 'cmb', label: 'Combat', short: 'CMB', color: '#f77f00', desc: 'Martial skill, reflexes, and tactical fighting' },
  { key: 'int', label: 'Intellect', short: 'INT', color: '#219ebc', desc: 'Genius, science, strategy, and investigation' },
  { key: 'hrt', label: 'Heart', short: 'HRT', color: '#e040fb', desc: 'Empathy, willpower, hope, and moral courage' },
  { key: 'stl', label: 'Stealth', short: 'STL', color: '#2a9d8f', desc: 'Covert ops, espionage, subtlety, and agility' },
  { key: 'mys', label: 'Mystic', short: 'MYS', color: '#7b2cbf', desc: 'Magic, psionics, and cosmic awareness' }
];

window.DIMENSION_MAP = Object.fromEntries(window.DIMENSIONS.map(d => [d.key, d]));

window.TEAMS = {
  'Avengers': { color: '#1d4ed8', bonusDim: 'cmb', bonusVal: 8, desc: 'Earth\'s Mightiest: +8 CMB when 2+ Avengers deploy together' },
  'X-Men': { color: '#ca8a04', bonusDim: 'hrt', bonusVal: 8, desc: 'Mutant Solidarity: +8 HRT when 2+ X-Men deploy together' },
  'Fantastic Four': { color: '#0284c7', bonusDim: 'int', bonusVal: 8, desc: 'First Family: +8 INT when 2+ Fantastic Four deploy together' },
  'Defenders': { color: '#b91c1c', bonusDim: 'stl', bonusVal: 8, desc: 'Street Watch: +8 STL when 2+ Defenders/Street heroes deploy together' },
  'Web-Slingers': { color: '#dc2626', bonusDim: 'hrt', bonusVal: 9, desc: 'Spider-Sense Bond: +9 HRT when 2+ Web-Slingers deploy together' },
  'Guardians': { color: '#7c3aed', bonusDim: 'pwr', bonusVal: 8, desc: 'Galactic Crew: +8 PWR when 2+ Guardians deploy together' },
  'Mystic': { color: '#6d28d9', bonusDim: 'mys', bonusVal: 9, desc: 'Arcane Circle: +9 MYS when 2+ Mystic heroes deploy together' }
};

const CDN_SM = 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/sm/';
const CDN_MD = 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/';

const HERO_IMAGE_SLUGS = {
  'spider-man': '620-spider-man.jpg',
  'iron-man': '346-iron-man.jpg',
  'captain-america': '149-captain-america.jpg',
  'thor': '659-thor.jpg',
  'hulk': '332-hulk.jpg',
  'black-widow': '107-black-widow.jpg',
  'hawkeye': '313-hawkeye.jpg',
  'scarlet-witch': '579-scarlet-witch.jpg',
  'vision': '697-vision.jpg',
  'black-panther': '106-black-panther.jpg',
  'captain-marvel': '157-captain-marvel.jpg',
  'doctor-strange': '226-doctor-strange.jpg',
  'ant-man': '31-ant-man-ii.jpg',
  'ms-marvel': 'LOCAL:assets/heroes/ms-marvel.jpg',
  'wolverine': '717-wolverine.jpg',
  'storm': '638-storm.jpg',
  'cyclops': '196-cyclops.jpg',
  'jean-grey': '356-jean-grey.jpg',
  'professor-x': '527-professor-x.jpg',
  'nightcrawler': '490-nightcrawler.jpg',
  'rogue': '567-rogue.jpg',
  'beast': '75-beast.jpg',
  'gambit': '274-gambit.jpg',
  'magik': 'LOCAL:assets/heroes/magik.jpg',
  'mister-fantastic': '456-mister-fantastic.jpg',
  'invisible-woman': '344-invisible-woman.jpg',
  'human-torch': '333-human-torch.jpg',
  'the-thing': '658-thing.jpg',
  'daredevil': '201-daredevil.jpg',
  'luke-cage': '416-luke-cage.jpg',
  'miles-morales': '622-spider-man.jpg',
  'shang-chi': '587-shang-chi.jpg',
  'star-lord': '630-star-lord.jpg',
  'rocket-raccoon': '566-rocket-raccoon.jpg',
  'groot': '303-groot.jpg',
  'silver-surfer': '598-silver-surfer.jpg'
};

window.HEROES = [
  {
    id: 'spider-man',
    issue: '#01',
    name: 'Spider-Man',
    alias: 'Peter Parker',
    team: 'Web-Slingers',
    tier: 'Icon',
    colors: ['#d90429', '#1d3557'],
    emblem: 'spider',
    quote: 'With great power, there must also come great responsibility.',
    trait: { name: 'Friendly Neighborhood', tag: 'civilian', dim: 'hrt', bonus: 12, desc: '+12 Heart on Civilian & Street crises' },
    stats: { pwr: 76, cmb: 91, int: 88, hrt: 99, stl: 86, mys: 44 }
  },
  {
    id: 'iron-man',
    issue: '#02',
    name: 'Iron Man',
    alias: 'Tony Stark',
    team: 'Avengers',
    tier: 'Icon',
    colors: ['#c1121f', '#ffb703'],
    emblem: 'arc',
    quote: 'Sometimes you gotta run before you can walk.',
    trait: { name: 'Stark Tech Suite', tag: 'tech', dim: 'int', bonus: 12, desc: '+12 Intellect on Tech & Cyber crises' },
    stats: { pwr: 86, cmb: 78, int: 98, hrt: 81, stl: 62, mys: 42 }
  },
  {
    id: 'captain-america',
    issue: '#03',
    name: 'Captain America',
    alias: 'Steve Rogers',
    team: 'Avengers',
    tier: 'Icon',
    colors: ['#1d4ed8', '#dc2626'],
    emblem: 'shield',
    quote: 'Doesn\'t matter what the press says. Plant yourself like a tree and say, No, you move.',
    trait: { name: 'Living Legend', tag: 'civilian', dim: 'hrt', bonus: 12, desc: '+12 Heart on Civilian & Leadership crises' },
    stats: { pwr: 64, cmb: 94, int: 78, hrt: 98, stl: 76, mys: 30 }
  },
  {
    id: 'thor',
    issue: '#04',
    name: 'Thor',
    alias: 'Thor Odinson',
    team: 'Avengers',
    tier: 'Icon',
    colors: ['#1e3a8a', '#991b1b'],
    emblem: 'mjolnir',
    quote: 'Whosoever holds this hammer, if they be worthy, shall possess the power of Thor.',
    trait: { name: 'God of Thunder', tag: 'cosmic', dim: 'pwr', bonus: 12, desc: '+12 Power on Cosmic & Invasion crises' },
    stats: { pwr: 98, cmb: 91, int: 66, hrt: 88, stl: 34, mys: 86 }
  },
  {
    id: 'hulk',
    issue: '#05',
    name: 'The Hulk',
    alias: 'Bruce Banner',
    team: 'Avengers',
    tier: 'Icon',
    colors: ['#15803d', '#581c87'],
    emblem: 'fist',
    quote: 'Hulk is the strongest one there is!',
    trait: { name: 'Unstoppable Rage', tag: 'siege', dim: 'pwr', bonus: 14, desc: '+14 Power on Siege & Monster crises' },
    stats: { pwr: 99, cmb: 84, int: 62, hrt: 74, stl: 16, mys: 38 }
  },
  {
    id: 'black-widow',
    issue: '#06',
    name: 'Black Widow',
    alias: 'Natasha Romanoff',
    team: 'Avengers',
    tier: 'Elite',
    colors: ['#18181b', '#dc2626'],
    emblem: 'hourglass',
    quote: 'I\'ve got red in my ledger. I\'d like to wipe it out.',
    trait: { name: 'Master Spy', tag: 'covert', dim: 'stl', bonus: 12, desc: '+12 Stealth on Covert & Espionage crises' },
    stats: { pwr: 46, cmb: 94, int: 85, hrt: 80, stl: 98, mys: 24 }
  },
  {
    id: 'hawkeye',
    issue: '#07',
    name: 'Hawkeye',
    alias: 'Clint Barton',
    team: 'Avengers',
    tier: 'Veteran',
    colors: ['#5b21b6', '#1e1b4b'],
    emblem: 'arrow',
    quote: 'Okay, look, the city is flying, and I have a bow and arrow. None of this makes sense.',
    trait: { name: 'Trick Shot', tag: 'covert', dim: 'cmb', bonus: 10, desc: '+10 Combat on Covert & Rescue crises' },
    stats: { pwr: 42, cmb: 90, int: 74, hrt: 86, stl: 88, mys: 20 }
  },
  {
    id: 'scarlet-witch',
    issue: '#08',
    name: 'Scarlet Witch',
    alias: 'Wanda Maximoff',
    team: 'Mystic',
    tier: 'Icon',
    colors: ['#9f1239', '#4c0519'],
    emblem: 'crown',
    quote: 'Chaos magic is not a curse—it is the language of possibility.',
    trait: { name: 'Hex Weaver', tag: 'mystic', dim: 'mys', bonus: 12, desc: '+12 Mystic on Arcane & Reality crises' },
    stats: { pwr: 93, cmb: 68, int: 78, hrt: 82, stl: 56, mys: 98 }
  },
  {
    id: 'vision',
    issue: '#09',
    name: 'Vision',
    alias: 'The Synthezoid',
    team: 'Avengers',
    tier: 'Elite',
    colors: ['#047857', '#ca8a04'],
    emblem: 'gem',
    quote: 'Even an android can cry.',
    trait: { name: 'Density Phase', tag: 'tech', dim: 'stl', bonus: 10, desc: '+10 Stealth on Tech & Infiltration crises' },
    stats: { pwr: 84, cmb: 79, int: 91, hrt: 89, stl: 82, mys: 74 }
  },
  {
    id: 'black-panther',
    issue: '#10',
    name: 'Black Panther',
    alias: 'T\'Challa',
    team: 'Avengers',
    tier: 'Icon',
    colors: ['#1f2937', '#7c3aed'],
    emblem: 'panther',
    quote: 'In times of crisis, the wise build bridges while the foolish build barriers.',
    trait: { name: 'Wakandan Strategist', tag: 'tech', dim: 'int', bonus: 10, desc: '+10 Intellect on Tech & Diplomatic crises' },
    stats: { pwr: 72, cmb: 95, int: 93, hrt: 88, stl: 92, mys: 62 }
  },
  {
    id: 'captain-marvel',
    issue: '#11',
    name: 'Captain Marvel',
    alias: 'Carol Danvers',
    team: 'Avengers',
    tier: 'Icon',
    colors: ['#b91c1c', '#1d4ed8'],
    emblem: 'star',
    quote: 'Higher, further, faster.',
    trait: { name: 'Binary Surge', tag: 'cosmic', dim: 'pwr', bonus: 12, desc: '+12 Power on Cosmic & Invasion crises' },
    stats: { pwr: 96, cmb: 86, int: 78, hrt: 87, stl: 48, mys: 82 }
  },
  {
    id: 'doctor-strange',
    issue: '#12',
    name: 'Doctor Strange',
    alias: 'Stephen Strange',
    team: 'Mystic',
    tier: 'Icon',
    colors: ['#1e3a8a', '#b91c1c'],
    emblem: 'eye',
    quote: 'By the Hoary Hosts of Hoggoth, this realm shall stand!',
    trait: { name: 'Sorcerer Supreme', tag: 'mystic', dim: 'mys', bonus: 14, desc: '+14 Mystic on Arcane & Dimensional crises' },
    stats: { pwr: 76, cmb: 68, int: 92, hrt: 85, stl: 70, mys: 99 }
  },
  {
    id: 'ant-man',
    issue: '#13',
    name: 'Ant-Man',
    alias: 'Scott Lang',
    team: 'Avengers',
    tier: 'Veteran',
    colors: ['#b91c1c', '#374151'],
    emblem: 'ant',
    quote: 'I do some dumb things, and the people I love the most pay the price. Not today.',
    trait: { name: 'Subatomic Heist', tag: 'covert', dim: 'stl', bonus: 12, desc: '+12 Stealth on Covert & Tech Heists' },
    stats: { pwr: 66, cmb: 72, int: 83, hrt: 88, stl: 95, mys: 64 }
  },
  {
    id: 'ms-marvel',
    issue: '#14',
    name: 'Ms. Marvel',
    alias: 'Kamala Khan',
    team: 'Defenders',
    tier: 'Rising Star',
    colors: ['#1d4ed8', '#eab308'],
    emblem: 'bolt',
    quote: 'Good isn\'t a thing you are. It\'s a thing you do.',
    trait: { name: 'Jersey City Heart', tag: 'civilian', dim: 'hrt', bonus: 13, desc: '+13 Heart on Civilian & Community crises' },
    stats: { pwr: 73, cmb: 76, int: 78, hrt: 96, stl: 80, mys: 58 }
  },
  {
    id: 'wolverine',
    issue: '#15',
    name: 'Wolverine',
    alias: 'Logan',
    team: 'X-Men',
    tier: 'Icon',
    colors: ['#eab308', '#1e3a8a'],
    emblem: 'claws',
    quote: 'I\'m the best there is at what I do, even when it ain\'t pretty.',
    trait: { name: 'Adamantium Grit', tag: 'siege', dim: 'cmb', bonus: 12, desc: '+12 Combat on Siege & Ambush crises' },
    stats: { pwr: 78, cmb: 98, int: 68, hrt: 81, stl: 84, mys: 36 }
  },
  {
    id: 'storm',
    issue: '#16',
    name: 'Storm',
    alias: 'Ororo Munroe',
    team: 'X-Men',
    tier: 'Icon',
    colors: ['#0f172a', '#eab308'],
    emblem: 'storm',
    quote: 'I am a force of nature, and my will is the sky itself.',
    trait: { name: 'Weather Goddess', tag: 'siege', dim: 'pwr', bonus: 10, desc: '+10 Power on Environmental & Siege crises' },
    stats: { pwr: 91, cmb: 84, int: 82, hrt: 92, stl: 72, mys: 84 }
  },
  {
    id: 'cyclops',
    issue: '#17',
    name: 'Cyclops',
    alias: 'Scott Summers',
    team: 'X-Men',
    tier: 'Elite',
    colors: ['#1e40af', '#dc2626'],
    emblem: 'visor',
    quote: 'Plan B implies we only have 26 plans.',
    trait: { name: 'Field Commander', tag: 'siege', dim: 'int', bonus: 10, desc: '+10 Intellect on Tactical Siege crises' },
    stats: { pwr: 80, cmb: 89, int: 88, hrt: 84, stl: 66, mys: 40 }
  },
  {
    id: 'jean-grey',
    issue: '#18',
    name: 'Jean Grey',
    alias: 'Marvel Girl',
    team: 'X-Men',
    tier: 'Icon',
    colors: ['#15803d', '#eab308'],
    emblem: 'phoenix',
    quote: 'I hear every frightened voice in the city—and I will not let them fall.',
    trait: { name: 'Empathic Telepath', tag: 'psychic', dim: 'mys', bonus: 12, desc: '+12 Mystic on Psychic & Mind crises' },
    stats: { pwr: 92, cmb: 72, int: 84, hrt: 91, stl: 62, mys: 96 }
  },
  {
    id: 'professor-x',
    issue: '#19',
    name: 'Professor X',
    alias: 'Charles Xavier',
    team: 'X-Men',
    tier: 'Icon',
    colors: ['#0369a1', '#eab308'],
    emblem: 'cerebro',
    quote: 'Mutation is the key to our evolution, and compassion is the key to our survival.',
    trait: { name: 'Cerebro Link', tag: 'psychic', dim: 'mys', bonus: 13, desc: '+13 Mystic on Psychic & Diplomatic crises' },
    stats: { pwr: 28, cmb: 32, int: 96, hrt: 90, stl: 74, mys: 97 }
  },
  {
    id: 'nightcrawler',
    issue: '#20',
    name: 'Nightcrawler',
    alias: 'Kurt Wagner',
    team: 'X-Men',
    tier: 'Elite',
    colors: ['#1e3a8a', '#be123c'],
    emblem: 'bamf',
    quote: 'Faith is taking the leap into the dark and trusting you will catch someone.',
    trait: { name: 'BAMF! Rescue', tag: 'civilian', dim: 'stl', bonus: 12, desc: '+12 Stealth on Rescue & Civilian crises' },
    stats: { pwr: 58, cmb: 88, int: 72, hrt: 95, stl: 96, mys: 68 }
  },
  {
    id: 'rogue',
    issue: '#21',
    name: 'Rogue',
    alias: 'Anna Marie',
    team: 'X-Men',
    tier: 'Elite',
    colors: ['#15803d', '#facc15'],
    emblem: 'streak',
    quote: 'Careful, sugah—one touch and your whole playbook is mine.',
    trait: { name: 'Power Siphon', tag: 'siege', dim: 'pwr', bonus: 10, desc: '+10 Power on Super-Villain Siege crises' },
    stats: { pwr: 88, cmb: 85, int: 72, hrt: 87, stl: 64, mys: 66 }
  },
  {
    id: 'beast',
    issue: '#22',
    name: 'Beast',
    alias: 'Hank McCoy',
    team: 'X-Men',
    tier: 'Veteran',
    colors: ['#1d4ed8', '#0f172a'],
    emblem: 'helix',
    quote: 'Oh my stars and garters—science and acrobatics in perfect harmony!',
    trait: { name: 'Bio-Lab Savant', tag: 'tech', dim: 'int', bonus: 12, desc: '+12 Intellect on Bio & Tech crises' },
    stats: { pwr: 70, cmb: 81, int: 95, hrt: 85, stl: 70, mys: 46 }
  },
  {
    id: 'gambit',
    issue: '#23',
    name: 'Gambit',
    alias: 'Remy LeBeau',
    team: 'X-Men',
    tier: 'Veteran',
    colors: ['#7e22ce', '#be123c'],
    emblem: 'card',
    quote: 'Remember it, mon ami—the house never beats Gambit.',
    trait: { name: 'Thieves\' Guild', tag: 'covert', dim: 'stl', bonus: 11, desc: '+11 Stealth on Covert & Heist crises' },
    stats: { pwr: 71, cmb: 87, int: 76, hrt: 77, stl: 91, mys: 48 }
  },
  {
    id: 'magik',
    issue: '#24',
    name: 'Magik',
    alias: 'Illyana Rasputin',
    team: 'Mystic',
    tier: 'Elite',
    colors: ['#111827', '#eab308'],
    emblem: 'sword',
    quote: 'I survived Limbo. Whatever waits behind that portal should be afraid of me.',
    trait: { name: 'Soulsword Rift', tag: 'mystic', dim: 'mys', bonus: 11, desc: '+11 Mystic on Arcane & Demonic crises' },
    stats: { pwr: 80, cmb: 89, int: 74, hrt: 76, stl: 82, mys: 94 }
  },
  {
    id: 'mister-fantastic',
    issue: '#25',
    name: 'Mr. Fantastic',
    alias: 'Reed Richards',
    team: 'Fantastic Four',
    tier: 'Icon',
    colors: ['#0284c7', '#1e3a8a'],
    emblem: 'ff',
    quote: 'Every impossible crisis is just an equation we haven\'t solved yet.',
    trait: { name: 'Smartest Man Alive', tag: 'tech', dim: 'int', bonus: 14, desc: '+14 Intellect on Tech & Multiverse crises' },
    stats: { pwr: 70, cmb: 72, int: 99, hrt: 84, stl: 75, mys: 68 }
  },
  {
    id: 'invisible-woman',
    issue: '#26',
    name: 'Invisible Woman',
    alias: 'Sue Storm',
    team: 'Fantastic Four',
    tier: 'Icon',
    colors: ['#0369a1', '#38bdf8'],
    emblem: 'forcefield',
    quote: 'Underestimate me once. You won\'t get a second chance.',
    trait: { name: 'Force Dome', tag: 'civilian', dim: 'stl', bonus: 11, desc: '+11 Stealth on Covert & Civilian Protection' },
    stats: { pwr: 87, cmb: 77, int: 85, hrt: 92, stl: 96, mys: 64 }
  },
  {
    id: 'human-torch',
    issue: '#27',
    name: 'Human Torch',
    alias: 'Johnny Storm',
    team: 'Fantastic Four',
    tier: 'Veteran',
    colors: ['#ea580c', '#dc2626'],
    emblem: 'flame',
    quote: 'Flame on! Somebody order a supernova?',
    trait: { name: 'Nova Flare', tag: 'siege', dim: 'pwr', bonus: 10, desc: '+10 Power on Siege & Swarm crises' },
    stats: { pwr: 89, cmb: 78, int: 68, hrt: 83, stl: 44, mys: 50 }
  },
  {
    id: 'the-thing',
    issue: '#28',
    name: 'The Thing',
    alias: 'Ben Grimm',
    team: 'Fantastic Four',
    tier: 'Elite',
    colors: ['#c2410c', '#0284c7'],
    emblem: 'rock',
    quote: 'It\'s clobberin\' time—and nobody touches Yancy Street on my watch!',
    trait: { name: 'Heart of Stone & Gold', tag: 'civilian', dim: 'hrt', bonus: 11, desc: '+11 Heart on Civilian & Stand-Your-Ground crises' },
    stats: { pwr: 93, cmb: 86, int: 70, hrt: 93, stl: 26, mys: 30 }
  },
  {
    id: 'daredevil',
    issue: '#29',
    name: 'Daredevil',
    alias: 'Matt Murdock',
    team: 'Defenders',
    tier: 'Icon',
    colors: ['#991b1b', '#450a0a'],
    emblem: 'dd',
    quote: 'Justice isn\'t blind—it listens to every heartbeat in Hell\'s Kitchen.',
    trait: { name: 'Man Without Fear', tag: 'covert', dim: 'hrt', bonus: 11, desc: '+11 Heart on Covert & Psychic Fear crises' },
    stats: { pwr: 52, cmb: 96, int: 82, hrt: 94, stl: 95, mys: 52 }
  },
  {
    id: 'luke-cage',
    issue: '#30',
    name: 'Luke Cage',
    alias: 'Power Man',
    team: 'Defenders',
    tier: 'Veteran',
    colors: ['#ca8a04', '#1f2937'],
    emblem: 'chain',
    quote: 'Sweet Christmas. Always forward, forward always.',
    trait: { name: 'Harlem\'s Shield', tag: 'civilian', dim: 'hrt', bonus: 11, desc: '+11 Heart on Civilian & Street crises' },
    stats: { pwr: 85, cmb: 83, int: 70, hrt: 92, stl: 54, mys: 24 }
  },
  {
    id: 'miles-morales',
    issue: '#31',
    name: 'Miles Morales',
    alias: 'Spider-Man (Brooklyn)',
    team: 'Web-Slingers',
    tier: 'Rising Star',
    colors: ['#111827', '#dc2626'],
    emblem: 'miles',
    quote: 'Everyone keeps telling me how my story is supposed to go. Nah—I\'mma do my own thing.',
    trait: { name: 'Camouflage & Venom', tag: 'covert', dim: 'stl', bonus: 12, desc: '+12 Stealth on Covert & Street crises' },
    stats: { pwr: 77, cmb: 88, int: 84, hrt: 95, stl: 94, mys: 46 }
  },
  {
    id: 'shang-chi',
    issue: '#32',
    name: 'Shang-Chi',
    alias: 'Master of Kung Fu',
    team: 'Defenders',
    tier: 'Elite',
    colors: ['#dc2626', '#f59e0b'],
    emblem: 'rings',
    quote: 'Calm the mind, and even ten thousand blades strike empty air.',
    trait: { name: 'Supreme Martial Artist', tag: 'siege', dim: 'cmb', bonus: 14, desc: '+14 Combat on Duel & Ambush crises' },
    stats: { pwr: 62, cmb: 99, int: 79, hrt: 88, stl: 90, mys: 56 }
  },
  {
    id: 'star-lord',
    issue: '#33',
    name: 'Star-Lord',
    alias: 'Peter Quill',
    team: 'Guardians',
    tier: 'Veteran',
    colors: ['#7f1d1d', '#312e81'],
    emblem: 'helmet',
    quote: 'I have part of a plan—okay, 12 percent of a plan, and a killer mixtape.',
    trait: { name: 'Improvised Gambit', tag: 'cosmic', dim: 'cmb', bonus: 10, desc: '+10 Combat on Cosmic & Heist crises' },
    stats: { pwr: 60, cmb: 82, int: 77, hrt: 83, stl: 81, mys: 54 }
  },
  {
    id: 'rocket-raccoon',
    issue: '#34',
    name: 'Rocket Raccoon',
    alias: 'Subject 89P13',
    team: 'Guardians',
    tier: 'Veteran',
    colors: ['#b45309', '#1e293b'],
    emblem: 'blaster',
    quote: 'Ain\'t no thing like me, \'cept me—and a very big plasma cannon.',
    trait: { name: 'Jury-Rig Genius', tag: 'tech', dim: 'int', bonus: 11, desc: '+11 Intellect on Tech & Cosmic crises' },
    stats: { pwr: 64, cmb: 84, int: 92, hrt: 75, stl: 87, mys: 46 }
  },
  {
    id: 'groot',
    issue: '#35',
    name: 'Groot',
    alias: 'Flora Colossus',
    team: 'Guardians',
    tier: 'Elite',
    colors: ['#3f6212', '#78350f'],
    emblem: 'leaf',
    quote: 'We are Groot.',
    trait: { name: 'Living Canopy', tag: 'civilian', dim: 'hrt', bonus: 12, desc: '+12 Heart on Civilian & Rescue crises' },
    stats: { pwr: 88, cmb: 76, int: 58, hrt: 94, stl: 48, mys: 68 }
  },
  {
    id: 'silver-surfer',
    issue: '#36',
    name: 'Silver Surfer',
    alias: 'Norrin Radd',
    team: 'Guardians',
    tier: 'Cosmic Icon',
    colors: ['#475569', '#0ea5e9'],
    emblem: 'surfer',
    quote: 'To me, my board! I have witnessed worlds die—this one shall endure.',
    trait: { name: 'Power Cosmic', tag: 'cosmic', dim: 'mys', bonus: 13, desc: '+13 Mystic on Cosmic & Endgame crises' },
    stats: { pwr: 97, cmb: 82, int: 86, hrt: 89, stl: 52, mys: 96 }
  }
];

// Attach verified real comic portrait URLs (with SVG emblem fallback on error)
window.HEROES.forEach(h => {
  const slug = HERO_IMAGE_SLUGS[h.id];
  if (!slug) {
    h.image = null;
    h.imageLg = null;
  } else if (slug.startsWith('LOCAL:')) {
    const localPath = slug.slice(6);
    h.image = localPath;
    h.imageLg = localPath;
  } else {
    h.image = CDN_SM + slug;
    h.imageLg = CDN_MD + slug;
  }
});

window.HERO_MAP = Object.fromEntries(window.HEROES.map(h => [h.id, h]));
