// The Night Train to Vesper — main loop.
// Pre-renders each plate twice (original / altered) to offscreen canvases,
// then composites panels, markers, loupe and HUD every frame.
import { PLATES, PANEL_W, PANEL_H, newJourney, goToPlate, markAt, useHint, tickClock, nextPlateIndex, remaining } from './game-state.js';
import { drawBackdrop, drawTitleBlock, drawGiantCounter, drawScoreBlock, drawPanels, drawPlateSelector, drawMessageRibbon, drawPhaseOverlay, drawControlsHint, VIEW_W, VIEW_H } from './markers-and-hud.js';
import { drawLoupe, drawKeyboardReticle } from './loupe.js';
import { attachInput } from './input-keyboard-mouse.js';
import { chimes } from './audio-chimes.js';
import { applyShot } from './screenshot-shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
canvas.width = VIEW_W; canvas.height = VIEW_H;

function renderPlatePair(plate) {
  return [0, 1].map((variant) => {
    const off = document.createElement('canvas');
    off.width = PANEL_W; off.height = PANEL_H;
    plate.paint(off.getContext('2d'), variant);
    return off;
  });
}
const plateArt = PLATES.map(renderPlatePair);

let state = newJourney();
state.messageUntil = performance.now() + 6000;

function announce() {
  status.textContent = `Plate ${PLATES[state.plate].numeral}, ${PLATES[state.plate].name}. ` +
    `${remaining(state)} differences left. Score ${state.score}. ${state.message}`;
}
function advance() {
  const now = performance.now();
  if (state.phase === 'plate-clear') { goToPlate(state, nextPlateIndex(state), now); chimes.whistle(); }
  else if (state.phase === 'time-up') {
    state.found[state.plate] = new Set();
    goToPlate(state, state.plate, now);
  } else if (state.phase === 'journey-done') {
    state = newJourney(); state.messageUntil = now + 6000; chimes.whistle();
  }
  announce();
}
const { pointer, reticle } = attachInput(canvas, { w: VIEW_W, h: VIEW_H }, {
  onMark(x, y) {
    if (state.phase !== 'playing') { advance(); return; }
    const result = markAt(state, x, y, performance.now());
    if (result === 'found') {
      if (state.phase === 'journey-done') chimes.journeyDone();
      else if (state.phase === 'plate-clear') chimes.plateClear();
      else chimes.found(state.combo);
    } else if (result === 'miss') chimes.miss();
    announce();
  },
  onHint() { if (useHint(state, performance.now())) chimes.hint(); announce(); },
  onPlate(i) { if (i !== state.plate) { goToPlate(state, i, performance.now()); chimes.whistle(); announce(); } },
  onAdvance: advance,
  onElsewhere() { if (state.phase !== 'playing') advance(); },
});
applyShot(state, pointer, performance.now());
announce();

let last = performance.now(), lastWholeSecond = -1;
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (!state.frozenForShot) tickClock(state, dt, now);
  const whole = Math.ceil(state.secondsLeft);
  if (whole !== lastWholeSecond) {
    lastWholeSecond = whole;
    if (state.phase === 'playing' && whole <= 10 && whole > 0 && !state.frozenForShot) chimes.tick();
    announce();
  }
  drawBackdrop(ctx);
  drawTitleBlock(ctx, state);
  drawGiantCounter(ctx, state, now);
  drawScoreBlock(ctx, state);
  drawPanels(ctx, state, plateArt[state.plate], now);
  drawKeyboardReticle(ctx, reticle, reticle.visible);
  drawLoupe(ctx, pointer, plateArt[state.plate]);
  drawMessageRibbon(ctx, state, now);
  drawPlateSelector(ctx, state);
  drawControlsHint(ctx);
  drawPhaseOverlay(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Exposed for headless playtests: the same objects the player uses.
window.nightTrain = { state: () => state, PLATES, markAt, goToPlate };
