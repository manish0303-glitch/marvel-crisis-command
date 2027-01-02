// UI controller for MARVEL: CRISIS COMMAND (50 Levels, Escalating Fog-of-War, Real Hero Art, Crisis Video & Voice Dispatch)

(() => {
  const els = {
    hudPlayer: document.getElementById('hud-player'),
    btnPlayerName: document.getElementById('btn-player-name'),
    hudLevel: document.getElementById('hud-level'),
    hudScore: document.getElementById('hud-score'),
    hudStreak: document.getElementById('hud-streak'),
    hudStreakWrap: document.getElementById('hud-streak-wrap'),
    hudRoster: document.getElementById('hud-roster'),
    hudLost: document.getElementById('hud-lost'),
    crisisCard: document.getElementById('crisis-card'),
    strikePanel: document.getElementById('strike-panel'),
    sortBar: document.getElementById('sort-bar'),
    heroGrid: document.getElementById('hero-grid'),
    rosterHint: document.getElementById('roster-hint'),
    fallenStrip: document.getElementById('fallen-strip'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalShell: document.getElementById('modal-shell'),
    toast: document.getElementById('toast'),
    btnLeaderboard: document.getElementById('btn-leaderboard'),
    btnCodex: document.getElementById('btn-codex'),
    btnRules: document.getElementById('btn-rules'),
    btnVoice: document.getElementById('btn-voice'),
    btnSound: document.getElementById('btn-sound'),
    btnNewRun: document.getElementById('btn-new-run')
  };

  let rosterSort = 'default';
  let selectedPresetId = 'balanced';
  let toastTimer = null;
  let activeModalType = null; // 'start' | 'clash' | 'recruit' | 'codex' | 'rules' | 'inspect' | 'end' | 'leaderboard' | 'rename'
  let returnToModal = null;
  let lastSpokenMissionKey = null;
  let isNarrating = false;

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Render authentic hero portrait with automatic fallback to bespoke SVG emblem
  function renderHeroAvatarHtml(hero, large = false) {
    const src = large ? (hero.imageLg || hero.image) : hero.image;
    const fallbackSvg = window.renderHeroEmblem(hero);
    if (!src) return fallbackSvg;
    return `
      <img
        class="hero-portrait-img"
        src="${escapeHtml(src)}"
        alt="${escapeHtml(hero.name)}"
        loading="lazy"
        onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';"
      />
      <div style="display:none; width:100%; height:100%;">${fallbackSvg}</div>
    `;
  }

  function threatWordFor(center) {
    if (center >= 195) return 'OMEGA';
    if (center >= 176) return 'EXTREME';
    if (center >= 156) return 'SEVERE';
    if (center >= 130) return 'HIGH';
    return 'ELEVATED';
  }

  function updateVoiceButtonUI() {
    const speakBtn = document.getElementById('btn-speak-briefing');
    if (speakBtn) {
      speakBtn.classList.toggle('speaking', isNarrating);
      speakBtn.textContent = isNarrating ? '⏹ Stop Voice' : '🎙️ Listen Briefing';
    }
    if (els.btnVoice) {
      const enabled = window.SoundFX.isVoiceEnabled();
      els.btnVoice.textContent = enabled ? '🎙️' : '🔇';
      els.btnVoice.title = enabled ? 'Verbal crisis narration ON (click to disable)' : 'Verbal crisis narration OFF (click to enable)';
    }
  }

  function triggerCrisisVoice(mission, force = false) {
    if (!mission) return;
    const key = `${mission.id}-${mission.level}`;
    if (!force && lastSpokenMissionKey === key) return;
    if (!force && activeModalType === 'start') return;
    lastSpokenMissionKey = key;
    window.SoundFX.speakCrisis(mission, (speaking) => {
      isNarrating = speaking;
      updateVoiceButtonUI();
    });
  }

  function openModal(html, { wide = false, lockClose = false, type = 'generic' } = {}) {
    activeModalType = type;
    els.modalShell.className = 'modal-shell' + (wide ? ' wide' : '');
    els.modalShell.innerHTML = html;
    els.modalBackdrop.classList.remove('hidden');
    els.modalBackdrop.dataset.lockClose = lockClose ? '1' : '0';
  }

  function closeModal() {
    els.modalBackdrop.classList.add('hidden');
    els.modalShell.innerHTML = '';
    activeModalType = null;
  }

  function restoreOrCloseModal() {
    const prev = returnToModal;
    returnToModal = null;
    if (prev === 'recruit') {
      const st = window.GameEngine.getState();
      if (st && st.status === 'recruit') {
        showRecruitModal(st);
        return;
      }
    } else if (prev === 'codex') {
      showCodexModal();
      return;
    } else if (prev === 'start') {
      showStartModal();
      return;
    }
    closeModal();
  }

  // Render a collectible Marvel Trump Card
  function renderTrumpCardHTML(hero, opts = {}) {
    const {
      selected = false,
      highlightDims = [],
      missionTag = null,
      hideTraitHints = false,
      statusBadge = null,
      clickable = true,
      cardActionAttr = `data-hero-id="${hero.id}"`
    } = opts;

    const traitActive = !hideTraitHints && missionTag && hero.trait && hero.trait.tag === missionTag;

    const statsHtml = window.DIMENSIONS.map(d => {
      const val = hero.stats[d.key];
      const isHi = highlightDims.includes(d.key);
      return `
        <div class="stat-cell ${isHi ? 'highlighted' : ''}">
          <div class="stat-cell-top">
            <span class="stat-cell-key">${d.short}</span>
            <span class="stat-cell-val ${val >= 92 ? 'elite-val' : ''}">${val}</span>
          </div>
          <div class="stat-mini-bar">
            <div class="stat-mini-fill" style="width:${val}%;"></div>
          </div>
        </div>
      `;
    }).join('');

    const badgeHtml = statusBadge
      ? `<span class="codex-status-pill ${statusBadge.cls}">${statusBadge.label}</span>`
      : '';

    return `
      <article class="trump-card ${selected ? 'selected' : ''} ${traitActive ? 'trait-match' : ''}" ${clickable ? cardActionAttr : ''}>
        ${badgeHtml}
        <div class="card-top-strip">
          <span class="card-issue">${hero.issue} • ${hero.tier.toUpperCase()}</span>
          <span class="card-team-tag">${hero.team}</span>
        </div>
        <div class="card-hero-banner">
          <div class="card-emblem-box">${renderHeroAvatarHtml(hero, false)}</div>
          <div class="card-identity">
            <div class="card-name">${escapeHtml(hero.name)}</div>
            <div class="card-alias">${escapeHtml(hero.alias)}</div>
          </div>
          <button class="card-info-btn" type="button" data-inspect-id="${hero.id}" title="Inspect Trump Card">i</button>
        </div>
        <div class="card-stats">${statsHtml}</div>
        <div class="card-trait-bar ${traitActive ? 'active' : ''}">
          <span><strong>${escapeHtml(hero.trait.name)}:</strong> ${escapeHtml(hero.trait.desc)}</span>
          ${traitActive ? '<span class="trait-match-pill">MATCH!</span>' : ''}
        </div>
      </article>
    `;
  }

  function renderHud(state) {
    if (els.hudPlayer) {
      els.hudPlayer.textContent = state.playerName || 'AGENT';
    }
    els.hudLevel.textContent = state.endless
      ? `WAVE ${state.level}`
      : `${state.level} / ${window.GameEngine.CAMPAIGN_MAX_LEVEL}`;
    els.hudScore.textContent = state.score.toLocaleString();
    els.hudStreak.textContent = state.streak >= 2 ? `🔥 x${state.streak}` : `${state.streak}`;
    els.hudStreakWrap.classList.toggle('hot', state.streak >= 2);
    els.hudRoster.textContent = `${state.roster.length}`;
    els.hudLost.textContent = `${state.lostHeroes.length}`;
    updateVoiceButtonUI();
  }

  function renderCrisisAndStrike(state) {
    const mission = state.currentMission;
    const tier = mission.tierInfo || window.getDifficultyTier(mission.level);
    const testedDims = Object.keys(mission.targetBands);
    const hiddenSet = new Set(mission.hiddenDims || []);
    const evalRes = window.GameEngine.evaluateSquad(state.selectedIds, mission);
    const hasSelected = state.selectedIds.length > 0;

    // Crisis Dimensions (respecting Tier Fog-of-War!)
    const dimsHtml = testedDims.map(dimKey => {
      if (hiddenSet.has(dimKey)) {
        return `
          <div class="crisis-dim-row">
            <div class="crisis-dim-top">
              <span class="dim-badge classified">??? • CLASSIFIED DIMENSION</span>
              <div class="dim-numbers">
                <span class="threat-band-num">Deduce from briefing!</span>
              </div>
            </div>
            <div class="meter-track">
              <div class="meter-fill" style="width:0%;"></div>
            </div>
          </div>
        `;
      }

      const dim = window.DIMENSION_MAP[dimKey];
      const info = evalRes.breakdown[dimKey];
      const band = info.band;
      const scaleMax = Math.max(band.max + 45, info.total + 15, 160);
      const fillPct = Math.min(100, Math.round((info.total / scaleMax) * 100));
      const bandLeftPct = Math.min(95, Math.round((band.min / scaleMax) * 100));
      const bandWidthPct = Math.max(4, Math.min(100 - bandLeftPct, Math.round(((band.max - band.min) / scaleMax) * 100)));

      let outlookHtml = '';
      if (!tier.hideOutlook) {
        let outlookCls = 'outlook-empty';
        let outlookText = 'SELECT HEROES';
        if (hasSelected) {
          if (info.outlook === 'dominant') {
            outlookCls = 'outlook-dominant';
            outlookText = 'TRUMP ADVANTAGE';
          } else if (info.outlook === 'contested') {
            outlookCls = 'outlook-contested';
            outlookText = 'TIGHT CLASH';
          } else {
            outlookCls = 'outlook-under';
            outlookText = 'UNDERPOWERED';
          }
        }
        outlookHtml = `<span class="outlook-tag ${outlookCls}">${outlookText}</span>`;
      }

      const projNumHtml = tier.hideLiveNumbers
        ? (hasSelected ? '<span class="squad-proj-num">???</span>' : '<span class="squad-proj-num">—</span>')
        : `<span class="squad-proj-num">${hasSelected ? info.total : '—'}</span>`;

      const targetText = tier.hideTargetNumbers
        ? `Threat: ${threatWordFor(band.center)}`
        : `vs ~${band.min}–${band.max}`;

      const bonusNotes = [];
      if (!tier.hideTraitHints && info.traitBonus > 0) bonusNotes.push(`+${info.traitBonus} Trait`);
      if (!tier.hideLiveNumbers && info.synergyBonus > 0) bonusNotes.push(`+${info.synergyBonus} Team Synergy`);

      const barHtml = tier.hideLiveBars
        ? ''
        : `
          <div class="meter-track">
            ${tier.hideTargetNumbers ? '' : `<div class="meter-band" style="left:${bandLeftPct}%; width:${bandWidthPct}%;" title="Crisis Threat Range (${band.min}–${band.max})"></div>`}
            <div class="meter-fill ${hasSelected && !tier.hideOutlook ? info.outlook : ''}" style="width:${hasSelected ? fillPct : 0}%;"></div>
          </div>
        `;

      return `
        <div class="crisis-dim-row">
          <div class="crisis-dim-top">
            <span class="dim-badge">${dim.short} • ${dim.label}</span>
            <div class="dim-numbers">
              ${projNumHtml}
              <span class="threat-band-num">${targetText}</span>
              ${outlookHtml}
            </div>
          </div>
          ${barHtml}
          ${bonusNotes.length ? `<div class="dim-bonuses-note">⚡ Active Boost: ${bonusNotes.join(' • ')}</div>` : ''}
        </div>
      `;
    }).join('');

    const isPlayingVideo = window.CrisisVideo ? window.CrisisVideo.isPlaying() : true;

    els.crisisCard.innerHTML = `
      <div class="crisis-banner ${mission.isBoss ? 'boss' : ''}">
        <span class="crisis-alert-label">${mission.isBoss ? '☠️ OMEGA BOSS • LEVEL ' + mission.level : '🚨 ACTIVE CRISIS • LEVEL ' + mission.level}</span>
        <span class="crisis-tag-pill">${escapeHtml(mission.tag)}</span>
      </div>

      <div class="crisis-video-wrap">
        <canvas id="crisis-video-canvas" class="crisis-video-canvas" width="480" height="270" aria-label="Crisis dispatch video feed"></canvas>
        <div class="crisis-video-controls">
          <div class="video-ctrl-group">
            <button class="video-ctrl-btn" id="btn-video-toggle" type="button">${isPlayingVideo ? '⏸ Pause' : '▶ Play'}</button>
            <button class="video-ctrl-btn" id="btn-video-replay" type="button">↻ Replay</button>
          </div>
          <button class="video-ctrl-btn ${isNarrating ? 'speaking' : ''}" id="btn-speak-briefing" type="button">
            ${isNarrating ? '⏹ Stop Voice' : '🎙️ Listen Briefing'}
          </button>
        </div>
      </div>

      <div class="crisis-body">
        <h1 class="crisis-title">${escapeHtml(mission.title)}</h1>
        <div class="crisis-meta">
          <span>📍 <strong>${escapeHtml(mission.location)}</strong></span>
          <span>⚡ <strong>${escapeHtml(mission.villain)}</strong></span>
        </div>

        <div class="tier-strip ${tier.tier >= 2 ? 'hard' : ''}">
          <span><strong>${escapeHtml(tier.name)}</strong> — ${escapeHtml(tier.summary)}</span>
        </div>

        <div class="comic-caption">${escapeHtml(mission.briefing)}</div>
        <div class="section-micro-title">
          <span>TRUMP DIMENSIONS TESTED</span>
          <span>BASE REWARD: +${mission.basePoints} PTS</span>
        </div>
        <div class="crisis-dims">${dimsHtml}</div>
      </div>
    `;

    // Mount / refresh animated Crisis Video Feed
    const canvasEl = document.getElementById('crisis-video-canvas');
    if (canvasEl && window.CrisisVideo) {
      window.CrisisVideo.mount(canvasEl, mission);
    }

    // Strike Team Panel
    const minReq = Math.min(mission.minHeroes, state.roster.length);
    const maxSlots = Math.min(mission.maxHeroes, state.roster.length);
    const slotsHtml = [];
    for (let i = 0; i < maxSlots; i++) {
      const heroId = state.selectedIds[i];
      if (heroId) {
        const h = window.HERO_MAP[heroId];
        slotsHtml.push(`
          <div class="strike-slot filled" data-unslot-id="${h.id}" title="Click to remove ${escapeHtml(h.name)}">
            <span class="slot-mini-name">${escapeHtml(h.name)}</span>
            <span class="slot-remove">✕</span>
          </div>
        `);
      } else {
        const label = i < minReq ? `Required Slot ${i + 1}` : `Optional Assist ${i + 1}`;
        slotsHtml.push(`<div class="strike-slot">${label}</div>`);
      }
    }

    const chips = [];
    if (!tier.hideLiveNumbers) {
      evalRes.activeSynergies.forEach(s => {
        const d = window.DIMENSION_MAP[s.dim];
        chips.push(`<span class="bonus-chip synergy">🤝 ${s.team} x${s.count}: +${s.bonus} ${d.short}</span>`);
      });
    }
    if (!tier.hideTraitHints) {
      evalRes.activeTraits.forEach(t => {
        const d = window.DIMENSION_MAP[t.dim];
        chips.push(`<span class="bonus-chip trait">⭐ ${escapeHtml(t.heroName)} (${escapeHtml(t.traitName)}): +${t.bonus} ${d.short}</span>`);
      });
    }
    if (state.selectedIds.length >= minReq && state.selectedIds.length < mission.maxHeroes) {
      const effPts = (mission.maxHeroes - state.selectedIds.length) * 80;
      chips.push(`<span class="bonus-chip efficiency">🎯 Lean Squad Bonus: +${effPts} pts on Triumph</span>`);
    }

    const canDeploy = state.selectedIds.length >= minReq && state.selectedIds.length > 0;
    els.strikePanel.innerHTML = `
      <div class="strike-header">
        <h3>STRIKE TEAM DEPLOYMENT</h3>
        <span class="slot-counter">${state.selectedIds.length} / ${maxSlots} SLOTS (MIN ${minReq})</span>
      </div>
      <div class="strike-slots">${slotsHtml.join('')}</div>
      ${chips.length ? `<div class="bonus-chips">${chips.join('')}</div>` : ''}
      <div class="strike-actions">
        <button class="btn-comic btn-secondary" id="btn-clear-squad" type="button" ${state.selectedIds.length ? '' : 'disabled'}>Clear</button>
        <button class="btn-comic btn-primary btn-large btn-deploy" id="btn-deploy" type="button" ${canDeploy ? '' : 'disabled'}>
          DEPLOY STRIKE TEAM!
        </button>
      </div>
    `;
  }

  function renderSortBar() {
    const buttons = [
      `<button class="sort-btn ${rosterSort === 'default' ? 'active' : ''}" data-sort="default" type="button">Roster</button>`,
      ...window.DIMENSIONS.map(d =>
        `<button class="sort-btn ${rosterSort === d.key ? 'active' : ''}" data-sort="${d.key}" type="button">${d.short}</button>`
      )
    ];
    els.sortBar.innerHTML = `<span class="sort-label">SORT BY:</span>${buttons.join('')}`;
  }

  function renderRoster(state) {
    const mission = state.currentMission;
    const tier = mission.tierInfo || window.getDifficultyTier(mission.level);
    const hiddenSet = new Set(mission.hiddenDims || []);
    const visibleTestedDims = tier.hideStatHighlights
      ? []
      : Object.keys(mission.targetBands).filter(d => !hiddenSet.has(d));

    const minReq = Math.min(mission.minHeroes, state.roster.length);
    const maxReq = Math.min(mission.maxHeroes, state.roster.length);
    const hintSuffix = tier.hideStatHighlights
      ? 'Card stat highlights disabled in this Tier'
      : 'Gold boxes highlight dimensions tested in this crisis';
    els.rosterHint.textContent = `Select ${minReq === maxReq ? minReq : `${minReq}–${maxReq}`} hero${maxReq > 1 ? 'es' : ''} • ${hintSuffix}`;

    let heroes = state.roster.map(id => window.HERO_MAP[id]).filter(Boolean);
    if (rosterSort !== 'default') {
      heroes.sort((a, b) => b.stats[rosterSort] - a.stats[rosterSort]);
    }

    els.heroGrid.innerHTML = heroes.map(hero =>
      renderTrumpCardHTML(hero, {
        selected: state.selectedIds.includes(hero.id),
        highlightDims: visibleTestedDims,
        missionTag: mission.tag,
        hideTraitHints: tier.hideTraitHints
      })
    ).join('');

    if (state.lostHeroes.length > 0) {
      els.fallenStrip.classList.remove('hidden');
      els.fallenStrip.innerHTML = `
        <div class="fallen-title">⚠️ CAPTURED / FALLEN HEROES (${state.lostHeroes.length}) — S-Rank & Triumph drafts may offer a Rescue Mission!</div>
        <div class="fallen-chips">
          ${state.lostHeroes.map(id => `<span class="fallen-chip">${escapeHtml(window.HERO_MAP[id].name)}</span>`).join('')}
        </div>
      `;
    } else {
      els.fallenStrip.classList.add('hidden');
    }
  }

  function renderAll({ speakIfNew = false } = {}) {
    const state = window.GameEngine.getState();
    if (!state) return;
    renderHud(state);
    renderCrisisAndStrike(state);
    renderSortBar();
    renderRoster(state);
    if (speakIfNew && state.status === 'playing') {
      triggerCrisisVoice(state.currentMission, false);
    }
  }

  function renderLeaderboardTableHtml(entries, currentPlayerName, limit = 50) {
    const list = (entries || []).slice(0, limit);
    if (!list.length) {
      return '<div style="padding:14px; color:var(--muted); font-size:0.84rem; text-align:center;">No scores recorded yet. Be the first Commander on the board!</div>';
    }
    const meLower = (currentPlayerName || '').trim().toLowerCase();
    const rows = list.map((e, i) => {
      const rank = i + 1;
      const rankCls = rank === 1 ? 'top1' : rank === 2 ? 'top2' : rank === 3 ? 'top3' : '';
      const isMe = meLower && (e.name || '').toLowerCase() === meLower;
      const progress = e.victory
        ? `<span class="lb-badge win">🏆 Saved (${e.levelsCleared} lvls)</span>`
        : `Wave ${e.levelsCleared + 1}`;
      const srcBadge = e.source === 'global'
        ? '<span class="lb-badge global">Global</span>'
        : '<span class="lb-badge local">Local</span>';
      return `
        <tr class="${isMe ? 'is-me' : ''}">
          <td class="lb-rank ${rankCls}">#${rank}</td>
          <td><strong>${escapeHtml(e.name || 'Anonymous Hero')}</strong></td>
          <td class="lb-score-cell">${Number(e.score || 0).toLocaleString()}</td>
          <td>${progress}</td>
          <td>${escapeHtml(e.mvp || '—')}</td>
          <td>${srcBadge}</td>
        </tr>
      `;
    }).join('');

    return `
      <div class="lb-table-wrap">
        <table class="lb-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Commander</th>
              <th>Score</th>
              <th>Result</th>
              <th>MVP</th>
              <th>Board</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  // Modal: Start / Origin Select
  function showStartModal() {
    window.SoundFX.stopSpeech();
    const savedName = window.Leaderboard ? window.Leaderboard.getPlayerName() : '';
    const highScores = window.GameEngine.getHighScores();
    const presetsHtml = window.STARTING_PRESETS.map(p => {
      const heroNames = p.heroIds
        ? p.heroIds.map(id => `<span class="preset-hero-pill">${escapeHtml(window.HERO_MAP[id].name)}</span>`).join('')
        : '<span class="preset-hero-pill">5 Balanced Random Marvel Cards</span>';
      return `
        <div class="preset-card ${p.id === selectedPresetId ? 'active' : ''}" data-preset-id="${p.id}">
          <div class="preset-name">${escapeHtml(p.name)}</div>
          <div class="preset-desc">${escapeHtml(p.subtitle)}</div>
          <div class="preset-heroes">${heroNames}</div>
        </div>
      `;
    }).join('');

    openModal(`
      <div class="modal-header">
        <h2>MARVEL: CRISIS COMMAND</h2>
        <span class="crisis-tag-pill">36 HEROES • 50 LEVELS • 10 DIFFICULTY TIERS</span>
      </div>
      <div class="modal-body">
        <div class="comic-caption">
          Command <strong>36 Marvel Comics Trump Cards</strong> across a <strong>50-Level Escalating Saga</strong> with live tactical video feeds and verbal crisis dispatches!
          Every <strong>5 levels</strong>, S.H.I.E.L.D. loses more telemetry—trait hints, outlook warnings, stat highlights, live calculators, and eventually even a classified dimension go offline.
          Recruit allies, protect your roster, and climb the Global Leaderboard!
        </div>

        <div class="player-name-box">
          <label for="player-name-input">👤 YOUR COMMANDER NAME:</label>
          <input
            id="player-name-input"
            class="player-name-input"
            type="text"
            maxlength="24"
            placeholder="Enter your name (e.g. Tony, Kamala, Dhruv)..."
            value="${escapeHtml(savedName)}"
            autocomplete="nickname"
          />
        </div>

        <div class="section-micro-title"><span>CHOOSE YOUR STARTING 5-HERO SQUAD</span></div>
        <div class="preset-grid">${presetsHtml}</div>

        <div class="section-micro-title" style="margin-top:14px;">
          <span>🏆 TOP COMMANDERS (GLOBAL & LOCAL)</span>
          <button class="sort-btn" id="start-view-leaderboard" type="button">Full Leaderboard →</button>
        </div>
        <div id="start-lb-preview">${renderLeaderboardTableHtml(highScores, savedName, 5)}</div>
      </div>
      <div class="modal-footer">
        <button class="btn-comic btn-secondary" id="start-open-codex" type="button">Browse All 36 Heroes</button>
        <button class="btn-comic btn-primary btn-large" id="start-launch-btn" type="button">ASSEMBLE & START LEVEL 1!</button>
      </div>
    `, { lockClose: true, type: 'start' });

    const inputEl = document.getElementById('player-name-input');
    if (inputEl && !savedName) {
      setTimeout(() => inputEl.focus(), 60);
    }
  }

  // Modal: Full Global Leaderboard
  async function showLeaderboardModal(forceRefresh = false) {
    const state = window.GameEngine.getState();
    const playerName = (state && state.playerName) || (window.Leaderboard && window.Leaderboard.getPlayerName()) || '';
    const currentScoreEntry = state && state.score > 0 ? window.GameEngine.buildCurrentScoreEntry() : null;

    const renderBody = (entries, noteText = '') => {
      const submitSection = currentScoreEntry
        ? `
          <div class="submit-banner">
            <div class="submit-banner-text">
              <strong>Ready to compete globally, ${escapeHtml(currentScoreEntry.name)}?</strong><br/>
              Current Run: <strong>${currentScoreEntry.score.toLocaleString()} pts</strong> (${currentScoreEntry.levelsCleared} levels cleared).
              Post via 1-click GitHub Issue — our bot records it in ~15 seconds!
            </div>
            <button class="btn-comic btn-gold" id="lb-post-current-btn" type="button">🚀 Post Score to Global Board</button>
          </div>
        `
        : '';

      openModal(`
        <div class="modal-header gold">
          <h2>🏆 GLOBAL COMMANDER LEADERBOARD</h2>
          <div style="display:flex; gap:8px;">
            <button class="btn-comic btn-secondary" id="lb-refresh-btn" type="button">🔄 Refresh</button>
            <button class="btn-comic btn-secondary" id="modal-close-btn" type="button">Close ✕</button>
          </div>
        </div>
        <div class="modal-body">
          ${noteText ? `<div style="font-size:0.8rem; color:var(--muted); margin-bottom:10px;">${escapeHtml(noteText)}</div>` : ''}
          ${renderLeaderboardTableHtml(entries, playerName, 50)}
          ${submitSection}
        </div>
      `, { wide: false, lockClose: false, type: 'leaderboard' });
    };

    renderBody(window.GameEngine.getHighScores(), 'Loading latest scores from GitHub...');
    if (window.Leaderboard) {
      const { error } = await window.Leaderboard.fetchGlobalScores(forceRefresh);
      if (activeModalType === 'leaderboard') {
        renderBody(
          window.GameEngine.getHighScores(),
          error || 'Synced live with GitHub Global Leaderboard • Compete by posting your best run!'
        );
      }
    }
  }

  // Modal: Quick Change Player Name
  function showRenameModal() {
    const state = window.GameEngine.getState();
    const cur = (state && state.playerName) || (window.Leaderboard && window.Leaderboard.getPlayerName()) || '';
    openModal(`
      <div class="modal-header">
        <h2>CHANGE COMMANDER NAME</h2>
        <button class="btn-comic btn-secondary" id="modal-close-btn" type="button">Close ✕</button>
      </div>
      <div class="modal-body">
        <div class="player-name-box" style="margin-bottom:0;">
          <label for="rename-input">👤 COMMANDER NAME:</label>
          <input id="rename-input" class="player-name-input" type="text" maxlength="24" value="${escapeHtml(cur)}" placeholder="Enter your name..." />
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-comic btn-gold" id="rename-save-btn" type="button">Save Name</button>
      </div>
    `, { lockClose: false, type: 'rename' });
    const inp = document.getElementById('rename-input');
    if (inp) setTimeout(() => { inp.focus(); inp.select(); }, 50);
  }

  // Modal: Trump Clash Resolution
  function showClashModal(res) {
    let headerCls = 'defeat';
    let headline = 'CRISIS BREACHED — DEFEAT!';
    if (res.outcome === 'triumph') {
      headerCls = 'victory';
      headline = res.isSRank ? 'S-RANK TRIUMPH! PERFECT TRUMP!' : 'TRIUMPH! CRISIS NEUTRALIZED!';
      window.SoundFX.victory();
    } else if (res.outcome === 'pyrrhic') {
      headerCls = 'pyrrhic';
      headline = 'PYRRHIC VICTORY — HEAVY COST!';
      window.SoundFX.pyrrhic();
    } else {
      window.SoundFX.defeat();
    }

    const squadChips = res.deployedIds.map(id => {
      const h = window.HERO_MAP[id];
      const isLost = res.lostThisMission.includes(id);
      return `
        <div class="clash-hero-chip ${isLost ? 'lost' : ''}">
          <div class="clash-chip-icon">${renderHeroAvatarHtml(h, false)}</div>
          <div>
            <div style="font-weight:700; font-size:0.84rem;">${escapeHtml(h.name)}</div>
            <div style="font-size:0.7rem; color:${isLost ? '#fca5a5' : '#94a3b8'};">${isLost ? 'CAPTURED!' : h.team}</div>
          </div>
        </div>
      `;
    }).join('');

    const rowsHtml = res.dimResults.map((r, idx) => {
      const d = window.DIMENSION_MAP[r.dim];
      const maxBar = Math.max(r.squadVal, r.targetVal, 100) + 15;
      const squadPct = Math.min(100, Math.round((r.squadVal / maxBar) * 100));
      const targetPct = Math.min(100, Math.round((r.targetVal / maxBar) * 100));
      const deltaStr = r.margin >= 0 ? `+${r.margin}` : `${r.margin}`;
      return `
        <div class="clash-row" style="animation-delay:${idx * 0.14}s;">
          <div class="clash-row-head">
            <span class="dim-badge">${d.short} • ${d.label}${r.wasHidden ? ' (REVEALED!)' : ''}</span>
            <span class="clash-stamp ${r.won ? 'won' : 'lost'}">${r.won ? `TRUMPED (${deltaStr})` : `BREACHED (${deltaStr})`}</span>
          </div>
          <div class="clash-bars">
            <div class="clash-bar-side">
              <label><span>YOUR SQUAD</span><span style="color:#fff;">${r.squadVal}</span></label>
              <div class="clash-bar-track">
                <div class="clash-bar-fill" style="width:${squadPct}%; background:${r.won ? 'var(--green)' : 'var(--gold)'};"></div>
              </div>
            </div>
            <div class="clash-bar-side">
              <label><span>CRISIS TARGET</span><span style="color:var(--text-soft);">${r.targetVal}</span></label>
              <div class="clash-bar-track">
                <div class="clash-bar-fill" style="width:${targetPct}%; background:var(--red);"></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const pts = res.points;
    let statusBoxHtml = '';
    if (res.allHeroesLost) {
      statusBoxHtml = `<div class="casualty-alert"><strong>ALL HEROES LOST!</strong> Every hero on your active roster has fallen or been captured. Earth-616 has no defenders left.</div>`;
    } else if (res.lostThisMission.length > 0) {
      const names = res.lostThisMission.map(id => window.HERO_MAP[id].name).join(', ');
      statusBoxHtml = `<div class="casualty-alert"><strong>CASUALTY REPORT:</strong> <strong>${escapeHtml(names)}</strong> ${res.lostThisMission.length > 1 ? 'were' : 'was'} overwhelmed and captured! ${res.advancedLevel ? 'You barely cleared the crisis and can draft 1 replacement hero.' : 'Regroup your remaining heroes to retake this level.'}</div>`;
    } else {
      statusBoxHtml = `<div class="victory-alert"><strong>ZERO CASUALTIES!</strong> Your strike team outclassed ${escapeHtml(res.mission.villain)}. ${res.canRecruit ? 'Reinforcements are standing by—choose a new Marvel hero to join your squad!' : 'Ready for the next crisis!'}</div>`;
    }

    let ctaLabel = 'CONTINUE';
    if (res.allHeroesLost) ctaLabel = 'VIEW FINAL REPORT';
    else if (res.advancedLevel && !window.GameEngine.getState().endless && window.GameEngine.getState().level >= window.GameEngine.CAMPAIGN_MAX_LEVEL) ctaLabel = 'CELEBRATE VICTORY!';
    else if (res.advancedLevel && res.canRecruit) ctaLabel = 'RECRUIT NEW HERO →';
    else if (!res.advancedLevel) ctaLabel = `REGROUP & RE-ENGAGE LEVEL ${res.mission.level}`;

    openModal(`
      <div class="modal-header ${headerCls}">
        <h2>${headline}</h2>
        <span class="crisis-tag-pill">LEVEL ${res.mission.level} • ${escapeHtml(res.mission.title)}</span>
      </div>
      <div class="modal-body">
        <div class="section-micro-title"><span>DEPLOYED STRIKE TEAM</span></div>
        <div class="clash-squad-strip">${squadChips}</div>
        <div class="section-micro-title"><span>TRUMP CARD CLASH BREAKDOWN</span></div>
        <div class="clash-rows">${rowsHtml}</div>
        <div class="clash-summary-grid">
          <div class="summary-box">
            <h4>SCORE TALLY</h4>
            <div class="score-line"><span>Mission Clearance</span><span>+${pts.basePts}</span></div>
            ${pts.marginPts ? `<div class="score-line"><span>Trump Margin Bonus</span><span>+${pts.marginPts}</span></div>` : ''}
            ${pts.efficiencyPts ? `<div class="score-line"><span>Lean Squad Efficiency</span><span>+${pts.efficiencyPts}</span></div>` : ''}
            ${pts.synergyPts ? `<div class="score-line"><span>Synergy & Trait Bonus</span><span>+${pts.synergyPts}</span></div>` : ''}
            ${pts.streakPts ? `<div class="score-line"><span>Win Streak Bonus</span><span>+${pts.streakPts}</span></div>` : ''}
            ${pts.fogBonusPts ? `<div class="score-line"><span>Fog-of-War Tier Bonus</span><span>+${pts.fogBonusPts}</span></div>` : ''}
            <div class="score-line total"><span>POINTS EARNED</span><span>+${pts.total} PTS</span></div>
          </div>
          <div class="summary-box">
            <h4>AFTERMATH</h4>
            ${statusBoxHtml}
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn-comic btn-gold btn-large" id="clash-proceed-btn" type="button">${ctaLabel}</button>
      </div>
    `, { lockClose: true, type: 'clash' });
  }

  // Modal: Recruit Draft
  function showRecruitModal(state) {
    const nextTier = window.getDifficultyTier(state.level + 1);
    const curTier = window.getDifficultyTier(state.level);
    const tierAlert = nextTier.tier > curTier.tier
      ? `<div style="margin-top:8px; color:var(--gold); font-weight:700;">⚠️ INCOMING DIFFICULTY SHIFT AT LEVEL ${state.level + 1}: ${escapeHtml(nextTier.name)} — ${escapeHtml(nextTier.summary)}</div>`
      : '';

    const cardsHtml = state.recruitOptions.map(opt => `
      <div class="recruit-wrap">
        ${opt.isRescue ? '<div class="rescue-banner">⚡ RESCUE MISSION — RECOVER CAPTURED ALLY!</div>' : ''}
        ${renderTrumpCardHTML(opt.hero, {
          clickable: true,
          cardActionAttr: `data-recruit-id="${opt.hero.id}"`
        })}
        <button class="btn-comic btn-gold" data-recruit-id="${opt.hero.id}" type="button">
          ${opt.isRescue ? 'RESCUE ' : 'RECRUIT '}${escapeHtml(opt.hero.name)}
        </button>
      </div>
    `).join('');

    openModal(`
      <div class="modal-header gold">
        <h2>REINFORCEMENTS ARRIVED!</h2>
        <span class="crisis-tag-pill">CHOOSE 1 HERO BEFORE LEVEL ${state.level + 1}</span>
      </div>
      <div class="modal-body">
        <div class="comic-caption">
          Your victory inspired new allies across Earth-616! Inspect their Trump Card stats and draft <strong>1 hero</strong> to strengthen your roster.
          ${tierAlert}
        </div>
        <div class="recruit-grid">${cardsHtml}</div>
      </div>
    `, { wide: true, lockClose: true, type: 'recruit' });
  }

  // Modal: Campaign Won or Game Over
  function showEndModal(state) {
    window.SoundFX.stopSpeech();
    const won = state.status === 'campaign_won';
    const mvp = window.GameEngine.getMvpHero();
    const scores = window.GameEngine.getHighScores();

    let rank = 'C';
    if (won && state.score >= 70000) rank = 'S';
    else if (won && state.score >= 52000) rank = 'A';
    else if (won) rank = 'B';

    openModal(`
      <div class="modal-header ${won ? 'victory' : 'defeat'}">
        <h2>${won ? 'MULTIVERSE SAVED! ALL 50 LEVELS CLEARED!' : 'TIMELINE FALLEN — GAME OVER'}</h2>
        <span class="crisis-tag-pill">${won ? `COMMANDER RANK: ${rank}` : `LEVEL ${state.level} FALL`}</span>
      </div>
      <div class="modal-body">
        <div class="comic-caption">
          ${won
            ? `Legendary leadership, <strong>${escapeHtml(state.playerName)}</strong>! You conquered all 50 escalating levels and defeated God Emperor Doom with ${state.roster.length} Marvel heroes standing. Post your score to the Global Leaderboard or push into Endless Crisis Mode!`
            : `Well fought, <strong>${escapeHtml(state.playerName)}</strong>! Every hero on your active roster was captured during Level ${state.level}, after clearing ${state.levelsCleared} crisis level${state.levelsCleared === 1 ? '' : 's'}.`}
        </div>
        <div class="clash-summary-grid">
          <div class="summary-box">
            <h4>CAMPAIGN STATS (${escapeHtml(state.playerName)})</h4>
            <div class="score-line"><span>Final Score</span><span style="color:var(--gold); font-weight:800;">${state.score.toLocaleString()} PTS</span></div>
            <div class="score-line"><span>Levels Cleared</span><span>${state.levelsCleared} / ${window.GameEngine.CAMPAIGN_MAX_LEVEL}</span></div>
            <div class="score-line"><span>Best Win Streak</span><span>${state.bestStreak}</span></div>
            <div class="score-line"><span>Surviving Heroes</span><span>${state.roster.length}</span></div>
            <div class="score-line"><span>Lost / Captured Heroes</span><span>${state.lostHeroes.length}</span></div>
            ${mvp ? `<div class="score-line"><span>MVP Hero</span><span>${escapeHtml(mvp.hero.name)} (${mvp.deployments} missions)</span></div>` : ''}
          </div>
          <div class="summary-box">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <h4 style="margin:0;">🏆 GLOBAL & LOCAL STANDINGS</h4>
              <button class="sort-btn" id="end-refresh-lb" type="button">🔄 Refresh</button>
            </div>
            <div id="end-lb-wrap">${renderLeaderboardTableHtml(scores, state.playerName, 6)}</div>
          </div>
        </div>
        ${state.score > 0 ? `
          <div class="submit-banner">
            <div class="submit-banner-text">
              <strong>Compete with players worldwide!</strong> Click below to open a pre-filled GitHub score ticket — hit <strong>"Submit new issue"</strong> and our bot publishes your score to the live Global Leaderboard in ~15 seconds.
            </div>
            <button class="btn-comic btn-gold" id="end-post-global-btn" type="button">🚀 Post Score to Global Leaderboard</button>
          </div>
        ` : ''}
      </div>
      <div class="modal-footer">
        <button class="btn-comic btn-secondary" id="end-new-run" type="button">Play New Campaign</button>
        ${won ? '<button class="btn-comic btn-gold btn-large" id="end-endless-btn" type="button">ENTER ENDLESS CRISIS MODE →</button>' : ''}
      </div>
    `, { wide: true, lockClose: true, type: 'end' });
  }

  // Modal: Hero Inspector
  function showInspectModal(heroId) {
    const hero = window.HERO_MAP[heroId];
    if (!hero) return;
    const teamInfo = window.TEAMS[hero.team] || { desc: '' };
    const totalRating = window.DIMENSIONS.reduce((sum, d) => sum + hero.stats[d.key], 0);

    const barsHtml = window.DIMENSIONS.map(d => {
      const val = hero.stats[d.key];
      const isTop = val >= 90;
      return `
        <div class="inspector-bar-row">
          <span>${d.label}</span>
          <div class="meter-track"><div class="meter-fill" style="width:${val}%; background:${isTop ? 'var(--gold)' : 'var(--bar-neutral)'};"></div></div>
          <span style="text-align:right; color:${isTop ? 'var(--gold)' : 'var(--text)'};">${val}</span>
        </div>
      `;
    }).join('');

    openModal(`
      <div class="modal-header">
        <h2>${escapeHtml(hero.name)} (${hero.issue})</h2>
        <button class="btn-comic btn-secondary" id="modal-close-btn" type="button">Close ✕</button>
      </div>
      <div class="modal-body">
        <div class="inspector-grid">
          <div>
            <div class="inspector-emblem">${renderHeroAvatarHtml(hero, true)}</div>
            <div style="margin-top:10px; text-align:center;">
              <span class="card-team-tag" style="font-size:0.75rem; padding:3px 10px;">${hero.team}</span>
              <div style="font-size:0.8rem; color:var(--muted); margin-top:6px;">${escapeHtml(hero.alias)} • ${hero.tier}</div>
              <div style="font-family:'Chakra Petch'; font-size:0.82rem; color:var(--gold); margin-top:4px; font-weight:700;">TOTAL TRUMP POWER: ${totalRating} / 600</div>
            </div>
          </div>
          <div>
            <div class="inspector-quote">“${escapeHtml(hero.quote)}”</div>
            <div class="inspector-bars">${barsHtml}</div>
            <div class="summary-box" style="margin-top:14px;">
              <h4>SIGNATURE TRAIT & TEAM SYNERGY</h4>
              <div style="font-size:0.85rem; margin-bottom:6px;">⭐ <strong>${escapeHtml(hero.trait.name)}:</strong> ${escapeHtml(hero.trait.desc)}</div>
              <div style="font-size:0.82rem; color:var(--muted);">🤝 ${escapeHtml(teamInfo.desc)}</div>
            </div>
          </div>
        </div>
      </div>
    `, { lockClose: false, type: 'inspect' });
  }

  // Modal: All 36 Heroes Codex
  let codexSort = 'hrt';
  let codexTeam = 'ALL';

  function showCodexModal() {
    const state = window.GameEngine.getState();
    const ownedSet = new Set(state ? state.roster : []);
    const lostSet = new Set(state ? state.lostHeroes : []);

    let list = window.HEROES.slice();
    if (codexTeam !== 'ALL') list = list.filter(h => h.team === codexTeam);
    if (codexSort === 'issue') list.sort((a, b) => a.issue.localeCompare(b.issue));
    else list.sort((a, b) => b.stats[codexSort] - a.stats[codexSort]);

    const teamOptions = ['ALL', ...Object.keys(window.TEAMS)];
    const sortBtns = [
      `<button class="sort-btn ${codexSort === 'issue' ? 'active' : ''}" data-codex-sort="issue" type="button">#01–36</button>`,
      ...window.DIMENSIONS.map(d =>
        `<button class="sort-btn ${codexSort === d.key ? 'active' : ''}" data-codex-sort="${d.key}" type="button">${d.label}</button>`
      )
    ].join('');

    const teamBtns = teamOptions.map(t =>
      `<button class="sort-btn ${codexTeam === t ? 'active' : ''}" data-codex-team="${t}" type="button">${t}</button>`
    ).join('');

    const cardsHtml = list.map(h => {
      let badge = { label: 'UNRECRUITED', cls: 'codex-locked' };
      if (ownedSet.has(h.id)) badge = { label: 'IN ROSTER', cls: 'codex-owned' };
      else if (lostSet.has(h.id)) badge = { label: 'CAPTURED', cls: 'codex-lost' };
      return renderTrumpCardHTML(h, {
        highlightDims: codexSort !== 'issue' ? [codexSort] : [],
        statusBadge: badge,
        clickable: false
      });
    }).join('');

    openModal(`
      <div class="modal-header">
        <h2>MARVEL 36-HERO TRUMP CODEX</h2>
        <button class="btn-comic btn-secondary" id="modal-close-btn" type="button">Close ✕</button>
      </div>
      <div class="modal-body">
        <div class="codex-controls">
          <div class="sort-bar"><span class="sort-label">RANK BY:</span>${sortBtns}</div>
          <div class="sort-bar"><span class="sort-label">TEAM:</span>${teamBtns}</div>
        </div>
        <div class="hero-grid">${cardsHtml}</div>
      </div>
    `, { wide: true, lockClose: false, type: 'codex' });
  }

  // Modal: Rules & 10 Escalating Difficulty Tiers
  function showRulesModal() {
    const tiersHtml = window.DIFFICULTY_TIERS.map(t => `
      <div class="score-line">
        <span><strong>Levels ${t.minLevel}–${t.maxLevel}</strong> (${escapeHtml(t.name.replace(/^Tier \d+:\s*/, ''))})</span>
        <span style="color:var(--muted); text-align:right; max-width:58%;">${escapeHtml(t.summary)}</span>
      </div>
    `).join('');

    openModal(`
      <div class="modal-header">
        <h2>HOW TO PLAY — 50-LEVEL CRISIS COMMAND</h2>
        <button class="btn-comic btn-secondary" id="modal-close-btn" type="button">Close ✕</button>
      </div>
      <div class="modal-body">
        <div class="rules-grid">
          <div class="rule-box">
            <h4>1. Six Balanced Trump Dimensions</h4>
            <p>Every Marvel card is scored 1–100 across <strong>Power, Combat, Intellect, Heart (Empathy), Stealth,</strong> and <strong>Mystic</strong>. Spider-Man (99 Heart) and Black Widow (98 Stealth) trump cosmic titans on empathy and covert crises.</p>
          </div>
          <div class="rule-box">
            <h4>2. Squad Combination Math</h4>
            <p>Your <strong>highest hero leads at 100%</strong>; teammates assist at <strong>45% / 38% / 32% / 28%</strong> (up to 5 heroes on late Omega crises). Matching Traits and 2+ same-team synergies add extra Trump bonuses.</p>
          </div>
          <div class="rule-box">
            <h4>3. Triumph, Pyrrhic & Defeat</h4>
            <p><strong>Triumph:</strong> Max points + draft 1 new hero (or rescue a fallen ally).<br><strong>Pyrrhic Victory:</strong> Advance & draft 1 hero, but 1 deployed hero is captured.<br><strong>Defeat:</strong> Lose 1–2 deployed heroes. Reach 0 heroes = Game Over.</p>
          </div>
          <div class="rule-box">
            <h4>4. 50 Levels & Fog of War</h4>
            <p>Every <strong>5 levels</strong>, tactical hints drop offline—making the game steadily harder all the way to <strong>Level 50: Secret Wars Convergence</strong>, plus Endless Mode beyond!</p>
          </div>
        </div>
        <div class="summary-box" style="margin-top:14px;">
          <h4>ESCALATING DIFFICULTY EVERY 5 LEVELS</h4>
          ${tiersHtml}
        </div>
      </div>
    `, { lockClose: false, type: 'rules' });
  }

  // Event Delegation
  document.addEventListener('click', (e) => {
    // Video & Verbal Briefing controls
    if (e.target.closest('#btn-video-toggle')) {
      const playing = window.CrisisVideo.togglePlay();
      const btn = document.getElementById('btn-video-toggle');
      if (btn) btn.textContent = playing ? '⏸ Pause' : '▶ Play';
      return;
    }
    if (e.target.closest('#btn-video-replay')) {
      window.CrisisVideo.replay();
      const btn = document.getElementById('btn-video-toggle');
      if (btn) btn.textContent = '⏸ Pause';
      const st = window.GameEngine.getState();
      if (st && st.currentMission && window.SoundFX.isVoiceEnabled()) {
        triggerCrisisVoice(st.currentMission, true);
      }
      return;
    }
    if (e.target.closest('#btn-speak-briefing')) {
      const st = window.GameEngine.getState();
      if (isNarrating || window.SoundFX.isSpeaking()) {
        window.SoundFX.stopSpeech();
        isNarrating = false;
        updateVoiceButtonUI();
      } else if (st && st.currentMission) {
        if (!window.SoundFX.isVoiceEnabled()) {
          if (window.SoundFX.isMuted()) window.SoundFX.toggleMute();
          if (!window.SoundFX.isVoiceEnabled()) window.SoundFX.toggleVoice();
        }
        triggerCrisisVoice(st.currentMission, true);
      }
      return;
    }

    const inspectBtn = e.target.closest('[data-inspect-id]');
    if (inspectBtn) {
      e.stopPropagation();
      if (activeModalType === 'recruit' || activeModalType === 'codex' || activeModalType === 'start') {
        returnToModal = activeModalType;
      } else {
        returnToModal = null;
      }
      showInspectModal(inspectBtn.dataset.inspectId);
      return;
    }

    // Roster Trump Card Click
    const heroCard = e.target.closest('.trump-card[data-hero-id]');
    if (heroCard) {
      const res = window.GameEngine.toggleHeroSelection(heroCard.dataset.heroId);
      if (res === 'selected') window.SoundFX.select();
      else if (res === 'deselected') window.SoundFX.deselect();
      else if (res === 'full') showToast('Strike Team slots are full! Remove a hero first.');
      renderAll({ speakIfNew: false });
      return;
    }

    // Unslot from Strike Panel
    const slotEl = e.target.closest('[data-unslot-id]');
    if (slotEl) {
      window.GameEngine.toggleHeroSelection(slotEl.dataset.unslotId);
      window.SoundFX.deselect();
      renderAll({ speakIfNew: false });
      return;
    }

    // Sort Roster Buttons
    const sortBtn = e.target.closest('.sort-btn[data-sort]');
    if (sortBtn) {
      rosterSort = sortBtn.dataset.sort;
      window.SoundFX.select();
      renderSortBar();
      renderRoster(window.GameEngine.getState());
      return;
    }

    // Clear Squad
    if (e.target.closest('#btn-clear-squad')) {
      window.GameEngine.clearSelection();
      window.SoundFX.deselect();
      renderAll({ speakIfNew: false });
      return;
    }

    // Deploy Strike Team
    if (e.target.closest('#btn-deploy')) {
      window.SoundFX.deploy();
      isNarrating = false;
      const res = window.GameEngine.deploySquad();
      if (res) {
        renderAll({ speakIfNew: false });
        showClashModal(res);
      }
      return;
    }

    // Start Modal Preset Selection
    const presetCard = e.target.closest('[data-preset-id]');
    if (presetCard) {
      const nameInput = document.getElementById('player-name-input');
      if (nameInput && window.Leaderboard) {
        window.Leaderboard.setPlayerName(nameInput.value);
      }
      selectedPresetId = presetCard.dataset.presetId;
      window.SoundFX.select();
      showStartModal();
      return;
    }

    if (e.target.closest('#start-launch-btn')) {
      const nameInput = document.getElementById('player-name-input');
      const rawName = nameInput ? nameInput.value.trim() : '';
      const cleanName = window.Leaderboard ? window.Leaderboard.setPlayerName(rawName) : rawName;
      if (!cleanName) {
        showToast('Please enter your Commander Name first!');
        if (nameInput) nameInput.focus();
        return;
      }
      window.SoundFX.recruit();
      lastSpokenMissionKey = null;
      window.GameEngine.createGame(selectedPresetId, cleanName);
      closeModal();
      renderAll({ speakIfNew: true });
      showToast(`Welcome, ${cleanName}! Level 1 briefing incoming.`);
      return;
    }

    if (e.target.closest('#start-open-codex')) {
      const nameInput = document.getElementById('player-name-input');
      if (nameInput && window.Leaderboard) window.Leaderboard.setPlayerName(nameInput.value);
      returnToModal = 'start';
      showCodexModal();
      return;
    }

    if (e.target.closest('#start-view-leaderboard')) {
      const nameInput = document.getElementById('player-name-input');
      if (nameInput && window.Leaderboard) window.Leaderboard.setPlayerName(nameInput.value);
      returnToModal = 'start';
      showLeaderboardModal(true);
      return;
    }

    // Rename Save
    if (e.target.closest('#rename-save-btn')) {
      const inp = document.getElementById('rename-input');
      const clean = window.GameEngine.setPlayerName(inp ? inp.value : '');
      renderAll({ speakIfNew: false });
      closeModal();
      showToast(`Commander renamed to ${clean}`);
      return;
    }

    // Global Leaderboard Refresh & Submit
    if (e.target.closest('#lb-refresh-btn')) {
      showLeaderboardModal(true);
      return;
    }
    if (e.target.closest('#lb-post-current-btn') || e.target.closest('#end-post-global-btn')) {
      const entry = window.GameEngine.buildCurrentScoreEntry();
      if (entry && entry.score > 0 && window.Leaderboard) {
        const url = window.Leaderboard.buildSubmitScoreUrl(entry);
        window.open(url, '_blank', 'noopener,noreferrer');
        showToast('Opened GitHub score submission! Click "Submit new issue" to publish.');
      }
      return;
    }
    if (e.target.closest('#end-refresh-lb')) {
      if (window.Leaderboard) {
        window.Leaderboard.fetchGlobalScores(true).then(() => {
          const wrap = document.getElementById('end-lb-wrap');
          const st = window.GameEngine.getState();
          if (wrap && st) {
            wrap.innerHTML = renderLeaderboardTableHtml(window.GameEngine.getHighScores(), st.playerName, 6);
            showToast('Global Leaderboard refreshed!');
          }
        });
      }
      return;
    }

    // Clash Proceed Button
    if (e.target.closest('#clash-proceed-btn')) {
      const state = window.GameEngine.proceedAfterClash();
      if (state.status === 'recruit') {
        showRecruitModal(state);
      } else if (state.status === 'game_over' || state.status === 'campaign_won') {
        showEndModal(state);
      } else {
        closeModal();
        renderAll({ speakIfNew: true });
      }
      return;
    }

    // Recruit Pick
    const recruitEl = e.target.closest('[data-recruit-id]');
    if (recruitEl && activeModalType === 'recruit') {
      const heroId = recruitEl.dataset.recruitId;
      const hero = window.HERO_MAP[heroId];
      if (window.GameEngine.recruitHero(heroId)) {
        window.SoundFX.recruit();
        closeModal();
        renderAll({ speakIfNew: true });
        showToast(`${hero.name} joined your Strike Roster!`);
      }
      return;
    }

    // End Screen Buttons
    if (e.target.closest('#end-new-run')) {
      showStartModal();
      return;
    }
    if (e.target.closest('#end-endless-btn')) {
      const state = window.GameEngine.enterEndlessMode();
      window.SoundFX.recruit();
      if (state.status === 'recruit') {
        showRecruitModal(state);
      } else {
        closeModal();
        renderAll({ speakIfNew: true });
      }
      return;
    }

    // Codex Filters
    const codexSortBtn = e.target.closest('[data-codex-sort]');
    if (codexSortBtn) {
      codexSort = codexSortBtn.dataset.codexSort;
      showCodexModal();
      return;
    }
    const codexTeamBtn = e.target.closest('[data-codex-team]');
    if (codexTeamBtn) {
      codexTeam = codexTeamBtn.dataset.codexTeam;
      showCodexModal();
      return;
    }

    // Modal Close Button / Backdrop Click
    if (e.target.closest('#modal-close-btn')) {
      restoreOrCloseModal();
      return;
    }
    if (e.target === els.modalBackdrop && els.modalBackdrop.dataset.lockClose !== '1') {
      restoreOrCloseModal();
    }
  });

  // Top HUD Buttons
  if (els.btnPlayerName) els.btnPlayerName.addEventListener('click', showRenameModal);
  if (els.btnLeaderboard) els.btnLeaderboard.addEventListener('click', () => showLeaderboardModal(true));
  els.btnCodex.addEventListener('click', showCodexModal);
  els.btnRules.addEventListener('click', showRulesModal);
  if (els.btnVoice) {
    els.btnVoice.addEventListener('click', () => {
      const enabled = window.SoundFX.toggleVoice();
      isNarrating = false;
      updateVoiceButtonUI();
      showToast(enabled ? 'Verbal Crisis Briefings Enabled' : 'Verbal Crisis Briefings Muted');
    });
  }
  els.btnSound.addEventListener('click', () => {
    const muted = window.SoundFX.toggleMute();
    els.btnSound.textContent = muted ? '🔇' : '🔊';
    if (muted) isNarrating = false;
    updateVoiceButtonUI();
    showToast(muted ? 'All Sound Muted' : 'Sound Enabled');
  });
  els.btnNewRun.addEventListener('click', showStartModal);

  // Enter key shortcuts on name inputs
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    if (document.activeElement && document.activeElement.id === 'player-name-input') {
      const btn = document.getElementById('start-launch-btn');
      if (btn) btn.click();
    } else if (document.activeElement && document.activeElement.id === 'rename-input') {
      const btn = document.getElementById('rename-save-btn');
      if (btn) btn.click();
    }
  });

  // Initialize game immediately with a preview board + Origin Select splash
  window.GameEngine.createGame('balanced');
  renderAll({ speakIfNew: false });
  showStartModal();

  // Fetch global leaderboard in the background and refresh start modal preview once loaded
  if (window.Leaderboard) {
    window.Leaderboard.fetchGlobalScores(true).then(() => {
      const preview = document.getElementById('start-lb-preview');
      if (preview && activeModalType === 'start') {
        preview.innerHTML = renderLeaderboardTableHtml(
          window.GameEngine.getHighScores(),
          window.Leaderboard.getPlayerName(),
          5
        );
      }
    });
  }
})();
