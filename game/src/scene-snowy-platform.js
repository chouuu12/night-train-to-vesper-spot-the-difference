// Plate V — the snowy station platform at Vesper, train waiting.
import * as P from './paint-primitives.js';

export const snowyPlatform = {
  id: 'platform', numeral: 'V', name: 'Snowy Station Platform', minutes: 4,
  blurb: 'Ten minutes at Vesper. The snow is editing the scene.',
  differences: [
    { x: 300, y: 66, r: 38, label: 'the station sign' },
    { x: 96, y: 126, r: 34, label: 'the clock tower time' },
    { x: 500, y: 104, r: 34, label: 'the platform lamp' },
    { x: 180, y: 252, r: 36, label: 'a lit train window' },
    { x: 420, y: 218, r: 36, label: 'the carriage number' },
    { x: 110, y: 402, r: 36, label: 'the snowman’s scarf' },
    { x: 300, y: 388, r: 36, label: 'the luggage trolley cases' },
    { x: 486, y: 352, r: 36, label: 'the bench passenger’s hat' },
    { x: 210, y: 462, r: 34, label: 'footprints in the snow' },
    { x: 528, y: 420, r: 34, label: 'the little pine’s star' },
  ],
  paint(c, v) {
    const g = c.createLinearGradient(0, 0, 0, 340);
    g.addColorStop(0, '#141f42'); g.addColorStop(0.6, '#2b4a7a'); g.addColorStop(1, '#7fa6c9');
    c.fillStyle = g; c.fillRect(0, 0, 600, 500);
    const rnd = P.seeded(97);
    for (let i = 0; i < 60; i++) P.star(c, rnd() * 600, rnd() * 150, 1.8 + rnd() * 2.2, 'rgba(255,246,200,.9)');
    P.circ(c, 552, 52, 22, '#ffedb5'); P.circ(c, 563, 44, 18, '#1a2a52');
    for (let i = 0; i < 7; i++) P.pineTree(c, 24 + i * 18, 196 - (i % 3) * 14, 1.15, '#173f30');
    for (let i = 0; i < 5; i++) P.pineTree(c, 512 + i * 20, 190 - (i % 2) * 16, 1.05, '#173f30');
    // clock tower
    P.rr(c, 66, 96, 60, 150, 6, '#4a3a5e', '#2b2138');
    P.poly(c, [[58, 100], [96, 52], [134, 100]], '#2b2138');
    P.circ(c, 96, 50, 6, '#f3d27a');
    P.clockFace(c, 96, 132, 24, v === 0 ? 2.4 : -0.6, v === 0 ? -Math.PI / 2 : Math.PI / 2);
    P.rr(c, 84, 182, 24, 40, 10, '#ffe9a8', '#2b2138');
    P.rr(c, 80, 232, 32, 14, 3, '#f6ead0'); P.text(c, '9:04', 96, 240, 11, '#4a2c10');
    // station sign
    P.line(c, 300, 30, 300, 44, '#8a6a35', 5);
    P.rr(c, 196, 44, 208, 44, 8, v === 0 ? '#173f3a' : '#7a2e3a', '#f3d27a');
    P.text(c, '✦ VESPER ✦', 300, 67, 30, '#fdf3da');
    // platform lamp
    P.line(c, 500, 250, 500, 122, '#22252c', 6);
    P.lampShade(c, 500, 104, 1.15, v === 0 ? '#e0a32e' : '#2e7d6b');
    P.line(c, 92, 330, 92, 252, '#22252c', 5);
    P.lampShade(c, 92, 238, 0.95, '#c94f5e');
    // the train
    P.rr(c, 128, 196, 392, 118, 18, '#274a5e', '#12242f');
    P.rr(c, 128, 196, 392, 26, 13, '#315f78');
    c.fillStyle = '#f3d27a'; c.fillRect(128, 292, 392, 8);
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(324, 198, 196, 12, 0, Math.PI, Math.PI * 2); c.fill();
    for (let i = 0; i < 6; i++) {
      const wx = 150 + i * 62;
      const lit = !(v === 1 && i === 0);
      P.rr(c, wx, 232, 44, 42, 8, lit ? '#ffe9a8' : '#1d3260', '#12242f');
      if (lit) {
        P.circ(c, wx + 15, 252, 7, '#8a5a3a'); P.rr(c, wx + 7, 258, 16, 14, 5, ['#c94f5e', '#31578f', '#2e7d6b'][i % 3]);
        P.curtain(c, wx + 30, 232, 14, 42, '#c94f5e');
      }
    }
    P.text(c, v === 0 ? 'CAR 4' : 'CAR 9', 420, 216, 17, '#f3d27a');
    P.text(c, 'NIGHT MAIL', 210, 216, 14, '#cfe0ee');
    [180, 268, 380, 468].forEach((wx) => { P.circ(c, wx, 326, 17, '#22252c', '#8a8f9a', 3); P.circ(c, wx, 326, 6, '#c8a24a'); });
    // platform + snow ground
    c.fillStyle = '#5a6472'; c.fillRect(0, 342, 600, 26);
    c.fillStyle = '#eef4fc'; c.fillRect(0, 368, 600, 132);
    for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(24 + i * 44, 380 + (i % 3) * 34, 30, 9, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(190,212,240,.55)'; c.fill(); }
    // snowman, trolley, bench
    P.snowman(c, 110, 428, 1.05, v === 0 ? '#c94f5e' : '#2e7d6b');
    P.hat(c, 110, 372, 0.8, '#243447', false);
    P.line(c, 238, 448, 366, 448, '#5a3d22', 7);
    P.circ(c, 256, 462, 13, '#22252c', '#8a8f9a', 3); P.circ(c, 348, 462, 13, '#22252c', '#8a8f9a', 3);
    P.line(c, 366, 448, 392, 402, '#5a3d22', 6);
    P.suitcase(c, 244, 398, 88, 50, '#b23a48', '#5e1f28');
    P.suitcase(c, 262, v === 0 ? 356 : 366, 72, 44, '#31578f', '#1c3357', v === 0);
    P.parcel(c, 336, 404, 52, 42, '#d9b98a');
    P.rr(c, 424, 414, 128, 14, 5, '#7a4a2a', '#3a2412');
    P.rr(c, 424, 382, 128, 12, 5, '#8a5a34', '#3a2412');
    P.line(c, 436, 428, 432, 458, '#4a2f1c', 6); P.line(c, 540, 428, 544, 458, '#4a2f1c', 6);
    P.person(c, 486, 414, 1.02, '#7a3b4f', '#f2c79b', '#5a3418', '#e0a32e');
    P.hat(c, 486, 348, 0.95, '#e0a32e', v === 0);
    P.cup(c, 528, 404, 0.8, '#c94f5e');
    P.bookRow(c, 432, 414, 4, ['#31578f', '#c94f5e', '#2e7d6b', '#e0a32e'], 101);
    // footprints + decorated pine
    const prints = v === 0 ? 6 : 3;
    for (let i = 0; i < prints; i++) {
      c.save(); c.translate(168 + i * 17, 466 - (i % 2) * 12); c.rotate(0.5);
      c.beginPath(); c.ellipse(0, 0, 9, 4.6, 0, 0, Math.PI * 2); c.fillStyle = 'rgba(140,170,210,.8)'; c.fill(); c.restore();
    }
    P.pineTree(c, 528, 486, 1.25, '#1e5d43');
    const baubles = ['#c94f5e', '#f3d27a', '#7fb3d9', '#e4578e', '#a8d8b9'];
    baubles.forEach((col, i) => P.circ(c, 508 + (i * 37) % 44, 428 + i * 12, 4.4, col));
    if (v === 0) P.star(c, 528, 414, 10, '#f3d27a');
    // signpost, crates and foreground rails
    P.line(c, 196, 442, 196, 356, '#5a3d22', 6);
    P.rr(c, 158, 352, 84, 24, 5, '#173f3a', '#f3d27a'); P.text(c, 'TRAINS →', 200, 365, 13, '#fdf3da');
    P.rr(c, 166, 382, 68, 22, 5, '#7a2e3a', '#f3d27a'); P.text(c, '← TEA', 200, 394, 13, '#fdf3da');
    P.crate(c, 24, 300, 56, 42, '#a9743f', 'TEA');
    P.parcel(c, 520, 306, 56, 38, '#d9b98a');
    P.line(c, 0, 492, 600, 492, '#8a8f9a', 4); P.line(c, 0, 482, 600, 482, '#6a707c', 3);
    for (let i = 0; i < 12; i++) P.line(c, 18 + i * 52, 478, 10 + i * 52, 496, '#5a4632', 7);
    // falling snow, identical in both panels
    const snow = P.seeded(113);
    for (let i = 0; i < 90; i++) P.circ(c, snow() * 600, snow() * 500, 1.6 + snow() * 2.4, 'rgba(255,255,255,.88)');
  },
};
