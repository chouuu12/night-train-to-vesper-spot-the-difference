// Game state: six plates, ten differences each, score, combo, timer, hints.
import { sleepingCar } from './scene-sleeping-car.js';
import { diningCar } from './scene-dining-car.js';
import { luggageVan } from './scene-luggage-van.js';
import { observationDeck } from './scene-observation-deck.js';
import { snowyPlatform } from './scene-snowy-platform.js';
import { engineCab } from './scene-engine-cab.js';

export const PLATES = [sleepingCar, diningCar, luggageVan, observationDeck, snowyPlatform, engineCab];
export const PANEL_W = 600, PANEL_H = 500;

export function newJourney() {
  return {
    plate: 0,
    found: PLATES.map(() => new Set()),
    cleared: PLATES.map(() => false),
    score: 0, combo: 0, bestCombo: 0, misses: 0, hintsUsed: 0,
    secondsLeft: PLATES[0].minutes * 60,
    hintCooldown: 0, hintRing: null, // {x, y, until}
    message: 'Find 10 differences in each plate. Click either picture.',
    messageUntil: 0, shakeUntil: 0, flash: null, // {x, y, ok, until}
    phase: 'playing', // playing | plate-clear | journey-done | time-up
    startedAt: performance.now(),
  };
}
export const plateOf = (s) => PLATES[s.plate];
export const remaining = (s) => plateOf(s).differences.length - s.found[s.plate].size;
export const totalFound = (s) => s.found.reduce((n, set) => n + set.size, 0);
export const totalDifferences = PLATES.reduce((n, p) => n + p.differences.length, 0);

export function goToPlate(s, index, now) {
  s.plate = Math.max(0, Math.min(PLATES.length - 1, index));
  s.secondsLeft = plateOf(s).minutes * 60;
  s.hintCooldown = 0; s.hintRing = null; s.combo = 0;
  s.phase = 'playing';
  s.message = `Plate ${plateOf(s).numeral} — ${plateOf(s).name}. ${plateOf(s).blurb}`;
  s.messageUntil = now + 4200;
}
// Returns 'found' | 'already' | 'miss' for a click in scene coordinates.
export function markAt(s, x, y, now) {
  if (s.phase !== 'playing') return 'miss';
  const diffs = plateOf(s).differences;
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist < d.r + 14 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best === -1) {
    s.combo = 0; s.misses++; s.secondsLeft = Math.max(0, s.secondsLeft - 5);
    s.shakeUntil = now + 320;
    s.flash = { x, y, ok: false, until: now + 550 };
    s.message = 'Not a difference — 5 seconds off the clock.';
    s.messageUntil = now + 2200;
    return 'miss';
  }
  if (s.found[s.plate].has(best)) {
    s.message = `Already found: ${diffs[best].label}.`;
    s.messageUntil = now + 1800;
    return 'already';
  }
  s.found[s.plate].add(best);
  s.combo++; s.bestCombo = Math.max(s.bestCombo, s.combo);
  const gained = 100 + (s.combo - 1) * 25;
  s.score += gained;
  s.flash = { x: diffs[best].x, y: diffs[best].y, ok: true, until: now + 700 };
  if (s.hintRing && Math.hypot(s.hintRing.x - diffs[best].x, s.hintRing.y - diffs[best].y) < 4) s.hintRing = null;
  if (remaining(s) === 0) {
    s.cleared[s.plate] = true;
    const bonus = Math.floor(s.secondsLeft) * 2;
    s.score += bonus;
    s.phase = s.cleared.every(Boolean) ? 'journey-done' : 'plate-clear';
    s.message = s.phase === 'journey-done'
      ? 'Vesper reached — every difference found!'
      : `Plate ${plateOf(s).numeral} clear! Time bonus +${bonus}.`;
  } else {
    s.message = `Found: ${diffs[best].label}. +${gained}${s.combo > 1 ? ` · combo ×${s.combo}` : ''}`;
  }
  s.messageUntil = now + 3000;
  return 'found';
}
export function useHint(s, now) {
  if (s.phase !== 'playing' || s.hintCooldown > 0) return null;
  const open = plateOf(s).differences.filter((_, i) => !s.found[s.plate].has(i));
  if (!open.length) return null;
  const pick = open[Math.floor(Math.random() * open.length)];
  s.hintRing = { x: pick.x, y: pick.y, until: now + 2600 };
  s.hintCooldown = 20; s.hintsUsed++; s.score = Math.max(0, s.score - 40); s.combo = 0;
  s.message = 'The conductor taps one spot… (−40)';
  s.messageUntil = now + 2400;
  return pick;
}
export function tickClock(s, dtSeconds, now) {
  if (s.phase !== 'playing') return;
  s.secondsLeft -= dtSeconds;
  s.hintCooldown = Math.max(0, s.hintCooldown - dtSeconds);
  if (s.secondsLeft <= 0) {
    s.secondsLeft = 0; s.phase = 'time-up';
    s.message = `Time! ${remaining(s)} still hiding in Plate ${plateOf(s).numeral}.`;
    s.messageUntil = now + 6000;
  }
}
export function nextPlateIndex(s) {
  for (let step = 1; step <= PLATES.length; step++) {
    const i = (s.plate + step) % PLATES.length;
    if (!s.cleared[i]) return i;
  }
  return s.plate;
}
