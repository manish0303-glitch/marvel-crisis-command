// 50-Level Escalating Marvel Comics Campaign + 10 Difficulty/Fog-of-War Tiers (new modifier every 5 levels!)
// Balanced asymptotic target curve so all 50 levels are challenging yet genuinely beatable with smart squad building.

window.DIFFICULTY_TIERS = [
  {
    tier: 1, minLevel: 1, maxLevel: 5,
    name: 'Tier 1: S.H.I.E.L.D. Full Telemetry',
    summary: 'All tactical hints active — ideal for building your core squad.',
    bandJitter: 6,
    hideTraitHints: false,
    hideOutlook: false,
    hideStatHighlights: false,
    hideLiveNumbers: false,
    hideLiveBars: false,
    hideTargetNumbers: false,
    hiddenDimCount: 0
  },
  {
    tier: 2, minLevel: 6, maxLevel: 10,
    name: 'Tier 2: Field Autonomy',
    summary: 'Hero Trait MATCH badges disabled — read traits carefully!',
    bandJitter: 6,
    hideTraitHints: true,
    hideOutlook: false,
    hideStatHighlights: false,
    hideLiveNumbers: false,
    hideLiveBars: false,
    hideTargetNumbers: false,
    hiddenDimCount: 0
  },
  {
    tier: 3, minLevel: 11, maxLevel: 15,
    name: 'Tier 3: Tactical Blackout',
    summary: 'Outlook warnings (Trump Advantage / Tight Clash) offline.',
    bandJitter: 7,
    hideTraitHints: true,
    hideOutlook: true,
    hideStatHighlights: false,
    hideLiveNumbers: false,
    hideLiveBars: false,
    hideTargetNumbers: false,
    hiddenDimCount: 0
  },
  {
    tier: 4, minLevel: 16, maxLevel: 20,
    name: 'Tier 4: Signal Jamming',
    summary: 'Gold stat highlights removed from hero cards.',
    bandJitter: 7,
    hideTraitHints: true,
    hideOutlook: true,
    hideStatHighlights: true,
    hideLiveNumbers: false,
    hideLiveBars: false,
    hideTargetNumbers: false,
    hiddenDimCount: 0
  },
  {
    tier: 5, minLevel: 21, maxLevel: 25,
    name: 'Tier 5: Masked Telemetry',
    summary: 'Live projected squad numbers hidden — judge visually by bars.',
    bandJitter: 8,
    hideTraitHints: true,
    hideOutlook: true,
    hideStatHighlights: true,
    hideLiveNumbers: true,
    hideLiveBars: false,
    hideTargetNumbers: false,
    hiddenDimCount: 0
  },
  {
    tier: 6, minLevel: 26, maxLevel: 30,
    name: 'Tier 6: Fog of War',
    summary: 'All live squad preview bars & totals offline; wider ±9 variance.',
    bandJitter: 9,
    hideTraitHints: true,
    hideOutlook: true,
    hideStatHighlights: true,
    hideLiveNumbers: true,
    hideLiveBars: true,
    hideTargetNumbers: false,
    hiddenDimCount: 0
  },
  {
    tier: 7, minLevel: 31, maxLevel: 35,
    name: 'Tier 7: Comms Severed',
    summary: 'Numeric targets replaced with Threat Ratings (HIGH / OMEGA).',
    bandJitter: 9,
    hideTraitHints: true,
    hideOutlook: true,
    hideStatHighlights: true,
    hideLiveNumbers: true,
    hideLiveBars: true,
    hideTargetNumbers: true,
    hiddenDimCount: 0
  },
  {
    tier: 8, minLevel: 36, maxLevel: 40,
    name: 'Tier 8: Ambush Protocol',
    summary: '1 crisis dimension is CLASSIFIED until clash — deduce it from the briefing!',
    bandJitter: 9,
    hideTraitHints: true,
    hideOutlook: true,
    hideStatHighlights: true,
    hideLiveNumbers: true,
    hideLiveBars: true,
    hideTargetNumbers: true,
    hiddenDimCount: 1
  },
  {
    tier: 9, minLevel: 41, maxLevel: 45,
    name: 'Tier 9: Dark Reign',
    summary: 'Classified dimension + ±10 villain surge + 4-dimension Omega crises.',
    bandJitter: 10,
    hideTraitHints: true,
    hideOutlook: true,
    hideStatHighlights: true,
    hideLiveNumbers: true,
    hideLiveBars: true,
    hideTargetNumbers: true,
    hiddenDimCount: 1
  },
  {
    tier: 10, minLevel: 46, maxLevel: 50,
    name: 'Tier 10: Secret Wars Endgame',
    summary: 'Maximum Fog of War & Multiversal Bosses — up to 5-hero Strike Teams!',
    bandJitter: 10,
    hideTraitHints: true,
    hideOutlook: true,
    hideStatHighlights: true,
    hideLiveNumbers: true,
    hideLiveBars: true,
    hideTargetNumbers: true,
    hiddenDimCount: 1
  }
];

window.getDifficultyTier = function getDifficultyTier(level) {
  const found = window.DIFFICULTY_TIERS.find(t => level >= t.minLevel && level <= t.maxLevel);
  return found || window.DIFFICULTY_TIERS[window.DIFFICULTY_TIERS.length - 1];
};

// 50 Unique Handcrafted Marvel Comics Crisis Situations (Levels 1 - 50)
// Each entry specifies: level, title, location, villain, tag, briefing, minHeroes, maxHeroes, dims (in priority order), isBoss
const CAMPAIGN_SCRIPTS = [
  // TIER 1 (Levels 1-5) — Full Telemetry
  { level: 1, title: 'Subway Collapse in Queens', location: 'Queens, New York', villain: 'Oscorp Tunnel Collapse', tag: 'civilian', minH: 1, maxH: 2, dims: ['hrt', 'stl'],
    briefing: 'A rush-hour train is pinned beneath splintered girders while panicked commuters rush the exits. Brute strength will bring the ceiling down—calm hearts and agile stealth will save everyone.' },
  { level: 2, title: 'Blackout in Hell\'s Kitchen', location: 'Hell\'s Kitchen, NYC', villain: 'Kingpin\'s Enforcers', tag: 'covert', minH: 1, maxH: 2, dims: ['stl', 'cmb'],
    briefing: 'Wilson Fisk killed power to six city blocks to mask an armored heist. Slip through the darkened alleys and neutralize his enforcers before the vault opens.' },
  { level: 3, title: 'A.I.M. Bio-Cipher Breach', location: 'Brooklyn Navy Yard', villain: 'M.O.D.O.K. & A.I.M.', tag: 'tech', minH: 1, maxH: 2, dims: ['int', 'stl'],
    briefing: 'A.I.M. scientists are uploading a rogue nanite blueprint into city water sensors. Bypass their security grid and rewrite the firmware before zero hour.' },
  { level: 4, title: 'The Terrified Omega', location: 'Jersey City High School', villain: 'Uncontrolled Mutant Surge', tag: 'civilian', minH: 1, maxH: 2, dims: ['hrt', 'mys'],
    briefing: 'A newly awakened teenage mutant is losing control of a plasma storm inside a crowded gym. Empathy and calm psychic or mystic shielding are the only way to bring them down safely.' },
  { level: 5, title: 'Sinister Six Bridge Siege', location: 'George Washington Bridge', villain: 'Doc Ock, Electro & Rhino', tag: 'siege', minH: 2, maxH: 3, dims: ['pwr', 'cmb', 'int'], isBoss: true,
    briefing: 'Doctor Octopus and Rhino locked down the upper deck with stolen Stark dampeners. Break the blockade, survive Electro\'s surge, and outthink Octavius\'s neural grid.' },

  // TIER 2 (Levels 6-10) — Trait Badges Off
  { level: 6, title: 'Voice of Compulsion', location: 'Times Square Studio', villain: 'Kilgrave (Purple Man)', tag: 'psychic', minH: 2, maxH: 3, dims: ['hrt', 'mys', 'stl'],
    briefing: 'Kilgrave hijacked a live news broadcast and is bending crowds to his will. Unbreakable willpower, psychic resistance, and a silent approach are essential.' },
  { level: 7, title: 'Hydra Sleeper Vault', location: 'S.H.I.E.L.D. Sub-Basement', villain: 'Baron Zemo\'s Cell', tag: 'covert', minH: 2, maxH: 3, dims: ['stl', 'cmb', 'int'],
    briefing: 'Hydra moles infiltrated a Helicarrier relay bunker. Disarm the dead-man switch, outmaneuver Zemo\'s strike squad, and extract the cipher keys.' },
  { level: 8, title: 'Sentinel Factory Activation', location: 'Mutant Town Perimeter', villain: 'Master Mold Mk. IV', tag: 'tech', minH: 2, maxH: 3, dims: ['int', 'pwr', 'hrt'],
    briefing: 'Three Mark-IV Sentinels just came online and locked onto civilian signatures. Hack their targeting core, shatter their armor, and protect every bystander.' },
  { level: 9, title: 'Nightmare Over Bleeker Street', location: 'Sanctum Sanctorum', villain: 'Nightmare & Mindless Ones', tag: 'mystic', minH: 2, maxH: 3, dims: ['mys', 'hrt', 'cmb'],
    briefing: 'Sleepwalking New Yorkers are marching into a Dream Dimension rift. Seal the eldritch tear and anchor the city\'s courage before Nightmare feeds on their dread.' },
  { level: 10, title: 'Doombot Diplomatic Coup', location: 'United Nations Plaza', villain: 'Doctor Doom', tag: 'tech', minH: 2, maxH: 3, dims: ['int', 'mys', 'pwr'], isBoss: true,
    briefing: 'Doctor Doom sealed the Security Council inside an arcane-tech dome while Doombots swarm the plaza. Outsmart Latveria\'s monarch, break his wards, and withstand his gauntlet blasts.' },

  // TIER 3 (Levels 11-15) — Outlook Warnings Off
  { level: 11, title: 'The Beast of the Hand', location: 'Midtown Rooftops', villain: 'The Hand Shadow Sect', tag: 'covert', minH: 2, maxH: 3, dims: ['cmb', 'stl', 'mys'],
    briefing: 'Hundreds of shadow assassins are completing a dark resurrection rite atop Fisk Tower. Match their blade mastery, pierce their stealth perimeter, and shatter the mystic focus.' },
  { level: 12, title: 'Symbiote Quarantine Riot', location: 'Ravencroft Institute', villain: 'Carnage & Riot', tag: 'siege', minH: 2, maxH: 3, dims: ['pwr', 'cmb', 'hrt'],
    briefing: 'A symbiote outbreak has plunged Ravencroft into chaos while staff remain trapped inside. Contain the rampaging monsters with sheer power, combat skill, and fearless rescue.' },
  { level: 13, title: 'Secret Invasion: Pentagon', location: 'Washington, D.C.', villain: 'Super-Skrull Vanguard', tag: 'covert', minH: 2, maxH: 3, dims: ['stl', 'int', 'cmb'],
    briefing: 'Shapeshifting Skrulls replaced key defense commanders. Unmask the impostors silently, deduce their sleeper protocol, and defeat the Super-Skrull.' },
  { level: 14, title: 'Wakandan Vibranium Heist', location: 'Birnin Zana Mines', villain: 'Ulysses Klaue & Killmonger', tag: 'siege', minH: 2, maxH: 3, dims: ['cmb', 'int', 'stl'],
    briefing: 'Klaue\'s sonic cannon is cracking the Great Mound while mercenaries raid the rail tunnels. Strike unseen, disable the sonic rig, and outfight Killmonger.' },
  { level: 15, title: 'Ultron Hive Awakening', location: 'Sokovian Orbital Relay', villain: 'Ultron Prime', tag: 'tech', minH: 2, maxH: 3, dims: ['int', 'pwr', 'cmb'], isBoss: true,
    briefing: 'Ultron seized Earth\'s defense satellites and dropped legions of vibranium drones. Sever his hive mind with superior intellect while smashing through his steel vanguard.' },

  // TIER 4 (Levels 16-20) — Card Stat Highlights Off
  { level: 16, title: 'Harlem Power Grid Meltdown', location: 'Harlem, NYC', villain: 'Electro & Shocker', tag: 'civilian', minH: 2, maxH: 3, dims: ['hrt', 'int', 'pwr'],
    briefing: 'Overloaded substations are arcing across apartment blocks. Evacuate terrified families, stabilize the transformer grid, and ground Electro\'s storm.' },
  { level: 17, title: 'Brood Hive in Orbit', location: 'S.W.O.R.D. Peak Station', villain: 'Brood Empress', tag: 'cosmic', minH: 2, maxH: 3, dims: ['pwr', 'mys', 'hrt'],
    briefing: 'A parasitic Brood armada latched onto S.W.O.R.D. Station. Protect surviving engineers, resist the Empress\'s psychic lure, and blast the hive from orbit.' },
  { level: 18, title: 'Shadow King\'s Astral Eclipse', location: 'Westchester / Astral Plane', villain: 'Amahl Farouk', tag: 'psychic', minH: 2, maxH: 3, dims: ['mys', 'hrt', 'stl'],
    briefing: 'The Shadow King is twisting heroes\' memories into psychic chains. Slip past his illusions with stealth, unbreakable heart, and supreme telepathic power.' },
  { level: 19, title: 'Atlantean Tidal Ultimatum', location: 'Lower Manhattan Harbor', villain: 'Attuma\'s War Fleet', tag: 'siege', minH: 2, maxH: 3, dims: ['pwr', 'cmb', 'hrt'],
    briefing: 'Tidal walls and Atlantean war-beasts are crashing into Battery Park. Hold the seawall, rally panicked dockworkers, and repel Attuma\'s raiders.' },
  { level: 20, title: 'Mephisto\'s Soul Auction', location: 'Manhattan Crossroads', villain: 'Mephisto, Lord of Lies', tag: 'mystic', minH: 3, maxH: 4, dims: ['hrt', 'mys', 'int'], isBoss: true,
    briefing: 'Mephisto froze time across Midtown to tempt desperate souls into infernal pacts. Break his contract with incorruptible empathy, arcane mastery, and razor-sharp logic.' },

  // TIER 5 (Levels 21-25) — Live Projected Numbers Hidden
  { level: 21, title: 'Negative Zone Containment Breach', location: 'Baxter Building', villain: 'Annihilus Swarm', tag: 'tech', minH: 3, maxH: 4, dims: ['int', 'pwr', 'cmb'],
    briefing: 'Reed\'s Negative Zone portal snapped open as insectoid hordes pour down 42nd Street. Seal the spatial conduit while holding back Annihilus\'s vanguard.' },
  { level: 22, title: 'Madripoor Black Market Auction', location: 'Lowtown, Madripoor', villain: 'Viper & Taskmaster', tag: 'covert', minH: 3, maxH: 4, dims: ['stl', 'cmb', 'int'],
    briefing: 'Stolen Pym particles are going to the highest bidder in Madripoor\'s underworld. Infiltrate undetected, outduel Taskmaster, and trace the buyer network.' },
  { level: 23, title: 'Limbo Demon Incursion', location: 'Central Park', villain: 'Belasco & S\'ym', tag: 'mystic', minH: 3, maxH: 4, dims: ['mys', 'cmb', 'pwr'],
    briefing: 'Stepping discs have opened across Central Park, unleashing demonic packs. Cut through the swarm, match Belasco\'s sorcery, and slam the gates of Limbo shut.' },
  { level: 24, title: 'Krakoan Gate Sabotage', location: 'Pacific Reef Outpost', villain: 'Orchis Strike Team', tag: 'tech', minH: 3, maxH: 4, dims: ['int', 'stl', 'hrt'],
    briefing: 'Orchis planted dampening charges on a humanitarian Krakoan rescue gate. Disarm the tech silently, save stranded refugees, and preserve mutant-human trust.' },
  { level: 25, title: 'Thanos\'s Black Order Assault', location: 'Wakandan Golden City', villain: 'Proxima, Corvus & Ebony Maw', tag: 'cosmic', minH: 3, maxH: 4, dims: ['pwr', 'cmb', 'mys'], isBoss: true,
    briefing: 'The Black Order dropped from orbit demanding Earth\'s Infinity relics. Clash with Proxima and Corvus while shattering Ebony Maw\'s telekinetic siege.' },

  // TIER 6 (Levels 26-30) — Fog of War (Live Bars & Totals Offline)
  { level: 26, title: 'Helicarrier Freefall', location: 'Hudson River Airspace', villain: 'A.I.M. Saboteurs', tag: 'civilian', minH: 3, maxH: 4, dims: ['hrt', 'int', 'pwr'],
    briefing: 'Three turbine rotors blew out above Manhattan! Keep terrified crew members alive, reboot the flight computer, and physically steer the giant vessel clear of skyscrapers.' },
  { level: 27, title: 'Kree Accuser Judgment', location: 'Upper Atmosphere', villain: 'Ronan the Accuser', tag: 'cosmic', minH: 3, maxH: 4, dims: ['pwr', 'cmb', 'int'],
    briefing: 'Ronan\'s Dark Aster has locked orbital warheads onto Earth\'s capitals. Board the warship, duel the Accuser\'s Universal Weapon, and disable the firing matrix.' },
  { level: 28, title: 'Coven of the Darkhold', location: 'Mount Wundagore', villain: 'Chthon\'s Acolytes', tag: 'mystic', minH: 3, maxH: 4, dims: ['mys', 'hrt', 'stl'],
    briefing: 'Corrupted scholars are reading the Darkhold beneath Wundagore. Sneak inside the sanctum, resist the Elder God\'s temptation, and banish the forbidden spell.' },
  { level: 29, title: 'Weapon Plus Lab Uprising', location: 'Arctic Facility', villain: 'Lady Deathstrike & Omega Red', tag: 'covert', minH: 3, maxH: 4, dims: ['cmb', 'stl', 'pwr'],
    briefing: 'A covert arctic lab is deploying cybernetic assassins. Breach the snowbound bunker unseen, survive Omega Red\'s coils, and shut down the cryo-chambers.' },
  { level: 30, title: 'Galactus\'s Herald Arrives', location: 'Stratosphere Above NYC', villain: 'Galactus & Terrax', tag: 'cosmic', minH: 3, maxH: 4, dims: ['pwr', 'int', 'mys'], isBoss: true,
    briefing: 'The World-Ship Taa II eclipses the sun as Terrax splits the skyline! Hold the cosmic frontline while calibrating the Ultimate Nullifier resonance.' },

  // TIER 7 (Levels 31-35) — Numeric Targets Masked to Threat Levels
  { level: 31, title: 'Magneto\'s Orbital EMP', location: 'Asteroid M', villain: 'Acolytes & Magneto', tag: 'siege', minH: 3, maxH: 4, dims: ['pwr', 'int', 'hrt'],
    briefing: 'An electromagnetic pulse from Asteroid M threatens every hospital on Earth. Reach Magneto\'s conscience, shield critical tech, and weather the magnetic maelstrom.' },
  { level: 32, title: 'Mandarin\'s Ten Rings Temple', location: 'Valley of Spirits', villain: 'The Mandarin', tag: 'siege', minH: 3, maxH: 4, dims: ['cmb', 'mys', 'stl'],
    briefing: 'The Mandarin awakened ancient alien energy conduits beneath the mountains. Infiltrate the fortress, outfight his elite guard, and neutralize the rings\' mystic resonance.' },
  { level: 33, title: 'Phalanx Techno-Virus Wave', location: 'Global Relay Towers', villain: 'Phalanx Collective', tag: 'tech', minH: 3, maxH: 4, dims: ['int', 'stl', 'pwr'],
    briefing: 'A techno-organic hive mind is assimilating cities into living circuitry. Slip past infected drones, write a polymorphic cure, and smash the primary Spire.' },
  { level: 34, title: 'Emma\'s Shattered Mindscape', location: 'Central London', villain: 'Cassandra Nova', tag: 'psychic', minH: 3, maxH: 4, dims: ['mys', 'hrt', 'int'],
    briefing: 'Cassandra Nova froze eight million minds in synchronized terror. Outwit her psychic traps, project overwhelming empathy, and break her astral grip.' },
  { level: 35, title: 'King in Black: Symbiote Sky', location: 'Darkened New York', villain: 'Knull & Symbiote Dragons', tag: 'siege', minH: 3, maxH: 4, dims: ['pwr', 'cmb', 'hrt'], isBoss: true,
    briefing: 'A living tide of darkness has blotted out the sky. Cut through symbiote dragons, rally a frightened planet, and ignite the light that severs Knull\'s hive.' },

  // TIER 8 (Levels 36-40) — 1 Dimension CLASSIFIED (Deduce from Briefing!)
  { level: 36, title: 'Kang\'s Chronopolis Rift', location: 'Shattered Times Square', villain: 'Kang the Conqueror', tag: 'tech', minH: 3, maxH: 4, dims: ['int', 'cmb', 'mys'],
    briefing: 'Kang collapsed three centuries into Midtown with temporal weapons and arcane chrono-anchors. You\'ll need top-tier science, fierce combat skill, and mystic mastery to stabilize time.' },
  { level: 37, title: 'Midnight Evacuation of Genosha', location: 'Genosha Coastline', villain: 'Nimrod Hunter Squad', tag: 'civilian', minH: 3, maxH: 4, dims: ['hrt', 'stl', 'pwr'],
    briefing: 'Adaptive Nimrod sentinels are hunting civilian transports at midnight. Move refugees through the shadows, inspire hope under fire, and hold off Nimrod\'s sheer firepower.' },
  { level: 38, title: 'Dormammu\'s Dark Convergence', location: 'Floating Greenwich Village', villain: 'Dormammu', tag: 'mystic', minH: 3, maxH: 4, dims: ['mys', 'pwr', 'hrt'],
    briefing: 'The Dread One is pulling Manhattan straight into the Dark Dimension! Combine supreme sorcery, raw cosmic strength, and unshakable human heart to repel Dormammu.' },
  { level: 39, title: 'Cabal Black-Site Protocol', location: 'Latverian Border Vault', villain: 'Norman Osborn\'s Cabal', tag: 'covert', minH: 3, maxH: 4, dims: ['stl', 'int', 'cmb'],
    briefing: 'The Cabal armed a doomsday satellite beneath a hidden mountain vault. Penetrate the vault unseen, crack Osborn\'s encryption, and defeat the Iron Patriot guard.' },
  { level: 40, title: 'Onslaught Awakens', location: 'Central Park Citadel', villain: 'Onslaught', tag: 'psychic', minH: 3, maxH: 4, dims: ['mys', 'pwr', 'hrt', 'cmb'], isBoss: true,
    briefing: 'The psychic juggernaut Onslaught is absorbing Earth\'s heroes! Match his astral fury, shatter his psionic armor with raw power and combat skill, and anchor every hero\'s heart.' },

  // TIER 9 (Levels 41-45) — Dark Reign (4-Dim Crises + Classified + Up to 5 Heroes)
  { level: 41, title: 'Shi\'ar Imperial Star-Fleet', location: 'Lunar Blue Area', villain: 'Vulcan & Imperial Guard', tag: 'cosmic', minH: 3, maxH: 5, dims: ['pwr', 'cmb', 'mys', 'int'],
    briefing: 'Emperor Vulcan\'s armada is scorching the Moon. Meet his energy projection head-on, outduel the Imperial Guard, counter alien psionics, and outsmart their fleet tactics.' },
  { level: 42, title: 'World War: Gamma Meltdown', location: 'Midtown Crater', villain: 'Maestro & Gamma Legion', tag: 'siege', minH: 3, maxH: 5, dims: ['pwr', 'hrt', 'cmb', 'int'],
    briefing: 'A future tyrant Maestro brought a gamma army to Manhattan! Stand toe-to-toe in strength and combat, engineer a gamma siphon, and keep civilians safe through sheer heart.' },
  { level: 43, title: 'Spider-Verse Inheritor Hunt', location: 'Multiversal Web Loom', villain: 'Morlun & The Inheritors', tag: 'covert', minH: 3, maxH: 5, dims: ['stl', 'cmb', 'hrt', 'mys'],
    briefing: 'Totem hunters are stalking heroes across dimensional alleyways. Evade Morlun in the shadows, match his ferocious melee, protect the Web of Life with mystic power, and never abandon a teammate.' },
  { level: 44, title: 'Apocalypse\'s Four Horsemen', location: 'Cairo Pyramid Spire', villain: 'En Sabah Nur', tag: 'siege', minH: 3, maxH: 5, dims: ['pwr', 'cmb', 'int', 'mys'],
    briefing: 'Apocalypse raised a celestial citadel above Cairo. Dismantle Celestial tech, defeat all four Horsemen in battle, break their psychic oaths, and match Apocalypse\'s raw might.' },
  { level: 45, title: 'Infinity Gauntlet Reckoning', location: 'Titan Orbital Ruins', villain: 'Thanos, The Mad Titan', tag: 'cosmic', minH: 3, maxH: 5, dims: ['pwr', 'mys', 'hrt', 'cmb'], isBoss: true,
    briefing: 'Thanos wields five Infinity Stones! Only a legendary strike team uniting cosmic power, mystic stone-control, martial brilliance, and Earth\'s unbreakable heart can pry the Gauntlet loose.' },

  // TIER 10 (Levels 46-50) — Secret Wars Endgame (Full Fog of War + 5-Hero Omega Gauntlet)
  { level: 46, title: 'Incursion Zero: Earth-1610', location: 'Colliding Horizons', villain: 'The Makers & Black Swans', tag: 'tech', minH: 4, maxH: 5, dims: ['int', 'mys', 'stl', 'pwr'],
    briefing: 'A second Earth hangs crimson in the sky! Out-calculate the Maker\'s antimatter bomb, slip past Black Swan assassins, bend dimensional magic, and withstand the gravity shock.' },
  { level: 47, title: 'Chthon\'s Scarlet Eclipse', location: 'Shattered Sanctum', villain: 'Elder God Chthon', tag: 'mystic', minH: 4, maxH: 5, dims: ['mys', 'hrt', 'pwr', 'cmb'],
    briefing: 'Chaos storms are rewriting Manhattan\'s laws of physics. Channel pure empathy to resist corruption, clash with Chthon\'s avatars in combat and power, and seal the Elder Rift.' },
  { level: 48, title: 'Celestial Judgment Day', location: 'Global Horizon', villain: 'The Progenitor Celestial', tag: 'cosmic', minH: 4, maxH: 5, dims: ['hrt', 'int', 'pwr', 'mys'],
    briefing: 'A towering Celestial is judging whether humanity deserves to exist! Prove Earth\'s worth with unmatched empathy, scientific brilliance, cosmic power, and transcendent spirit.' },
  { level: 49, title: 'Battleworld Siege of Doomstadt', location: 'Castle Doom, Battleworld', villain: 'Thors Corps & Cabal', tag: 'siege', minH: 4, maxH: 5, dims: ['cmb', 'stl', 'pwr', 'int'],
    briefing: 'Breach the walls of Doomstadt on the eve of the final battle! Slip past patrols, sabotage the Shield wall\'s tech, outfight the elite vanguard, and smash open the inner gate.' },
  { level: 50, title: 'FINALE: SECRET WARS CONVERGENCE', location: 'The Throne of Battleworld', villain: 'God Emperor Doom & The Beyonders', tag: 'cosmic', minH: 4, maxH: 5, dims: ['pwr', 'int', 'mys', 'hrt'], isBoss: true,
    briefing: 'The multiverse hangs by a single thread! Confront God Emperor Doom and the Beyonders with every pillar of Marvel heroism: supreme cosmic power, transcendent intellect, arcane mastery, and the unconquerable heart of Earth-616!' }
];

window.CAMPAIGN_MAX_LEVEL = 50;

// Asymptotic, mathematically fair target calculator across all 50 levels (and Endless 51+)
window.getCampaignMissionData = function getCampaignMissionData(level) {
  let script;
  if (level <= 50) {
    script = CAMPAIGN_SCRIPTS[level - 1] || CAMPAIGN_SCRIPTS[49];
  } else {
    const base = CAMPAIGN_SCRIPTS[(level - 1) % 15 + 35]; // Rotate high-tier epic crises
    script = {
      ...base,
      level,
      title: `ENDLESS WAVE ${level}: ${base.title.replace(/^FINALE:\s*/, '')}`,
      isBoss: level % 5 === 0
    };
  }

  // Smooth target curve matched to hero slot caps:
  // L1-4 (2 slots): 82 -> 106
  // L5-19 (3 slots): 118 -> 154
  // L20-40 (4 slots): 160 -> 182
  // L41-50 (5 slots): 185 -> 204
  // Endless 51+ (5 slots): gentle +2/wave capped near 224 so it remains intensely playable!
  let primaryBase;
  if (level <= 4) {
    primaryBase = 84 + (level - 1) * 7;
  } else if (level <= 19) {
    primaryBase = 118 + Math.round((level - 5) * 2.5);
  } else if (level <= 40) {
    primaryBase = 160 + Math.round((level - 20) * 1.15);
  } else if (level <= 50) {
    primaryBase = 186 + Math.round((level - 41) * 2.0);
  } else {
    primaryBase = Math.min(224, 206 + (level - 50) * 2);
  }

  if (script.isBoss) primaryBase += 4;

  const targets = {};
  script.dims.forEach((d, idx) => {
    // Primary dim highest, secondary dims stepped gently so balanced squads shine
    const step = idx === 0 ? 0 : idx === 1 ? -6 : idx === 2 ? -11 : -14;
    targets[d] = Math.max(72, primaryBase + step);
  });

  const basePoints = 200 + (level - 1) * 45 + (script.isBoss ? 250 : 0);

  return {
    id: `lvl-${level}-${script.tag}`,
    level,
    title: script.title,
    location: script.location,
    villain: script.villain,
    tag: script.tag,
    briefing: script.briefing,
    minHeroes: script.minH,
    maxHeroes: script.maxH,
    targets,
    basePoints,
    isBoss: Boolean(script.isBoss),
    tierInfo: window.getDifficultyTier(level)
  };
};
