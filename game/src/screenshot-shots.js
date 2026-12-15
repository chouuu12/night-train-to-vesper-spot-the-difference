// Screenshot setups (?shot=cover|sleeping|platform|observation): honest
// mid-game states of the real game, used to render screenshots/ in Chrome.
export function applyShot(state, pointer, now) {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return false;
  const setups = {
    // Cover: dining car, 4 found, 6 left, loupe over the menu board.
    cover: { plate: 1, found: [0, 3, 5, 8], score: 725, combo: 3, best: 4, seconds: 141,
      pointer: { x: 250, y: 470 }, message: 'Found: a missing cup. +150 · combo ×3' },
    sleeping: { plate: 0, found: [1, 4, 7], score: 380, combo: 2, best: 3, seconds: 158,
      pointer: { x: 180, y: 404 }, message: 'Found: berth number seven. +125 · combo ×2' },
    platform: { plate: 4, found: [0, 2, 4, 6, 8], score: 1480, combo: 4, best: 5, seconds: 96,
      pointer: { x: 510, y: 470 }, message: 'Found: the carriage number. +175 · combo ×4', clearedBefore: [0, 1] },
    observation: { plate: 3, found: [0, 1, 3, 4, 5, 6, 8, 9], score: 2310, combo: 6, best: 6, seconds: 74,
      pointer: { x: 120, y: 540 }, message: 'Found: the telescope tube. +225 · combo ×6', clearedBefore: [0, 1, 2] },
    luggage: { plate: 2, found: [1, 4, 7], score: 905, combo: 2, best: 4, seconds: 132,
      pointer: { x: 964, y: 390 }, message: 'Found: the cat on the crates. +125 · combo ×2', clearedBefore: [0, 1] },
    cab: { plate: 5, found: [0, 2, 4, 7], score: 2890, combo: 3, best: 6, seconds: 118,
      pointer: { x: 324, y: 404 }, message: 'Found: the furnace door. +150 · combo ×3', clearedBefore: [0, 1, 2, 3, 4] },
  };
  const setup = setups[shot];
  if (!setup) return false;
  state.plate = setup.plate;
  setup.found.forEach((i) => state.found[setup.plate].add(i));
  (setup.clearedBefore || []).forEach((p) => {
    state.cleared[p] = true;
    for (let i = 0; i < 10; i++) state.found[p].add(i);
  });
  state.score = setup.score; state.combo = setup.combo; state.bestCombo = setup.best;
  state.secondsLeft = setup.seconds;
  state.message = setup.message; state.messageUntil = now + 60_000;
  pointer.x = setup.pointer.x; pointer.y = setup.pointer.y; pointer.inside = true;
  state.frozenForShot = true;
  return true;
}
