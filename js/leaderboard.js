// Global + Local Leaderboard manager for MARVEL: CRISIS COMMAND
// Works on GitHub Pages via live leaderboard.json + 1-click GitHub Issue/Actions submission.

window.Leaderboard = (() => {
  const PLAYER_NAME_KEY = 'marvel_crisis_command_player_name_v1';
  const LOCAL_SCORES_KEY = 'marvel_crisis_command_highscores_v2';

  const GITHUB_OWNER = 'manish0303-glitch';
  const GITHUB_REPO = 'marvel-crisis-command';
  const RAW_URL = `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPO}/main/leaderboard.json`;

  let globalEntries = [];
  let globalLoaded = false;
  let globalError = null;
  let lastFetchedAt = 0;

  function sanitizeName(raw) {
    const cleaned = String(raw || '')
      .replace(/[\r\n\t<>`"]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 24);
    return cleaned;
  }

  function getPlayerName() {
    try {
      return sanitizeName(localStorage.getItem(PLAYER_NAME_KEY) || '');
    } catch {
      return '';
    }
  }

  function setPlayerName(name) {
    const clean = sanitizeName(name);
    try {
      localStorage.setItem(PLAYER_NAME_KEY, clean);
    } catch {
      // Ignore storage failure
    }
    return clean;
  }

  function getLocalScores() {
    try {
      const raw = localStorage.getItem(LOCAL_SCORES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveLocalScore(entry) {
    const cleanEntry = {
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: sanitizeName(entry.name) || 'Anonymous Hero',
      score: Math.max(0, Math.round(Number(entry.score) || 0)),
      levelsCleared: Math.max(0, Math.round(Number(entry.levelsCleared) || 0)),
      rosterLeft: Math.max(0, Math.round(Number(entry.rosterLeft) || 0)),
      victory: Boolean(entry.victory),
      mvp: String(entry.mvp || 'Spider-Man').slice(0, 32),
      date: new Date().toISOString().slice(0, 10),
      source: 'local',
      submitted: false
    };
    if (cleanEntry.score <= 0) return cleanEntry;

    try {
      const list = getLocalScores();
      list.push(cleanEntry);
      list.sort((a, b) => b.score - a.score || b.levelsCleared - a.levelsCleared);
      localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(list.slice(0, 20)));
    } catch {
      // Ignore storage failure
    }
    return cleanEntry;
  }

  function markLocalSubmitted(entryId) {
    try {
      const list = getLocalScores();
      const item = list.find(e => e.id === entryId);
      if (item) {
        item.submitted = true;
        localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(list));
      }
    } catch {
      // Ignore
    }
  }

  async function fetchGlobalScores(force = false) {
    if (!force && globalLoaded && Date.now() - lastFetchedAt < 20000) {
      return { entries: globalEntries, error: globalError };
    }

    const urls = [
      `${RAW_URL}?t=${Date.now()}`,
      `leaderboard.json?t=${Date.now()}`
    ];

    for (const url of urls) {
      try {
        const res = await fetch(url, { cache: 'no-store' });
        if (!res.ok) continue;
        const data = await res.json();
        if (data && Array.isArray(data.entries)) {
          globalEntries = data.entries.map(e => ({ ...e, source: 'global' }));
          globalEntries.sort((a, b) => b.score - a.score || b.levelsCleared - a.levelsCleared);
          globalLoaded = true;
          globalError = null;
          lastFetchedAt = Date.now();
          return { entries: globalEntries, error: null };
        }
      } catch {
        // Try next source
      }
    }

    globalError = 'Offline or unable to reach GitHub leaderboard — showing local scores.';
    return { entries: globalEntries, error: globalError };
  }

  function getMergedLeaderboard() {
    const map = new Map();
    // Global entries first
    globalEntries.forEach(e => {
      const key = `${e.name.toLowerCase()}|${e.score}|${e.levelsCleared}|${e.date}`;
      map.set(key, { ...e, source: 'global' });
    });
    // Merge local scores not yet reflected on global
    getLocalScores().forEach(e => {
      const key = `${e.name.toLowerCase()}|${e.score}|${e.levelsCleared}|${e.date}`;
      if (!map.has(key)) {
        map.set(key, { ...e, source: 'local' });
      }
    });
    return Array.from(map.values())
      .sort((a, b) => b.score - a.score || b.levelsCleared - a.levelsCleared)
      .slice(0, 50);
  }

  function buildSubmitScoreUrl(entry) {
    const name = sanitizeName(entry.name) || 'Anonymous Hero';
    const score = Math.max(0, Math.round(Number(entry.score) || 0));
    const levelsCleared = Math.max(0, Math.round(Number(entry.levelsCleared) || 0));
    const rosterLeft = Math.max(0, Math.round(Number(entry.rosterLeft) || 0));
    const victory = Boolean(entry.victory);
    const mvp = String(entry.mvp || 'Spider-Man').slice(0, 32);

    const payload = {
      name,
      score,
      levelsCleared,
      rosterLeft,
      victory,
      mvp
    };

    const statusTag = victory ? 'VICTORY' : `LVL ${levelsCleared}`;
    const title = `[SCORE] ${name} - ${score} pts (${statusTag})`;
    const body = [
      'Click **"Submit new issue"** below to post your score to the Global Leaderboard!',
      'Our GitHub Action will automatically record your score and close this issue in ~15 seconds.',
      '',
      '```json',
      JSON.stringify(payload, null, 2),
      '```'
    ].join('\n');

    const params = new URLSearchParams({
      title,
      body,
      labels: 'score'
    });
    return `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/issues/new?${params.toString()}`;
  }

  return {
    GITHUB_OWNER,
    GITHUB_REPO,
    sanitizeName,
    getPlayerName,
    setPlayerName,
    getLocalScores,
    saveLocalScore,
    markLocalSubmitted,
    fetchGlobalScores,
    getMergedLeaderboard,
    buildSubmitScoreUrl
  };
})();
