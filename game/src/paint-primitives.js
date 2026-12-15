// Paint primitives: every little object the six train plates are built from.
// Each helper draws one recognisable thing at (x, y) so scene files read like
// a props list, and so a difference can be a single changed argument.

export function rr(c, x, y, w, h, r, fill, stroke) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
}
export function circ(c, x, y, r, fill, stroke, lw = 2) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
export function line(c, x1, y1, x2, y2, col, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function poly(c, pts, fill, stroke) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
}
export function text(c, s, x, y, size, col, align = 'center', weight = '700', font = 'Georgia, serif') {
  c.fillStyle = col; c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
export function star(c, x, y, r, col) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(c, pts, col);
}
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,190,80,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
// Deterministic scatter so both panels share identical decoration.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function wallpaper(c, w, h, base, dot, seed = 7, gap = 34) {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  const rnd = seeded(seed);
  c.fillStyle = dot;
  for (let y = gap / 2; y < h; y += gap)
    for (let x = gap / 2; x < w; x += gap) {
      const jx = (rnd() - 0.5) * 4, jy = (rnd() - 0.5) * 4;
      c.save(); c.translate(x + jx, y + jy); c.rotate(Math.PI / 4);
      c.fillRect(-3, -3, 6, 6); c.restore();
    }
}
export function floorBoards(c, y, w, h, cols) {
  for (let i = 0; i < 9; i++) {
    c.fillStyle = cols[i % cols.length];
    c.fillRect(0, y + (h / 9) * i, w, h / 9 + 1);
    line(c, 0, y + (h / 9) * i, w, y + (h / 9) * i, 'rgba(0,0,0,.25)', 1.5);
  }
  for (let x = 30; x < w; x += 74) line(c, x, y, x - 18, y + h, 'rgba(0,0,0,.18)', 1.5);
}
export function rivets(c, x, y, w, col = 'rgba(255,235,190,.75)') {
  for (let i = 0; i <= w; i += 26) circ(c, x + i, y, 2.6, col);
}
export function lampShade(c, x, y, s, shade, bulb = '#ffe9a8') {
  glow(c, x, y + 14 * s, 52 * s, 'rgba(255,196,86,.55)');
  line(c, x, y - 34 * s, x, y - 8 * s, '#2b2118', 3 * s);
  poly(c, [[x - 24 * s, y + 12 * s], [x - 10 * s, y - 12 * s], [x + 10 * s, y - 12 * s], [x + 24 * s, y + 12 * s]], shade, 'rgba(0,0,0,.35)');
  circ(c, x, y + 15 * s, 7 * s, bulb, '#b97e2c', 1.5);
}
export function suitcase(c, x, y, w, h, body, strap, stripe = true) {
  rr(c, x, y, w, h, 7, body, 'rgba(0,0,0,.45)');
  rr(c, x + w * 0.38, y - 9, w * 0.24, 11, 5, null, '#3a2a1c');
  line(c, x + 8, y, x + 8, y + h, strap, 5); line(c, x + w - 8, y, x + w - 8, y + h, strap, 5);
  if (stripe) { c.fillStyle = '#f3d27a'; c.fillRect(x, y + h * 0.44, w, 6); }
  rr(c, x + w * 0.44, y + h * 0.38, 13, 11, 2, '#d9b45c', '#7a5a1e');
  circ(c, x + 16, y + 13, 6, '#e8f0ff'); circ(c, x + w - 17, y + h - 12, 5, '#ffd9d9');
}
export function bookRow(c, x, y, n, cols, seed = 3) {
  const rnd = seeded(seed);
  let bx = x;
  for (let i = 0; i < n; i++) {
    const bw = 9 + rnd() * 7, bh = 30 + rnd() * 16;
    rr(c, bx, y - bh, bw, bh, 2, cols[i % cols.length], 'rgba(0,0,0,.35)');
    line(c, bx + 2, y - bh + 7, bx + bw - 2, y - bh + 7, 'rgba(255,240,200,.8)', 2);
    bx += bw + 2;
  }
  return bx;
}
export function cup(c, x, y, s, col, steam = true) {
  poly(c, [[x - 13 * s, y - 8 * s], [x + 13 * s, y - 8 * s], [x + 9 * s, y + 10 * s], [x - 9 * s, y + 10 * s]], col, 'rgba(0,0,0,.3)');
  c.beginPath(); c.arc(x + 16 * s, y, 7 * s, -1.2, 1.2); c.strokeStyle = col; c.lineWidth = 3.4 * s; c.stroke();
  c.fillStyle = '#5a3418'; c.beginPath(); c.ellipse(x, y - 8 * s, 12 * s, 3.4 * s, 0, 0, Math.PI * 2); c.fill();
  if (steam) for (const dx of [-5, 4]) {
    c.beginPath(); c.moveTo(x + dx * s, y - 15 * s);
    c.quadraticCurveTo(x + (dx + 5) * s, y - 24 * s, x + dx * s, y - 33 * s);
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.2 * s; c.stroke();
  }
}
export function bottle(c, x, y, s, col, label = '#f6ead0') {
  rr(c, x - 9 * s, y - 34 * s, 18 * s, 36 * s, 5 * s, col, 'rgba(0,0,0,.35)');
  rr(c, x - 4 * s, y - 50 * s, 8 * s, 18 * s, 3 * s, col, 'rgba(0,0,0,.35)');
  rr(c, x - 5 * s, y - 55 * s, 10 * s, 7 * s, 2, '#c8a24a');
  rr(c, x - 7 * s, y - 24 * s, 14 * s, 15 * s, 2, label);
  circ(c, x, y - 16.5 * s, 4 * s, '#b23a48');
}
export function plant(c, x, y, s, pot, leaves = 7, leafCol = '#3f9e5f') {
  poly(c, [[x - 15 * s, y], [x + 15 * s, y], [x + 10 * s, y + 22 * s], [x - 10 * s, y + 22 * s]], pot, 'rgba(0,0,0,.3)');
  rr(c, x - 17 * s, y - 6 * s, 34 * s, 8 * s, 3, pot, 'rgba(0,0,0,.3)');
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI / 2 + (i - (leaves - 1) / 2) * 0.38;
    const lx = x + Math.cos(a) * 30 * s, ly = y - 8 * s + Math.sin(a) * 30 * s;
    line(c, x, y - 6 * s, lx, ly, '#2c6e42', 2.4 * s);
    c.save(); c.translate(lx, ly); c.rotate(a + 0.7);
    c.fillStyle = i % 2 ? leafCol : '#57b96e';
    c.beginPath(); c.ellipse(0, 0, 11 * s, 5 * s, 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
}
export function poster(c, x, y, w, h, sky, ground, motif) {
  rr(c, x, y, w, h, 4, sky, '#f0dfba');
  c.save(); c.beginPath(); c.rect(x + 3, y + 3, w - 6, h - 6); c.clip();
  poly(c, [[x, y + h], [x + w * 0.35, y + h * 0.55], [x + w * 0.62, y + h * 0.78], [x + w, y + h * 0.5], [x + w, y + h]], ground);
  if (motif === 'moon') { circ(c, x + w * 0.72, y + h * 0.28, 11, '#ffeeb8'); circ(c, x + w * 0.78, y + h * 0.23, 9, sky); }
  if (motif === 'sun') { circ(c, x + w * 0.72, y + h * 0.28, 11, '#ffb03a'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, x + w * 0.72 + Math.cos(a) * 14, y + h * 0.28 + Math.sin(a) * 14, x + w * 0.72 + Math.cos(a) * 19, y + h * 0.28 + Math.sin(a) * 19, '#ffb03a', 2.5); } }
  if (motif === 'train') { rr(c, x + 8, y + h * 0.62, w - 16, 13, 4, '#243447'); for (let i = 0; i < 4; i++) rr(c, x + 13 + i * (w - 24) / 4, y + h * 0.65, 9, 7, 2, '#ffe9a8'); circ(c, x + 16, y + h * 0.62 + 16, 5, '#111'); circ(c, x + w - 16, y + h * 0.62 + 16, 5, '#111'); }
  c.restore();
  rr(c, x, y, w, h, 4, null, '#8a6a35');
}
export function clockFace(c, x, y, r, hourAngle, minAngle, face = '#fdf6df') {
  circ(c, x, y, r + 4, '#6b4a26'); circ(c, x, y, r, face, '#3a2a18', 2);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(c, x + Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5), x + Math.cos(a) * (r - 1.5), y + Math.sin(a) * (r - 1.5), '#3a2a18', i % 3 ? 1.4 : 2.6);
  }
  line(c, x, y, x + Math.cos(hourAngle) * r * 0.52, y + Math.sin(hourAngle) * r * 0.52, '#222', 3.4);
  line(c, x, y, x + Math.cos(minAngle) * r * 0.78, y + Math.sin(minAngle) * r * 0.78, '#222', 2.2);
  circ(c, x, y, 3.2, '#b23a48');
}
export function hat(c, x, y, s, col, feather = true) {
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, 26 * s, 7 * s, 0, 0, Math.PI * 2); c.fill();
  rr(c, x - 15 * s, y - 20 * s, 30 * s, 21 * s, 7 * s, col, 'rgba(0,0,0,.3)');
  c.fillStyle = '#f3d27a'; c.fillRect(x - 15 * s, y - 7 * s, 30 * s, 5 * s);
  if (feather) { c.save(); c.translate(x + 14 * s, y - 16 * s); c.rotate(0.6); c.fillStyle = '#e4572e'; c.beginPath(); c.ellipse(0, -13 * s, 5 * s, 15 * s, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
}
export function chair(c, x, y, s, col, back = '#7a4a2a') {
  rr(c, x - 20 * s, y - 52 * s, 40 * s, 42 * s, 9 * s, back, 'rgba(0,0,0,.35)');
  rr(c, x - 15 * s, y - 47 * s, 30 * s, 32 * s, 7 * s, col);
  rr(c, x - 23 * s, y - 12 * s, 46 * s, 13 * s, 5 * s, col, 'rgba(0,0,0,.3)');
  line(c, x - 17 * s, y, x - 19 * s, y + 30 * s, '#4a2f1c', 4 * s);
  line(c, x + 17 * s, y, x + 19 * s, y + 30 * s, '#4a2f1c', 4 * s);
}
export function roundTable(c, x, y, w, cloth = '#fdf3da') {
  poly(c, [[x - w / 2, y], [x + w / 2, y], [x + w / 2 - 12, y + 52], [x - w / 2 + 12, y + 52]], cloth, 'rgba(120,90,40,.5)');
  c.fillStyle = '#c94f5e'; c.fillRect(x - w / 2 + 6, y + 40, w - 12, 6);
  c.beginPath(); c.ellipse(x, y, w / 2, 15, 0, 0, Math.PI * 2);
  c.fillStyle = '#fff8e8'; c.fill(); c.strokeStyle = '#cbb27f'; c.lineWidth = 2; c.stroke();
}
export function plateFood(c, x, y, s, food) {
  c.beginPath(); c.ellipse(x, y, 24 * s, 9 * s, 0, 0, Math.PI * 2);
  c.fillStyle = '#ffffff'; c.fill(); c.strokeStyle = '#b9c4d6'; c.lineWidth = 2; c.stroke();
  c.beginPath(); c.ellipse(x, y - 1, 16 * s, 6 * s, 0, 0, Math.PI * 2); c.fillStyle = food; c.fill();
  circ(c, x - 7 * s, y - 4 * s, 4 * s, '#7ac74f'); circ(c, x + 8 * s, y - 4 * s, 4 * s, '#e4572e');
}
export function windowNight(c, x, y, w, h, seed = 5, moon = true) {
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#16264d'); g.addColorStop(0.7, '#2b4a7a'); g.addColorStop(1, '#7fa6c9');
  rr(c, x, y, w, h, 14, g, '#5a3d22');
  c.save(); c.beginPath(); c.roundRect(x + 4, y + 4, w - 8, h - 8, 11); c.clip();
  const rnd = seeded(seed);
  for (let i = 0; i < 26; i++) star(c, x + 8 + rnd() * (w - 16), y + 8 + rnd() * (h * 0.55), 2 + rnd() * 2.4, 'rgba(255,246,200,.95)');
  if (moon) { circ(c, x + w - 26, y + 26, 13, '#ffedb5'); circ(c, x + w - 19, y + 21, 11, '#1d3260'); }
  poly(c, [[x, y + h], [x + w * 0.3, y + h * 0.68], [x + w * 0.55, y + h * 0.84], [x + w * 0.8, y + h * 0.64], [x + w, y + h * 0.8], [x + w, y + h]], '#eaf3ff');
  for (let i = 0; i < 7; i++) { const tx = x + 12 + rnd() * (w - 24), ty = y + h * (0.72 + rnd() * 0.18); poly(c, [[tx, ty - 20], [tx - 8, ty], [tx + 8, ty]], '#1e4d3a'); }
  c.restore();
  line(c, x + w / 2, y + 3, x + w / 2, y + h - 3, '#5a3d22', 5);
  rr(c, x, y, w, h, 14, null, '#3d2a16');
}
export function curtain(c, x, y, w, h, col) {
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? col : shade(col, -28);
    c.beginPath();
    c.moveTo(x + (w / 5) * i, y);
    c.quadraticCurveTo(x + (w / 5) * (i + 0.5), y + h * 0.5, x + (w / 5) * i + 4, y + h);
    c.lineTo(x + (w / 5) * (i + 1), y + h);
    c.quadraticCurveTo(x + (w / 5) * (i + 0.5), y + h * 0.5, x + (w / 5) * (i + 1), y);
    c.fill();
  }
  c.fillStyle = '#f3d27a'; c.fillRect(x, y + h - 7, w, 5);
}
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}
export function person(c, x, y, s, coat, skin = '#f2c79b', hair = '#3a2a20', scarf = null) {
  poly(c, [[x - 17 * s, y], [x - 12 * s, y - 46 * s], [x + 12 * s, y - 46 * s], [x + 17 * s, y]], coat, 'rgba(0,0,0,.3)');
  circ(c, x, y - 58 * s, 13 * s, skin, 'rgba(0,0,0,.25)', 1.5);
  c.beginPath(); c.arc(x, y - 62 * s, 13 * s, Math.PI, Math.PI * 2); c.fillStyle = hair; c.fill();
  circ(c, x - 4.5 * s, y - 58 * s, 1.7 * s, '#222'); circ(c, x + 4.5 * s, y - 58 * s, 1.7 * s, '#222');
  c.beginPath(); c.arc(x, y - 52 * s, 5 * s, 0.2, Math.PI - 0.2); c.strokeStyle = '#8a4a3a'; c.lineWidth = 1.8 * s; c.stroke();
  if (scarf) { rr(c, x - 13 * s, y - 48 * s, 26 * s, 9 * s, 4 * s, scarf); rr(c, x + 5 * s, y - 40 * s, 9 * s, 24 * s, 3 * s, scarf); }
  circ(c, x, y - 30 * s, 3 * s, '#f3d27a'); circ(c, x, y - 17 * s, 3 * s, '#f3d27a');
}
export function crate(c, x, y, w, h, col = '#a9743f', label = null) {
  rr(c, x, y, w, h, 3, col, 'rgba(60,35,15,.7)');
  line(c, x, y, x + w, y + h, 'rgba(60,35,15,.45)', 3);
  line(c, x + w, y, x, y + h, 'rgba(60,35,15,.45)', 3);
  rr(c, x, y, w, h, 3, null, 'rgba(60,35,15,.8)');
  if (label) { rr(c, x + w / 2 - 17, y + h / 2 - 10, 34, 20, 2, '#f6ead0', '#8a6a35'); text(c, label, x + w / 2, y + h / 2 + 1, 12, '#5a3d22'); }
}
export function parcel(c, x, y, w, h, col, tag = '#f6ead0') {
  rr(c, x, y, w, h, 4, col, 'rgba(0,0,0,.35)');
  line(c, x + w / 2, y, x + w / 2, y + h, 'rgba(90,60,30,.8)', 3);
  line(c, x, y + h / 2, x + w, y + h / 2, 'rgba(90,60,30,.8)', 3);
  rr(c, x + w - 24, y + 5, 18, 13, 2, tag, '#8a6a35');
  line(c, x + w - 21, y + 10, x + w - 9, y + 10, '#8a6a35', 1.6);
  line(c, x + w - 21, y + 14.5, x + w - 12, y + 14.5, '#8a6a35', 1.6);
}
export function gauge(c, x, y, r, angle, label, col = '#fdf6df') {
  circ(c, x, y, r + 5, '#8a6a35'); circ(c, x, y, r, col, '#3a2a18', 2);
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.75 + i * Math.PI * 1.5 / 10;
    line(c, x + Math.cos(a) * (r - 6), y + Math.sin(a) * (r - 6), x + Math.cos(a) * (r - 2), y + Math.sin(a) * (r - 2), i > 7 ? '#c0392b' : '#333', 2);
  }
  line(c, x, y, x + Math.cos(angle) * (r - 7), y + Math.sin(angle) * (r - 7), '#c0392b', 3.2);
  circ(c, x, y, 4, '#333');
  text(c, label, x, y + r * 0.52, 10, '#5a3d22');
}
export function valveWheel(c, x, y, r, col) {
  circ(c, x, y, r, null, col, 5);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; line(c, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r, col, 4); }
  circ(c, x, y, 6, '#5a3d22');
}
export function snowman(c, x, y, s, scarfCol = '#c94f5e', nose = true) {
  circ(c, x, y, 26 * s, '#ffffff', '#b9cfe6', 2);
  circ(c, x, y - 34 * s, 18 * s, '#ffffff', '#b9cfe6', 2);
  circ(c, x - 6 * s, y - 38 * s, 2.4 * s, '#222'); circ(c, x + 6 * s, y - 38 * s, 2.4 * s, '#222');
  if (nose) poly(c, [[x, y - 34 * s], [x + 20 * s, y - 31 * s], [x, y - 29 * s]], '#e4572e');
  rr(c, x - 17 * s, y - 22 * s, 34 * s, 9 * s, 4 * s, scarfCol);
  rr(c, x + 7 * s, y - 15 * s, 10 * s, 24 * s, 3 * s, scarfCol);
  line(c, x - 22 * s, y - 8 * s, x - 44 * s, y - 26 * s, '#6b4a26', 3.4 * s);
  line(c, x + 22 * s, y - 8 * s, x + 42 * s, y - 30 * s, '#6b4a26', 3.4 * s);
  circ(c, x, y - 2 * s, 3 * s, '#333'); circ(c, x, y + 10 * s, 3 * s, '#333');
}
export function pineTree(c, x, y, s, col = '#1e5d43') {
  rr(c, x - 4 * s, y - 12 * s, 8 * s, 14 * s, 2, '#5a3d22');
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, ty = y - 10 * s - i * 24 * s;
    poly(c, [[x, ty - 34 * s], [x - w / 2, ty], [x + w / 2, ty]], i % 2 ? shade(col, 18) : col);
    poly(c, [[x, ty - 34 * s], [x - w / 4, ty - 16 * s], [x + w / 4, ty - 16 * s]], 'rgba(255,255,255,.85)');
  }
}
export function ticketStub(c, x, y, w, col, label) {
  rr(c, x, y, w, 26, 4, col, 'rgba(0,0,0,.35)');
  for (let i = 4; i < 26; i += 6) circ(c, x + w * 0.72, y + i, 2, 'rgba(255,255,255,.85)');
  text(c, label, x + w * 0.36, y + 14, 12, '#3a2a18');
  star(c, x + w * 0.86, y + 13, 6, '#b23a48');
}
export function teapot(c, x, y, s, col) {
  c.beginPath(); c.ellipse(x, y, 22 * s, 16 * s, 0, 0, Math.PI * 2);
  c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 2; c.stroke();
  poly(c, [[x - 20 * s, y - 4 * s], [x - 34 * s, y - 14 * s], [x - 18 * s, y + 6 * s]], col);
  c.beginPath(); c.arc(x + 24 * s, y - 2 * s, 10 * s, -1.2, 1.2); c.strokeStyle = col; c.lineWidth = 4.4 * s; c.stroke();
  circ(c, x, y - 17 * s, 5 * s, '#f3d27a', 'rgba(0,0,0,.3)', 1.5);
  circ(c, x - 7 * s, y + 2 * s, 3.4 * s, 'rgba(255,255,255,.85)');
  circ(c, x + 7 * s, y + 5 * s, 3.4 * s, 'rgba(255,255,255,.85)');
}
