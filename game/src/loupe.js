// The conductor's loupe: a brass magnifier that follows the cursor over
// either panel and shows that spot at 2.2×, plus the keyboard reticle.
import * as P from './paint-primitives.js';
import { PANELS } from './markers-and-hud.js';

export const LOUPE_R = 74, LOUPE_ZOOM = 2.2;

export function panelAt(x, y) {
  for (let side = 0; side < 2; side++) {
    const p = PANELS[side];
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h)
      return { side, sx: x - p.x, sy: y - p.y };
  }
  return null;
}
export function drawLoupe(c, pointer, panelCanvases) {
  if (!pointer || !pointer.inside) return;
  const hit = panelAt(pointer.x, pointer.y);
  if (!hit) return;
  // Keep the glass beside the cursor, flipping near panel edges.
  const panel = PANELS[hit.side];
  let cx = pointer.x + 108, cy = pointer.y - 96;
  if (cx + LOUPE_R > panel.x + panel.w + 24) cx = pointer.x - 108;
  if (cy - LOUPE_R < 92) cy = pointer.y + 108;
  cx = Math.max(LOUPE_R + 14, Math.min(1280 - LOUPE_R - 14, cx));
  cy = Math.max(LOUPE_R + 88, Math.min(720 - LOUPE_R - 16, cy));
  // handle from glass toward the cursor
  const ang = Math.atan2(pointer.y - cy, pointer.x - cx);
  P.line(c, cx + Math.cos(ang) * (LOUPE_R - 4), cy + Math.sin(ang) * (LOUPE_R - 4),
    cx + Math.cos(ang) * (LOUPE_R + 44), cy + Math.sin(ang) * (LOUPE_R + 44), '#6b4a26', 15);
  P.line(c, cx + Math.cos(ang) * (LOUPE_R - 4), cy + Math.sin(ang) * (LOUPE_R - 4),
    cx + Math.cos(ang) * (LOUPE_R + 44), cy + Math.sin(ang) * (LOUPE_R + 44), '#8a5a34', 9);
  c.save();
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  P.circ(c, cx, cy, LOUPE_R + 7, '#8a6a35');
  c.restore();
  c.save();
  c.beginPath(); c.arc(cx, cy, LOUPE_R, 0, Math.PI * 2); c.clip();
  const srcR = LOUPE_R / LOUPE_ZOOM;
  c.drawImage(panelCanvases[hit.side],
    hit.sx - srcR, hit.sy - srcR, srcR * 2, srcR * 2,
    cx - LOUPE_R, cy - LOUPE_R, LOUPE_R * 2, LOUPE_R * 2);
  // glass sheen
  const g = c.createLinearGradient(cx - LOUPE_R, cy - LOUPE_R, cx + LOUPE_R, cy + LOUPE_R);
  g.addColorStop(0, 'rgba(255,255,255,.20)'); g.addColorStop(0.45, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(cx - LOUPE_R, cy - LOUPE_R, LOUPE_R * 2, LOUPE_R * 2);
  c.restore();
  P.circ(c, cx, cy, LOUPE_R + 3, null, '#f3d27a', 4);
  P.circ(c, cx, cy, LOUPE_R - 3, null, 'rgba(90,64,32,.8)', 2);
  // crosshair on the exact spot being magnified
  P.circ(c, pointer.x, pointer.y, 13, null, '#ffd76e', 3);
  P.circ(c, pointer.x, pointer.y, 2.6, '#ffd76e');
  P.text(c, '2.2×', cx, cy + LOUPE_R - 16, 14, '#fdf3da', 'center', '900', 'Verdana, sans-serif');
}
export function drawKeyboardReticle(c, reticle, visible) {
  if (!visible) return;
  PANELS.forEach((panel) => {
    const x = panel.x + reticle.x, y = panel.y + reticle.y;
    P.circ(c, x, y, 20, null, '#7fd8ff', 3.4);
    P.line(c, x - 30, y, x - 12, y, '#7fd8ff', 3.4);
    P.line(c, x + 12, y, x + 30, y, '#7fd8ff', 3.4);
    P.line(c, x, y - 30, x, y - 12, '#7fd8ff', 3.4);
    P.line(c, x, y + 12, x, y + 30, '#7fd8ff', 3.4);
  });
}
