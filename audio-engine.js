// Web Audio 科技音效引擎 + 雙語語音朗讀 (Cantonese zh-HK / English en-GB)
import { getLang } from './i18n.js';

let audioCtx = null;
let sfxEnabled = true;

function getCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playTone(freq, duration = 0.16, type = 'sine', volume = 0.2, freqEnd = null) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd !== null) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export function playSfx(type) {
  if (!sfxEnabled) return;
  if (type === 'snap') {
    playTone(580, 0.08, 'triangle', 0.18, 760);
  } else if (type === 'step') {
    playTone(440, 0.1, 'sine', 0.18, 520);
  } else if (type === 'turn') {
    playTone(520, 0.09, 'triangle', 0.16, 390);
  } else if (type === 'bonk') {
    playTone(170, 0.22, 'sawtooth', 0.18, 85);
  } else if (type === 'splash') {
    playTone(523.25, 0.1, 'sine', 0.16);
    setTimeout(() => playTone(659.25, 0.14, 'sine', 0.16), 70);
  } else if (type === 'correct') {
    playTone(523.25, 0.14, 'triangle', 0.22);
    setTimeout(() => playTone(659.25, 0.14, 'triangle', 0.22), 80);
    setTimeout(() => playTone(783.99, 0.24, 'triangle', 0.24), 160);
  } else if (type === 'wrong') {
    playTone(230, 0.22, 'sawtooth', 0.15, 145);
  } else if (type === 'win') {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      setTimeout(() => playTone(f, 0.28, 'triangle', 0.22), i * 110);
    });
  }
}

export function speakText(text, lang = getLang()) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const clean = String(text).replace(
    /[🤖⭐🔥🏅🧱⬆️⬅️➡️▶️🔁🖥️🛡️🚀⌨️🖨️🔊🎤🖱️💡✅🚨🎉💥👍🚫🌿⚠️📱🏠💳📷🗣️☀️⚡🎨🐱🌐🔧💿📚👨‍👩‍👧🎁💬🙏😠📢🔍❓💧📄🌱🕵️🔒🏙️🌍🧪]/g,
    ''
  );

  if (lang === 'en') {
    const utter = new SpeechSynthesisUtterance(clean);
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const enVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-gb')) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-us')) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    utter.lang = enVoice ? enVoice.lang : 'en-GB';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
    return;
  }

  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-HK';
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

export function speakCantonese(text) {
  return speakText(text, getLang());
}
