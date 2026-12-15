// Plate III — the luggage van: crates, parcels, trunks and hanging tags.
import * as P from './paint-primitives.js';

export const luggageVan = {
  id: 'luggage', numeral: 'III', name: 'Luggage Van', minutes: 3,
  blurb: 'Every trunk in Vesper, stacked by someone in a hurry.',
  differences: [
    { x: 110, y: 120, r: 36, label: 'the crate stencilled FRAGILE' },
    { x: 282, y: 92, r: 34, label: 'the hanging destination tag' },
    { x: 484, y: 132, r: 34, label: 'the round window' },
    { x: 118, y: 300, r: 36, label: 'the red trunk stripe' },
    { x: 308, y: 286, r: 34, label: 'the parcel string' },
    { x: 540, y: 312, r: 34, label: 'the bicycle wheel' },
    { x: 210, y: 420, r: 34, label: 'the sack of mail' },
    { x: 408, y: 392, r: 34, label: 'the cat on the crates' },
    { x: 96, y: 396, r: 34, label: 'the leaning umbrella' },
    { x: 556, y: 426, r: 34, label: 'the brass scale weight' },
  ],
  paint(c, v) {
    P.wallpaper(c, 600, 500, '#3d3428', 'rgba(243,210,122,.10)', 37, 44);
    for (let x = 0; x < 600; x += 75) { c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x, 0, 5, 500); }
    c.fillStyle = '#2c251b'; c.fillRect(0, 0, 600, 38);
    P.text(c, '· LUGGAGE VAN · MIND THE TRUNKS ·', 300, 20, 16, '#f3d27a');
    P.rivets(c, 18, 452, 564, 'rgba(200,180,140,.6)');
    // round window
    P.circ(c, 492, 116, 52, '#6b4a26'); P.circ(c, 492, 116, 45, '#1d3260');
    const rnd = P.seeded(71);
    for (let i = 0; i < 18; i++) P.star(c, 462 + rnd() * 60, 84 + rnd() * 44, 2.4, '#fff3c8');
    P.circ(c, 512, 96, 12, '#ffedb5'); P.circ(c, 519, 91, 10, '#1d3260');
    P.poly(c, [[452, 150], [486, 126], [516, 142], [534, 130], [534, 156], [452, 156]], '#eaf3ff');
    if (v === 0) P.pineTree(c, 476, 148, 0.62);
    P.line(c, 492, 71, 492, 161, '#6b4a26', 6); P.line(c, 447, 116, 537, 116, '#6b4a26', 6);
    // hanging tags on a rail
    P.line(c, 170, 52, 430, 52, '#8a6a35', 5);
    ['NORTH', v === 0 ? 'VESPER' : 'VESPRE', 'PIER 4', 'HOTEL'].forEach((t, i) => {
      const tx = 196 + i * 62;
      P.line(c, tx + 24, 52, tx + 24, 70, '#d9c9a8', 2);
      P.rr(c, tx, 70, 52, 30, 4, ['#f6d98a', '#a8d8b9', '#e8b4c8', '#a8c8e8'][i], '#8a6a35');
      P.circ(c, tx + 26, 77, 3.4, '#fff', '#8a6a35', 1.4);
      P.text(c, t, tx + 26, 90, 11.5, '#4a2c10');
    });
    // crate towers
    P.crate(c, 36, 84, 148, 86, '#a9743f', v === 0 ? 'FRAGILE' : 'FRAGIL');
    P.crate(c, 52, 176, 116, 72, '#8f5f33', 'TEA');
    P.crate(c, 36, 254, 150, 92, '#b23a48', null);
    c.fillStyle = v === 0 ? '#f3d27a' : '#7a2e3a'; c.fillRect(36, 292, 150, 12);
    P.rr(c, 92, 262, 40, 22, 3, '#d9b45c', '#7a5a1e'); P.circ(c, 112, 273, 6, '#5a3d22');
    P.crate(c, 404, 196, 132, 84, '#7a8a5a', 'BOOKS');
    P.crate(c, 424, 286, 112, 72, '#a9743f', 'GLASS');
    P.crate(c, 196, 150, 104, 76, '#31578f', 'MAPS');
    P.crate(c, 210, 232, 92, 64, '#c9862e', null);
    // parcels in the middle
    P.parcel(c, 262, 250, 92, 64, '#d9b98a');
    if (v === 0) { P.line(c, 262, 250, 354, 314, 'rgba(90,60,30,.85)', 3); P.line(c, 354, 250, 262, 314, 'rgba(90,60,30,.85)', 3); }
    P.parcel(c, 282, 318, 76, 52, '#b98a5e');
    P.parcel(c, 196, 330, 70, 48, '#c9a86a');
    P.suitcase(c, 96, 356, 96, 54, '#2e7d6b', '#173f36');
    P.suitcase(c, 430, 360, 88, 50, '#7a4a9e', '#452a5e');
    // bicycle leaning right
    const wheel = (wx) => {
      P.circ(c, wx, 318, 34, null, '#22252c', 5);
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; P.line(c, wx, 318, wx + Math.cos(a) * 32, 318 + Math.sin(a) * 32, 'rgba(220,228,240,.8)', 1.6); }
      P.circ(c, wx, 318, 5, '#c8a24a');
    };
    wheel(470); if (v === 0) wheel(548);
    P.line(c, 470, 318, 506, 262, '#c94f5e', 5); P.line(c, 506, 262, 548, 318, '#c94f5e', 5);
    P.line(c, 506, 262, 540, 258, '#c94f5e', 5); P.line(c, 540, 258, 548, 318, '#8a8f9a', 4);
    P.rr(c, 528, 246, 30, 8, 4, '#3a2a20'); P.rr(c, 488, 252, 26, 8, 4, '#5a3d22');
    P.circ(c, 506, 318, 11, null, '#c8a24a', 4);
    // mail sacks, cat, umbrella, scale
    const sack = (sx, sy, s, col, label) => {
      c.beginPath(); c.ellipse(sx, sy, 34 * s, 40 * s, 0, 0, Math.PI * 2);
      c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.stroke();
      P.rr(c, sx - 13 * s, sy - 48 * s, 26 * s, 14 * s, 5 * s, col, 'rgba(0,0,0,.35)');
      P.text(c, label, sx, sy + 2, 13 * s, '#4a3a22');
    };
    sack(210, 428, 1.0, v === 0 ? '#c9b489' : '#8a9a6a', 'MAIL');
    sack(282, 438, 0.82, '#b39a6e', 'POST');
    sack(140, 442, 0.78, '#cdbb96', 'PARCELS');
    // cat asleep on a crate
    P.crate(c, 344, 398, 104, 62, '#8f5f33', null);
    c.beginPath(); c.ellipse(392, 392, 34, 17, 0, 0, Math.PI * 2); c.fillStyle = '#e08a2e'; c.fill();
    P.circ(c, 420, 384, 14, '#e08a2e', 'rgba(0,0,0,.25)', 1.5);
    P.poly(c, [[410, 374], [414, 360], [420, 372]], '#e08a2e');
    P.poly(c, [[424, 372], [430, 360], [433, 374]], '#e08a2e');
    if (v === 0) { P.line(c, 412, 384, 419, 384, '#5a3418', 2); P.line(c, 424, 384, 431, 384, '#5a3418', 2); }
    else { P.circ(c, 415, 384, 2.6, '#222'); P.circ(c, 428, 384, 2.6, '#222'); }
    c.beginPath(); c.arc(362, 392, 16, 0.4, 2.4); c.strokeStyle = '#e08a2e'; c.lineWidth = 7; c.stroke();
    for (let i = 0; i < 4; i++) P.line(c, 374 + i * 12, 380, 374 + i * 12, 392, 'rgba(120,60,20,.7)', 3);
    // umbrella + scale
    P.line(c, 84, 470, 96, 384, '#5a3d22', 4);
    P.poly(c, [[58, 402], [96, 372], [132, 400], [112, 392], [96, 402], [78, 392]], v === 0 ? '#31578f' : '#c94f5e');
    P.line(c, 520, 462, 552, 462, '#8a6a35', 6);
    P.line(c, 536, 462, 536, 404, '#8a6a35', 5);
    P.line(c, 500, 410, 572, 410, '#8a6a35', 4);
    P.circ(c, 500, 428, 17, null, '#c8a24a', 3); P.circ(c, 572, 428, 17, null, '#c8a24a', 3);
    P.rr(c, 488, 418, 24, 16, 3, '#b23a48');
    if (v === 0) P.circ(c, 572, 420, 10, '#3a3f4a', '#c8a24a', 2);
    P.lampShade(c, 110, 52, 0.8, '#e08a2e');
    P.floorBoards(c, 466, 600, 34, ['#4a3a26', '#55432c', '#463622']);
  },
};
