import { TECH_QUESTIONS } from './questions.js';

let currentFilter = 'all';
let pool = [];
let index = 0;
let score = 0;

const badgeEl = document.getElementById('q-badge');
const progressEl = document.getElementById('q-progress');
const promptEl = document.getElementById('q-prompt');
const optionsEl = document.getElementById('q-options');
const feedbackEl = document.getElementById('q-feedback');
const topicEl = document.getElementById('q-topic');
const nextBtn = document.getElementById('next-btn');

function startQuiz(filter) {
  currentFilter = filter;
  pool = filter === 'all' ? [...TECH_QUESTIONS] : TECH_QUESTIONS.filter((q) => q.strand === filter);
  index = 0;
  score = 0;
  renderQuestion();
}

function renderQuestion() {
  if (index >= pool.length) {
    badgeEl.textContent = '完成';
    progressEl.textContent = `總分：${score} / ${pool.length}`;
    promptEl.textContent = `🎉 恭喜你完成小三科技練習！你答對了 ${score} / ${pool.length} 題。`;
    optionsEl.innerHTML = '';
    feedbackEl.className = 'feedback';
    topicEl.textContent = '';
    nextBtn.textContent = '重新開始';
    nextBtn.disabled = false;
    nextBtn.onclick = () => startQuiz(currentFilter);
    return;
  }
  const q = pool[index];
  badgeEl.textContent = q.strandLabel;
  progressEl.textContent = `第 ${index + 1} / ${pool.length} 題 ｜ 得分：${score}`;
  promptEl.textContent = q.prompt;
  topicEl.textContent = `課題：${q.topic}`;
  feedbackEl.className = 'feedback';
  feedbackEl.textContent = '';
  nextBtn.textContent = index === pool.length - 1 ? '查看結果' : '下一題 →';
  nextBtn.disabled = true;
  nextBtn.onclick = () => { index++; renderQuestion(); };

  optionsEl.innerHTML = '';
  q.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.textContent = opt;
    btn.onclick = () => {
      optionsEl.querySelectorAll('.opt-btn').forEach((b) => {
        b.disabled = true;
        if (b.textContent === q.answer) b.classList.add('correct');
      });
      if (opt === q.answer) {
        score++;
        feedbackEl.textContent = `✅ 答啱咗！${q.explanation}`;
      } else {
        btn.classList.add('wrong');
        feedbackEl.textContent = `❌ 再接再厲！正確答案係「${q.answer}」。${q.explanation}`;
      }
      feedbackEl.classList.add('show');
      progressEl.textContent = `第 ${index + 1} / ${pool.length} 題 ｜ 得分：${score}`;
      nextBtn.disabled = false;
    };
    optionsEl.appendChild(btn);
  });
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    startQuiz(btn.dataset.filter);
  });
});

startQuiz('all');
