// Escalating Marvel Comics Crisis Levels (10 Campaign Levels + 20-Mission Pool + Endless Generator)
// Each mission tests 2-3 Trump Card dimensions, rewarding smart hero combinations—including Heart/Empathy, Stealth, Intellect, Mystic, Combat, and Power!

window.MISSIONS_BY_LEVEL = {
  1: [
    {
      id: 'queens-subway',
      title: 'Subway Collapse in Queens',
      location: 'Queens, New York',
      villain: 'Oscorp Tunnel Collapse',
      tag: 'civilian',
      briefing: 'A rush-hour train is pinned beneath splintered girders while a panicked crowd is seconds from trampling each other. Brute force will bring the ceiling down—this takes empathy, calm leadership, and nimble rescue work.',
      minHeroes: 1,
      maxHeroes: 2,
      targets: { hrt: 92, stl: 82 },
      basePoints: 200
    },
    {
      id: 'hells-kitchen-blackout',
      title: 'Blackout in Hell\'s Kitchen',
      location: 'Hell\'s Kitchen, NYC',
      villain: 'Kingpin\'s Enforcers',
      tag: 'civilian',
      briefing: 'Fisk cut power to six city blocks to cover an armored heist while frightened families shelter in stairwells. Quiet takedowns and neighborhood trust will save the night.',
      minHeroes: 1,
      maxHeroes: 2,
      targets: { hrt: 90, cmb: 88 },
      basePoints: 200
    }
  ],
  2: [
    {
      id: 'aim-virus-lab',
      title: 'A.I.M. Bio-Cipher Breach',
      location: 'Brooklyn Navy Yard',
      villain: 'M.O.D.O.K. & A.I.M.',
      tag: 'tech',
      briefing: 'A.I.M. scientists are uploading a rogue nanite blueprint to city water monitors. Slip past their laser grid and rewrite the firmware before the countdown expires.',
      minHeroes: 1,
      maxHeroes: 2,
      targets: { int: 102, stl: 96 },
      basePoints: 260
    },
    {
      id: 'hydra-listening-post',
      title: 'Hydra Sleeper Vault',
      location: 'S.H.I.E.L.D. Sub-Basement',
      villain: 'Baron Zemo\'s Cell',
      tag: 'covert',
      briefing: 'Hydra moles infiltrated a Helicarrier relay station. Neutralize the squad silently without triggering the dead-man switch.',
      minHeroes: 1,
      maxHeroes: 2,
      targets: { stl: 104, cmb: 100 },
      basePoints: 260
    }
  ],
  3: [
    {
      id: 'runaway-mutant',
      title: 'The Terrified Omega',
      location: 'Jersey City High School',
      villain: 'Uncontrolled Mutant Surge',
      tag: 'civilian',
      briefing: 'A newly awakened teenage mutant is losing control of a plasma storm inside a crowded gymnasium. Attacking them will only escalate the blast—someone with extraordinary heart and psychic or mystical calm must reach them.',
      minHeroes: 1,
      maxHeroes: 2,
      targets: { hrt: 118, mys: 92 },
      basePoints: 320
    },
    {
      id: 'purple-man-broadcast',
      title: 'Voice of Compulsion',
      location: 'Times Square Studio',
      villain: 'Kilgrave (Purple Man)',
      tag: 'psychic',
      briefing: 'Kilgrave hijacked a live broadcast tower and is bending dozens of bystanders to his will. Unbreakable willpower and mental shielding are the only way through.',
      minHeroes: 1,
      maxHeroes: 2,
      targets: { hrt: 116, mys: 96 },
      basePoints: 320
    }
  ],
  4: [
    {
      id: 'rhino-bridge-siege',
      title: 'Sinister Six Bridge Siege',
      location: 'George Washington Bridge',
      villain: 'Doc Ock, Electro & Rhino',
      tag: 'siege',
      briefing: 'Doctor Octopus and Rhino have locked down the upper deck with stolen Stark-tech dampeners. Break the blockade and outthink Octavius\'s neural grid.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { pwr: 126, cmb: 124, int: 114 },
      basePoints: 400
    },
    {
      id: 'sentinel-sweep',
      title: 'Sentinel Factory Activation',
      location: 'Mutant Town Perimeter',
      villain: 'Master Mold Mk. IV',
      tag: 'tech',
      briefing: 'Three Mark-IV Sentinels just came online and are locking onto civilian signatures. Smash their armor, hack their targeting core, and keep every bystander alive.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { pwr: 122, int: 126, hrt: 116 },
      basePoints: 400
    }
  ],
  5: [
    {
      id: 'sanctum-nightmare',
      title: 'Nightmare Over Bleeker Street',
      location: 'Sanctum Sanctorum',
      villain: 'Nightmare & Mindless Ones',
      tag: 'mystic',
      briefing: 'Sleepwalking New Yorkers are marching toward a Dream Dimension rift. Seal the eldritch tear and anchor the city\'s collective hope before Nightmare feeds on their fear.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { mys: 136, hrt: 132, cmb: 116 },
      basePoints: 480
    },
    {
      id: 'latverian-embassy',
      title: 'Doombot Diplomatic Coup',
      location: 'United Nations Plaza',
      villain: 'Doctor Doom',
      tag: 'covert',
      briefing: 'Doctor Doom has locked the Security Council inside an arcane force dome while Doombots swarm the plaza. Disarm his mystical wards, infiltrate the chamber, and outsmart Latveria\'s monarch.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { int: 138, mys: 126, stl: 122 },
      basePoints: 480
    }
  ],
  6: [
    {
      id: 'skrull-infiltration',
      title: 'Secret Invasion: Pentagon',
      location: 'Washington, D.C.',
      villain: 'Super-Skrull Vanguard',
      tag: 'covert',
      briefing: 'Shapeshifting Skrull commandos have replaced half the defense staff. Expose the impostors silently, outfight the Super-Skrull, and prevent a global panic.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { stl: 142, cmb: 138, int: 130 },
      basePoints: 560
    },
    {
      id: 'hand-shadow-ritual',
      title: 'The Beast of the Hand',
      location: 'Midtown Rooftops',
      villain: 'The Hand & Elektra\'s Sect',
      tag: 'covert',
      briefing: 'Hundreds of shadow ninjas are performing a dark resurrection ritual atop Fisk Tower. Match their martial mastery, infiltrate their perimeter, and shatter the mystic focus.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { cmb: 144, stl: 140, mys: 122 },
      basePoints: 560
    }
  ],
  7: [
    {
      id: 'ultron-singularity',
      title: 'Ultron Hive Awakening',
      location: 'Sokovian Orbital Relay',
      villain: 'Ultron Prime',
      tag: 'tech',
      briefing: 'Ultron has hijacked Earth\'s satellite defense grid and is dropping legions of vibranium drones. You need unmatched intellect to sever his hive mind and overwhelming power to survive the swarm.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { int: 152, pwr: 148, cmb: 138 },
      basePoints: 660
    },
    {
      id: 'brood-colony',
      title: 'Brood Hive in Orbit',
      location: 'S.W.O.R.D. Peak Station',
      villain: 'Brood Empress',
      tag: 'cosmic',
      briefing: 'A parasitic Brood armada has latched onto S.W.O.R.D. Station. Protect the surviving crew, purge the psychic queen, and blast the hive clear of Earth\'s atmosphere.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { pwr: 150, mys: 142, hrt: 138 },
      basePoints: 660
    }
  ],
  8: [
    {
      id: 'mephisto-bargain',
      title: 'Mephisto\'s Soul Auction',
      location: 'Manhattan Crossroads',
      villain: 'Mephisto, Lord of Lies',
      tag: 'mystic',
      briefing: 'Mephisto has frozen time across Manhattan and offered desperate citizens seductive bargains for their souls. Only pure, incorruptible empathy and supreme arcane mastery can break his contract.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { hrt: 162, mys: 158, int: 138 },
      basePoints: 760
    },
    {
      id: 'dark-phoenix-echo',
      title: 'Shadow King\'s Astral Eclipse',
      location: 'Astral Plane / Westchester',
      villain: 'The Shadow King',
      tag: 'psychic',
      briefing: 'Amahl Farouk is turning heroes\' deepest doubts into psychic chains across the tri-state area. Fight through illusions with pure heart, psionic power, and stealthy mental strikes.',
      minHeroes: 2,
      maxHeroes: 3,
      targets: { mys: 160, hrt: 156, stl: 142 },
      basePoints: 760
    }
  ],
  9: [
    {
      id: 'galactus-herald',
      title: 'The Devourer\'s Ultimatum',
      location: 'Upper Stratosphere',
      villain: 'Galactus & Terrax',
      tag: 'cosmic',
      briefing: 'Galactus\'s world-ship looms above New York as Terrax shatters the skyline. Hold the cosmic front while assembling the Ultimate Nullifier calibration sequence!',
      minHeroes: 3,
      maxHeroes: 4,
      targets: { pwr: 184, int: 176, mys: 172 },
      basePoints: 900
    },
    {
      id: 'knull-symbiote-tide',
      title: 'King in Black: Symbiote Sky',
      location: 'Darkened New York',
      villain: 'Knull & Symbiote Dragons',
      tag: 'siege',
      briefing: 'An ocean of living darkness has blotted out the sun. Rally a terrified planet, cut through symbiote dragons, and ignite the light that can sever Knull\'s hive!',
      minHeroes: 3,
      maxHeroes: 4,
      targets: { pwr: 182, cmb: 178, hrt: 176 },
      basePoints: 900
    }
  ],
  10: [
    {
      id: 'thanos-infinity-endgame',
      title: 'FINAL CRISIS: Infinity Convergence',
      location: 'Shattered Earth-616 Citadel',
      villain: 'Thanos, The Mad Titan',
      tag: 'cosmic',
      briefing: 'Thanos stands inches from rewriting reality with the Infinity Stones! Victory demands every pillar of heroism: cosmic power to clash with the Titan, mystic control over the Stones, tactical brilliance to turn the tide, and the unbreakable heart of Earth\'s defenders.',
      minHeroes: 3,
      maxHeroes: 4,
      targets: { pwr: 190, cmb: 178, mys: 176, hrt: 184 },
      basePoints: 1250,
      isBoss: true
    }
  ]
};

window.generateEndlessMission = function generateEndlessMission(level) {
  const templates = [
    { title: 'Multiversal Incursion', location: 'Chrono-Rift Sector ' + level, villain: 'Kang the Conqueror', tag: 'tech', dims: ['int', 'mys', 'cmb'] },
    { title: 'Annihilation Wave Breach', location: 'Negative Zone Portal', villain: 'Annihilus', tag: 'cosmic', dims: ['pwr', 'cmb', 'hrt'] },
    { title: 'Dark Dimension Eclipse', location: 'Floating Manhattan', villain: 'Dormammu', tag: 'mystic', dims: ['mys', 'hrt', 'pwr'] },
    { title: 'Shadow Syndicate Uprising', location: 'Global Relay Network', villain: 'The Cabal', tag: 'covert', dims: ['stl', 'int', 'cmb'] },
    { title: 'Hearts of Steel Crisis', location: 'Evacuation Ark ' + level, villain: 'Onslaught Echo', tag: 'civilian', dims: ['hrt', 'mys', 'stl'] }
  ];
  const tpl = templates[(level - 1) % templates.length];
  const scale = 175 + (level - 10) * 14;
  const targets = {};
  tpl.dims.forEach((d, idx) => {
    targets[d] = Math.min(265, scale + (idx === 0 ? 12 : idx === 1 ? 4 : -4));
  });
  return {
    id: `endless-${level}`,
    title: `ENDLESS WAVE ${level}: ${tpl.title}`,
    location: tpl.location,
    villain: tpl.villain,
    tag: tpl.tag,
    briefing: `Reality destabilizes further as ${tpl.villain} launches an Omega-level assault on ${tpl.location}. Assemble your strongest remaining trump cards to hold the line!`,
    minHeroes: 3,
    maxHeroes: 4,
    targets,
    basePoints: 1000 + (level - 10) * 200,
    isBoss: level % 5 === 0
  };
};
