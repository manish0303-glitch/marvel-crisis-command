// Core game engine for MARVEL: CRISIS COMMAND
// Handles roster state, Trump Card dimension math, team synergies, trait bonuses,
// recruitment/casualty outcomes, scoring, and local high-score persistence.

window.STARTING_PRESETS = [
  {
    id: 'balanced',
    name: 'Earth-616 Core',
    subtitle: 'All-around tactical roster covering Heart, Tech, Mystic & Power',
    heroIds: ['spider-man', 'captain-america', 'iron-man', 'doctor-strange', 'storm']
  },
  {
    id: 'street-heart',
    name: 'Street & Heart',
    subtitle: 'Unbreakable empathy, stealth & martial arts from NYC',
    heroIds: ['spider-man', 'daredevil', 'ms-marvel', 'luke-cage', 'miles-morales']
  },
  {
    id: 'xmen-vanguard',
    name: 'Mutant Vanguard',
    subtitle: 'High X-Men synergy with telepathy, teleportation & grit',
    heroIds: ['wolverine', 'jean-grey', 'nightcrawler', 'beast', 'cyclops']
  },
  {
    id: 'random',
    name: 'Random 5-Hero Draft',
    subtitle: 'A fresh surprise squad drawn from all 36 Marvel trump cards',
    heroIds: null
  }
];

window.GameEngine = (() => {
  const ASSIST_WEIGHTS = [1.0, 0.45, 0.38, 0.32];
  const HIGHSCORE_KEY = 'marvel_crisis_command_highscores_v1';
  const CAMPAIGN_MAX_LEVEL = 10;

  let state = null;

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickRandomStartingIds() {
    // Ensure a playable balanced starting hand: at least 1 high Heart (>=90), 1 high INT/MYS (>=85)
    const all = shuffle(window.HEROES);
    const chosen = [];
    const pickWhere = (fn) => {
      const idx = all.findIndex(h => !chosen.includes(h.id) && fn(h));
      if (idx >= 0) chosen.push(all[idx].id);
    };
    pickWhere(h => h.stats.hrt >= 92);
    pickWhere(h => h.stats.int >= 86);
    pickWhere(h => h.stats.mys >= 80 || h.stats.stl >= 88);
    pickWhere(h => h.stats.pwr >= 82 || h.stats.cmb >= 88);
    for (const h of all) {
      if (chosen.length >= 5) break;
      if (!chosen.includes(h.id)) chosen.push(h.id);
    }
    return chosen;
  }

  function buildMissionInstance(level, usedMissionIds) {
    let base;
    if (level <= CAMPAIGN_MAX_LEVEL) {
      const pool = window.MISSIONS_BY_LEVEL[level] || window.MISSIONS_BY_LEVEL[10];
      const fresh = pool.filter(m => !usedMissionIds.includes(m.id));
      const candidates = fresh.length ? fresh : pool;
      base = candidates[Math.floor(Math.random() * candidates.length)];
    } else {
      base = window.generateEndlessMission(level);
    }

    // Create a crisp Threat Band (±6 around base target) and lock the true target inside it
    const targetBands = {};
    const trueTargets = {};
    Object.entries(base.targets).forEach(([dim, val]) => {
      const jitter = Math.floor(Math.random() * 13) - 6; // -6 to +6
      const min = Math.max(40, val - 6);
      const max = val + 6;
      targetBands[dim] = { min, max, center: val };
      trueTargets[dim] = Math.max(min, Math.min(max, val + jitter));
    });

    return {
      ...base,
      level,
      targetBands,
      trueTargets
    };
  }

  function createGame(presetId = 'balanced', playerName = '') {
    const preset = window.STARTING_PRESETS.find(p => p.id === presetId) || window.STARTING_PRESETS[0];
    const startIds = preset.heroIds ? preset.heroIds.slice() : pickRandomStartingIds();
    const resolvedName = (playerName && playerName.trim())
      || (window.Leaderboard ? window.Leaderboard.getPlayerName() : '')
      || 'Anonymous Hero';

    state = {
      status: 'playing', // 'playing' | 'clash' | 'recruit' | 'campaign_won' | 'game_over'
      playerName: resolvedName,
      presetId: preset.id,
      level: 1,
      levelsCleared: 0,
      endless: false,
      score: 0,
      streak: 0,
      bestStreak: 0,
      roster: startIds,
      lostHeroes: [],
      selectedIds: [],
      usedMissionIds: [],
      currentMission: null,
      lastResolution: null,
      lastSavedScoreEntry: null,
      scoreRecorded: false,
      recruitOptions: [],
      heroDeployCounts: {},
      history: []
    };

    state.currentMission = buildMissionInstance(1, state.usedMissionIds);
    state.usedMissionIds.push(state.currentMission.id);
    return state;
  }

  function setPlayerName(name) {
    if (!state) return;
    const clean = window.Leaderboard ? window.Leaderboard.setPlayerName(name) : String(name || '').trim().slice(0, 24);
    state.playerName = clean || 'Anonymous Hero';
    return state.playerName;
  }

  function getState() {
    return state;
  }

  function toggleHeroSelection(heroId) {
    if (!state || state.status !== 'playing') return false;
    if (!state.roster.includes(heroId)) return false;

    const idx = state.selectedIds.indexOf(heroId);
    if (idx >= 0) {
      state.selectedIds.splice(idx, 1);
      return 'deselected';
    }
    if (state.selectedIds.length >= state.currentMission.maxHeroes) {
      return 'full';
    }
    state.selectedIds.push(heroId);
    return 'selected';
  }

  function clearSelection() {
    if (!state) return;
    state.selectedIds = [];
  }

  // Evaluate combined squad stats, active team synergies, and hero trait bonuses
  function evaluateSquad(heroIds, mission) {
    const heroes = heroIds.map(id => window.HERO_MAP[id]).filter(Boolean);
    const dims = Object.keys(mission.targetBands);

    // Team synergy detection (2+ heroes from same team)
    const teamCounts = {};
    heroes.forEach(h => {
      teamCounts[h.team] = (teamCounts[h.team] || 0) + 1;
    });

    const activeSynergies = [];
    Object.entries(teamCounts).forEach(([teamName, count]) => {
      if (count >= 2 && window.TEAMS[teamName]) {
        const t = window.TEAMS[teamName];
        activeSynergies.push({
          team: teamName,
          count,
          dim: t.bonusDim,
          bonus: t.bonusVal + (count >= 3 ? 4 : 0),
          desc: t.desc
        });
      }
    });

    // Active trait matches
    const activeTraits = [];
    heroes.forEach(h => {
      if (h.trait && h.trait.tag === mission.tag) {
        activeTraits.push({
          heroId: h.id,
          heroName: h.name,
          traitName: h.trait.name,
          dim: h.trait.dim,
          bonus: h.trait.bonus
        });
      }
    });

    // Calculate score per tested dimension
    const breakdown = {};
    dims.forEach(dim => {
      const sorted = heroes
        .map(h => ({ id: h.id, name: h.name, val: h.stats[dim] }))
        .sort((a, b) => b.val - a.val);

      let baseTotal = 0;
      const contributions = sorted.map((entry, idx) => {
        const weight = ASSIST_WEIGHTS[idx] || 0.25;
        const added = entry.val * weight;
        baseTotal += added;
        return { ...entry, weight, added: Math.round(added) };
      });

      let synergyBonus = 0;
      activeSynergies.forEach(s => {
        if (s.dim === dim) synergyBonus += s.bonus;
      });

      let traitBonus = 0;
      activeTraits.forEach(tr => {
        if (tr.dim === dim) traitBonus += tr.bonus;
      });

      const total = Math.round(baseTotal + synergyBonus + traitBonus);
      const band = mission.targetBands[dim];

      let outlook = 'under';
      if (total >= band.max) outlook = 'dominant';
      else if (total >= band.min) outlook = 'contested';

      breakdown[dim] = {
        dim,
        total,
        baseTotal: Math.round(baseTotal),
        synergyBonus,
        traitBonus,
        contributions,
        band,
        outlook
      };
    });

    return {
      heroes,
      activeSynergies,
      activeTraits,
      breakdown
    };
  }

  function buildRecruitOptions(count = 3, allowRescue = false) {
    const ownedSet = new Set(state.roster);
    const lostSet = new Set(state.lostHeroes);
    const unowned = shuffle(window.HEROES.filter(h => !ownedSet.has(h.id) && !lostSet.has(h.id)));

    const picks = [];
    // On Triumph / S-Rank, offer a Rescue card if any hero was previously lost
    if (allowRescue && state.lostHeroes.length > 0) {
      const rescuedId = state.lostHeroes[Math.floor(Math.random() * state.lostHeroes.length)];
      picks.push({ hero: window.HERO_MAP[rescuedId], isRescue: true });
    }
    for (const h of unowned) {
      if (picks.length >= count) break;
      picks.push({ hero: h, isRescue: false });
    }
    // Fallback if all unowned exhausted: allow rescuing any lost heroes
    if (picks.length < count && state.lostHeroes.length > 0) {
      for (const id of shuffle(state.lostHeroes)) {
        if (picks.length >= count) break;
        if (!picks.some(p => p.hero.id === id)) {
          picks.push({ hero: window.HERO_MAP[id], isRescue: true });
        }
      }
    }
    return picks;
  }

  function deploySquad() {
    if (!state || state.status !== 'playing') return null;
    const mission = state.currentMission;
    const minReq = Math.min(mission.minHeroes, state.roster.length);
    if (state.selectedIds.length < minReq || state.selectedIds.length === 0) {
      return null;
    }

    const deployedIds = state.selectedIds.slice();
    deployedIds.forEach(id => {
      state.heroDeployCounts[id] = (state.heroDeployCounts[id] || 0) + 1;
    });

    const evalResult = evaluateSquad(deployedIds, mission);
    const dims = Object.keys(mission.trueTargets);

    let dimsWon = 0;
    let totalSquadScore = 0;
    let totalTargetScore = 0;
    let worstFailedDim = null;
    let worstDeficit = 0;

    const dimResults = dims.map(dim => {
      const squadVal = evalResult.breakdown[dim].total;
      const targetVal = mission.trueTargets[dim];
      const margin = squadVal - targetVal;
      const won = squadVal >= targetVal;
      if (won) dimsWon += 1;
      else if (margin < worstDeficit) {
        worstDeficit = margin;
        worstFailedDim = dim;
      }
      totalSquadScore += squadVal;
      totalTargetScore += targetVal;
      return {
        dim,
        squadVal,
        targetVal,
        margin,
        won,
        synergyBonus: evalResult.breakdown[dim].synergyBonus,
        traitBonus: evalResult.breakdown[dim].traitBonus,
        contributions: evalResult.breakdown[dim].contributions
      };
    });

    // Determine outcome tier
    const allWon = dimsWon === dims.length;
    const majorityWon = dimsWon > dims.length / 2;
    const halfWonWithStrongTotal = dimsWon >= Math.ceil(dims.length / 2) && totalSquadScore >= Math.round(totalTargetScore * 0.96);

    let outcome = 'defeat';
    if (allWon) {
      outcome = 'triumph';
    } else if (majorityWon || halfWonWithStrongTotal) {
      outcome = 'pyrrhic';
    }

    // Calculate score breakdown
    const avgMargin = Math.round((totalSquadScore - totalTargetScore) / dims.length);
    const isSRank = outcome === 'triumph' && avgMargin >= 18;

    let basePts = 0;
    let marginPts = 0;
    let efficiencyPts = 0;
    let synergyPts = 0;
    let streakPts = 0;

    if (outcome === 'triumph') {
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      basePts = mission.basePoints;
      marginPts = Math.max(0, avgMargin * 4);
      if (deployedIds.length < mission.maxHeroes) {
        efficiencyPts = (mission.maxHeroes - deployedIds.length) * 80;
      }
      synergyPts = (evalResult.activeSynergies.length * 50) + (evalResult.activeTraits.length * 40);
      streakPts = state.streak >= 2 ? (state.streak - 1) * 75 : 0;
    } else if (outcome === 'pyrrhic') {
      state.streak = 0;
      basePts = Math.round(mission.basePoints * 0.65);
      marginPts = dimsWon * 35;
      synergyPts = evalResult.activeSynergies.length * 30;
    } else {
      state.streak = 0;
      basePts = dimsWon * 40;
    }

    const totalPointsEarned = basePts + marginPts + efficiencyPts + synergyPts + streakPts;
    state.score += totalPointsEarned;

    // Determine casualties (heroes lost)
    const lostThisMission = [];
    if (outcome === 'pyrrhic') {
      // Lose 1 deployed hero: the one with lowest stat on the worst failed dimension
      const failDim = worstFailedDim || dims[0];
      const sortedWeakest = deployedIds
        .map(id => window.HERO_MAP[id])
        .sort((a, b) => a.stats[failDim] - b.stats[failDim]);
      lostThisMission.push(sortedWeakest[0].id);
    } else if (outcome === 'defeat') {
      // Lose 1 hero (or 2 if 0 dimensions won and 2+ heroes deployed)
      const failDim = worstFailedDim || dims[0];
      const sortedWeakest = deployedIds
        .map(id => window.HERO_MAP[id])
        .sort((a, b) => a.stats[failDim] - b.stats[failDim]);
      const lossCount = (dimsWon === 0 && deployedIds.length >= 2) ? 2 : 1;
      for (let i = 0; i < Math.min(lossCount, sortedWeakest.length); i++) {
        lostThisMission.push(sortedWeakest[i].id);
      }
    }

    // Apply casualties to active roster
    lostThisMission.forEach(id => {
      state.roster = state.roster.filter(r => r !== id);
      if (!state.lostHeroes.includes(id)) {
        state.lostHeroes.push(id);
      }
    });

    const allHeroesLost = state.roster.length === 0;
    let advancedLevel = false;
    if (!allHeroesLost && (outcome === 'triumph' || outcome === 'pyrrhic')) {
      state.levelsCleared += 1;
      advancedLevel = true;
    }

    // Prepare recruit choices if player won and still alive
    let recruitCount = 0;
    if (!allHeroesLost) {
      if (outcome === 'triumph') recruitCount = 3;
      else if (outcome === 'pyrrhic') recruitCount = 2;
    }
    state.recruitOptions = recruitCount > 0 ? buildRecruitOptions(recruitCount, outcome === 'triumph') : [];

    const resolution = {
      mission,
      deployedIds,
      dimResults,
      activeSynergies: evalResult.activeSynergies,
      activeTraits: evalResult.activeTraits,
      outcome,
      isSRank,
      points: {
        basePts,
        marginPts,
        efficiencyPts,
        synergyPts,
        streakPts,
        total: totalPointsEarned
      },
      lostThisMission,
      allHeroesLost,
      advancedLevel,
      canRecruit: state.recruitOptions.length > 0
    };

    state.lastResolution = resolution;
    state.history.push({
      level: mission.level,
      title: mission.title,
      outcome,
      points: totalPointsEarned,
      lost: lostThisMission.length
    });
    state.selectedIds = [];
    state.status = 'clash';

    if (allHeroesLost) {
      saveHighScore();
    }

    return resolution;
  }

  function proceedAfterClash() {
    if (!state || state.status !== 'clash') return state;
    const res = state.lastResolution;

    if (res.allHeroesLost || state.roster.length === 0) {
      state.status = 'game_over';
      saveHighScore();
      return state;
    }

    // If cleared Level 10 in normal campaign -> Campaign Victory!
    if (res.advancedLevel && !state.endless && state.level >= CAMPAIGN_MAX_LEVEL) {
      state.status = 'campaign_won';
      saveHighScore();
      return state;
    }

    // If won (triumph or pyrrhic) and there are recruitable heroes -> Recruit Draft
    if (res.advancedLevel && state.recruitOptions.length > 0) {
      state.status = 'recruit';
      return state;
    }

    // Otherwise advance or retry level
    if (res.advancedLevel) {
      state.level += 1;
    }
    state.currentMission = buildMissionInstance(state.level, state.usedMissionIds);
    state.usedMissionIds.push(state.currentMission.id);
    state.status = 'playing';
    return state;
  }

  function recruitHero(heroId) {
    if (!state || state.status !== 'recruit') return false;
    const opt = state.recruitOptions.find(o => o.hero.id === heroId);
    if (!opt) return false;

    if (!state.roster.includes(heroId)) {
      state.roster.push(heroId);
    }
    if (opt.isRescue) {
      state.lostHeroes = state.lostHeroes.filter(id => id !== heroId);
    }

    state.recruitOptions = [];
    state.level += 1;
    state.currentMission = buildMissionInstance(state.level, state.usedMissionIds);
    state.usedMissionIds.push(state.currentMission.id);
    state.status = 'playing';
    return true;
  }

  function enterEndlessMode() {
    if (!state || state.status !== 'campaign_won') return state;
    state.endless = true;
    // Offer a celebratory recruit if available before Level 11
    state.recruitOptions = buildRecruitOptions(3, true);
    if (state.recruitOptions.length > 0) {
      state.status = 'recruit';
    } else {
      state.level += 1;
      state.currentMission = buildMissionInstance(state.level, state.usedMissionIds);
      state.status = 'playing';
    }
    return state;
  }

  function getMvpHero() {
    if (!state) return null;
    let bestId = null;
    let bestCount = -1;
    Object.entries(state.heroDeployCounts).forEach(([id, count]) => {
      if (count > bestCount) {
        bestCount = count;
        bestId = id;
      }
    });
    return bestId ? { hero: window.HERO_MAP[bestId], deployments: bestCount } : null;
  }

  function buildCurrentScoreEntry() {
    if (!state) return null;
    const mvp = getMvpHero();
    return {
      name: state.playerName || 'Anonymous Hero',
      score: state.score,
      levelsCleared: state.levelsCleared,
      rosterLeft: state.roster.length,
      victory: state.levelsCleared >= CAMPAIGN_MAX_LEVEL,
      mvp: mvp ? mvp.hero.name : 'Spider-Man'
    };
  }

  function getHighScores() {
    if (window.Leaderboard) {
      return window.Leaderboard.getMergedLeaderboard();
    }
    try {
      const raw = localStorage.getItem(HIGHSCORE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveHighScore() {
    if (!state || state.score <= 0 || state.scoreRecorded) return state ? state.lastSavedScoreEntry : null;
    state.scoreRecorded = true;
    const entry = buildCurrentScoreEntry();
    if (window.Leaderboard) {
      state.lastSavedScoreEntry = window.Leaderboard.saveLocalScore(entry);
      return state.lastSavedScoreEntry;
    }
    try {
      const scores = getHighScores();
      scores.push({ ...entry, date: new Date().toLocaleDateString() });
      scores.sort((a, b) => b.score - a.score);
      localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(scores.slice(0, 10)));
    } catch {
      // Ignore storage failures in restricted contexts
    }
    state.lastSavedScoreEntry = entry;
    return entry;
  }

  return {
    CAMPAIGN_MAX_LEVEL,
    createGame,
    setPlayerName,
    getState,
    toggleHeroSelection,
    clearSelection,
    evaluateSquad,
    deploySquad,
    proceedAfterClash,
    recruitHero,
    enterEndlessMode,
    getMvpHero,
    buildCurrentScoreEntry,
    getHighScores
  };
})();
