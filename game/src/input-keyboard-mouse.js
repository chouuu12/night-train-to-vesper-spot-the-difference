// Input: mouse clicks on either panel, plate tabs, hint button; keyboard
// reticle (arrows/WASD), Enter/Space to mark, H for hint, 1–6 for plates.
import { HINT_BUTTON, PLATE_TABS } from './markers-and-hud.js';
import { panelAt } from './loupe.js';

export function attachInput(canvas, view, handlers) {
  const pointer = { x: -999, y: -999, inside: false };
  const reticle = { x: 300, y: 250, visible: false };
  const toView = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * view.w / rect.width,
      y: (event.clientY - rect.top) * view.h / rect.height,
    };
  };
  canvas.addEventListener('pointermove', (event) => {
    const p = toView(event);
    pointer.x = p.x; pointer.y = p.y; pointer.inside = true;
    reticle.visible = false;
  });
  canvas.addEventListener('pointerleave', () => { pointer.inside = false; });
  canvas.addEventListener('pointerdown', (event) => {
    const p = toView(event);
    pointer.x = p.x; pointer.y = p.y; pointer.inside = true;
    const b = HINT_BUTTON;
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { handlers.onHint(); return; }
    for (let i = 0; i < PLATE_TABS.length; i++) {
      const t = PLATE_TABS[i];
      if (p.x >= t.x && p.x <= t.x + t.w && p.y >= t.y && p.y <= t.y + t.h) { handlers.onPlate(i); return; }
    }
    const hit = panelAt(p.x, p.y);
    if (hit) handlers.onMark(hit.sx, hit.sy);
    else handlers.onElsewhere();
  });
  window.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 42 : 16;
    const move = (dx, dy) => {
      reticle.x = Math.max(8, Math.min(592, reticle.x + dx));
      reticle.y = Math.max(8, Math.min(492, reticle.y + dy));
      reticle.visible = true;
      event.preventDefault();
    };
    switch (event.key) {
      case 'ArrowLeft': case 'a': case 'A': move(-step, 0); break;
      case 'ArrowRight': case 'd': case 'D': move(step, 0); break;
      case 'ArrowUp': case 'w': case 'W': move(0, -step); break;
      case 'ArrowDown': case 's': case 'S': move(0, step); break;
      case 'Enter': case ' ':
        event.preventDefault();
        if (reticle.visible) handlers.onMark(reticle.x, reticle.y);
        else handlers.onAdvance();
        break;
      case 'h': case 'H': handlers.onHint(); break;
      case 'n': case 'N': handlers.onAdvance(); break;
      default:
        if (event.key >= '1' && event.key <= '6') handlers.onPlate(Number(event.key) - 1);
    }
  });
  return { pointer, reticle };
}
