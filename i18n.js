// Bilingual i18n module for HK EDB P3 Tech & Coding Practice (繁中 | EN)

export const LANG_STORAGE_KEY = 'p3_tech_lang';

function detectInitialLang() {
  if (typeof window !== 'undefined' && window.location && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    if (qLang === 'en' || qLang === 'zh') {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(LANG_STORAGE_KEY, qLang);
        }
      } catch (_) {}
      return qLang;
    }
  }
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    }
  } catch (_) {}
  return 'zh';
}

let currentLang = detectInitialLang();

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'zh';
  currentLang = next;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    }
  } catch (_) {}
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'en' ? 'en' : 'zh-HK';
    document.title = UI_TEXT[next].pageTitle;
  }
  return next;
}

export const UI_TEXT = {
  zh: {
    pageTitle: '💻 小三科技樂園 | 編程、硬件與網絡安全互動探險',
    brandTitle: '💻 小三科技樂園',
    brandSub: '香港教育局小三科技、編程與資訊素養・邊玩邊學探險島',
    starTitle: '累積星星',
    streakTitle: '連續答對',
    streakLabel: '連對',
    badgeTitle: '已解鎖徽章',
    sfxOn: '🔊 音效：開',
    sfxOff: '🔇 音效：關',
    navAria: '主要功能',
    navMap: '🗺️ 科技探險地圖',
    navDaily: '📅 每日 30 題',
    navSandbox: '🤖 自由編程沙盒',
    navBadges: '🏅 我的徽章牆',
    navWrong: '📕 錯題重溫',

    mapHeroTitle: '🚀 選擇科技島嶼開始創科冒險！',
    mapHeroDesc: '5 大互動島嶼（30 關）＋ 150 題每日科技題庫（共 180 題），每關答對 5 題即解鎖專屬徽章！',

    dailyDone: '✅ 今日已打卡',
    dailyPending: '📅 今日未打卡',
    dailyStreak: (n) => `🔥 累積打卡 ${n} 天`,
    dailyBannerTitle: '📅 每日 30 題科技挑戰',
    dailyBannerDesc: '150 題香港小三科技題庫（智能優先錯題＋未做新題，連續 5 日不重複！）',
    dailyCtaAgain: '🔄 再挑戰今日 30 題',
    dailyCtaStart: '📅 開始今日 30 題挑戰',
    dailyProgressNote: (seen, total) => `題庫進度：${seen} / ${total} 題`,

    stageNum: (n, hasBadge) => `第 ${n} 島${hasBadge ? '・🏅已獲徽章' : ''}`,
    stageBestTitle: (best, total) => `最高紀錄 ${best}/${total}`,
    stageStartBtn: '開始闖關 →',

    badgesHeroTitle: '🏅 我的科技成就徽章牆',
    badgesHeroDesc: '完成 5 大科技島嶼，收集晒全部 5 個主題徽章成為「小三創科小博士」！',
    badgeUnlocked: '✅ 已解鎖！好犀利！',
    badgeLocked: (title) => `於「${title}」答對 5 題解鎖`,

    wrongEmptyTitle: '錯題本暫時清空！',
    wrongEmptyDesc: '表現非常好，快去科技島嶼或每日 30 題繼續冒險啦！',
    wrongEmptyBack: '返回科技探險地圖',

    cmdForward: '⬆️ 前進',
    cmdLeft: '⬅️ 左轉',
    cmdRight: '➡️ 右轉',
    mazeLegendRobot: '🤖 機械人',
    mazeLegendGoal: '⭐ 目標星星',
    mazeLegendWall: '🧱 磚牆',
    mazePaletteTitle: '🧩 指令積木（點擊加入程式）：',
    mazeProgramTitle: '📜 我的程式積木（點擊積木可移除）',
    mazeBlockCount: (n, max) => `${n} / ${max} 塊`,
    mazeRunBtn: '▶️ 執行程式',
    mazeUndoBtn: '↩️ 刪最後',
    mazeClearBtn: '🧹 清空',
    mazeResetPosBtn: '🔄 重置位置',
    mazeGiveUpBtn: '💡 看參考程式',
    mazeDirTitle: '面向方向',
    mazeEmptyBlocks: '按上面彩色積木，一步步組合機械人程式！',
    mazeRemoveTitle: '點擊移除',
    mazeFullErr: '積木區已經滿喇（最多 16 塊），試下精簡程式！',
    mazeEmptyErr: '請先點擊上面嘅積木加入程式，再按「▶️ 執行程式」！',
    mazeRunningMsg: '⚡ 機械人執行程式中...',
    mazeWinMsg: '🎉 成功到達星星！機械人任務完成！',
    mazeWallHint: (hint) => `💥 哎呀！機械人撞到障礙／邊界喇！貼士：${hint}`,
    mazeWallDefault: '💥 哎呀！機械人撞到牆壁或走出迷宮喇！試下調整積木再執行！',
    mazeIncompleteHint: (hint) => `🤖 機械人仲未到達星星！貼士：${hint}`,
    mazeIncompleteDefault: '🤖 機械人停低咗，仲差少少先到星星！試下加多幾塊積木！',
    mazeRefSolution: (ref) => `參考程式：${ref}`,

    stageLabelDaily: '📅 每日 30 題挑戰',
    stageLabelWrong: '📕 錯題重溫',
    backToMap: '← 返回地圖',
    levelCounterStage: (cur, total) => `第 ${cur} / ${total} 關`,
    levelCounterQuestion: (cur, total) => `第 ${cur} / ${total} 題`,
    ttsBtn: '🔊 讀題',
    ttsTitle: '廣東話讀題',
    checkAnswerBtn: '檢查答案 ✨',
    nextLevelBtn: '下一關 →',
    nextQuestionBtn: '下一題 →',
    finishDailyBtn: '完成打卡查看成績 🏆',
    finishStageBtn: '查看過關獎勵 🏆',
    finishWrongBtn: '完成重溫 🏆',

    stepOrderHint: '玩法：按「第 1 步 → 第 4 步」順序點擊下面嘅步驟卡！',
    stepOrderWait: '等待選擇...',
    stepOrderReset: '🔄 重新排序',
    sortBinsHint: '玩法：先撳上面一個項目，再撳下面要放入嘅分類箱！',
    sortBinsReset: '🔄 重新分類',

    alertPickOption: '請先揀一個答案呀！',
    alertStepOrderAll: (n) => `請將全部 ${n} 個步驟都按順序排好先！`,
    alertSortAll: (n) => `請將全部 ${n} 個項目都分類放入分類箱先！`,

    feedbackCorrect: '🎉 太犀利喇！答啱咗，加 1 粒星！',
    feedbackWrong: '💡 差少少呀！唔緊要，睇下小貼士再加油！',

    dailyCompleteTitle: '📅 每日 30 題科技挑戰 完成！',
    dailyCheckInNew: '🎊 今日打卡成功！',
    dailyCheckInDone: '✅ 今日已完成打卡！',
    dailySummaryMeta: (days, seen, total) => `🔥 累積打卡 ${days} 天 ・ 題庫進度 ${seen} / ${total} 題`,
    dailyPraiseHigh: '太厲害喇！簡直係小三創科滿分小博士！',
    dailyPraiseMid: '表現非常出色！繼續每日堅持，科技知識越嚟越勁！',
    dailyPraiseLow: '完成每日 30 題已經好抵讚！去錯題重溫睇下小貼士，下次一定更進一步！',
    doneBackMapBtn: '🗺️ 返回科技探險地圖',
    dailyReplayBtn: '📅 再做 30 題',
    dailyWrongBtn: (n) => `📕 重溫錯題（${n}）`,

    badgeUnlockedBanner: (name) => `🏅 恭喜解鎖新徽章：【${name}】！`,
    stageCompleteTitle: (title) => `${title} 完成！`,
    wrongCompleteTitle: '錯題重溫 完成！',
    stageCompletePass: '你已經掌握晒呢個科技島嶼嘅秘訣！',
    stageCompleteRetry: '多玩一次或去錯題本重溫，答對 5 題就可以拎徽章！',
    wrongCompleteDesc: '錯題重溫完成！答啱嘅題目已經自動移出錯題本！',
    replayBtn: '🔄 再玩一次',

    sandboxTitle: '🤖 機械人積木編程遊樂場',
    sandboxSub: '揀一張迷宮地圖，自由拼砌 Scratch 風格指令積木，再按「▶️ 執行程式」睇下機械人點樣一步步去拎星星！',
    sandboxTaskHint: (desc) => `🎯 任務提示：${desc}`
  },
  en: {
    pageTitle: '💻 P3 Tech & Coding Playground | Block Coding, Hardware & Cyber Safety',
    brandTitle: '💻 P3 Tech & Coding Playground',
    brandSub: 'HK EDB P3 ICT, Coding & Digital Literacy · Interactive Adventure Islands',
    starTitle: 'Total Stars',
    streakTitle: 'Current Streak',
    streakLabel: 'Streak',
    badgeTitle: 'Unlocked Badges',
    sfxOn: '🔊 SFX: On',
    sfxOff: '🔇 SFX: Off',
    navAria: 'Main navigation',
    navMap: '🗺️ Tech Islands',
    navDaily: '📅 Daily 30',
    navSandbox: '🤖 Coding Sandbox',
    navBadges: '🏅 My Badges',
    navWrong: '📕 Mistake Review',

    mapHeroTitle: '🚀 Choose a Tech Island to Start Your STEM Adventure!',
    mapHeroDesc: '5 interactive islands (30 levels) + 150 Daily Tech Quiz questions (180 in total). Score 5+ on each island to unlock its badge!',

    dailyDone: '✅ Checked in today',
    dailyPending: '📅 Not checked in yet',
    dailyStreak: (n) => `🔥 ${n}-day check-in streak`,
    dailyBannerTitle: '📅 Daily 30 Tech Challenge',
    dailyBannerDesc: '150 HK P3 ICT questions — smartly prioritises mistakes and unseen items with no repeats across 5 days!',
    dailyCtaAgain: '🔄 Play Another Daily 30',
    dailyCtaStart: '📅 Start Today’s Daily 30',
    dailyProgressNote: (seen, total) => `Bank progress: ${seen} / ${total} questions`,

    stageNum: (n, hasBadge) => `Island ${n}${hasBadge ? ' · 🏅 Badge Earned' : ''}`,
    stageBestTitle: (best, total) => `Best score ${best}/${total}`,
    stageStartBtn: 'Play Island →',

    badgesHeroTitle: '🏅 My Tech Achievement Badges',
    badgesHeroDesc: 'Complete all 5 Tech Islands (score 5+ on each) to collect every badge and become a P3 Junior Tech Doctor!',
    badgeUnlocked: '✅ Unlocked! Awesome job!',
    badgeLocked: (title) => `Score 5+ in "${title}" to unlock`,

    wrongEmptyTitle: 'Your Mistake Notebook Is Empty!',
    wrongEmptyDesc: 'Brilliant work! Head back to the Tech Islands or Daily 30 to keep exploring!',
    wrongEmptyBack: 'Back to Tech Islands',

    cmdForward: '⬆️ Forward',
    cmdLeft: '⬅️ Turn Left',
    cmdRight: '➡️ Turn Right',
    mazeLegendRobot: '🤖 Robot',
    mazeLegendGoal: '⭐ Target Star',
    mazeLegendWall: '🧱 Brick Wall',
    mazePaletteTitle: '🧩 Code Blocks (tap to add to program):',
    mazeProgramTitle: '📜 My Program Blocks (tap a block to remove)',
    mazeBlockCount: (n, max) => `${n} / ${max} blocks`,
    mazeRunBtn: '▶️ Run Program',
    mazeUndoBtn: '↩️ Undo',
    mazeClearBtn: '🧹 Clear',
    mazeResetPosBtn: '🔄 Reset Robot',
    mazeGiveUpBtn: '💡 Show Solution',
    mazeDirTitle: 'Facing direction',
    mazeEmptyBlocks: 'Tap the coloured blocks above to build your robot program step by step!',
    mazeRemoveTitle: 'Tap to remove',
    mazeFullErr: 'Program workspace is full (max 16 blocks). Try making your program shorter!',
    mazeEmptyErr: 'Add code blocks from above first, then press "▶️ Run Program"!',
    mazeRunningMsg: '⚡ Robot is running your program...',
    mazeWinMsg: '🎉 Star reached! Robot mission complete!',
    mazeWallHint: (hint) => `💥 Oops! The robot hit a wall or boundary! Hint: ${hint}`,
    mazeWallDefault: '💥 Oops! The robot hit a wall or went out of bounds! Adjust your blocks and try again!',
    mazeIncompleteHint: (hint) => `🤖 The robot has not reached the star yet! Hint: ${hint}`,
    mazeIncompleteDefault: '🤖 The robot stopped short of the star! Try adding more blocks!',
    mazeRefSolution: (ref) => `Sample solution: ${ref}`,

    stageLabelDaily: '📅 Daily 30 Tech Challenge',
    stageLabelWrong: '📕 Mistake Review',
    backToMap: '← Back to Map',
    levelCounterStage: (cur, total) => `Level ${cur} / ${total}`,
    levelCounterQuestion: (cur, total) => `Q ${cur} / ${total}`,
    ttsBtn: '🔊 Read Aloud',
    ttsTitle: 'Read question aloud in English',
    checkAnswerBtn: 'Check Answer ✨',
    nextLevelBtn: 'Next Level →',
    nextQuestionBtn: 'Next Question →',
    finishDailyBtn: 'Finish & Check In 🏆',
    finishStageBtn: 'View Island Rewards 🏆',
    finishWrongBtn: 'Finish Review 🏆',

    stepOrderHint: 'How to play: tap the step cards below in order from Step 1 to Step 4!',
    stepOrderWait: 'Waiting for choice...',
    stepOrderReset: '🔄 Reset Order',
    sortBinsHint: 'How to play: tap an item above, then tap the matching category bin below!',
    sortBinsReset: '🔄 Reset Sorting',

    alertPickOption: 'Please choose an answer first!',
    alertStepOrderAll: (n) => `Please arrange all ${n} steps in order first!`,
    alertSortAll: (n) => `Please sort all ${n} items into the bins first!`,

    feedbackCorrect: '🎉 Spot on! You earned 1 star!',
    feedbackWrong: '💡 Almost there! Check the explanation below and keep going!',

    dailyCompleteTitle: '📅 Daily 30 Tech Challenge Complete!',
    dailyCheckInNew: '🎊 Checked in for today!',
    dailyCheckInDone: '✅ Already checked in today!',
    dailySummaryMeta: (days, seen, total) => `🔥 ${days}-day streak · Bank progress ${seen} / ${total}`,
    dailyPraiseHigh: 'Outstanding! You are a P3 STEM & Coding superstar!',
    dailyPraiseMid: 'Great effort! Keep practising daily to level up your tech skills!',
    dailyPraiseLow: 'Well done for finishing all 30 questions! Review your mistakes to score even higher next time!',
    doneBackMapBtn: '🗺️ Back to Tech Islands',
    dailyReplayBtn: '📅 Play 30 More',
    dailyWrongBtn: (n) => `📕 Review Mistakes (${n})`,

    badgeUnlockedBanner: (name) => `🏅 New Badge Unlocked: [${name}]!`,
    stageCompleteTitle: (title) => `${title} Complete!`,
    wrongCompleteTitle: 'Mistake Review Complete!',
    stageCompletePass: 'You have mastered all the tech secrets on this island!',
    stageCompleteRetry: 'Play again or review your mistakes — score 5+ to unlock the island badge!',
    wrongCompleteDesc: 'Review finished! Correct answers have been cleared from your Mistake Notebook!',
    replayBtn: '🔄 Play Again',

    sandboxTitle: '🤖 Robot Block-Coding Sandbox',
    sandboxSub: 'Pick a maze map, snap Scratch-style command blocks together, and press "▶️ Run Program" to watch the robot collect the star!',
    sandboxTaskHint: (desc) => `🎯 Mission Hint: ${desc}`
  }
};

export function t(key, ...args) {
  const dict = UI_TEXT[currentLang] || UI_TEXT.zh;
  const val = dict[key];
  if (typeof val === 'function') return val(...args);
  return val !== undefined ? val : key;
}
