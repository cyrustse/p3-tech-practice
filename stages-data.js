// 香港教育局小三科技、編程與資訊素養：5 大互動探險關卡題庫（30 個混合互動＋圖示挑戰・中英雙語）
import { getLang } from './i18n.js';

export const STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: '積木編程迷宮',
    subtitle: '機械人方向指令・積木編程・除錯概念',
    icon: '🤖',
    badgeName: '編程小先鋒徽章',
    color: '#2563eb',
    bg: 'linear-gradient(135deg, #dbeafe, #e0f2fe)'
  },
  {
    id: 'stage2',
    num: 2,
    title: '順序與重複',
    subtitle: '演算法排序・重複迴圈・進階迷宮',
    icon: '🔁',
    badgeName: '演算法大師徽章',
    color: '#7c3aed',
    bg: 'linear-gradient(135deg, #ede9fe, #e0e7ff)'
  },
  {
    id: 'stage3',
    num: 3,
    title: '電腦硬件實驗室',
    subtitle: '輸入與輸出裝置・軟硬件・愛護電腦',
    icon: '🖥️',
    badgeName: '硬件工程師徽章',
    color: '#0891b2',
    bg: 'linear-gradient(135deg, #cffafe, #dcfce7)'
  },
  {
    id: 'stage4',
    num: 4,
    title: '網絡安全小偵探',
    subtitle: '防騙辨識・強密碼・私隱與護眼',
    icon: '🛡️',
    badgeName: '網安小偵探徽章',
    color: '#4f46e5',
    bg: 'linear-gradient(135deg, #e0e7ff, #f3e8ff)'
  },
  {
    id: 'stage5',
    num: 5,
    title: '智慧生活與 STEM',
    subtitle: '八達通・二維碼・AI 助手・3D 打印與環保科技',
    icon: '🚀',
    badgeName: '智慧創科達人徽章',
    color: '#16a34a',
    bg: 'linear-gradient(135deg, #dcfce7, #ecfccb)'
  }
];

export const STAGES_EN = [
  {
    id: 'stage1',
    num: 1,
    title: 'Block-Coding Maze',
    subtitle: 'Robot Directions · Block Coding · Debugging',
    icon: '🤖',
    badgeName: 'Junior Coder Badge',
    color: '#2563eb',
    bg: 'linear-gradient(135deg, #dbeafe, #e0f2fe)'
  },
  {
    id: 'stage2',
    num: 2,
    title: 'Sequence & Loops',
    subtitle: 'Algorithm Ordering · Repeat Loops · Advanced Mazes',
    icon: '🔁',
    badgeName: 'Algorithm Master Badge',
    color: '#7c3aed',
    bg: 'linear-gradient(135deg, #ede9fe, #e0e7ff)'
  },
  {
    id: 'stage3',
    num: 3,
    title: 'Computer Hardware Lab',
    subtitle: 'Input & Output Devices · Hardware & Software · Computer Care',
    icon: '🖥️',
    badgeName: 'Hardware Engineer Badge',
    color: '#0891b2',
    bg: 'linear-gradient(135deg, #cffafe, #dcfce7)'
  },
  {
    id: 'stage4',
    num: 4,
    title: 'Cyber Safety Detective',
    subtitle: 'Scam Detection · Strong Passwords · Privacy & Eye Care',
    icon: '🛡️',
    badgeName: 'Cyber Detective Badge',
    color: '#4f46e5',
    bg: 'linear-gradient(135deg, #e0e7ff, #f3e8ff)'
  },
  {
    id: 'stage5',
    num: 5,
    title: 'Smart Living & STEM',
    subtitle: 'Octopus · QR Codes · AI Assistants · 3D Printing & Eco-Tech',
    icon: '🚀',
    badgeName: 'Smart STEM Innovator Badge',
    color: '#16a34a',
    bg: 'linear-gradient(135deg, #dcfce7, #ecfccb)'
  }
];

export const SANDBOX_MAPS = [
  {
    id: 'sb1',
    name: '初級直線',
    badge: '🟢',
    desc: '試下排 3 塊「⬆️ 前進」積木，幫機械人直行拎星星！',
    rows: 4,
    cols: 4,
    start: { r: 2, c: 0, dir: 'E' },
    goal: { r: 2, c: 3 },
    walls: [[0, 1], [1, 1], [3, 2]],
    sampleSolution: ['forward', 'forward', 'forward']
  },
  {
    id: 'sb2',
    name: 'L形轉彎',
    badge: '🟡',
    desc: '向前行到路口後，記得用「⬅️ 左轉」再向上行去星星！',
    rows: 4,
    cols: 4,
    start: { r: 3, c: 0, dir: 'E' },
    goal: { r: 0, c: 2 },
    walls: [[2, 0], [2, 1], [1, 1], [3, 3]],
    sampleSolution: ['forward', 'forward', 'left', 'forward', 'forward', 'forward']
  },
  {
    id: 'sb3',
    name: '避開障礙物',
    badge: '🔴',
    desc: '小心磚牆障礙物！靈活運用前進、左轉同右轉穿過迷宮！',
    rows: 4,
    cols: 4,
    start: { r: 3, c: 0, dir: 'E' },
    goal: { r: 0, c: 3 },
    walls: [[2, 0], [2, 1], [1, 2], [3, 3], [0, 1]],
    sampleSolution: ['forward', 'forward', 'left', 'forward', 'right', 'forward', 'left', 'forward', 'forward']
  }
];

const SANDBOX_MAPS_EN_META = {
  sb1: {
    name: 'Straight Path',
    desc: 'Try placing 3 "⬆️ Forward" blocks to guide the robot straight to the star!'
  },
  sb2: {
    name: 'L-Shaped Turn',
    desc: 'Move forward to the junction, then use "⬅️ Turn Left" and head up to the star!'
  },
  sb3: {
    name: 'Obstacle Maze',
    desc: 'Watch out for the brick walls! Combine Forward, Turn Left, and Turn Right to navigate the maze!'
  }
};

export const DIR_ORDER = ['N', 'E', 'S', 'W'];
export const DIR_DELTA = {
  N: { dr: -1, dc: 0 },
  E: { dr: 0, dc: 1 },
  S: { dr: 1, dc: 0 },
  W: { dr: 0, dc: -1 }
};

export function simulateMaze(maze, commands) {
  let r = maze.start.r;
  let c = maze.start.c;
  let dir = maze.start.dir;
  const wallSet = new Set(maze.walls.map(([wr, wc]) => `${wr},${wc}`));
  const frames = [{ r, c, dir, cmdIndex: -1, status: 'start' }];

  for (let i = 0; i < commands.length; i++) {
    const cmd = commands[i];
    if (cmd === 'left') {
      dir = DIR_ORDER[(DIR_ORDER.indexOf(dir) + 3) % 4];
      frames.push({ r, c, dir, cmdIndex: i, status: 'turn' });
    } else if (cmd === 'right') {
      dir = DIR_ORDER[(DIR_ORDER.indexOf(dir) + 1) % 4];
      frames.push({ r, c, dir, cmdIndex: i, status: 'turn' });
    } else if (cmd === 'forward') {
      const nr = r + DIR_DELTA[dir].dr;
      const nc = c + DIR_DELTA[dir].dc;
      if (nr < 0 || nr >= maze.rows || nc < 0 || nc >= maze.cols) {
        frames.push({ r, c, dir, cmdIndex: i, status: 'wall' });
        return { reached: false, reason: 'bounds', frames };
      }
      if (wallSet.has(`${nr},${nc}`)) {
        frames.push({ r, c, dir, cmdIndex: i, status: 'wall' });
        return { reached: false, reason: 'wall', frames };
      }
      r = nr;
      c = nc;
      const isGoal = r === maze.goal.r && c === maze.goal.c;
      frames.push({ r, c, dir, cmdIndex: i, status: isGoal ? 'win' : 'step' });
      if (isGoal) {
        return { reached: true, reason: 'win', frames };
      }
    }
  }

  const reached = r === maze.goal.r && c === maze.goal.c;
  return { reached, reason: reached ? 'win' : 'incomplete', frames };
}

// ==================== 內嵌雙語 SVG 科技插圖 ====================
function svgBlocks(lang = getLang()) {
  const l1 = lang === 'en' ? '1. ⬆️ Move forward 2 steps' : '1. ⬆️ 向前行 2 步';
  const l2 = lang === 'en' ? '2. ➡️ Turn right 90°' : '2. ➡️ 向右轉 90°';
  const l3 = lang === 'en' ? '3. ⭐ Collect energy star' : '3. ⭐ 收集能量星';
  return `
    <svg viewBox="0 0 280 120" class="tech-svg">
      <rect width="280" height="120" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
      <rect x="30" y="16" width="220" height="28" rx="8" fill="#2563eb"/>
      <text x="140" y="35" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">${l1}</text>
      <rect x="30" y="48" width="220" height="28" rx="8" fill="#7c3aed"/>
      <text x="140" y="67" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">${l2}</text>
      <rect x="30" y="80" width="220" height="28" rx="8" fill="#0891b2"/>
      <text x="140" y="99" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">${l3}</text>
    </svg>
  `;
}

function svgCompass(lang = getLang()) {
  const n = lang === 'en' ? 'N (Up)' : '北 (上)';
  const s = lang === 'en' ? 'S (Down)' : '南 (下)';
  const w = lang === 'en' ? 'W (Left)' : '西 (左)';
  const e = lang === 'en' ? 'E (Right)' : '東 (右)';
  return `
    <svg viewBox="0 0 260 125" class="tech-svg">
      <rect width="260" height="125" rx="16" fill="#f0f9ff" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="130" cy="64" r="42" fill="#ffffff" stroke="#2563eb" stroke-width="3"/>
      <text x="130" y="20" text-anchor="middle" font-size="13" font-weight="900" fill="#2563eb">${n}</text>
      <text x="130" y="119" text-anchor="middle" font-size="13" font-weight="800" fill="#64748b">${s}</text>
      <text x="58" y="69" text-anchor="middle" font-size="12" font-weight="800" fill="#64748b">${w}</text>
      <text x="204" y="69" text-anchor="middle" font-size="12" font-weight="900" fill="#7c3aed">${e}</text>
      <text x="130" y="75" text-anchor="middle" font-size="30">🤖</text>
      <path d="M 130 34 A 30 30 0 0 1 158 58" fill="none" stroke="#06b6d4" stroke-width="4" stroke-linecap="round"/>
      <polygon points="161,62 151,57 161,51" fill="#06b6d4"/>
    </svg>
  `;
}

function svgDebug(lang = getLang()) {
  const caption = lang === 'en' ? 'Find and fix the bug in the program!' : '搵出程式錯誤並修正！';
  return `
    <svg viewBox="0 0 280 115" class="tech-svg">
      <rect width="280" height="115" rx="16" fill="#fef2f2" stroke="#fca5a5" stroke-width="2"/>
      <rect x="24" y="32" width="84" height="50" rx="12" fill="#ffffff" stroke="#ef4444" stroke-width="2.5"/>
      <text x="66" y="64" text-anchor="middle" font-size="26">🤖💥</text>
      <text x="140" y="63" text-anchor="middle" font-size="22" font-weight="900" fill="#2563eb">➡️</text>
      <rect x="172" y="32" width="84" height="50" rx="12" fill="#dcfce7" stroke="#22c55e" stroke-width="2.5"/>
      <text x="214" y="64" text-anchor="middle" font-size="26">🔍✨</text>
      <text x="140" y="102" text-anchor="middle" font-size="12.5" font-weight="800" fill="#334155">${caption}</text>
    </svg>
  `;
}

function svgLoop(times, label, lang = getLang()) {
  const heading = lang === 'en' ? `🔁 Repeat ${times} times` : `🔁 重複 ${times} 次`;
  return `
    <svg viewBox="0 0 280 120" class="tech-svg">
      <rect width="280" height="120" rx="16" fill="#f5f3ff" stroke="#a78bfa" stroke-width="2"/>
      <rect x="24" y="16" width="232" height="88" rx="14" fill="#7c3aed"/>
      <text x="140" y="42" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff">${heading}</text>
      <rect x="38" y="54" width="204" height="36" rx="10" fill="#22d3ee"/>
      <text x="140" y="77" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0f172a">${label}</text>
    </svg>
  `;
}

function svgCpu(lang = getLang()) {
  const sub = lang === 'en' ? 'Computer Brain' : '電腦大腦';
  return `
    <svg viewBox="0 0 260 120" class="tech-svg">
      <rect width="260" height="120" rx="16" fill="#ecfeff" stroke="#22d3ee" stroke-width="2"/>
      ${[85, 105, 125, 145, 165].map((x) => `<line x1="${x}" y1="18" x2="${x}" y2="102" stroke="#0891b2" stroke-width="4" stroke-linecap="round"/>`).join('')}
      ${[38, 58, 78].map((y) => `<line x1="66" y1="${y}" x2="194" y2="${y}" stroke="#0891b2" stroke-width="4" stroke-linecap="round"/>`).join('')}
      <rect x="76" y="28" width="108" height="64" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
      <text x="130" y="58" text-anchor="middle" font-size="20" font-weight="900" fill="#38bdf8">CPU</text>
      <text x="130" y="79" text-anchor="middle" font-size="11.5" font-weight="700" fill="#a3e635">${sub}</text>
    </svg>
  `;
}

function svgTablet() {
  return `
    <svg viewBox="0 0 260 120" class="tech-svg">
      <rect width="260" height="120" rx="16" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="2"/>
      <rect x="52" y="16" width="156" height="88" rx="14" fill="#0f172a"/>
      <rect x="64" y="24" width="132" height="72" rx="8" fill="#38bdf8"/>
      <text x="130" y="67" text-anchor="middle" font-size="28">👆📱👀</text>
    </svg>
  `;
}

function svgPassword(lang = getLang()) {
  const caption =
    lang === 'en'
      ? 'Upper/Lower + Numbers + Symbols = Strong'
      : '大小寫字母 + 數字 + 符號 = 強密碼';
  return `
    <svg viewBox="0 0 280 115" class="tech-svg">
      <rect width="280" height="115" rx="16" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
      <rect x="30" y="26" width="220" height="40" rx="10" fill="#ffffff" stroke="#4f46e5" stroke-width="2.5"/>
      <text x="140" y="52" text-anchor="middle" font-size="18" font-weight="900" fill="#1e293b">🔐 K9!mP2#q</text>
      <rect x="44" y="78" width="192" height="12" rx="6" fill="#e2e8f0"/>
      <rect x="44" y="78" width="184" height="12" rx="6" fill="#22c55e"/>
      <text x="140" y="106" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">${caption}</text>
    </svg>
  `;
}

function svgEyeRest(lang = getLang()) {
  const mins = lang === 'en' ? '⏰ 20 mins' : '⏰ 20分鐘';
  const caption =
    lang === 'en'
      ? 'Eye Care: Look far away & rest regularly!'
      : '保護眼睛：定時望遠景休息！';
  return `
    <svg viewBox="0 0 280 115" class="tech-svg">
      <rect width="280" height="115" rx="16" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
      <text x="58" y="65" text-anchor="middle" font-size="34">💻</text>
      <text x="138" y="62" text-anchor="middle" font-size="18" font-weight="900" fill="#16a34a">${mins}</text>
      <text x="220" y="65" text-anchor="middle" font-size="34">🌳👀</text>
      <text x="140" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">${caption}</text>
    </svg>
  `;
}

function svgQrOctopus(lang = getLang()) {
  const badge = lang === 'en' ? 'QR / Tap' : 'QR / 拍卡';
  return `
    <svg viewBox="0 0 280 115" class="tech-svg">
      <rect width="280" height="115" rx="16" fill="#ecfeff" stroke="#22d3ee" stroke-width="2"/>
      <rect x="34" y="20" width="74" height="74" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
      <rect x="44" y="30" width="18" height="18" fill="#0f172a"/>
      <rect x="80" y="30" width="18" height="18" fill="#0f172a"/>
      <rect x="44" y="66" width="18" height="18" fill="#0f172a"/>
      <rect x="68" y="54" width="12" height="12" fill="#2563eb"/>
      <rect x="84" y="68" width="14" height="14" fill="#0f172a"/>
      <text x="144" y="64" text-anchor="middle" font-size="22" font-weight="900" fill="#0891b2">📲</text>
      <rect x="174" y="28" width="78" height="58" rx="12" fill="#f97316"/>
      <text x="213" y="63" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff">${badge}</text>
    </svg>
  `;
}

function svg3dPrinter() {
  return `
    <svg viewBox="0 0 280 115" class="tech-svg">
      <rect width="280" height="115" rx="16" fill="#f0fdf4" stroke="#4ade80" stroke-width="2"/>
      <rect x="70" y="16" width="140" height="84" rx="10" fill="#ffffff" stroke="#334155" stroke-width="3"/>
      <line x1="78" y1="36" x2="202" y2="36" stroke="#64748b" stroke-width="4"/>
      <rect x="128" y="30" width="24" height="18" rx="4" fill="#2563eb"/>
      <polygon points="136,48 144,48 140,56" fill="#f59e0b"/>
      <rect x="112" y="76" width="56" height="10" rx="3" fill="#22c55e"/>
      <rect x="118" y="65" width="44" height="10" rx="3" fill="#4ade80"/>
      <rect x="126" y="56" width="28" height="8" rx="3" fill="#86efac"/>
    </svg>
  `;
}

export const CHALLENGES = [
  // ==================== STAGE 1: 🤖 積木編程迷宮 (3 迷宮 + 3 選擇題) ====================
  {
    id: 't1',
    stageId: 'stage1',
    type: 'robot_maze',
    topic: '互動編程迷宮・直線前進',
    prompt: '🤖 迷宮任務 1：機械人面向右邊，請用積木編寫程式，令佢直行到達星星 ⭐！',
    maze: {
      rows: 4,
      cols: 4,
      start: { r: 2, c: 0, dir: 'E' },
      goal: { r: 2, c: 3 },
      walls: [[1, 1], [1, 2], [3, 1]]
    },
    sampleSolution: ['forward', 'forward', 'forward'],
    hint: '數下機械人同星星之間隔咗幾格？需要 3 塊「⬆️ 前進」積木！',
    explanation: '做得好！連續放 3 塊「⬆️ 前進」，機械人就會一步一步直行拎到星星！'
  },
  {
    id: 't2',
    stageId: 'stage1',
    type: 'choice',
    topic: '編程基本概念',
    svg: () => svgBlocks('zh'),
    prompt: '在電腦科學中，把一連串清楚的指令按次序排列好，讓機械人或電腦自動執行，這叫做什麼？',
    options: ['程式（Program）', '電池（Battery）', '螢幕（Monitor）', '滑鼠墊（Mousepad）'],
    answer: '程式（Program）',
    explanation: '「程式（Program）」就像給電腦或機械人的食譜，按順序寫清楚每一步指令，它就會乖乖執行！'
  },
  {
    id: 't3',
    stageId: 'stage1',
    type: 'robot_maze',
    topic: '互動編程迷宮・L形轉彎',
    prompt: '🤖 迷宮任務 2：前面有路口要轉彎！請組合「⬆️ 前進」同「⬅️ 左轉」積木，帶機械人去搵星星 ⭐！',
    maze: {
      rows: 4,
      cols: 4,
      start: { r: 3, c: 0, dir: 'E' },
      goal: { r: 1, c: 2 },
      walls: [[2, 0], [2, 1], [1, 0], [3, 3]]
    },
    sampleSolution: ['forward', 'forward', 'left', 'forward', 'forward'],
    hint: '先向前行 2 步去到轉角位，再「⬅️ 左轉」面向上方，最後再向前行 2 步！',
    explanation: '太醒目喇！編程時要記住：轉彎積木只會改變機械人嘅方向，之後仲要加「前進」先會移動！'
  },
  {
    id: 't4',
    stageId: 'stage1',
    type: 'choice',
    topic: '方向與轉向邏輯',
    svg: () => svgCompass('zh'),
    prompt: '機械人原本面向「北（上方）」，執行一次「➡️ 右轉（90°）」積木後，它會面向哪一個方向？',
    options: ['東（右方）', '西（左方）', '南（下方）', '仍然面向北（上方）'],
    answer: '東（右方）',
    explanation: '面向北（上方）時，順時針向右轉 90 度就會面向東（右方）！'
  },
  {
    id: 't5',
    stageId: 'stage1',
    type: 'robot_maze',
    topic: '互動編程迷宮・避開障礙物',
    prompt: '🤖 迷宮任務 3：小心磚牆 🧱！機械人而家面向上方，請幫佢繞過障礙物去拎星星 ⭐！',
    maze: {
      rows: 4,
      cols: 4,
      start: { r: 3, c: 0, dir: 'N' },
      goal: { r: 0, c: 2 },
      walls: [[1, 0], [2, 2], [3, 2], [1, 3]]
    },
    sampleSolution: ['forward', 'right', 'forward', 'left', 'forward', 'forward', 'right', 'forward'],
    hint: '試下：前進 1 步 → 右轉 → 前進 1 步 → 左轉 → 前進 2 步 → 右轉 → 前進 1 步！',
    explanation: '超級編程小先鋒！遇到障礙物時，先拆解成一小段一小段路線，就唔會撞牆！'
  },
  {
    id: 't6',
    stageId: 'stage1',
    type: 'choice',
    topic: '除錯概念 (Debugging)',
    svg: () => svgDebug('zh'),
    prompt: '寫好程式後，機械人不小心撞到牆壁。我們檢查積木、找出錯誤並修改好的過程，叫做什麼？',
    options: ['除錯（Debugging）', '關機（Shutdown）', '影印（Photocopy）', '充電（Charging）'],
    answer: '除錯（Debugging）',
    explanation: '程式出錯叫做「Bug（臭蟲）」，找出並修正錯誤就叫做「除錯（Debugging）」，每個工程師都會做！'
  },

  // ==================== STAGE 2: 🔁 順序與重複 (2 排序 + 2 迷宮 + 2 選擇題) ====================
  {
    id: 't7',
    stageId: 'stage2',
    type: 'step_order',
    topic: '互動演算法・步驟順序',
    prompt: '🖨️ 演算法排序：教機械人用電腦畫畫並印出作品，請按「由先到後」順序點擊 4 個步驟！',
    steps: [
      { id: 's1', label: '⚡ 開啟電腦電源' },
      { id: 's2', label: '🎨 打開畫圖程式畫畫' },
      { id: 's3', label: '🖨️ 按下「列印」按鈕' },
      { id: 's4', label: '📄 從打印機取出畫紙' }
    ],
    displayOrder: ['s3', 's1', 's4', 's2'],
    correctOrder: ['s1', 's2', 's3', 's4'],
    explanation: '步驟順序（Sequence）非常重要！一定要先開電腦、畫畫、按列印，最後才可以取畫紙。'
  },
  {
    id: 't8',
    stageId: 'stage2',
    type: 'robot_maze',
    topic: '互動編程迷宮・重複路線',
    prompt: '🤖 迷宮任務 4：觀察一下，呢條路線係「行 2 步 → 右轉 → 再行 2 步」！用積木試下帶機械人去星星 ⭐！',
    maze: {
      rows: 4,
      cols: 4,
      start: { r: 0, c: 0, dir: 'E' },
      goal: { r: 2, c: 2 },
      walls: [[1, 0], [1, 1], [2, 0], [0, 3]]
    },
    sampleSolution: ['forward', 'forward', 'right', 'forward', 'forward'],
    hint: '機械人原本面向右邊：前進、前進、右轉（面向下）、前進、前進！',
    explanation: '做得好！你會發現「前進 2 步」出現咗兩次，喺編程入面可以用「重複（Loop）」積木令程式更簡短！'
  },
  {
    id: 't9',
    stageId: 'stage2',
    type: 'choice',
    topic: '重複迴圈 (Loop)',
    svg: () => svgLoop(4, '⬆️ 前進 1 步', 'zh'),
    prompt: '觀察上面的「重複」積木：機械人執行完這組積木後，總共向前行了多少步？',
    options: ['1 步', '2 步', '4 步', '8 步'],
    answer: '4 步',
    explanation: '「重複 4 次【前進 1 步】」會把裡面的動作做 4 次，所以總共向前行了 4 步！'
  },
  {
    id: 't10',
    stageId: 'stage2',
    type: 'step_order',
    topic: '互動演算法・智能花盆',
    prompt: '🌱 演算法排序：智能花盆識得自動淋花！請按正確邏輯先後次序點擊 4 個步驟！',
    steps: [
      { id: 'w1', label: '🔍 感應器檢查泥土濕度' },
      { id: 'w2', label: '❓ 判斷泥土是否太乾燥' },
      { id: 'w3', label: '💧 啟動水泵灑水 5 秒' },
      { id: 'w4', label: '✅ 停止灑水並顯示完成' }
    ],
    displayOrder: ['w4', 'w2', 'w1', 'w3'],
    correctOrder: ['w1', 'w2', 'w3', 'w4'],
    explanation: '好有條理！智能裝置都係靠「感應 → 判斷 → 執行 → 完成」嘅清晰演算法運作！'
  },
  {
    id: 't11',
    stageId: 'stage2',
    type: 'robot_maze',
    topic: '互動編程迷宮・之字形路線',
    prompt: '🤖 迷宮任務 5（挑戰關）：機械人喺右下角面向左邊，請避開磚牆 🧱，行之字形去搵星星 ⭐！',
    maze: {
      rows: 4,
      cols: 4,
      start: { r: 3, c: 3, dir: 'W' },
      goal: { r: 0, c: 1 },
      walls: [[3, 1], [1, 2], [2, 3], [0, 2]]
    },
    sampleSolution: ['forward', 'right', 'forward', 'left', 'forward', 'right', 'forward', 'forward'],
    hint: '前進 1 步 → 右轉（上）→ 前進 1 步 → 左轉（左）→ 前進 1 步 → 右轉（上）→ 前進 2 步！',
    explanation: '太厲害喇！你已經能夠輕鬆指揮機械人連續左右轉彎，成為演算法大師！'
  },
  {
    id: 't12',
    stageId: 'stage2',
    type: 'choice',
    topic: '重複迴圈與幾何',
    svg: () => svgLoop(4, '⬆️ 畫直線 5cm ＋ ➡️ 右轉 90°', 'zh'),
    prompt: '畫畫機械人執行「重複 4 次：【向前畫 5 厘米 ＋ 右轉 90 度】」，最後會在紙上畫出什麼圖形？',
    options: ['正方形', '三角形', '圓形', '一條直線'],
    answer: '正方形',
    explanation: '正方形有 4 條相等的邊和 4 個 90° 直角，用「重複 4 次」迴圈就能完美畫出正方形！'
  },

  // ==================== STAGE 3: 🖥️ 電腦硬件實驗室 (3 分類 + 3 選擇題) ====================
  {
    id: 't13',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・輸入與輸出裝置',
    prompt: '🖥️ 硬件實驗室：請將下面 6 件電腦裝置，正確分類放入「⌨️ 輸入裝置」同「🖥️ 輸出裝置」！',
    bins: [
      { id: 'input', label: '⌨️ 輸入裝置（輸入資料給電腦）' },
      { id: 'output', label: '🖥️ 輸出裝置（電腦顯示／播給我們）' }
    ],
    items: [
      { id: 'kb', label: '鍵盤', emoji: '⌨️', bin: 'input' },
      { id: 'screen', label: '螢幕', emoji: '🖥️', bin: 'output' },
      { id: 'mouse', label: '滑鼠', emoji: '🖱️', bin: 'input' },
      { id: 'printer', label: '打印機', emoji: '🖨️', bin: 'output' },
      { id: 'mic', label: '咪高峰', emoji: '🎤', bin: 'input' },
      { id: 'speaker', label: '喇叭', emoji: '🔊', bin: 'output' }
    ],
    explanation: '分類滿分！鍵盤、滑鼠、咪高峰將指令同聲音「輸入」電腦；螢幕、打印機、喇叭將畫面、紙本同聲音「輸出」給我們！'
  },
  {
    id: 't14',
    stageId: 'stage3',
    type: 'choice',
    topic: '電腦核心零件',
    svg: () => svgCpu('zh'),
    prompt: '電腦主機入面哪一個零件負責運算同處理指令，就像電腦的「大腦」一樣？',
    options: ['中央處理器（CPU）', '打印機', '滑鼠', '喇叭'],
    answer: '中央處理器（CPU）',
    explanation: '中央處理器（CPU）是電腦的「大腦」，負責快速計算和執行各種程式指令！'
  },
  {
    id: 't15',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・硬件與軟件',
    prompt: '🔧 辨認實驗：將下面 4 個項目分成「🔧 電腦硬件（摸得到嘅實體）」同「💿 電腦軟件（入面嘅程式）」！',
    bins: [
      { id: 'hw', label: '🔧 電腦硬件' },
      { id: 'sw', label: '💿 電腦軟件' }
    ],
    items: [
      { id: 'hw_mouse', label: '實體滑鼠', emoji: '🖱️', bin: 'hw' },
      { id: 'sw_scratch', label: 'Scratch 編程程式', emoji: '🐱', bin: 'sw' },
      { id: 'hw_mon', label: '電腦顯示器', emoji: '🖥️', bin: 'hw' },
      { id: 'sw_browser', label: '網頁瀏覽器', emoji: '🌐', bin: 'sw' }
    ],
    explanation: '好清晰！硬件（Hardware）係摸得到嘅實體設備；軟件（Software）係運行喺電腦入面嘅應用程式！'
  },
  {
    id: 't16',
    stageId: 'stage3',
    type: 'choice',
    topic: '輸入兼輸出裝置',
    svg: () => svgTablet(),
    prompt: '平板電腦的「輕觸式螢幕」既可以顯示畫面，又可以用手指點按輸入指令，它屬於哪一種裝置？',
    options: ['同時是輸入及輸出裝置', '只是輸入裝置', '只是輸出裝置', '不是電腦裝置'],
    answer: '同時是輸入及輸出裝置',
    explanation: '輕觸式螢幕（Touchscreen）非常聰明：顯示畫面＝輸出，感應手指觸控＝輸入，兩者兼備！'
  },
  {
    id: 't17',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・愛護電腦好習慣',
    prompt: '🧪 電腦室守則：將下面 4 個行為分類到「👍 正確做法」同「🚫 危險／錯誤做法」！',
    bins: [
      { id: 'good', label: '👍 正確做法' },
      { id: 'bad', label: '🚫 危險／錯誤做法' }
    ],
    items: [
      { id: 'c_dry', label: '雙手乾爽才用鍵盤', emoji: '🧼', bin: 'good' },
      { id: 'c_water', label: '在電腦旁放滿水杯', emoji: '🥤', bin: 'bad' },
      { id: 'c_save', label: '關機前先儲存檔案', emoji: '💾', bin: 'good' },
      { id: 'c_pull', label: '用力拉扯電線拔插頭', emoji: '🔌', bin: 'bad' }
    ],
    explanation: '做得好！保持電腦遠離液體、輕手使用插頭、關機前儲存檔案，先可以安全又耐用！'
  },
  {
    id: 't18',
    stageId: 'stage3',
    type: 'choice',
    topic: '檔案儲存概念',
    prompt: '用電腦畫完一幅好靚的圖畫後，為什麼在關閉程式前一定要按「儲存（Save）」？',
    options: ['把作品保存在硬碟／雲端，以免關機後消失', '令螢幕變得更光亮', '幫滑鼠充電', '令鍵盤發聲'],
    answer: '把作品保存在硬碟／雲端，以免關機後消失',
    explanation: '未儲存的作品只暫存在記憶體中，關機就會消失；按「儲存」就會安全記在儲存裝置或雲端裡！'
  },

  // ==================== STAGE 4: 🛡️ 網絡安全小偵探 (3 分類 + 3 選擇題) ====================
  {
    id: 't19',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動偵探・分辨安全與陷阱',
    prompt: '🕵️ 網安小偵探：上網時遇到下面 4 種情況，請幫手分類到「✅ 安全」同「🚨 危險陷阱」！',
    bins: [
      { id: 'safe', label: '✅ 安全' },
      { id: 'danger', label: '🚨 危險陷阱' }
    ],
    items: [
      { id: 'sc_addr', label: '陌生人問屋企地址', emoji: '🏠', bin: 'danger' },
      { id: 'sc_school', label: '老師課堂學習網', emoji: '📚', bin: 'safe' },
      { id: 'sc_prize', label: '中獎連結要求輸入密碼', emoji: '🎁', bin: 'danger' },
      { id: 'sc_parent', label: '請家長協助下載', emoji: '👨‍👩‍👧', bin: 'safe' }
    ],
    explanation: '好精明嘅小偵探！陌生人索取地址、彈出「免費中獎」要你輸入密碼都係常見陷阱，千祈唔好信同亂撳！'
  },
  {
    id: 't20',
    stageId: 'stage4',
    type: 'choice',
    topic: '強密碼原則',
    svg: () => svgPassword('zh'),
    prompt: '以下哪一個密碼最安全、最不容易被別人猜到？',
    options: ['K9!mP2#q', '123456', 'password', '20160101'],
    answer: 'K9!mP2#q',
    explanation: '強密碼應該至少 8 位，並混合大寫字母、小寫字母、數字和符號，不要用「123456」或生日日期！'
  },
  {
    id: 't21',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動偵探・保護個人私隱',
    prompt: '🔒 私隱保護站：上網同人交流時，邊啲資料「✅ 可分享」，邊啲「🔒 必須保密」？',
    bins: [
      { id: 'ok', label: '✅ 可分享' },
      { id: 'secret', label: '🔒 必須保密' }
    ],
    items: [
      { id: 'p_color', label: '自己喜歡的顏色', emoji: '🎨', bin: 'ok' },
      { id: 'p_id', label: '身份證號碼和學校班別', emoji: '🆔', bin: 'secret' },
      { id: 'p_cartoon', label: '喜歡的卡通人物', emoji: '🐱', bin: 'ok' },
      { id: 'p_pass', label: '家中大門密碼和帳號密碼', emoji: '🔑', bin: 'secret' }
    ],
    explanation: '完全正確！身份證、學校班別、電話地址、密碼等都係重要個人私隱，絕不能隨便在網上公開！'
  },
  {
    id: 't22',
    stageId: 'stage4',
    type: 'choice',
    topic: '健康使用電子產品',
    svg: () => svgEyeRest('zh'),
    prompt: '使用電腦或平板電腦每 20 至 30 分鐘後，我們應該怎樣做來保護眼睛？',
    options: ['望向遠處景物休息一會兒', '把螢幕調到最亮並貼近眼睛看', '連續玩足 3 小時不休息', '關掉房間所有燈在漆黑中看螢幕'],
    answer: '望向遠處景物休息一會兒',
    explanation: '記住護眼「20-20-20」法則：每用眼 20 分鐘，就望向 20 呎（約 6 米）外的遠景至少 20 秒，放鬆眼睛肌肉！'
  },
  {
    id: 't23',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動偵探・網絡禮儀',
    prompt: '💬 禮貌網民檢查：將下面 4 種網上行為分類到「✅ 友善網民」同「🚨 不當／網絡欺凌」！',
    bins: [
      { id: 'kind', label: '✅ 友善網民' },
      { id: 'bully', label: '🚨 不當／網絡欺凌' }
    ],
    items: [
      { id: 'e_praise', label: '留言讚賞同學的作品', emoji: '💬', bin: 'kind' },
      { id: 'e_mock', label: '在群組發放改圖取笑同學', emoji: '😠', bin: 'bully' },
      { id: 'e_credit', label: '轉載圖片前先問准原作者', emoji: '🙏', bin: 'kind' },
      { id: 'e_fake', label: '未經查證轉發嚇人假消息', emoji: '📢', bin: 'bully' }
    ],
    explanation: '好有品德！在網上都要尊重他人、尊重知識產權，唔好取笑同學或者亂轉假消息！'
  },
  {
    id: 't24',
    stageId: 'stage4',
    type: 'choice',
    topic: '遇上網絡危機的處理',
    prompt: '如果上網時突然彈出奇怪的嚇人視窗，或者收到陌生人的奇怪訊息，你應該第一時間點做？',
    options: ['立刻告訴家長或老師，不要回覆或點擊連結', '立即點擊連結並輸入自己的姓名電話', '跟陌生人約在公園見面', '把帳號密碼發給對方看'],
    answer: '立刻告訴家長或老師，不要回覆或點擊連結',
    explanation: '遇到任何令你不安或懷疑的網上訊息，最重要是「停一停、唔好撳」，立刻搵家長或老師幫手！'
  },

  // ==================== STAGE 5: 🚀 智慧生活與 STEM (2 分類 + 4 選擇題) ====================
  {
    id: 't25',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動配對・香港智慧生活',
    prompt: '🏙️ 香港智慧城市：將下面 4 種日常科技，分類到「📱 智慧出行與支付」同「🏠 智慧家居與學習」！',
    bins: [
      { id: 'city', label: '📱 智慧出行與支付' },
      { id: 'home', label: '🏠 智慧家居與學習' }
    ],
    items: [
      { id: 'hk_oct', label: '八達通拍卡搭港鐵', emoji: '💳', bin: 'city' },
      { id: 'hk_voice', label: '智能語音助手報天氣', emoji: '🗣️', bin: 'home' },
      { id: 'hk_qr', label: '掃描二維碼查巴士到站時間', emoji: '📷', bin: 'city' },
      { id: 'hk_lamp', label: '自動感應節能感應燈', emoji: '🤖', bin: 'home' }
    ],
    explanation: '完全正確！香港日常生活充滿智慧科技，無論出街拍八達通、掃 QR Code 定屋企嘅智能家電，都令生活更方便！'
  },
  {
    id: 't26',
    stageId: 'stage5',
    type: 'choice',
    topic: '香港生活科技・二維碼',
    svg: () => svgQrOctopus('zh'),
    prompt: '在香港的圖書館、博物館或巴士站，我們常用平板電腦或手機鏡頭掃描黑白方格「二維碼（QR Code）」，它的主要用途是什麼？',
    options: ['快速讀取網址、文字或電子資料', '幫手機電池充電', '把紙張變成金屬', '量度房間的氣溫'],
    answer: '快速讀取網址、文字或電子資料',
    explanation: '二維碼（QR Code）把網址或資料編成黑白點陣圖案，用鏡頭一掃就能快速打開，唔使逐個字打！'
  },
  {
    id: 't27',
    stageId: 'stage5',
    type: 'choice',
    topic: '人工智能 (AI) 小助手',
    prompt: '以下哪一項是日常生活中「人工智能（AI）」小助手的例子？',
    options: ['能聽懂廣東話並回答天氣問題的智能語音助手', '一把普通的木間尺', '一本紙質筆記簿', '一個傳統發條鬧鐘'],
    answer: '能聽懂廣東話並回答天氣問題的智能語音助手',
    explanation: '人工智能（AI）能讓電腦學習理解語言、辨認圖像並協助解答問題，例如智能語音助手同即時翻譯工具！'
  },
  {
    id: 't28',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・環保科技 (Eco-Tech)',
    prompt: '🌍 綠色創科：將下面 4 個項目分類到「🌿 環保科技好幫手」同「⚠️ 浪費能源習慣」！',
    bins: [
      { id: 'eco', label: '🌿 環保科技好幫手' },
      { id: 'waste', label: '⚠️ 浪費能源習慣' }
    ],
    items: [
      { id: 'e_solar', label: '太陽能發電板', emoji: '☀️', bin: 'eco' },
      { id: 'e_light', label: '離開房間不關燈和電腦', emoji: '💡', bin: 'waste' },
      { id: 'e_ev', label: '電動巴士減少廢氣', emoji: '⚡', bin: 'eco' },
      { id: 'e_paper', label: '每次單面列印大量草稿', emoji: '🖨️', bin: 'waste' }
    ],
    explanation: '好環保！善用太陽能、電動車同減少浪費紙張電力，科技就可以幫地球變得更綠色！'
  },
  {
    id: 't29',
    stageId: 'stage5',
    type: 'choice',
    topic: '創科工具・3D 打印機',
    svg: () => svg3dPrinter(),
    prompt: '在學校 STEM 室常見的「3D 打印機」，是怎樣把電腦畫好的立體模型變成真實物件的？',
    options: ['把材料由底至頂一層一層堆疊列印出來', '把整張白紙對摺成一團', '用水彩筆在紙上上色', '用吹風機把積木吹在一起'],
    answer: '把材料由底至頂一層一層堆疊列印出來',
    explanation: '3D 打印機（立體打印機）會按照電腦 3D 設計圖，把環保塑膠絲等材料一層一層精準堆疊出立體模型！'
  },
  {
    id: 't30',
    stageId: 'stage5',
    type: 'choice',
    topic: '香港智慧環保科技',
    prompt: '香港近年在社區設置了「智能回收機（例如膠樽回收機）」，配合八達通回贈獎賞，最主要能幫助什麼？',
    options: ['鼓勵市民分類回收，減少廢物保護環境', '製造更多膠樽垃圾', '令八達通失去功能', '把膠樽變成食物'],
    answer: '鼓勵市民分類回收，減少廢物保護環境',
    explanation: '智能回收機結合感應器、二維碼同電子回贈，令環保回收變得好玩又方便，係香港 STEM 智慧生活嘅好例子！'
  }
];

const CHALLENGES_EN_MAP = {
  t1: {
    topic: 'Interactive Coding Maze · Straight Path',
    prompt: '🤖 Maze Mission 1: The robot is facing right. Build a block program to move it straight to the star ⭐!',
    hint: 'Count how many squares are between the robot and the star. You need 3 "⬆️ Forward" blocks!',
    explanation: 'Well done! Stacking 3 "⬆️ Forward" blocks moves the robot straight to collect the star!'
  },
  t2: {
    topic: 'Basic Coding Concepts',
    svg: () => svgBlocks('en'),
    prompt: 'In computer science, what do we call a clear, ordered set of instructions that a robot or computer follows automatically?',
    options: ['Program', 'Battery', 'Monitor', 'Mousepad'],
    answer: 'Program',
    explanation: 'A "Program" is like a recipe for a computer or robot — follow each step in order and it completes the task!'
  },
  t3: {
    topic: 'Interactive Coding Maze · L-Shaped Turn',
    prompt: '🤖 Maze Mission 2: There is a corner ahead! Combine "⬆️ Forward" and "⬅️ Turn Left" blocks to guide the robot to the star ⭐!',
    hint: 'Move forward 2 steps to the corner, use "⬅️ Turn Left" to face up, then move forward 2 more steps!',
    explanation: 'Smart coding! Remember: a turn block only changes the direction the robot faces — you still need "Forward" to move!'
  },
  t4: {
    topic: 'Direction & Turning Logic',
    svg: () => svgCompass('en'),
    prompt: 'A robot is facing North (Up). After running one "➡️ Turn Right (90°)" block, which direction will it face?',
    options: ['East (Right)', 'West (Left)', 'South (Down)', 'Still facing North (Up)'],
    answer: 'East (Right)',
    explanation: 'When facing North (Up), turning 90° clockwise to the right makes the robot face East (Right)!'
  },
  t5: {
    topic: 'Interactive Coding Maze · Avoid Obstacles',
    prompt: '🤖 Maze Mission 3: Watch out for the brick walls 🧱! The robot is facing up — guide it around the obstacles to reach the star ⭐!',
    hint: 'Try: Forward 1 → Turn Right → Forward 1 → Turn Left → Forward 2 → Turn Right → Forward 1!',
    explanation: 'Super Junior Coder! Breaking a tricky path into small segments helps you navigate around walls without crashing!'
  },
  t6: {
    topic: 'Debugging',
    svg: () => svgDebug('en'),
    prompt: 'After writing a program, the robot accidentally bumps into a wall. What do we call the process of checking the blocks, finding the mistake, and fixing it?',
    options: ['Debugging', 'Shutting down', 'Photocopying', 'Charging'],
    answer: 'Debugging',
    explanation: 'A mistake in code is called a "Bug", and finding and fixing it is called "Debugging" — every engineer does it!'
  },
  t7: {
    topic: 'Interactive Algorithm · Sequence',
    prompt: '🖨️ Algorithm Ordering: Teach the robot to draw on a computer and print the picture. Tap the 4 steps in order from first to last!',
    steps: [
      { id: 's1', label: '⚡ Turn on the computer power' },
      { id: 's2', label: '🎨 Open the drawing app and draw' },
      { id: 's3', label: '🖨️ Click the "Print" button' },
      { id: 's4', label: '📄 Take the printed drawing from the printer' }
    ],
    explanation: 'Sequence matters! You must switch on the computer, draw, click Print, and only then collect the paper.'
  },
  t8: {
    topic: 'Interactive Coding Maze · Repeated Path',
    prompt: '🤖 Maze Mission 4: Notice the pattern — "Forward 2 steps → Turn Right → Forward 2 steps"! Build the blocks to reach the star ⭐!',
    hint: 'The robot starts facing right: Forward, Forward, Turn Right (face down), Forward, Forward!',
    explanation: 'Great job! Notice "Forward 2 steps" appears twice — in coding, a "Repeat (Loop)" block makes repeated actions even shorter!'
  },
  t9: {
    topic: 'Repeat Loops',
    svg: () => svgLoop(4, '⬆️ Move forward 1 step', 'en'),
    prompt: 'Look at the "Repeat" block above. After running this block, how many steps forward has the robot moved in total?',
    options: ['1 step', '2 steps', '4 steps', '8 steps'],
    answer: '4 steps',
    explanation: '"Repeat 4 times [Move forward 1 step]" runs the action inside 4 times, so the robot moves 4 steps forward!'
  },
  t10: {
    topic: 'Interactive Algorithm · Smart Flower Pot',
    prompt: '🌱 Algorithm Ordering: A smart flower pot waters plants automatically! Tap the 4 steps in the right logical order!',
    steps: [
      { id: 'w1', label: '🔍 Sensor checks soil moisture' },
      { id: 'w2', label: '❓ Decide if the soil is too dry' },
      { id: 'w3', label: '💧 Run the water pump for 5 seconds' },
      { id: 'w4', label: '✅ Stop watering and show "Done"' }
    ],
    explanation: 'Logical and clear! Smart devices follow a crisp algorithm: Sense → Decide → Act → Finish!'
  },
  t11: {
    topic: 'Interactive Coding Maze · Zigzag Path',
    prompt: '🤖 Maze Mission 5 (Challenge): The robot starts at the bottom right facing left. Avoid the walls 🧱 and zigzag to the star ⭐!',
    hint: 'Forward 1 → Turn Right (Up) → Forward 1 → Turn Left (Left) → Forward 1 → Turn Right (Up) → Forward 2!',
    explanation: 'Amazing! You steered the robot through consecutive left and right turns like a true Algorithm Master!'
  },
  t12: {
    topic: 'Loops & Geometry',
    svg: () => svgLoop(4, '⬆️ Draw 5 cm + ➡️ Turn right 90°', 'en'),
    prompt: 'A drawing robot runs "Repeat 4 times: [Draw 5 cm forward + Turn right 90°]". What shape will it draw on the paper?',
    options: ['Square', 'Triangle', 'Circle', 'A straight line'],
    answer: 'Square',
    explanation: 'A square has 4 equal sides and four 90° right angles, so repeating that pair 4 times draws a perfect square!'
  },
  t13: {
    topic: 'Interactive Sorting · Input & Output Devices',
    prompt: '🖥️ Hardware Lab: Sort the 6 computer devices below into "⌨️ Input Devices" and "🖥️ Output Devices"!',
    bins: [
      { id: 'input', label: '⌨️ Input Devices (send data to computer)' },
      { id: 'output', label: '🖥️ Output Devices (show/play results to us)' }
    ],
    items: [
      { id: 'kb', label: 'Keyboard', emoji: '⌨️', bin: 'input' },
      { id: 'screen', label: 'Monitor', emoji: '🖥️', bin: 'output' },
      { id: 'mouse', label: 'Mouse', emoji: '🖱️', bin: 'input' },
      { id: 'printer', label: 'Printer', emoji: '🖨️', bin: 'output' },
      { id: 'mic', label: 'Microphone', emoji: '🎤', bin: 'input' },
      { id: 'speaker', label: 'Speaker', emoji: '🔊', bin: 'output' }
    ],
    explanation: 'Full marks! Keyboards, mice, and microphones input commands and sound; monitors, printers, and speakers output visuals, paper, and audio!'
  },
  t14: {
    topic: 'Core Computer Components',
    svg: () => svgCpu('en'),
    prompt: 'Which component inside a computer performs calculations and processes instructions, acting like the computer’s "brain"?',
    options: ['Central Processing Unit (CPU)', 'Printer', 'Mouse', 'Speaker'],
    answer: 'Central Processing Unit (CPU)',
    explanation: 'The Central Processing Unit (CPU) is the computer’s "brain", rapidly calculating and executing program instructions!'
  },
  t15: {
    topic: 'Interactive Sorting · Hardware & Software',
    prompt: '🔧 Lab Sorting: Sort the 4 items below into "🔧 Computer Hardware (physical parts)" and "💿 Computer Software (programs)"!',
    bins: [
      { id: 'hw', label: '🔧 Computer Hardware' },
      { id: 'sw', label: '💿 Computer Software' }
    ],
    items: [
      { id: 'hw_mouse', label: 'Physical Mouse', emoji: '🖱️', bin: 'hw' },
      { id: 'sw_scratch', label: 'Scratch Coding App', emoji: '🐱', bin: 'sw' },
      { id: 'hw_mon', label: 'Computer Monitor', emoji: '🖥️', bin: 'hw' },
      { id: 'sw_browser', label: 'Web Browser', emoji: '🌐', bin: 'sw' }
    ],
    explanation: 'Crystal clear! Hardware refers to physical devices you can touch; software refers to apps and programs running inside!'
  },
  t16: {
    topic: 'Input & Output Combined',
    svg: () => svgTablet(),
    prompt: 'A tablet’s touchscreen displays images AND lets you tap with your finger to enter commands. What kind of device is it?',
    options: ['Both an input and an output device', 'Only an input device', 'Only an output device', 'Not a computer device'],
    answer: 'Both an input and an output device',
    explanation: 'A touchscreen does both: displaying the screen is output, and sensing finger taps is input!'
  },
  t17: {
    topic: 'Interactive Sorting · Computer Care Habits',
    prompt: '🧪 Computer Room Rules: Sort the 4 habits below into "👍 Safe Practice" and "🚫 Unsafe / Wrong Practice"!',
    bins: [
      { id: 'good', label: '👍 Safe Practice' },
      { id: 'bad', label: '🚫 Unsafe / Wrong Practice' }
    ],
    items: [
      { id: 'c_dry', label: 'Dry hands before using the keyboard', emoji: '🧼', bin: 'good' },
      { id: 'c_water', label: 'Place a full cup of water beside the PC', emoji: '🥤', bin: 'bad' },
      { id: 'c_save', label: 'Save files before shutting down', emoji: '💾', bin: 'good' },
      { id: 'c_pull', label: 'Yank the power cord to unplug', emoji: '🔌', bin: 'bad' }
    ],
    explanation: 'Well done! Keeping liquids away, handling plugs gently, and saving files keep computers safe and long-lasting!'
  },
  t18: {
    topic: 'Saving Files',
    prompt: 'After finishing a lovely drawing on the computer, why must you click "Save" before closing the program?',
    options: [
      'To store your work on the hard drive or cloud so it is not lost when shutting down',
      'To make the monitor screen brighter',
      'To charge the computer mouse',
      'To make the keyboard play music'
    ],
    answer: 'To store your work on the hard drive or cloud so it is not lost when shutting down',
    explanation: 'Unsaved work only stays in temporary memory (RAM) and disappears when powered off. Clicking "Save" keeps it safely stored!'
  },
  t19: {
    topic: 'Interactive Detective · Safe vs Trap',
    prompt: '🕵️ Cyber Detective: Sort the 4 online situations below into "✅ Safe" and "🚨 Danger / Trap"!',
    bins: [
      { id: 'safe', label: '✅ Safe' },
      { id: 'danger', label: '🚨 Danger / Trap' }
    ],
    items: [
      { id: 'sc_addr', label: 'A stranger asks for your home address', emoji: '🏠', bin: 'danger' },
      { id: 'sc_school', label: 'Your teacher’s learning website', emoji: '📚', bin: 'safe' },
      { id: 'sc_prize', label: 'Prize pop-up asking for your password', emoji: '🎁', bin: 'danger' },
      { id: 'sc_parent', label: 'Asking a parent to help download an app', emoji: '👨‍👩‍👧', bin: 'safe' }
    ],
    explanation: 'Sharp detective work! Strangers asking for addresses and "free prize" links asking for passwords are common traps — never trust or click them!'
  },
  t20: {
    topic: 'Strong Passwords',
    svg: () => svgPassword('en'),
    prompt: 'Which of the following passwords is the strongest and hardest for others to guess?',
    options: ['K9!mP2#q', '123456', 'password', '20160101'],
    answer: 'K9!mP2#q',
    explanation: 'A strong password should be at least 8 characters long and mix uppercase letters, lowercase letters, numbers, and symbols — avoid "123456" or birthdays!'
  },
  t21: {
    topic: 'Interactive Detective · Personal Privacy',
    prompt: '🔒 Privacy Check: When chatting online, which details are "✅ Okay to Share" and which must be "🔒 Kept Private"?',
    bins: [
      { id: 'ok', label: '✅ Okay to Share' },
      { id: 'secret', label: '🔒 Kept Private' }
    ],
    items: [
      { id: 'p_color', label: 'Your favourite colour', emoji: '🎨', bin: 'ok' },
      { id: 'p_id', label: 'HKID number and school class', emoji: '🆔', bin: 'secret' },
      { id: 'p_cartoon', label: 'Your favourite cartoon character', emoji: '🐱', bin: 'ok' },
      { id: 'p_pass', label: 'Home door code and account passwords', emoji: '🔑', bin: 'secret' }
    ],
    explanation: 'Spot on! HKID numbers, school classes, addresses, phone numbers, and passwords are private personal data and must never be posted online!'
  },
  t22: {
    topic: 'Healthy Screen Habits',
    svg: () => svgEyeRest('en'),
    prompt: 'After using a computer or tablet for 20 to 30 minutes, what should we do to protect our eyes?',
    options: [
      'Look at something far away to rest our eyes',
      'Turn the screen to maximum brightness and sit very close',
      'Play for 3 hours straight without a break',
      'Turn off all room lights and stare at the screen in the dark'
    ],
    answer: 'Look at something far away to rest our eyes',
    explanation: 'Remember the "20-20-20" eye-care rule: every 20 minutes, look at something 20 feet (~6 m) away for at least 20 seconds to relax your eyes!'
  },
  t23: {
    topic: 'Interactive Detective · Netiquette',
    prompt: '💬 Digital Citizenship: Sort the 4 online actions below into "✅ Kind Netizen" and "🚨 Inappropriate / Cyberbullying"!',
    bins: [
      { id: 'kind', label: '✅ Kind Netizen' },
      { id: 'bully', label: '🚨 Inappropriate / Cyberbullying' }
    ],
    items: [
      { id: 'e_praise', label: 'Leave a kind comment praising a classmate’s work', emoji: '💬', bin: 'kind' },
      { id: 'e_mock', label: 'Post edited photos in a group chat to mock someone', emoji: '😠', bin: 'bully' },
      { id: 'e_credit', label: 'Ask the creator’s permission before reposting art', emoji: '🙏', bin: 'kind' },
      { id: 'e_fake', label: 'Forward scary unverified rumours', emoji: '📢', bin: 'bully' }
    ],
    explanation: 'Great digital citizenship! Always respect others and copyright online, and never tease classmates or spread fake news!'
  },
  t24: {
    topic: 'Handling Online Risks',
    prompt: 'If a strange, scary pop-up suddenly appears or a stranger sends you an odd message online, what should you do first?',
    options: [
      'Tell a parent or teacher right away, and do not reply or click any link',
      'Click the link immediately and type in your name and phone number',
      'Arrange to meet the stranger at a park',
      'Send your account password to the stranger'
    ],
    answer: 'Tell a parent or teacher right away, and do not reply or click any link',
    explanation: 'Whenever an online message makes you feel uneasy or suspicious, STOP, do not click, and tell a trusted adult immediately!'
  },
  t25: {
    topic: 'Interactive Sorting · Hong Kong Smart Living',
    prompt: '🏙️ Hong Kong Smart City: Sort the 4 everyday technologies into "📱 Smart Mobility & Payment" and "🏠 Smart Home & Learning"!',
    bins: [
      { id: 'city', label: '📱 Smart Mobility & Payment' },
      { id: 'home', label: '🏠 Smart Home & Learning' }
    ],
    items: [
      { id: 'hk_oct', label: 'Tap Octopus card on the MTR', emoji: '💳', bin: 'city' },
      { id: 'hk_voice', label: 'Smart voice assistant reporting weather', emoji: '🗣️', bin: 'home' },
      { id: 'hk_qr', label: 'Scan QR code for bus arrival times', emoji: '📷', bin: 'city' },
      { id: 'hk_lamp', label: 'Motion-sensing energy-saving lamp', emoji: '🤖', bin: 'home' }
    ],
    explanation: 'All correct! Everyday life in Hong Kong is full of smart tech — from tapping Octopus and scanning QR codes to smart home appliances!'
  },
  t26: {
    topic: 'Hong Kong Smart Tech · QR Codes',
    svg: () => svgQrOctopus('en'),
    prompt: 'At Hong Kong libraries, museums, or bus stops, we scan black-and-white square "QR Codes" with a camera. What is their main purpose?',
    options: [
      'To quickly open a web link, text, or digital information',
      'To charge a smartphone battery',
      'To turn paper into metal',
      'To measure the room temperature'
    ],
    answer: 'To quickly open a web link, text, or digital information',
    explanation: 'A QR Code encodes a website address or information in a square pattern so your camera can open it instantly without typing!'
  },
  t27: {
    topic: 'Artificial Intelligence (AI) Assistants',
    prompt: 'Which of the following is an everyday example of an Artificial Intelligence (AI) assistant?',
    options: [
      'A smart voice assistant that understands speech and answers weather questions',
      'An ordinary wooden ruler',
      'A paper notebook',
      'A traditional wind-up alarm clock'
    ],
    answer: 'A smart voice assistant that understands speech and answers weather questions',
    explanation: 'AI enables computers to understand language, recognise images, and help answer questions — such as smart voice assistants and instant translators!'
  },
  t28: {
    topic: 'Interactive Sorting · Eco-Tech',
    prompt: '🌍 Green STEM: Sort the 4 items below into "🌿 Eco-Tech Helper" and "⚠️ Energy-Wasting Habit"!',
    bins: [
      { id: 'eco', label: '🌿 Eco-Tech Helper' },
      { id: 'waste', label: '⚠️ Energy-Wasting Habit' }
    ],
    items: [
      { id: 'e_solar', label: 'Solar panels generating electricity', emoji: '☀️', bin: 'eco' },
      { id: 'e_light', label: 'Leaving lights and computers on when leaving', emoji: '💡', bin: 'waste' },
      { id: 'e_ev', label: 'Electric buses reducing exhaust fumes', emoji: '⚡', bin: 'eco' },
      { id: 'e_paper', label: 'Printing lots of drafts single-sided', emoji: '🖨️', bin: 'waste' }
    ],
    explanation: 'Eco-friendly choice! Using solar power, electric vehicles, and saving electricity and paper makes our planet greener!'
  },
  t29: {
    topic: 'STEM Maker Tools · 3D Printer',
    svg: () => svg3dPrinter(),
    prompt: 'How does a "3D Printer" in a school STEM room turn a 3D computer design into a real physical object?',
    options: [
      'By building the object layer by layer from bottom to top',
      'By folding a sheet of white paper into a ball',
      'By painting on paper with watercolours',
      'By blowing plastic bricks together with a hairdryer'
    ],
    answer: 'By building the object layer by layer from bottom to top',
    explanation: 'A 3D printer follows a 3D digital model and deposits eco-friendly filament layer by layer to build a solid object!'
  },
  t30: {
    topic: 'Hong Kong Smart Eco-Tech',
    prompt: 'Hong Kong has installed "Smart Recycling Machines" (such as plastic bottle reverse vending machines) with Octopus rebates. What is their main benefit?',
    options: [
      'Encouraging citizens to sort and recycle waste to protect the environment',
      'Creating more plastic bottle rubbish',
      'Stopping Octopus cards from working',
      'Turning plastic bottles into food'
    ],
    answer: 'Encouraging citizens to sort and recycle waste to protect the environment',
    explanation: 'Smart recycling machines combine sensors, QR codes, and Octopus rebates to make recycling fun and convenient — a great HK STEM example!'
  }
};

export function getStages(lang = getLang()) {
  return lang === 'en' ? STAGES_EN : STAGES;
}

export function getSandboxMaps(lang = getLang()) {
  if (lang !== 'en') return SANDBOX_MAPS;
  return SANDBOX_MAPS.map((m) => ({
    ...m,
    ...(SANDBOX_MAPS_EN_META[m.id] || {})
  }));
}

export function getChallenges(lang = getLang()) {
  if (lang !== 'en') return CHALLENGES;
  return CHALLENGES.map((c) => {
    const ov = CHALLENGES_EN_MAP[c.id];
    return ov ? { ...c, ...ov } : c;
  });
}
