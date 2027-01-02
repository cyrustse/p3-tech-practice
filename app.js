import {
  playSfx,
  setSfxEnabled,
  isSfxEnabled,
  speakText
} from './audio-engine.js';
import {
  getStages,
  getSandboxMaps,
  getChallenges,
  simulateMaze
} from './stages-data.js';
import { getDailyBank } from './daily-bank-en.js';
import { getLang, setLang, t } from './i18n.js';

const STORAGE = {
  stars: 'p3_tech_stars',
  streak: 'p3_tech_streak',
  badges: 'p3_tech_badges',
  stageScores: 'p3_tech_stage_scores',
  wrongIds: 'p3_tech_wrong_ids',
  dailyDates: 'p3_tech_daily_dates',
  seenIds: 'p3_tech_seen_ids'
};

const DAILY_COUNT = 30;

function getCmdMeta() {
  return {
    forward: { label: t('cmdForward'), cls: 'cmd-forward' },
    left: { label: t('cmdLeft'), cls: 'cmd-left' },
    right: { label: t('cmdRight'), cls: 'cmd-right' }
  };
}

const DIR_ARROW = {
  N: '⬆️',
  E: '➡️',
  S: '⬇️',
  W: '⬅️'
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAllQuestions(lang = getLang()) {
  return [...getChallenges(lang), ...getDailyBank(lang)];
}

const state = {
  view: 'map',
  mode: 'stage', // 'stage' | 'daily' | 'wrong'
  stars: Number(localStorage.getItem(STORAGE.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE.streak) || 0),
  badges: JSON.parse(localStorage.getItem(STORAGE.badges) || '[]'),
  stageScores: JSON.parse(localStorage.getItem(STORAGE.stageScores) || '{}'),
  wrongIds: JSON.parse(localStorage.getItem(STORAGE.wrongIds) || '[]'),
  dailyDates: JSON.parse(localStorage.getItem(STORAGE.dailyDates) || '[]'),
  seenIds: JSON.parse(localStorage.getItem(STORAGE.seenIds) || '[]'),
  activeStageId: null,
  activeStage: null,
  list: [],
  idx: 0,
  answered: false,
  sessionCorrect: 0,
  lastNewBadgeId: null,
  lastIsNewCheckIn: false,
  // per-challenge interactive states
  selectedChoice: null,
  currentOptions: [],
  stepOrderInput: [],
  sortSelectedItem: null,
  sortPlacements: {},
  // active animation timers to clean up on view switch
  activeTimers: []
};

const el = {
  brandTitle: document.getElementById('brandTitle'),
  brandSub: document.getElementById('brandSub'),
  starPill: document.getElementById('starPill'),
  streakPill: document.getElementById('streakPill'),
  streakLabel: document.getElementById('streakLabel'),
  badgePill: document.getElementById('badgePill'),
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  badgeCount: document.getElementById('badgeCount'),
  wrongBadge: document.getElementById('wrongBadge'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),
  langToggle: document.getElementById('langToggle'),
  mainNav: document.getElementById('mainNav'),
  navMapBtn: document.getElementById('navMapBtn'),
  navDailyBtn: document.getElementById('navDailyBtn'),
  navSandboxBtn: document.getElementById('navSandboxBtn'),
  navBadgesBtn: document.getElementById('navBadgesBtn'),
  navWrongText: document.getElementById('navWrongText'),
  mapHeroTitle: document.getElementById('mapHeroTitle'),
  mapHeroDesc: document.getElementById('mapHeroDesc'),
  sandboxTitle: document.getElementById('sandboxTitle'),
  sandboxSub: document.getElementById('sandboxSub'),
  badgesHeroTitle: document.getElementById('badgesHeroTitle'),
  badgesHeroDesc: document.getElementById('badgesHeroDesc'),
  viewMap: document.getElementById('view-map'),
  viewPlay: document.getElementById('view-play'),
  viewSandbox: document.getElementById('view-sandbox'),
  viewBadges: document.getElementById('view-badges'),
  dailyBannerMount: document.getElementById('dailyBannerMount'),
  stagesGrid: document.getElementById('stagesGrid'),
  arenaCard: document.getElementById('arenaCard'),
  badgesGrid: document.getElementById('badgesGrid'),
  sandboxMapSelector: document.getElementById('sandboxMapSelector'),
  sandboxDesc: document.getElementById('sandboxDesc'),
  sandboxArena: document.getElementById('sandboxArena')
};

function clearActiveTimers() {
  state.activeTimers.forEach((id) => clearTimeout(id));
  state.activeTimers = [];
}

function scheduleTimer(fn, ms) {
  const id = setTimeout(fn, ms);
  state.activeTimers.push(id);
  return id;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function saveState() {
  localStorage.setItem(STORAGE.stars, String(state.stars));
  localStorage.setItem(STORAGE.streak, String(state.streak));
  localStorage.setItem(STORAGE.badges, JSON.stringify(state.badges));
  localStorage.setItem(STORAGE.stageScores, JSON.stringify(state.stageScores));
  localStorage.setItem(STORAGE.wrongIds, JSON.stringify(state.wrongIds));
  localStorage.setItem(STORAGE.dailyDates, JSON.stringify(state.dailyDates));
  localStorage.setItem(STORAGE.seenIds, JSON.stringify(state.seenIds));
  renderHUD();
}

function renderHUD() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.badgeCount.textContent = state.badges.length;
  el.wrongBadge.textContent = state.wrongIds.length;
}

function applyStaticTranslations() {
  const lang = getLang();
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-HK';
  document.title = t('pageTitle');

  if (el.brandTitle) el.brandTitle.textContent = t('brandTitle');
  if (el.brandSub) el.brandSub.textContent = t('brandSub');
  if (el.starPill) el.starPill.title = t('starTitle');
  if (el.streakPill) el.streakPill.title = t('streakTitle');
  if (el.streakLabel) el.streakLabel.textContent = t('streakLabel');
  if (el.badgePill) el.badgePill.title = t('badgeTitle');
  if (el.sfxToggleBtn) {
    el.sfxToggleBtn.textContent = isSfxEnabled() ? t('sfxOn') : t('sfxOff');
  }
  if (el.langToggle) {
    el.langToggle.querySelectorAll('.lang-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
  }
  if (el.mainNav) el.mainNav.setAttribute('aria-label', t('navAria'));
  if (el.navMapBtn) el.navMapBtn.textContent = t('navMap');
  if (el.navDailyBtn) el.navDailyBtn.textContent = t('navDaily');
  if (el.navSandboxBtn) el.navSandboxBtn.textContent = t('navSandbox');
  if (el.navBadgesBtn) el.navBadgesBtn.textContent = t('navBadges');
  if (el.navWrongText) el.navWrongText.textContent = t('navWrong');

  if (el.mapHeroTitle) el.mapHeroTitle.textContent = t('mapHeroTitle');
  if (el.mapHeroDesc) el.mapHeroDesc.textContent = t('mapHeroDesc');
  if (el.sandboxTitle) el.sandboxTitle.textContent = t('sandboxTitle');
  if (el.sandboxSub) el.sandboxSub.textContent = t('sandboxSub');
  if (el.badgesHeroTitle) el.badgesHeroTitle.textContent = t('badgesHeroTitle');
  if (el.badgesHeroDesc) el.badgesHeroDesc.textContent = t('badgesHeroDesc');
}

function handleLanguageChange(nextLang) {
  if (nextLang === getLang()) return;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  setLang(nextLang);
  applyStaticTranslations();

  // Re-resolve active session data in the newly selected language
  const allById = new Map(getAllQuestions(nextLang).map((q) => [q.id, q]));
  if (state.activeStageId) {
    state.activeStage = getStages(nextLang).find((s) => s.id === state.activeStageId) || null;
  }
  if (state.list.length > 0) {
    state.list = state.list.map((q) => allById.get(q.id) || q);
  }

  if (state.view === 'map') {
    renderMap();
  } else if (state.view === 'badges') {
    renderBadges();
  } else if (state.view === 'sandbox') {
    renderSandbox();
  } else if (state.view === 'play' || state.view === 'wrong') {
    if (state.mode === 'wrong' && state.list.length === 0) {
      renderWrongEmpty();
    } else if (state.idx >= state.list.length) {
      renderStageComplete(true);
    } else {
      renderChallenge();
    }
  }
}

function switchView(view) {
  clearActiveTimers();
  state.view = view;
  document.querySelectorAll('.nav-btn[data-view]').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === view);
  });

  el.viewMap.classList.toggle('hidden', view !== 'map');
  el.viewPlay.classList.toggle('hidden', view !== 'play');
  el.viewSandbox.classList.toggle('hidden', view !== 'sandbox');
  el.viewBadges.classList.toggle('hidden', view !== 'badges');

  if (view === 'map') renderMap();
  if (view === 'daily') startDailyChallenge();
  if (view === 'badges') renderBadges();
  if (view === 'sandbox') renderSandbox();
  if (view === 'wrong') startWrongReview();
}

function renderDailyBanner() {
  if (!el.dailyBannerMount) return;
  const dailyBank = getDailyBank();
  const today = getTodayKey();
  const checkedInToday = state.dailyDates.includes(today);
  const totalDays = state.dailyDates.length;
  const seenCount = Math.min(state.seenIds.length, dailyBank.length);

  el.dailyBannerMount.innerHTML = `
    <div class="daily-banner-card">
      <div class="daily-banner-left">
        <div class="daily-banner-pills">
          <span class="daily-status-pill ${checkedInToday ? 'checked' : ''}">
            ${checkedInToday ? t('dailyDone') : t('dailyPending')}
          </span>
          <span class="daily-streak-pill">${t('dailyStreak', totalDays)}</span>
        </div>
        <div class="daily-banner-title">${t('dailyBannerTitle')}</div>
        <div class="daily-banner-sub">${t('dailyBannerDesc')}</div>
      </div>
      <div class="daily-banner-right">
        <button class="daily-start-btn" id="startDailyBannerBtn">
          ${checkedInToday ? t('dailyCtaAgain') : t('dailyCtaStart')}
        </button>
        <div class="daily-progress-note">${t('dailyProgressNote', seenCount, dailyBank.length)}</div>
      </div>
    </div>
  `;

  document.getElementById('startDailyBannerBtn').addEventListener('click', () => {
    switchView('daily');
  });
}

function renderMap() {
  renderDailyBanner();
  const stages = getStages();
  const challenges = getChallenges();

  el.stagesGrid.innerHTML = stages.map((st) => {
    const best = state.stageScores[st.id] || 0;
    const total = challenges.filter((c) => c.stageId === st.id).length;
    const starsEarned = best >= total ? 3 : best >= 5 ? 2 : best >= 3 ? 1 : 0;
    const starStr = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    const hasBadge = state.badges.includes(st.id);

    return `
      <div class="stage-card" style="background:${st.bg}" data-stage="${st.id}">
        <div class="stage-top">
          <div class="stage-icon">${st.icon}</div>
          <div>
            <div class="stage-num" style="color:${st.color}">${t('stageNum', st.num, hasBadge)}</div>
            <div class="stage-title">${escapeHtml(st.title)}</div>
            <div class="stage-sub">${escapeHtml(st.subtitle)}</div>
          </div>
        </div>
        <div class="stage-footer">
          <div class="stage-stars" title="${escapeHtml(t('stageBestTitle', best, total))}">${starStr}</div>
          <span class="play-pill">${t('stageStartBtn')}</span>
        </div>
      </div>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => startStage(card.dataset.stage));
  });
}

function renderBadges() {
  const stages = getStages();
  el.badgesGrid.innerHTML = stages.map((st) => {
    const unlocked = state.badges.includes(st.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${st.icon}</div>
        <div style="font-weight:900;font-size:1.05rem;">${escapeHtml(st.badgeName)}</div>
        <div style="font-size:0.84rem;color:#64748b;margin-top:4px;">
          ${unlocked ? t('badgeUnlocked') : escapeHtml(t('badgeLocked', st.title))}
        </div>
      </div>
    `;
  }).join('');
}

function startStage(stageId) {
  clearActiveTimers();
  state.mode = 'stage';
  state.activeStageId = stageId;
  state.activeStage = getStages().find((s) => s.id === stageId);
  state.list = getChallenges().filter((c) => c.stageId === stageId);
  state.idx = 0;
  state.sessionCorrect = 0;
  state.lastNewBadgeId = null;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewSandbox.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function drawDailyQuestions() {
  const dailyBank = getDailyBank();
  const wrongSet = new Set(state.wrongIds);
  const seenSet = new Set(state.seenIds);

  // 1. Prioritize wrong questions from DAILY_BANK
  const wrongPool = shuffleArray(dailyBank.filter((q) => wrongSet.has(q.id)));
  const picked = [];
  const pickedIds = new Set();

  for (const q of wrongPool) {
    if (picked.length >= DAILY_COUNT) break;
    picked.push(q);
    pickedIds.add(q.id);
  }

  // 2. Next prioritize unseen questions from DAILY_BANK
  if (picked.length < DAILY_COUNT) {
    const unseenPool = shuffleArray(
      dailyBank.filter((q) => !pickedIds.has(q.id) && !seenSet.has(q.id))
    );
    for (const q of unseenPool) {
      if (picked.length >= DAILY_COUNT) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  // 3. If fewer than 30 remain (all 150 seen), reset seenIds cycle and fill remainder
  if (picked.length < DAILY_COUNT) {
    state.seenIds = [];
    const restPool = shuffleArray(dailyBank.filter((q) => !pickedIds.has(q.id)));
    for (const q of restPool) {
      if (picked.length >= DAILY_COUNT) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
    saveState();
  }

  return picked;
}

function startDailyChallenge() {
  clearActiveTimers();
  state.mode = 'daily';
  state.activeStageId = null;
  state.activeStage = null;
  state.list = drawDailyQuestions();
  state.idx = 0;
  state.sessionCorrect = 0;
  state.lastIsNewCheckIn = false;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewSandbox.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function renderWrongEmpty() {
  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:30px 10px;">
      <div style="font-size:3.2rem">🎉</div>
      <h2 style="margin:10px 0">${t('wrongEmptyTitle')}</h2>
      <p style="color:#475569;margin-bottom:18px;">${t('wrongEmptyDesc')}</p>
      <button class="btn-primary" id="emptyBackBtn">${t('wrongEmptyBack')}</button>
    </div>
  `;
  document.getElementById('emptyBackBtn').addEventListener('click', () => switchView('map'));
}

function startWrongReview() {
  clearActiveTimers();
  state.mode = 'wrong';
  state.activeStageId = null;
  state.activeStage = null;
  state.list = getAllQuestions().filter((c) => state.wrongIds.includes(c.id));
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewSandbox.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');

  if (state.list.length === 0) {
    renderWrongEmpty();
    return;
  }
  renderChallenge();
}

// ==================== Reusable Block-Coding Robot Maze Widget ====================
function mountRobotMaze(container, maze, options = {}) {
  const {
    onWin = null,
    onGiveUp = null,
    hint = '',
    isSandbox = false
  } = options;

  const cmdMeta = getCmdMeta();
  let commands = [];
  let robot = { ...maze.start };
  let isRunning = false;
  let isLocked = false;
  let bonkCellKey = null;
  let activeCmdIdx = -1;

  const wallSet = new Set(maze.walls.map(([r, c]) => `${r},${c}`));

  container.innerHTML = `
    <div class="maze-layout">
      <div class="maze-board-wrap">
        <div class="maze-grid" data-role="grid"></div>
        <div class="maze-legend">
          <span>${t('mazeLegendRobot')}</span>
          <span>${t('mazeLegendGoal')}</span>
          <span>${t('mazeLegendWall')}</span>
        </div>
      </div>
      <div class="coding-panel">
        <div style="font-weight:900;font-size:0.95rem;color:#1e3a8a;">${t('mazePaletteTitle')}</div>
        <div class="block-palette">
          <button class="code-block-btn cmd-forward" data-cmd="forward">${cmdMeta.forward.label}</button>
          <button class="code-block-btn cmd-left" data-cmd="left">${cmdMeta.left.label}</button>
          <button class="code-block-btn cmd-right" data-cmd="right">${cmdMeta.right.label}</button>
        </div>
        <div class="program-zone">
          <div class="program-zone-title">
            <span>${t('mazeProgramTitle')}</span>
            <span data-role="count">${t('mazeBlockCount', 0, 16)}</span>
          </div>
          <div class="program-blocks" data-role="blocks"></div>
        </div>
        <div class="maze-controls">
          <button class="btn-run" data-role="run">${t('mazeRunBtn')}</button>
          <button class="btn-secondary" data-role="undo">${t('mazeUndoBtn')}</button>
          <button class="btn-secondary" data-role="clear">${t('mazeClearBtn')}</button>
          ${isSandbox ? `<button class="btn-secondary" data-role="resetPos">${t('mazeResetPosBtn')}</button>` : ''}
          ${!isSandbox && onGiveUp ? `<button class="btn-secondary" data-role="giveup">${t('mazeGiveUpBtn')}</button>` : ''}
        </div>
        <div class="maze-status-msg hidden" data-role="status"></div>
      </div>
    </div>
  `;

  const gridEl = container.querySelector('[data-role="grid"]');
  const blocksEl = container.querySelector('[data-role="blocks"]');
  const countEl = container.querySelector('[data-role="count"]');
  const runBtn = container.querySelector('[data-role="run"]');
  const undoBtn = container.querySelector('[data-role="undo"]');
  const clearBtn = container.querySelector('[data-role="clear"]');
  const resetPosBtn = container.querySelector('[data-role="resetPos"]');
  const giveUpBtn = container.querySelector('[data-role="giveup"]');
  const statusEl = container.querySelector('[data-role="status"]');

  function showStatus(msg, kind = 'info') {
    statusEl.textContent = msg;
    statusEl.classList.remove('hidden', 'err', 'ok');
    if (kind === 'err') statusEl.classList.add('err');
    if (kind === 'ok') statusEl.classList.add('ok');
  }

  function hideStatus() {
    statusEl.classList.add('hidden');
  }

  function drawGrid() {
    const cells = [];
    const dirTitle = escapeHtml(t('mazeDirTitle'));
    for (let r = 0; r < maze.rows; r++) {
      for (let c = 0; c < maze.cols; c++) {
        const key = `${r},${c}`;
        const isWall = wallSet.has(key);
        const isGoal = r === maze.goal.r && c === maze.goal.c;
        const isRobot = r === robot.r && c === robot.c;
        const isBonk = bonkCellKey === key;

        const cls = [
          'maze-cell',
          isWall ? 'wall' : '',
          isGoal ? 'goal' : '',
          isRobot ? 'robot-here' : '',
          isBonk ? 'bonk' : ''
        ].filter(Boolean).join(' ');

        let inner = '';
        if (isRobot) {
          inner = `
            <span class="robot-sprite">${isGoal ? '🤖⭐' : '🤖'}</span>
            <span class="robot-dir-badge" title="${dirTitle}">${DIR_ARROW[robot.dir]}</span>
          `;
        } else if (isWall) {
          inner = '🧱';
        } else if (isGoal) {
          inner = '⭐';
        }

        cells.push(`<div class="${cls}">${inner}</div>`);
      }
    }
    gridEl.innerHTML = cells.join('');
  }

  function drawBlocks() {
    countEl.textContent = t('mazeBlockCount', commands.length, 16);
    if (commands.length === 0) {
      blocksEl.innerHTML = `<span style="color:#94a3b8;font-size:0.86rem;font-weight:700;">${escapeHtml(t('mazeEmptyBlocks'))}</span>`;
      return;
    }
    const removeTitle = escapeHtml(t('mazeRemoveTitle'));
    blocksEl.innerHTML = commands.map((cmd, idx) => {
      const m = cmdMeta[cmd];
      const runningCls = idx === activeCmdIdx ? 'running' : '';
      return `<button class="prog-chip ${m.cls} ${runningCls}" data-idx="${idx}" title="${removeTitle}">${idx + 1}. ${m.label}</button>`;
    }).join('');

    blocksEl.querySelectorAll('.prog-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (isRunning || isLocked) return;
        const idx = Number(chip.dataset.idx);
        commands.splice(idx, 1);
        robot = { ...maze.start };
        bonkCellKey = null;
        hideStatus();
        playSfx('snap');
        drawGrid();
        drawBlocks();
      });
    });
  }

  container.querySelectorAll('.code-block-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (isRunning || isLocked) return;
      if (commands.length >= 16) {
        showStatus(t('mazeFullErr'), 'err');
        return;
      }
      commands.push(btn.dataset.cmd);
      robot = { ...maze.start };
      bonkCellKey = null;
      hideStatus();
      playSfx('snap');
      drawGrid();
      drawBlocks();
    });
  });

  undoBtn.addEventListener('click', () => {
    if (isRunning || isLocked || commands.length === 0) return;
    commands.pop();
    robot = { ...maze.start };
    bonkCellKey = null;
    hideStatus();
    drawGrid();
    drawBlocks();
  });

  clearBtn.addEventListener('click', () => {
    if (isRunning || isLocked) return;
    commands = [];
    robot = { ...maze.start };
    bonkCellKey = null;
    activeCmdIdx = -1;
    hideStatus();
    drawGrid();
    drawBlocks();
  });

  if (resetPosBtn) {
    resetPosBtn.addEventListener('click', () => {
      if (isRunning) return;
      robot = { ...maze.start };
      bonkCellKey = null;
      activeCmdIdx = -1;
      hideStatus();
      drawGrid();
      drawBlocks();
    });
  }

  if (giveUpBtn && onGiveUp) {
    giveUpBtn.addEventListener('click', () => {
      if (isRunning || isLocked) return;
      isLocked = true;
      runBtn.disabled = true;
      onGiveUp();
    });
  }

  runBtn.addEventListener('click', () => {
    if (isRunning || isLocked) return;
    if (commands.length === 0) {
      showStatus(t('mazeEmptyErr'), 'err');
      return;
    }

    clearActiveTimers();
    isRunning = true;
    runBtn.disabled = true;
    bonkCellKey = null;
    robot = { ...maze.start };
    activeCmdIdx = -1;
    drawGrid();
    drawBlocks();
    showStatus(t('mazeRunningMsg'), 'info');

    const result = simulateMaze(maze, commands);
    const steps = result.frames.slice(1); // skip initial start frame

    steps.forEach((frame, i) => {
      scheduleTimer(() => {
        activeCmdIdx = frame.cmdIndex;
        robot = { r: frame.r, c: frame.c, dir: frame.dir };

        if (frame.status === 'wall') {
          bonkCellKey = `${frame.r},${frame.c}`;
          playSfx('bonk');
        } else if (frame.status === 'turn') {
          playSfx('turn');
        } else if (frame.status === 'win') {
          playSfx('win');
        } else {
          playSfx('step');
        }

        drawGrid();
        drawBlocks();

        if (i === steps.length - 1) {
          scheduleTimer(() => {
            isRunning = false;
            activeCmdIdx = -1;
            drawBlocks();

            if (result.reached) {
              showStatus(t('mazeWinMsg'), 'ok');
              if (isSandbox) {
                runBtn.disabled = false;
              } else {
                isLocked = true;
                if (onWin) onWin();
              }
            } else {
              runBtn.disabled = false;
              if (result.reason === 'wall' || result.reason === 'bounds') {
                const msg = hint ? t('mazeWallHint', hint) : t('mazeWallDefault');
                showStatus(msg, 'err');
              } else {
                const msg = hint ? t('mazeIncompleteHint', hint) : t('mazeIncompleteDefault');
                showStatus(msg, 'err');
              }
            }
          }, 300);
        }
      }, (i + 1) * 360);
    });
  });

  drawGrid();
  drawBlocks();
}

// ==================== Challenge Arena ====================
function resetPerChallengeState() {
  state.answered = false;
  state.selectedChoice = null;
  state.currentOptions = [];
  state.stepOrderInput = [];
  state.sortSelectedItem = null;
  state.sortPlacements = {};
}

function finalizeChallenge(c, isCorrect, extraMsg = '') {
  if (state.answered) return;
  state.answered = true;

  if (state.mode === 'daily' && !state.seenIds.includes(c.id)) {
    state.seenIds.push(c.id);
  }

  if (isCorrect) {
    state.sessionCorrect += 1;
    state.stars += 1;
    state.streak += 1;
    if (!state.activeStage) {
      state.wrongIds = state.wrongIds.filter((id) => id !== c.id);
    }
    if (c.type !== 'robot_maze') playSfx('correct');
  } else {
    state.streak = 0;
    if (!state.wrongIds.includes(c.id)) state.wrongIds.push(c.id);
    playSfx('wrong');
  }
  saveState();

  const fb = document.getElementById('feedbackBox');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  fb.innerHTML = `
    <div style="font-size:1.1rem;margin-bottom:6px;">
      ${isCorrect ? t('feedbackCorrect') : t('feedbackWrong')}
    </div>
    ${extraMsg ? `<div style="margin-bottom:6px;font-weight:900;">${escapeHtml(extraMsg)}</div>` : ''}
    <div>${escapeHtml(c.explanation)}</div>
  `;

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) submitBtn.classList.add('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');
}

function renderChallenge() {
  clearActiveTimers();
  if (state.idx >= state.list.length) {
    renderStageComplete(false);
    return;
  }

  const c = state.list[state.idx];
  resetPerChallengeState();
  const total = state.list.length;
  const pct = Math.round((state.idx / total) * 100);
  const stageLabel =
    state.mode === 'daily'
      ? t('stageLabelDaily')
      : state.activeStage
        ? `${state.activeStage.icon} ${state.activeStage.title}`
        : t('stageLabelWrong');

  let interactiveHtml = '';
  let showSubmitBtn = true;

  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    const shuffledOptions = shuffleArray(c.options);
    state.currentOptions = shuffledOptions;
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${shuffledOptions
          .map(
            (opt, i) => `
          <button class="opt-btn" data-idx="${i}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (c.type === 'robot_maze') {
    showSubmitBtn = false;
    interactiveHtml = `<div id="challengeMazeMount"></div>`;
  } else if (c.type === 'step_order') {
    const orderedCards = c.displayOrder.map((id) => c.steps.find((s) => s.id === id));
    interactiveHtml = `
      <p style="font-size:0.9rem;color:#475569;text-align:center;margin-bottom:10px;">
        ${escapeHtml(t('stepOrderHint'))}
      </p>
      <div class="order-slots" id="orderSlots">
        ${c.steps.map((_, i) => `
          <div class="order-slot" id="order-slot-${i}">
            <span class="order-num">${i + 1}</span>
            <span class="order-slot-text">${escapeHtml(t('stepOrderWait'))}</span>
          </div>
        `).join('')}
      </div>
      <div class="order-pool" id="orderPool">
        ${orderedCards.map((st) => `
          <button class="step-card-btn" data-step-id="${st.id}">${escapeHtml(st.label)}</button>
        `).join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetOrderBtn">${t('stepOrderReset')}</button>
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    interactiveHtml = `
      <p style="font-size:0.9rem;color:#475569;text-align:center;margin-bottom:10px;">
        ${escapeHtml(t('sortBinsHint'))}
      </p>
      <div class="sort-items" id="sortItems">
        ${c.items
          .map(
            (it) => `
          <button class="sort-chip" data-item="${it.id}">
            <span>${it.emoji}</span><span>${escapeHtml(it.label)}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="bins-grid" id="binsGrid">
        ${c.bins
          .map(
            (b) => `
          <div class="bin-box" data-bin="${b.id}">
            <div class="bin-title">${escapeHtml(b.label)}</div>
            <div class="bin-contents" id="bin-content-${b.id}"></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetSortBtn">${t('sortBinsReset')}</button>
      </div>
    `;
  }

  const counterText =
    state.mode === 'stage'
      ? t('levelCounterStage', state.idx + 1, total)
      : t('levelCounterQuestion', state.idx + 1, total);

  const nextLabel =
    state.idx + 1 < total
      ? state.mode === 'stage'
        ? t('nextLevelBtn')
        : t('nextQuestionBtn')
      : state.mode === 'daily'
        ? t('finishDailyBtn')
        : state.mode === 'stage'
          ? t('finishStageBtn')
          : t('finishWrongBtn');

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">${t('backToMap')}</button>
      <span style="font-weight:900;color:#1d4ed8">${escapeHtml(stageLabel)} ・ ${escapeHtml(c.topic)}</span>
      <span style="font-weight:800;color:#475569">${escapeHtml(counterText)}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${escapeHtml(c.prompt)}</div>
      <button class="tts-btn" id="ttsPromptBtn" title="${escapeHtml(t('ttsTitle'))}">${t('ttsBtn')}</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      ${showSubmitBtn ? `<button class="btn-primary" id="submitBtn">${t('checkAnswerBtn')}</button>` : ''}
      <button class="btn-primary hidden" id="nextBtn">${nextLabel}</button>
    </div>

    <div id="feedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => speakText(c.prompt));
  if (showSubmitBtn) {
    document.getElementById('submitBtn').addEventListener('click', () => handleSubmit(c));
  }
  document.getElementById('nextBtn').addEventListener('click', () => {
    state.idx += 1;
    renderChallenge();
  });

  bindChallengeEvents(c);
}

function bindChallengeEvents(c) {
  if (c.type === 'choice') {
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        const optIdx = Number(btn.dataset.idx);
        state.selectedChoice = state.currentOptions[optIdx];
        document.querySelectorAll('.opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
        playSfx('snap');
      });
    });
  } else if (c.type === 'robot_maze') {
    const mount = document.getElementById('challengeMazeMount');
    mountRobotMaze(mount, c.maze, {
      hint: c.hint,
      isSandbox: false,
      onWin: () => finalizeChallenge(c, true),
      onGiveUp: () => {
        const cmdMeta = getCmdMeta();
        const refText = c.sampleSolution.map((cmd) => cmdMeta[cmd].label).join(' → ');
        finalizeChallenge(c, false, t('mazeRefSolution', refText));
      }
    });
  } else if (c.type === 'step_order') {
    const renderSlots = () => {
      c.steps.forEach((_, i) => {
        const slot = document.getElementById(`order-slot-${i}`);
        const textSpan = slot.querySelector('.order-slot-text');
        const stepId = state.stepOrderInput[i];
        if (stepId) {
          const stepObj = c.steps.find((s) => s.id === stepId);
          textSpan.textContent = stepObj.label;
          slot.classList.add('filled');
        } else {
          textSpan.textContent = t('stepOrderWait');
          slot.classList.remove('filled');
        }
      });
      document.querySelectorAll('.step-card-btn').forEach((btn) => {
        const used = state.stepOrderInput.includes(btn.dataset.stepId);
        btn.classList.toggle('used', used);
        btn.disabled = used || state.answered;
      });
    };

    document.querySelectorAll('.step-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        const id = btn.dataset.stepId;
        if (state.stepOrderInput.includes(id)) return;
        state.stepOrderInput.push(id);
        playSfx('snap');
        renderSlots();
      });
    });

    document.getElementById('resetOrderBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.stepOrderInput = [];
      renderSlots();
    });
  } else if (c.type === 'sort_bins') {
    const renderBins = () => {
      c.bins.forEach((b) => {
        const box = document.getElementById(`bin-content-${b.id}`);
        const placed = c.items.filter((it) => state.sortPlacements[it.id] === b.id);
        box.innerHTML = placed
          .map((it) => `<span class="bin-pill">${it.emoji} ${escapeHtml(it.label)}</span>`)
          .join('');
      });
      document.querySelectorAll('.sort-chip').forEach((ch) => {
        const id = ch.dataset.item;
        ch.classList.toggle('active', state.sortSelectedItem === id);
        ch.classList.toggle('placed', Boolean(state.sortPlacements[id]));
      });
    };

    document.querySelectorAll('.sort-chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        if (state.answered) return;
        state.sortSelectedItem = ch.dataset.item;
        playSfx('snap');
        renderBins();
      });
    });

    document.querySelectorAll('.bin-box').forEach((bin) => {
      bin.addEventListener('click', () => {
        if (state.answered || !state.sortSelectedItem) return;
        state.sortPlacements[state.sortSelectedItem] = bin.dataset.bin;
        state.sortSelectedItem = null;
        playSfx('splash');
        renderBins();
      });
    });

    document.getElementById('resetSortBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.sortPlacements = {};
      state.sortSelectedItem = null;
      renderBins();
    });
  }
}

function handleSubmit(c) {
  if (state.answered) return;
  let isCorrect = false;

  if (c.type === 'choice') {
    if (!state.selectedChoice) return alert(t('alertPickOption'));
    isCorrect = state.selectedChoice === c.answer;
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      const val = state.currentOptions[Number(btn.dataset.idx)];
      btn.disabled = true;
      if (val === c.answer) btn.classList.add('correct');
      else if (val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'step_order') {
    if (state.stepOrderInput.length < c.correctOrder.length) {
      return alert(t('alertStepOrderAll', c.correctOrder.length));
    }
    isCorrect = c.correctOrder.every((id, i) => state.stepOrderInput[i] === id);
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortPlacements).length < c.items.length) {
      return alert(t('alertSortAll', c.items.length));
    }
    isCorrect = c.items.every((it) => state.sortPlacements[it.id] === it.bin);
  }

  finalizeChallenge(c, isCorrect);
}

function renderStageComplete(isRerender = false) {
  const total = state.list.length;
  const ok = state.sessionCorrect;
  const pct = total > 0 ? Math.round((ok / total) * 100) : 0;
  const dailyBank = getDailyBank();
  let newBadgeMsg = '';

  if (state.mode === 'daily') {
    if (!isRerender) {
      const today = getTodayKey();
      const isNewCheckIn = !state.dailyDates.includes(today);
      state.lastIsNewCheckIn = isNewCheckIn;
      if (isNewCheckIn) {
        state.dailyDates.push(today);
      }
      saveState();
      playSfx('win');
    }

    const totalDays = state.dailyDates.length;
    const seenCount = Math.min(state.seenIds.length, dailyBank.length);
    const praise =
      pct >= 90
        ? t('dailyPraiseHigh')
        : pct >= 70
          ? t('dailyPraiseMid')
          : t('dailyPraiseLow');

    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:24px 10px;">
        <div style="font-size:3.6rem">${pct >= 80 ? '🏆' : '🎉'}</div>
        <h2 style="font-size:1.65rem;margin:8px 0;">${t('dailyCompleteTitle')}</h2>
        <div style="font-size:2.7rem;font-weight:900;color:#2563eb;margin:8px 0;">
          ${ok} / ${total} <span style="font-size:1.2rem;color:#7c3aed;">(${pct}%)</span>
        </div>
        <div class="checkin-celebration">
          <div>${state.lastIsNewCheckIn ? t('dailyCheckInNew') : t('dailyCheckInDone')}</div>
          <div style="margin-top:4px;font-size:0.95rem;">
            ${t('dailySummaryMeta', totalDays, seenCount, dailyBank.length)}
          </div>
        </div>
        <p style="color:#475569;margin:14px 0 22px;">${escapeHtml(praise)}</p>
        <div class="action-row">
          <button class="btn-primary" id="doneMapBtn">${t('doneBackMapBtn')}</button>
          <button class="btn-secondary" id="replayStageBtn">${t('dailyReplayBtn')}</button>
          ${state.wrongIds.length > 0 ? `<button class="btn-secondary" id="goWrongBtn">${t('dailyWrongBtn', state.wrongIds.length)}</button>` : ''}
        </div>
      </div>
    `;

    document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('replayStageBtn').addEventListener('click', () => startDailyChallenge());
    const goWrongBtn = document.getElementById('goWrongBtn');
    if (goWrongBtn) goWrongBtn.addEventListener('click', () => switchView('wrong'));
    return;
  }

  if (state.activeStage && !isRerender) {
    const prev = state.stageScores[state.activeStage.id] || 0;
    if (ok > prev) state.stageScores[state.activeStage.id] = ok;
    if (ok >= 5 && !state.badges.includes(state.activeStage.id)) {
      state.badges.push(state.activeStage.id);
      state.lastNewBadgeId = state.activeStage.id;
    }
    saveState();
  }
  if (!isRerender) playSfx('win');

  if (state.activeStage && state.lastNewBadgeId === state.activeStage.id) {
    newBadgeMsg = `<div style="margin:12px 0;padding:12px;background:#fef3c7;border-radius:14px;font-weight:900;color:#92400e;">${escapeHtml(t('badgeUnlockedBanner', state.activeStage.badgeName))}</div>`;
  }

  const heading = state.activeStage
    ? t('stageCompleteTitle', state.activeStage.title)
    : t('wrongCompleteTitle');
  const desc = state.activeStage
    ? ok >= 5
      ? t('stageCompletePass')
      : t('stageCompleteRetry')
    : t('wrongCompleteDesc');

  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="font-size:3.5rem">${ok >= 5 ? '🏆' : '🌟'}</div>
      <h2 style="font-size:1.6rem;margin:8px 0;">${escapeHtml(heading)}</h2>
      <div style="font-size:2.6rem;font-weight:900;color:#2563eb;margin:8px 0;">${ok} / ${total}</div>
      ${newBadgeMsg}
      <p style="color:#475569;margin-bottom:20px;">${escapeHtml(desc)}</p>
      <div class="action-row">
        <button class="btn-primary" id="doneMapBtn">${t('doneBackMapBtn')}</button>
        <button class="btn-secondary" id="replayStageBtn">${t('replayBtn')}</button>
      </div>
    </div>
  `;

  document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('replayStageBtn').addEventListener('click', () => {
    if (state.activeStage) startStage(state.activeStage.id);
    else startWrongReview();
  });
}

// ==================== 自由編程沙盒 ====================
let currentSandboxId = getSandboxMaps()[0].id;

function renderSandbox() {
  clearActiveTimers();
  const maps = getSandboxMaps();
  el.sandboxMapSelector.innerHTML = maps.map((m) => `
    <button class="map-pill ${m.id === currentSandboxId ? 'active' : ''}" data-map="${m.id}">
      ${m.badge} ${escapeHtml(m.name)}
    </button>
  `).join('');

  el.sandboxMapSelector.querySelectorAll('.map-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSandboxId = btn.dataset.map;
      playSfx('snap');
      renderSandbox();
    });
  });

  const activeMap = maps.find((m) => m.id === currentSandboxId) || maps[0];
  el.sandboxDesc.textContent = t('sandboxTaskHint', activeMap.desc);
  mountRobotMaze(el.sandboxArena, activeMap, { isSandbox: true });
}

// ==================== 初始化 ====================
document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

el.sfxToggleBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  el.sfxToggleBtn.textContent = next ? t('sfxOn') : t('sfxOff');
});

if (el.langToggle) {
  el.langToggle.querySelectorAll('.lang-opt').forEach((btn) => {
    btn.addEventListener('click', () => handleLanguageChange(btn.dataset.lang));
  });
}

applyStaticTranslations();
renderHUD();
renderMap();
