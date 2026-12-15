// Plate VI — the engine cab at dawn: gauges, levers, furnace glow.
import * as P from './paint-primitives.js';

export const engineCab = {
  id: 'cab', numeral: 'VI', name: 'Engine Cab at Dawn', minutes: 4,
  blurb: 'Pressure, coal and first light. Mind the red needle.',
  differences: [
    { x: 118, y: 128, r: 36, label: 'the steam gauge needle' },
    { x: 238, y: 128, r: 34, label: 'the speed gauge needle' },
    { x: 452, y: 168, r: 38, label: 'the dawn window sun' },
    { x: 140, y: 286, r: 36, label: 'the red valve wheel' },
    { x: 300, y: 300, r: 38, label: 'the furnace door' },
    { x: 478, y: 282, r: 34, label: 'the brass lever knob' },
    { x: 104, y: 430, r: 36, label: 'the coal pile shovel' },
    { x: 300, y: 438, r: 34, label: 'the driver’s mug' },
    { x: 496, y: 430, r: 36, label: 'the route map pin' },
    { x: 356, y: 178, r: 32, label: 'the hanging key ring' },
  ],
  paint(c, v) {
    P.wallpaper(c, 600, 500, '#33302e', 'rgba(243,210,122,.08)', 59, 48);
    for (let x = 0; x < 600; x += 100) { c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x, 0, 6, 500); }
    c.fillStyle = '#211f1e'; c.fillRect(0, 0, 600, 38);
    P.text(c, '· ENGINE CAB · DAWN SHIFT ·', 300, 20, 16, '#f3d27a');
    P.rivets(c, 18, 462, 564, 'rgba(220,200,160,.55)');
    // pipes across the top
    P.rr(c, 0, 46, 600, 16, 8, '#8a5a34', '#4a2f1c');
    P.rr(c, 0, 68, 600, 10, 5, '#6b4a26', '#3a2412');
    for (let i = 0; i < 8; i++) P.rr(c, 36 + i * 76, 44, 12, 36, 4, '#5a4020');
    // gauge panel
    P.rr(c, 36, 88, 268, 104, 12, '#243447', '#c8a24a');
    P.gauge(c, 118, 132, 38, v === 0 ? -0.4 : 0.85, 'STEAM');
    P.gauge(c, 238, 132, 38, v === 0 ? 0.55 : -1.15, 'SPEED');
    P.circ(c, 178, 104, 7, '#57b96e', '#c8a24a', 2);
    P.circ(c, 178, 168, 7, '#e4572e', '#c8a24a', 2);
    P.text(c, 'VESPER LINE', 170, 184, 11, '#f3d27a');
    // dawn window
    const g = c.createLinearGradient(0, 84, 0, 220);
    g.addColorStop(0, '#2b3a6e'); g.addColorStop(0.55, '#c95e7a'); g.addColorStop(1, '#ffb03a');
    P.rr(c, 372, 84, 192, 140, 18, g, '#5a4020');
    c.save(); c.beginPath(); c.roundRect(378, 90, 180, 128, 14); c.clip();
    const sunY = v === 0 ? 196 : 150;
    P.glow(c, 452, sunY, 66, 'rgba(255,176,58,.75)');
    P.circ(c, 452, sunY, 24, '#ffd76e');
    P.poly(c, [[372, 224], [420, 178], [470, 206], [520, 172], [564, 200], [564, 224]], '#3a2c4d');
    P.poly(c, [[372, 224], [440, 196], [510, 214], [564, 198], [564, 224]], '#eaf3ff');
    for (let i = 0; i < 6; i++) P.pineTree(c, 396 + i * 30, 216, 0.62, '#22331f');
    const rnd = P.seeded(127);
    for (let i = 0; i < 16; i++) P.star(c, 384 + rnd() * 168, 94 + rnd() * 46, 2.2, 'rgba(255,246,200,.9)');
    // birds
    [[404, 118], [428, 106], [520, 112]].forEach((b) => {
      c.beginPath(); c.arc(b[0] - 6, b[1], 6, Math.PI * 1.15, Math.PI * 1.85); c.strokeStyle = '#2b2138'; c.lineWidth = 2.2; c.stroke();
      c.beginPath(); c.arc(b[0] + 6, b[1], 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    });
    c.restore();
    P.line(c, 468, 88, 468, 220, '#5a4020', 6);
    P.rr(c, 372, 84, 192, 140, 18, null, '#3a2a16');
    // hanging keys
    P.line(c, 356, 78, 356, 158, '#c8a24a', 3);
    P.circ(c, 356, 172, 15, null, '#c8a24a', 4);
    const keys = v === 0 ? 3 : 2;
    for (let i = 0; i < keys; i++) {
      const kx = 340 + i * 16;
      P.line(c, kx, 182, kx, 208, '#d9b45c', 4);
      P.circ(c, kx, 182, 5, null, '#d9b45c', 3);
      P.line(c, kx, 200, kx + 8, 200, '#d9b45c', 3.4);
      P.line(c, kx, 208, kx + 7, 208, '#d9b45c', 3.4);
    }
    // valve wheels + furnace
    P.rr(c, 52, 226, 176, 150, 12, '#3d3a36', '#17150f');
    P.valveWheel(c, 140, 286, 40, v === 0 ? '#c0392b' : '#2e7d6b');
    P.valveWheel(c, 84, 348, 24, '#31578f');
    P.valveWheel(c, 196, 348, 24, '#e0a32e');
    P.gauge(c, 140, 238, 17, 0.2, '');
    P.rr(c, 240, 226, 140, 150, 14, '#2b2320', '#17150f');
    P.glow(c, 300, 300, 74, 'rgba(255,120,40,.55)');
    P.rr(c, 262, 252, 76, 96, 34, '#171210', '#8a5a34');
    if (v === 0) {
      for (let i = 0; i < 5; i++) {
        const fx = 278 + i * 12;
        P.poly(c, [[fx - 8, 338], [fx, 282 + (i % 2) * 16], [fx + 8, 338]], i % 2 ? '#ffb03a' : '#e4572e');
      }
      P.circ(c, 300, 332, 13, '#ffd76e');
    } else {
      P.rr(c, 262, 252, 76, 96, 34, '#3d3a36', '#8a5a34');
      P.circ(c, 300, 300, 17, null, '#c8a24a', 5);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; P.line(c, 300 - Math.cos(a) * 17, 300 - Math.sin(a) * 17, 300 + Math.cos(a) * 17, 300 + Math.sin(a) * 17, '#c8a24a', 4); }
      P.text(c, 'SHUT', 300, 332, 12, '#f3d27a');
    }
    P.rr(c, 252, 362, 96, 10, 4, '#5a4020');
    // levers
    P.rr(c, 404, 330, 160, 46, 10, '#243447', '#c8a24a');
    [[436, '#c94f5e', -0.5], [472, v === 0 ? '#f3d27a' : '#57b96e', 0.15], [508, '#7fb3d9', 0.6], [540, '#e0a32e', -0.2]].forEach((lv) => {
      const topX = lv[0] + Math.sin(lv[2]) * 62, topY = 336 - Math.cos(lv[2]) * 62;
      P.line(c, lv[0], 340, topX, topY, '#c8ccd4', 6);
      P.circ(c, topX, topY, 12, lv[1], 'rgba(0,0,0,.4)', 2);
      P.circ(c, lv[0], 344, 7, '#8a6a35');
    });
    P.text(c, 'THROTTLE · BRAKE · WHISTLE', 484, 362, 11, '#f3d27a');
    // coal pile + shovel
    for (let i = 0; i < 22; i++) {
      const a = P.seeded(131 + i)();
      const cx = 52 + (i % 8) * 15 + a * 8, cy = 452 - Math.floor(i / 8) * 17 - a * 6;
      P.poly(c, [[cx - 12, cy + 9], [cx, cy - 11], [cx + 13, cy + 8]], i % 3 ? '#22252c' : '#3a3f4a');
      P.circ(c, cx - 3, cy - 2, 2.4, 'rgba(255,255,255,.5)');
    }
    if (v === 0) {
      P.line(c, 104, 452, 146, 386, '#8a5a34', 6);
      P.poly(c, [[88, 446], [112, 430], [124, 456], [98, 468]], '#8a8f9a', '#4a4f5a');
      P.rr(c, 138, 374, 22, 12, 5, null, '#8a5a34');
    }
    // driver + mug + map
    P.person(c, 238, 478, 1.08, '#31578f', '#c98a5e', '#222', '#c94f5e');
    P.hat(c, 238, 410, 0.92, '#243447', false);
    P.rr(c, 272, 452, 64, 10, 4, '#6b4a26');
    P.cup(c, 300, 438, 1.05, v === 0 ? '#c94f5e' : '#2e7d6b');
    P.rr(c, 424, 392, 144, 88, 6, '#f2e4c4', '#8a6a35');
    const stops = [[440, 458], [468, 434], [496, 446], [528, 414], [550, 404]];
    for (let i = 0; i < stops.length - 1; i++) P.line(c, stops[i][0], stops[i][1], stops[i + 1][0], stops[i + 1][1], '#31578f', 3);
    stops.forEach((s, i) => P.circ(c, s[0], s[1], 5, '#fdf3da', '#31578f', 2.4));
    P.circ(c, v === 0 ? 496 : 528, v === 0 ? 446 : 414, 8, '#c0392b', '#fff', 2.4);
    P.text(c, 'VESPER LINE', 496, 404, 12, '#5a3d22');
    P.bookRow(c, 344, 478, 5, ['#c94f5e', '#31578f', '#e0a32e', '#2e7d6b', '#7a4a9e'], 139);
    P.lampShade(c, 330, 96, 0.72, '#e0a32e');
    P.floorBoards(c, 480, 600, 20, ['#2c2824', '#35302a']);
  },
};
