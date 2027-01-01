import {
  playSfx,
  setSfxEnabled,
  isSfxEnabled,
  speakCantonese
} from './audio-engine.js';
import {
  STAGES,
  CHALLENGES,
  SANDBOX_MAPS,
  simulateMaze
} from './stages-data.js';
import { DAILY_BANK } from './daily-bank.js';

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
const ALL_QUESTIONS = [...CHALLENGES, ...DAILY_BANK];

const CMD_META = {
  forward: { label: '⬆️ 前進', cls: 'cmd-forward' },
  left: { label: '⬅️ 左轉', cls: 'cmd-left' },
  right: { label: '➡️ 右轉', cls: 'cmd-right' }
};

const DIR_ARROW = {
  N: '⬆️',
  E: '➡️',
  S: '⬇️',
  W: '⬅️'
};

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
  activeStage: null,
  list: [],
  idx: 0,
  answered: false,
  sessionCorrect: 0,
  // per-challenge interactive states
  selectedChoice: null,
  stepOrderInput: [],
  sortSelectedItem: null,
  sortPlacements: {},
  // active animation timers to clean up on view switch
  activeTimers: []
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  badgeCount: document.getElementById('badgeCount'),
  wrongBadge: document.getElementById('wrongBadge'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),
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
  const today = getTodayKey();
  const checkedInToday = state.dailyDates.includes(today);
  const totalDays = state.dailyDates.length;
  const seenCount = Math.min(state.seenIds.length, DAILY_BANK.length);

  el.dailyBannerMount.innerHTML = `
    <div class="daily-banner-card">
      <div class="daily-banner-left">
        <div class="daily-banner-pills">
          <span class="daily-status-pill ${checkedInToday ? 'checked' : ''}">
            ${checkedInToday ? '✅ 今日已打卡' : '📅 今日未打卡'}
          </span>
          <span class="daily-streak-pill">🔥 累積打卡 ${totalDays} 天</span>
        </div>
        <div class="daily-banner-title">📅 每日 30 題科技挑戰</div>
        <div class="daily-banner-sub">
          150 題香港小三科技題庫（智能優先錯題＋未做新題，連續 5 日不重複！）
        </div>
      </div>
      <div class="daily-banner-right">
        <button class="daily-start-btn" id="startDailyBannerBtn">
          ${checkedInToday ? '🔄 再挑戰今日 30 題' : '📅 開始今日 30 題挑戰'}
        </button>
        <div class="daily-progress-note">題庫進度：${seenCount} / ${DAILY_BANK.length} 題</div>
      </div>
    </div>
  `;

  document.getElementById('startDailyBannerBtn').addEventListener('click', () => {
    switchView('daily');
  });
}

function renderMap() {
  renderDailyBanner();

  el.stagesGrid.innerHTML = STAGES.map((st) => {
    const best = state.stageScores[st.id] || 0;
    const total = CHALLENGES.filter((c) => c.stageId === st.id).length;
    const starsEarned = best >= total ? 3 : best >= 5 ? 2 : best >= 3 ? 1 : 0;
    const starStr = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    const hasBadge = state.badges.includes(st.id);

    return `
      <div class="stage-card" style="background:${st.bg}" data-stage="${st.id}">
        <div class="stage-top">
          <div class="stage-icon">${st.icon}</div>
          <div>
            <div class="stage-num" style="color:${st.color}">第 ${st.num} 島 ${hasBadge ? '・🏅已獲徽章' : ''}</div>
            <div class="stage-title">${st.title}</div>
            <div class="stage-sub">${st.subtitle}</div>
          </div>
        </div>
        <div class="stage-footer">
          <div class="stage-stars" title="最高紀錄 ${best}/${total}">${starStr}</div>
          <span class="play-pill">開始闖關 →</span>
        </div>
      </div>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => startStage(card.dataset.stage));
  });
}

function renderBadges() {
  el.badgesGrid.innerHTML = STAGES.map((st) => {
    const unlocked = state.badges.includes(st.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${st.icon}</div>
        <div style="font-weight:900;font-size:1.05rem;">${st.badgeName}</div>
        <div style="font-size:0.84rem;color:#64748b;margin-top:4px;">
          ${unlocked ? '✅ 已解鎖！好犀利！' : `於「${st.title}」答對 5 題解鎖`}
        </div>
      </div>
    `;
  }).join('');
}

function startStage(stageId) {
  clearActiveTimers();
  state.mode = 'stage';
  state.activeStage = STAGES.find((s) => s.id === stageId);
  state.list = CHALLENGES.filter((c) => c.stageId === stageId);
  state.idx = 0;
  state.sessionCorrect = 0;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewSandbox.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function drawDailyQuestions() {
  const wrongSet = new Set(state.wrongIds);
  const seenSet = new Set(state.seenIds);

  // 1. Prioritize wrong questions from DAILY_BANK
  const wrongPool = shuffleArray(DAILY_BANK.filter((q) => wrongSet.has(q.id)));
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
      DAILY_BANK.filter((q) => !pickedIds.has(q.id) && !seenSet.has(q.id))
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
    const restPool = shuffleArray(DAILY_BANK.filter((q) => !pickedIds.has(q.id)));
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
  state.activeStage = null;
  state.list = drawDailyQuestions();
  state.idx = 0;
  state.sessionCorrect = 0;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewSandbox.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function startWrongReview() {
  clearActiveTimers();
  state.mode = 'wrong';
  state.activeStage = null;
  state.list = ALL_QUESTIONS.filter((c) => state.wrongIds.includes(c.id));
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewSandbox.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');

  if (state.list.length === 0) {
    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:30px 10px;">
        <div style="font-size:3.2rem">🎉</div>
        <h2 style="margin:10px 0">錯題本暫時清空！</h2>
        <p style="color:#475569;margin-bottom:18px;">表現非常好，快去科技島嶼或每日 30 題繼續冒險啦！</p>
        <button class="btn-primary" id="emptyBackBtn">返回科技探險地圖</button>
      </div>
    `;
    document.getElementById('emptyBackBtn').addEventListener('click', () => switchView('map'));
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
          <span>🤖 機械人</span>
          <span>⭐ 目標星星</span>
          <span>🧱 磚牆</span>
        </div>
      </div>
      <div class="coding-panel">
        <div style="font-weight:900;font-size:0.95rem;color:#1e3a8a;">🧩 指令積木（點擊加入程式）：</div>
        <div class="block-palette">
          <button class="code-block-btn cmd-forward" data-cmd="forward">⬆️ 前進</button>
          <button class="code-block-btn cmd-left" data-cmd="left">⬅️ 左轉</button>
          <button class="code-block-btn cmd-right" data-cmd="right">➡️ 右轉</button>
        </div>
        <div class="program-zone">
          <div class="program-zone-title">
            <span>📜 我的程式積木（點擊積木可移除）</span>
            <span data-role="count">0 / 16 塊</span>
          </div>
          <div class="program-blocks" data-role="blocks"></div>
        </div>
        <div class="maze-controls">
          <button class="btn-run" data-role="run">▶️ 執行程式</button>
          <button class="btn-secondary" data-role="undo">↩️ 刪最後</button>
          <button class="btn-secondary" data-role="clear">🧹 清空</button>
          ${isSandbox ? '<button class="btn-secondary" data-role="resetPos">🔄 重置位置</button>' : ''}
          ${!isSandbox && onGiveUp ? '<button class="btn-secondary" data-role="giveup">💡 看參考程式</button>' : ''}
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
            <span class="robot-dir-badge" title="面向方向">${DIR_ARROW[robot.dir]}</span>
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
    countEl.textContent = `${commands.length} / 16 塊`;
    if (commands.length === 0) {
      blocksEl.innerHTML = '<span style="color:#94a3b8;font-size:0.86rem;font-weight:700;">按上面彩色積木，一步步組合機械人程式！</span>';
      return;
    }
    blocksEl.innerHTML = commands.map((cmd, idx) => {
      const m = CMD_META[cmd];
      const runningCls = idx === activeCmdIdx ? 'running' : '';
      return `<button class="prog-chip ${m.cls} ${runningCls}" data-idx="${idx}" title="點擊移除">${idx + 1}. ${m.label}</button>`;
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
        showStatus('積木區已經滿喇（最多 16 塊），試下精簡程式！', 'err');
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
      showStatus('請先點擊上面嘅積木加入程式，再按「▶️ 執行程式」！', 'err');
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
    showStatus('⚡ 機械人執行程式中...', 'info');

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
              showStatus('🎉 成功到達星星！機械人任務完成！', 'ok');
              if (isSandbox) {
                runBtn.disabled = false;
              } else {
                isLocked = true;
                if (onWin) onWin();
              }
            } else {
              runBtn.disabled = false;
              if (result.reason === 'wall' || result.reason === 'bounds') {
                const msg = hint
                  ? `💥 哎呀！機械人撞到障礙／邊界喇！貼士：${hint}`
                  : '💥 哎呀！機械人撞到牆壁或走出迷宮喇！試下調整積木再執行！';
                showStatus(msg, 'err');
              } else {
                const msg = hint
                  ? `🤖 機械人仲未到達星星！貼士：${hint}`
                  : '🤖 機械人停低咗，仲差少少先到星星！試下加多幾塊積木！';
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
      ${isCorrect ? '🎉 太犀利喇！答啱咗，加 1 粒星！' : '💡 差少少呀！唔緊要，睇下小貼士再加油！'}
    </div>
    ${extraMsg ? `<div style="margin-bottom:6px;font-weight:900;">${extraMsg}</div>` : ''}
    <div>${c.explanation}</div>
  `;

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) submitBtn.classList.add('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');
}

function renderChallenge() {
  clearActiveTimers();
  if (state.idx >= state.list.length) {
    renderStageComplete();
    return;
  }

  const c = state.list[state.idx];
  resetPerChallengeState();
  const total = state.list.length;
  const pct = Math.round((state.idx / total) * 100);
  const stageLabel =
    state.mode === 'daily'
      ? '📅 每日 30 題挑戰'
      : state.activeStage
        ? `${state.activeStage.icon} ${state.activeStage.title}`
        : '📕 錯題重溫';

  let interactiveHtml = '';
  let showSubmitBtn = true;

  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    const shuffledOptions = shuffleArray(c.options);
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${shuffledOptions
          .map(
            (opt, i) => `
          <button class="opt-btn" data-val="${opt}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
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
        玩法：按「第 1 步 → 第 4 步」順序點擊下面嘅步驟卡！
      </p>
      <div class="order-slots" id="orderSlots">
        ${c.steps.map((_, i) => `
          <div class="order-slot" id="order-slot-${i}">
            <span class="order-num">${i + 1}</span>
            <span class="order-slot-text">等待選擇...</span>
          </div>
        `).join('')}
      </div>
      <div class="order-pool" id="orderPool">
        ${orderedCards.map((st) => `
          <button class="step-card-btn" data-step-id="${st.id}">${st.label}</button>
        `).join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetOrderBtn">🔄 重新排序</button>
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    interactiveHtml = `
      <p style="font-size:0.9rem;color:#475569;text-align:center;margin-bottom:10px;">
        玩法：先撳上面一個項目，再撳下面要放入嘅分類箱！
      </p>
      <div class="sort-items" id="sortItems">
        ${c.items
          .map(
            (it) => `
          <button class="sort-chip" data-item="${it.id}">
            <span>${it.emoji}</span><span>${it.label}</span>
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
            <div class="bin-title">${b.label}</div>
            <div class="bin-contents" id="bin-content-${b.id}"></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetSortBtn">🔄 重新分類</button>
      </div>
    `;
  }

  const unitLabel = state.mode === 'stage' ? '關' : '題';
  const nextLabel =
    state.idx + 1 < total
      ? state.mode === 'stage'
        ? '下一關 →'
        : '下一題 →'
      : state.mode === 'daily'
        ? '完成打卡查看成績 🏆'
        : state.mode === 'stage'
          ? '查看過關獎勵 🏆'
          : '完成重溫 🏆';

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">← 返回地圖</button>
      <span style="font-weight:900;color:#1d4ed8">${stageLabel} ・ ${c.topic}</span>
      <span style="font-weight:800;color:#475569">第 ${state.idx + 1} / ${total} ${unitLabel}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${c.prompt}</div>
      <button class="tts-btn" id="ttsPromptBtn">🔊 讀題</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      ${showSubmitBtn ? '<button class="btn-primary" id="submitBtn">檢查答案 ✨</button>' : ''}
      <button class="btn-primary hidden" id="nextBtn">${nextLabel}</button>
    </div>

    <div id="feedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => speakCantonese(c.prompt));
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
        state.selectedChoice = btn.dataset.val;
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
        const refText = c.sampleSolution.map((cmd) => CMD_META[cmd].label).join(' → ');
        finalizeChallenge(c, false, `參考程式：${refText}`);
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
          textSpan.textContent = '等待選擇...';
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
        box.innerHTML = placed.map((it) => `<span class="bin-pill">${it.emoji} ${it.label}</span>`).join('');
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
    if (!state.selectedChoice) return alert('請先揀一個答案呀！');
    isCorrect = state.selectedChoice === c.answer;
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === c.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'step_order') {
    if (state.stepOrderInput.length < c.correctOrder.length) {
      return alert('請將全部 4 個步驟都按順序排好先！');
    }
    isCorrect = c.correctOrder.every((id, i) => state.stepOrderInput[i] === id);
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortPlacements).length < c.items.length) {
      return alert(`請將全部 ${c.items.length} 個項目都分類放入分類箱先！`);
    }
    isCorrect = c.items.every((it) => state.sortPlacements[it.id] === it.bin);
  }

  finalizeChallenge(c, isCorrect);
}

function renderStageComplete() {
  const total = state.list.length;
  const ok = state.sessionCorrect;
  const pct = total > 0 ? Math.round((ok / total) * 100) : 0;
  let newBadgeMsg = '';

  if (state.mode === 'daily') {
    const today = getTodayKey();
    const isNewCheckIn = !state.dailyDates.includes(today);
    if (isNewCheckIn) {
      state.dailyDates.push(today);
    }
    saveState();
    playSfx('win');

    const totalDays = state.dailyDates.length;
    const seenCount = Math.min(state.seenIds.length, DAILY_BANK.length);
    const praise =
      pct >= 90
        ? '太厲害喇！簡直係小三創科滿分小博士！'
        : pct >= 70
          ? '表現非常出色！繼續每日堅持，科技知識越嚟越勁！'
          : '完成每日 30 題已經好抵讚！去錯題重溫睇下小貼士，下次一定更進一步！';

    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:24px 10px;">
        <div style="font-size:3.6rem">${pct >= 80 ? '🏆' : '🎉'}</div>
        <h2 style="font-size:1.65rem;margin:8px 0;">📅 每日 30 題科技挑戰 完成！</h2>
        <div style="font-size:2.7rem;font-weight:900;color:#2563eb;margin:8px 0;">
          ${ok} / ${total} <span style="font-size:1.2rem;color:#7c3aed;">（${pct}%）</span>
        </div>
        <div class="checkin-celebration">
          <div>${isNewCheckIn ? '🎊 今日打卡成功！' : '✅ 今日已完成打卡！'}</div>
          <div style="margin-top:4px;font-size:0.95rem;">
            🔥 累積打卡 ${totalDays} 天 ・ 題庫進度 ${seenCount} / ${DAILY_BANK.length} 題
          </div>
        </div>
        <p style="color:#475569;margin:14px 0 22px;">${praise}</p>
        <div class="action-row">
          <button class="btn-primary" id="doneMapBtn">🗺️ 返回科技探險地圖</button>
          <button class="btn-secondary" id="replayStageBtn">📅 再做 30 題</button>
          ${state.wrongIds.length > 0 ? `<button class="btn-secondary" id="goWrongBtn">📕 重溫錯題（${state.wrongIds.length}）</button>` : ''}
        </div>
      </div>
    `;

    document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('replayStageBtn').addEventListener('click', () => startDailyChallenge());
    const goWrongBtn = document.getElementById('goWrongBtn');
    if (goWrongBtn) goWrongBtn.addEventListener('click', () => switchView('wrong'));
    return;
  }

  if (state.activeStage) {
    const prev = state.stageScores[state.activeStage.id] || 0;
    if (ok > prev) state.stageScores[state.activeStage.id] = ok;
    if (ok >= 5 && !state.badges.includes(state.activeStage.id)) {
      state.badges.push(state.activeStage.id);
      newBadgeMsg = `<div style="margin:12px 0;padding:12px;background:#fef3c7;border-radius:14px;font-weight:900;color:#92400e;">🏅 恭喜解鎖新徽章：【${state.activeStage.badgeName}】！</div>`;
    }
    saveState();
  }
  playSfx('win');

  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="font-size:3.5rem">${ok >= 5 ? '🏆' : '🌟'}</div>
      <h2 style="font-size:1.6rem;margin:8px 0;">${state.activeStage ? state.activeStage.title : '錯題重溫'} 完成！</h2>
      <div style="font-size:2.6rem;font-weight:900;color:#2563eb;margin:8px 0;">${ok} / ${total}</div>
      ${newBadgeMsg}
      <p style="color:#475569;margin-bottom:20px;">
        ${state.activeStage ? (ok >= 5 ? '你已經掌握晒呢個科技島嶼嘅秘訣！' : '多玩一次或去錯題本重溫，答對 5 題就可以拎徽章！') : '錯題重溫完成！答啱嘅題目已經自動移出錯題本！'}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="doneMapBtn">🗺️ 返回科技探險地圖</button>
        <button class="btn-secondary" id="replayStageBtn">🔄 再玩一次</button>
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
let currentSandboxId = SANDBOX_MAPS[0].id;

function renderSandbox() {
  clearActiveTimers();
  el.sandboxMapSelector.innerHTML = SANDBOX_MAPS.map((m) => `
    <button class="map-pill ${m.id === currentSandboxId ? 'active' : ''}" data-map="${m.id}">
      ${m.badge} ${m.name}
    </button>
  `).join('');

  el.sandboxMapSelector.querySelectorAll('.map-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSandboxId = btn.dataset.map;
      playSfx('snap');
      renderSandbox();
    });
  });

  const activeMap = SANDBOX_MAPS.find((m) => m.id === currentSandboxId) || SANDBOX_MAPS[0];
  el.sandboxDesc.textContent = `🎯 任務提示：${activeMap.desc}`;
  mountRobotMaze(el.sandboxArena, activeMap, { isSandbox: true });
}

// ==================== 初始化 ====================
document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

el.sfxToggleBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  el.sfxToggleBtn.textContent = next ? '🔊 音效：開' : '🔇 音效：關';
});

renderHUD();
renderMap();
