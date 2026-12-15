// Plate IV — the observation deck: rear windows, telescope, star map.
import * as P from './paint-primitives.js';

export const observationDeck = {
  id: 'observation', numeral: 'IV', name: 'Observation Deck', minutes: 4,
  blurb: 'The whole night behind the train, framed in brass and glass.',
  differences: [
    { x: 300, y: 96, r: 38, label: 'the moon over the tracks' },
    { x: 108, y: 130, r: 34, label: 'a constellation star' },
    { x: 492, y: 128, r: 34, label: 'the signal light' },
    { x: 150, y: 320, r: 36, label: 'the telescope tube' },
    { x: 452, y: 316, r: 34, label: 'the star map route' },
    { x: 308, y: 308, r: 34, label: 'the drinks tray bottle' },
    { x: 96, y: 440, r: 34, label: 'the left armchair cushion' },
    { x: 504, y: 440, r: 34, label: 'the right armchair book' },
    { x: 300, y: 452, r: 34, label: 'the rug compass rose' },
    { x: 392, y: 294, r: 32, label: 'the hanging sign arrow' },
  ],
  paint(c, v) {
    P.wallpaper(c, 600, 500, '#2b2440', 'rgba(243,210,122,.14)', 43);
    c.fillStyle = '#1d1830'; c.fillRect(0, 0, 600, 38);
    P.text(c, '· OBSERVATION DECK · LAST CAR ·', 300, 20, 16, '#f3d27a');
    // great rear window
    const g = c.createLinearGradient(0, 48, 0, 262);
    g.addColorStop(0, '#101c3d'); g.addColorStop(0.65, '#274a7d'); g.addColorStop(1, '#8fb4d6');
    P.rr(c, 56, 48, 488, 214, 26, g, '#8a6a35');
    c.save(); c.beginPath(); c.roundRect(62, 54, 476, 202, 22); c.clip();
    const rnd = P.seeded(83);
    for (let i = 0; i < 70; i++) P.star(c, 70 + rnd() * 460, 60 + rnd() * 130, 1.6 + rnd() * 2.6, 'rgba(255,246,200,.95)');
    // constellation, one star differs
    const con = [[86, 150], [108, 130], [132, 142], [152, 116], [178, 128]];
    for (let i = 0; i < con.length - 1; i++) P.line(c, con[i][0], con[i][1], con[i + 1][0], con[i + 1][1], 'rgba(168,216,255,.65)', 1.8);
    con.forEach((p, i) => P.star(c, p[0], p[1], i === 1 && v === 1 ? 4 : 8, i === 1 && v === 1 ? '#8fb4d6' : '#fff3c8'));
    if (v === 0) { P.circ(c, 300, 96, 30, '#ffedb5'); P.circ(c, 314, 86, 25, '#16264d'); }
    else { P.circ(c, 300, 96, 30, '#ffedb5'); P.circ(c, 300, 96, 30, null, 'rgba(200,160,80,.6)', 2); P.circ(c, 288, 88, 6, '#e8d29a'); P.circ(c, 310, 106, 4.4, '#e8d29a'); }
    // snowy valley + tracks converging
    P.poly(c, [[56, 262], [56, 206], [170, 182], [300, 214], [430, 184], [544, 208], [544, 262]], '#dfeaf8');
    P.poly(c, [[252, 262], [294, 216], [306, 216], [348, 262]], '#9db8d4');
    P.line(c, 268, 262, 297, 216, '#5a6a7d', 4); P.line(c, 332, 262, 303, 216, '#5a6a7d', 4);
    for (let i = 0; i < 5; i++) P.line(c, 272 + i * 2, 252 - i * 8, 328 - i * 2, 252 - i * 8, '#6b4a26', 3.4);
    for (let i = 0; i < 9; i++) P.pineTree(c, 84 + i * 26 + (i % 3) * 8, 232 - (i % 2) * 16, 0.72);
    for (let i = 0; i < 8; i++) P.pineTree(c, 392 + i * 20, 228 - (i % 3) * 12, 0.66);
    // signal light
    P.line(c, 492, 196, 492, 140, '#2b2f38', 5);
    P.rr(c, 480, 104, 24, 44, 6, '#22252c', '#8a6a35');
    P.circ(c, 492, 116, 7, v === 0 ? '#e4572e' : '#57b96e');
    P.circ(c, 492, 136, 7, v === 0 ? '#3a3f4a' : '#e4572e');
    c.restore();
    [176, 300, 424].forEach((mx) => P.line(c, mx, 52, mx, 258, '#8a6a35', 7));
    P.rr(c, 56, 48, 488, 214, 26, null, '#5a4020');
    // hanging sign
    P.line(c, 392, 262, 392, 278, '#8a6a35', 3);
    P.rr(c, 338, 278, 108, 30, 6, '#173f3a', '#c8a24a');
    P.text(c, v === 0 ? 'VESPER →' : '← VESPER', 392, 294, 15, '#f3d27a');
    // telescope
    P.line(c, 150, 348, 118, 416, '#5a3d22', 6); P.line(c, 150, 348, 184, 416, '#5a3d22', 6); P.line(c, 150, 348, 150, 420, '#5a3d22', 6);
    c.save(); c.translate(150, 322); c.rotate(-0.62);
    P.rr(c, -58, -13, 116, 26, 12, v === 0 ? '#c8a24a' : '#31578f', '#5a4020');
    P.rr(c, 38, -16, 26, 32, 6, '#8a6a35', '#5a4020');
    P.circ(c, 64, 0, 12, '#a8d8ff', '#5a4020', 3);
    P.rr(c, -70, -7, 16, 14, 5, '#3a2a18');
    c.restore();
    // star map on an easel
    P.line(c, 452, 366, 420, 424, '#5a3d22', 5); P.line(c, 452, 366, 486, 424, '#5a3d22', 5);
    P.rr(c, 398, 272, 108, 96, 6, '#f2e4c4', '#8a6a35');
    const route = [[412, 344], [436, 322], [452, 334], [478, 300], [492, 288]];
    const shown = v === 0 ? route : route.slice(0, 3);
    for (let i = 0; i < shown.length - 1; i++) P.line(c, shown[i][0], shown[i][1], shown[i + 1][0], shown[i + 1][1], '#b23a48', 2.6);
    route.forEach((p) => P.star(c, p[0], p[1], 6, '#31578f'));
    P.circ(c, 492, 288, 9, null, '#b23a48', 2.6);
    P.text(c, 'ROUTE', 452, 286, 12, '#5a3d22');
    // drinks tray between armchairs
    P.rr(c, 252, 336, 96, 10, 4, '#c8a24a', '#7a5a1e');
    P.line(c, 268, 346, 260, 398, '#5a3d22', 5); P.line(c, 332, 346, 340, 398, '#5a3d22', 5);
    P.bottle(c, 282, 336, 0.95, '#2e7d6b');
    if (v === 0) P.bottle(c, 316, 336, 0.95, '#7a2e4d');
    P.cup(c, 262, 326, 0.72, '#e8b4c8', false); P.cup(c, 338, 326, 0.72, '#7fb3d9', false);
    // armchairs with cushions and a book
    const armchair = (ax, col, cushion) => {
      P.rr(c, ax - 52, 386, 104, 74, 16, col, 'rgba(0,0,0,.4)');
      P.rr(c, ax - 40, 396, 80, 42, 12, P.shade(col, 26));
      P.rr(c, ax - 58, 420, 22, 44, 10, P.shade(col, -18));
      P.rr(c, ax + 36, 420, 22, 44, 10, P.shade(col, -18));
      P.rr(c, ax - 30, 428, 60, 26, 9, cushion, 'rgba(0,0,0,.3)');
      P.star(c, ax, 441, 8, '#f3d27a');
    };
    armchair(96, '#7a3b4f', v === 0 ? '#e0a32e' : '#2e7d6b');
    armchair(504, '#31578f', '#c94f5e');
    if (v === 0) { P.rr(c, 478, 420, 44, 30, 4, '#b23a48', '#5e1f28'); P.rr(c, 484, 426, 32, 18, 2, '#fdf3da'); P.text(c, 'STARS', 500, 436, 10, '#7a2e3a'); }
    P.plant(c, 208, 424, 1.0, '#c94f5e', 8);
    P.plant(c, 392, 424, 1.0, '#2e7d6b', 8);
    P.lampShade(c, 40, 300, 0.85, '#e0a32e'); P.lampShade(c, 560, 300, 0.85, '#c94f5e');
    // rug with compass rose
    c.fillStyle = '#33254d'; c.fillRect(168, 420, 264, 64);
    P.rr(c, 176, 426, 248, 52, 4, null, '#c8a24a');
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, long = i % 2 === 0;
      P.poly(c, [[300, 452], [300 + Math.cos(a - 0.16) * 12, 452 + Math.sin(a - 0.16) * 9],
        [300 + Math.cos(a) * (long ? 30 : 19), 452 + Math.sin(a) * (long ? 22 : 14)],
        [300 + Math.cos(a + 0.16) * 12, 452 + Math.sin(a + 0.16) * 9]],
        v === 1 && i === 0 ? '#57b96e' : '#f3d27a');
    }
    P.circ(c, 300, 452, 7, v === 0 ? '#fdf3da' : '#57b96e');
    P.text(c, 'N', 300, 430, 13, v === 0 ? '#f3d27a' : '#57b96e');
    P.floorBoards(c, 486, 600, 14, ['#3a2c20', '#443526']);
  },
};
