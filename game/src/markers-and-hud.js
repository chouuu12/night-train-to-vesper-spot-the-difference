// Markers and HUD: the giant remaining counter, found rings on BOTH panels,
// plate selector with progress, timer, combo, hint button, message ribbon.
import * as P from './paint-primitives.js';
import { PLATES, remaining, totalFound, totalDifferences } from './game-state.js';

export const VIEW_W = 1280, VIEW_H = 720;
export const PANELS = [
  { x: 24, y: 104, w: 600, h: 500 },
  { x: 656, y: 104, w: 600, h: 500 },
];
export const HINT_BUTTON = { x: 1112, y: 18, w: 144, h: 62 };
export const PLATE_TABS = PLATES.map((_, i) => ({ x: 150 + i * 168, y: 622, w: 156, h: 78 }));

const INK = '#fdf3da', GOLD = '#f3d27a', RED = '#e4572e';

export function drawBackdrop(c) {
  const g = c.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#191233'); g.addColorStop(0.55, '#241a45'); g.addColorStop(1, '#120d26');
  c.fillStyle = g; c.fillRect(0, 0, VIEW_W, VIEW_H);
  const rnd = P.seeded(2026);
  for (let i = 0; i < 110; i++) P.star(c, rnd() * VIEW_W, rnd() * 96, 1.4 + rnd() * 2, 'rgba(255,246,200,.75)');
  c.strokeStyle = 'rgba(243,210,122,.35)'; c.lineWidth = 2;
  c.strokeRect(10, 10, VIEW_W - 20, VIEW_H - 20);
}
export function drawTitleBlock(c, s) {
  P.text(c, 'THE NIGHT TRAIN', 28, 34, 30, INK, 'left', '800');
  P.text(c, 'TO VESPER · spot the difference', 28, 64, 16.5, GOLD, 'left', '600', 'Verdana, sans-serif');
  const plate = PLATES[s.plate];
  P.text(c, `Plate ${plate.numeral} — ${plate.name}`, 28, 90, 16, '#cfe0ee', 'left', '700', 'Verdana, sans-serif');
}
export function drawGiantCounter(c, s, now) {
  const left = remaining(s);
  const pulse = left <= 3 && s.phase === 'playing' ? 1 + Math.sin(now / 160) * 0.035 : 1;
  c.save(); c.translate(640, 50); c.scale(pulse, pulse);
  P.rr(c, -128, -38, 256, 76, 20, left === 0 ? '#2e7d6b' : '#b23a48', GOLD);
  c.lineWidth = 3; c.strokeStyle = GOLD; c.beginPath(); c.roundRect(-128, -38, 256, 76, 20); c.stroke();
  P.text(c, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 0, -6, 46, '#ffffff', 'center', '900', 'Verdana, sans-serif');
  P.text(c, `${10 - left} of 10 found in this plate`, 0, 24, 14.5, '#ffe9a8', 'center', '700', 'Verdana, sans-serif');
  c.restore();
}
export function drawScoreBlock(c, s) {
  const mins = Math.floor(s.secondsLeft / 60), secs = Math.floor(s.secondsLeft % 60);
  const urgent = s.secondsLeft <= 30 && s.phase === 'playing';
  P.text(c, `⏱ ${mins}:${String(secs).padStart(2, '0')}`, 830, 34, 30, urgent ? '#ff8a7a' : INK, 'left', '800', 'Verdana, sans-serif');
  P.text(c, `Score ${s.score.toLocaleString('en-US')}`, 830, 66, 19, GOLD, 'left', '700', 'Verdana, sans-serif');
  P.text(c, s.combo > 1 ? `Combo ×${s.combo} 🔥` : `Best combo ×${Math.max(s.bestCombo, 1)}`, 830, 90, 15.5, '#cfe0ee', 'left', '600', 'Verdana, sans-serif');
  // hint button with cooldown sweep
  const b = HINT_BUTTON, ready = s.hintCooldown <= 0 && s.phase === 'playing';
  P.rr(c, b.x, b.y, b.w, b.h, 14, ready ? '#e0a32e' : '#4a4360', GOLD);
  if (!ready && s.hintCooldown > 0) {
    c.save(); c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 14); c.clip();
    c.fillStyle = 'rgba(243,210,122,.45)';
    c.fillRect(b.x, b.y, b.w * (1 - s.hintCooldown / 20), b.h);
    c.restore();
  }
  P.text(c, ready ? '💡 HINT' : `💡 ${Math.ceil(s.hintCooldown)}s`, b.x + b.w / 2, b.y + 24, 21, ready ? '#3a2408' : '#cfc8e8', 'center', '900', 'Verdana, sans-serif');
  P.text(c, 'press H · −40 pts', b.x + b.w / 2, b.y + 48, 12.5, ready ? '#5a3d10' : '#9a92b8', 'center', '600', 'Verdana, sans-serif');
}
export function drawPanels(c, s, panelCanvases, now) {
  const shake = now < s.shakeUntil ? Math.sin(now / 18) * 5 : 0;
  PANELS.forEach((panel, side) => {
    c.save();
    c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
    P.rr(c, panel.x - 6 + shake, panel.y - 6, panel.w + 12, panel.h + 12, 16, '#0d0a1e');
    c.restore();
    c.drawImage(panelCanvases[side], panel.x + shake, panel.y);
    c.strokeStyle = GOLD; c.lineWidth = 3;
    c.beginPath(); c.roundRect(panel.x + shake, panel.y, panel.w, panel.h, 10); c.stroke();
    P.rr(c, panel.x + 14 + shake, panel.y + panel.h - 34, 118, 24, 12, 'rgba(13,10,30,.82)');
    P.text(c, side === 0 ? 'ORIGINAL' : 'ALTERED', panel.x + 73 + shake, panel.y + panel.h - 21, 13, GOLD, 'center', '800', 'Verdana, sans-serif');
  });
  drawFoundRings(c, s, now, shake);
  drawHintRing(c, s, now, shake);
  drawFlash(c, s, now, shake);
}
function ringOnBothPanels(c, x, y, r, col, width, dash = []) {
  PANELS.forEach((panel) => {
    c.save(); c.setLineDash(dash);
    c.beginPath(); c.arc(panel.x + x, panel.y + y, r, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(13,10,30,.85)'; c.lineWidth = width + 4; c.stroke();
    c.beginPath(); c.arc(panel.x + x, panel.y + y, r, 0, Math.PI * 2);
    c.strokeStyle = col; c.lineWidth = width; c.stroke();
    c.restore();
  });
}
export function drawFoundRings(c, s, now, shake = 0) {
  const diffs = PLATES[s.plate].differences;
  s.found[s.plate].forEach((i) => {
    const d = diffs[i];
    ringOnBothPanels(c, d.x + shake, d.y, d.r * 0.92, '#57e389', 5);
    PANELS.forEach((panel) => {
      P.circ(c, panel.x + d.x + shake + d.r * 0.66, panel.y + d.y - d.r * 0.66, 11, '#2e7d6b', '#ffffff', 2.4);
      P.text(c, '✓', panel.x + d.x + shake + d.r * 0.66, panel.y + d.y - d.r * 0.66 + 1, 14, '#ffffff', 'center', '900', 'Verdana, sans-serif');
    });
  });
}
export function drawHintRing(c, s, now, shake = 0) {
  if (!s.hintRing || now > s.hintRing.until) return;
  const r = 30 + Math.sin(now / 130) * 9;
  ringOnBothPanels(c, s.hintRing.x + shake, s.hintRing.y, r, '#ffd76e', 5, [10, 8]);
  PANELS.forEach((panel) => P.text(c, '💡', panel.x + s.hintRing.x + shake, panel.y + s.hintRing.y - r - 14, 22, '#ffd76e'));
}
export function drawFlash(c, s, now, shake = 0) {
  if (!s.flash || now > s.flash.until) return;
  const t = 1 - (s.flash.until - now) / 700;
  if (s.flash.ok) ringOnBothPanels(c, s.flash.x + shake, s.flash.y, 26 + t * 34, `rgba(87,227,137,${1 - t})`, 6);
  else PANELS.forEach((panel) => {
    const x = panel.x + s.flash.x + shake, y = panel.y + s.flash.y;
    P.line(c, x - 13, y - 13, x + 13, y + 13, RED, 6);
    P.line(c, x + 13, y - 13, x - 13, y + 13, RED, 6);
  });
}
export function drawPlateSelector(c, s) {
  P.text(c, 'PLATES', 28, 640, 15, GOLD, 'left', '800', 'Verdana, sans-serif');
  P.text(c, `${totalFound(s)}/${totalDifferences}`, 28, 668, 22, INK, 'left', '900', 'Verdana, sans-serif');
  P.text(c, 'found', 28, 690, 12.5, '#9a92b8', 'left', '600', 'Verdana, sans-serif');
  PLATES.forEach((plate, i) => {
    const tab = PLATE_TABS[i], active = i === s.plate;
    P.rr(c, tab.x, tab.y, tab.w, tab.h, 13, active ? '#f3d27a' : '#2b2148', active ? '#ffffff' : 'rgba(243,210,122,.5)');
    P.text(c, `${plate.numeral}. ${plate.name.split(' ')[0].toUpperCase()}`, tab.x + tab.w / 2, tab.y + 20, 14.5,
      active ? '#3a2408' : INK, 'center', '900', 'Verdana, sans-serif');
    P.text(c, plate.name, tab.x + tab.w / 2, tab.y + 40, 11.5,
      active ? '#5a3d10' : '#b8b0d4', 'center', '600', 'Verdana, sans-serif');
    // progress pips: one per difference
    for (let k = 0; k < 10; k++) {
      const px = tab.x + 18 + k * 13.4;
      P.circ(c, px, tab.y + 62, 4.6, k < s.found[i].size ? '#2e7d6b' : (active ? 'rgba(58,36,8,.3)' : 'rgba(253,243,218,.28)'),
        k < s.found[i].size ? '#ffffff' : null, 1.2);
    }
    if (s.cleared[i]) {
      P.circ(c, tab.x + tab.w - 15, tab.y + 15, 10, '#2e7d6b', '#ffffff', 2);
      P.text(c, '✓', tab.x + tab.w - 15, tab.y + 16, 12, '#ffffff', 'center', '900', 'Verdana, sans-serif');
    }
    P.text(c, String(i + 1), tab.x + 13, tab.y + 15, 12, active ? '#8a6a35' : '#9a92b8', 'center', '800', 'Verdana, sans-serif');
  });
}
export function drawMessageRibbon(c, s, now) {
  if (now > s.messageUntil && s.phase === 'playing') return;
  const w = Math.min(860, 44 + s.message.length * 9.2);
  P.rr(c, 640 - w / 2, 566, w, 40, 20, 'rgba(13,10,30,.88)', 'rgba(243,210,122,.8)');
  P.text(c, s.message, 640, 587, 17.5, INK, 'center', '700', 'Verdana, sans-serif');
}
export function drawPhaseOverlay(c, s) {
  if (s.phase === 'playing') return;
  c.fillStyle = 'rgba(10,7,24,.62)'; c.fillRect(0, 96, VIEW_W, 516);
  const plate = PLATES[s.plate];
  const lines = {
    'plate-clear': [`Plate ${plate.numeral} clear! 🎉`, 'Press Enter or click for the next plate.'],
    'journey-done': ['🚂 VESPER REACHED!', `All ${totalDifferences} differences found · Score ${s.score.toLocaleString('en-US')} · Best combo ×${s.bestCombo}`],
    'time-up': [`⏰ Time up on Plate ${plate.numeral}`, `${remaining(s)} still hiding. Press Enter to retry this plate.`],
  }[s.phase];
  P.rr(c, 340, 268, 600, 168, 22, '#241a45', GOLD);
  c.lineWidth = 3; c.strokeStyle = GOLD; c.beginPath(); c.roundRect(340, 268, 600, 168, 22); c.stroke();
  P.text(c, lines[0], 640, 322, 40, INK, 'center', '900', 'Verdana, sans-serif');
  P.text(c, lines[1], 640, 372, 18, GOLD, 'center', '700', 'Verdana, sans-serif');
  P.text(c, `Score ${s.score.toLocaleString('en-US')} · ${totalFound(s)}/${totalDifferences} found · hints ${s.hintsUsed} · misses ${s.misses}`,
    640, 406, 15.5, '#cfe0ee', 'center', '600', 'Verdana, sans-serif');
}
export function drawControlsHint(c) {
  P.text(c, 'Click either picture · arrows + Enter mark · H hint · 1–6 plates · loupe follows your cursor',
    640, 712, 13, 'rgba(184,176,212,.9)', 'center', '600', 'Verdana, sans-serif');
}
