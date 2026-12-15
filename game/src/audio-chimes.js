// WebAudio chimes: no assets, every sound is a few oscillators.
// A found difference rings a rising third; a miss thuds; the hint twinkles.
let ctx = null;
function audio() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = audio(); if (!ac) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}
export const chimes = {
  found(combo = 1) { const base = 660 + Math.min(combo, 8) * 45; tone(base, 0, 0.35); tone(base * 1.25, 0.09, 0.4); tone(base * 1.5, 0.18, 0.5, 'triangle', 0.12); },
  miss() { tone(140, 0, 0.22, 'square', 0.07); tone(98, 0.05, 0.3, 'sine', 0.14); },
  hint() { [1320, 1760, 2349].forEach((f, i) => tone(f, i * 0.07, 0.3, 'sine', 0.08)); },
  plateClear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.55, 'triangle', 0.15)); },
  journeyDone() { [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => tone(f, i * 0.16, 0.8, 'triangle', 0.16)); },
  tick() { tone(1568, 0, 0.08, 'sine', 0.05); },
  whistle() { tone(880, 0, 0.5, 'sine', 0.1); tone(1108, 0.02, 0.5, 'sine', 0.08); },
};
