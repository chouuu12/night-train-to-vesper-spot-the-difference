// Plate I — the sleeping-car corridor: berth doors, brass lamps, luggage rack.
import * as P from './paint-primitives.js';

export const sleepingCar = {
  id: 'sleeping', numeral: 'I', name: 'Sleeping-Car Corridor', minutes: 3,
  blurb: 'Berth doors, brass lamps and a rack of somebody else’s luggage.',
  differences: [
    { x: 512, y: 74, r: 34, label: 'the corridor clock' },
    { x: 88, y: 120, r: 34, label: 'the travel poster' },
    { x: 300, y: 66, r: 32, label: 'the middle lamp shade' },
    { x: 82, y: 308, r: 34, label: 'the green suitcase stripe' },
    { x: 430, y: 210, r: 32, label: 'berth number seven' },
    { x: 212, y: 196, r: 34, label: 'the window curtain' },
    { x: 540, y: 330, r: 34, label: 'the corridor plant' },
    { x: 356, y: 392, r: 34, label: 'the fallen ticket' },
    { x: 96, y: 472, r: 34, label: 'a carpet diamond' },
    { x: 478, y: 438, r: 34, label: 'the hat on the bench' },
  ],
  paint(c, v) {
    P.wallpaper(c, 600, 500, '#4a2c4d', 'rgba(243,210,122,.20)', 11);
    c.fillStyle = '#38203d'; c.fillRect(0, 0, 600, 46);
    P.rivets(c, 18, 24, 564);
    P.text(c, '· VESPER SLEEPER ·', 300, 24, 17, '#f3d27a');
    // luggage rack with a row of cases
    c.fillStyle = '#6b4a26'; c.fillRect(24, 332, 300, 10);
    P.suitcase(c, 36, 288, 84, 46, '#2e7d6b', '#173f36', v === 0);
    P.suitcase(c, 132, 282, 92, 52, '#b23a48', '#5e1f28');
    P.suitcase(c, 236, 292, 76, 42, '#31578f', '#1c3357');
    P.hat(c, 478, 438, 1.05, '#31578f', v === 0);
    // three berth doors
    const doors = [330, 408, 486];
    doors.forEach((dx, i) => {
      P.rr(c, dx, 120, 66, 252, 8, i === 1 ? '#7a3b4f' : '#6d3350', '#2c1830');
      P.rr(c, dx + 9, 134, 48, 74, 6, '#8a4a63', '#2c1830');
      P.windowNight(c, dx + 13, 140, 40, 62, 20 + i, i !== 1);
      P.rr(c, dx + 9, 226, 48, 58, 6, '#5e2b44', '#2c1830');
      P.rr(c, dx + 9, 296, 48, 58, 6, '#5e2b44', '#2c1830');
      P.circ(c, dx + 56, 262, 5, '#f3d27a', '#8a6a35', 1.5);
      const num = i === 1 ? (v === 0 ? '7' : '9') : ['4', '7', '10'][i];
      P.circ(c, dx + 33, 210, 13, '#f3d27a', '#8a6a35', 2);
      P.text(c, num, dx + 33, 211, 17, '#4a2c10');
    });
    // big window with curtains, left of the doors
    P.windowNight(c, 196, 116, 112, 160, 31, true);
    P.curtain(c, 192, 112, 34, 168, v === 0 ? '#c94f5e' : '#2e7d6b');
    P.curtain(c, 278, 112, 34, 168, '#c94f5e');
    P.line(c, 188, 110, 316, 110, '#f3d27a', 5);
    // poster, clock, lamps
    P.poster(c, 44, 76, 88, 118, '#22355e', '#31578f', v === 0 ? 'moon' : 'sun');
    P.text(c, 'VESPER', 88, 182, 13, '#f3d27a');
    P.clockFace(c, 512, 74, 30, v === 0 ? -0.5 : 0.9, v === 0 ? -Math.PI / 2 : Math.PI / 3);
    P.lampShade(c, 180, 66, 0.95, '#2e7d6b');
    P.lampShade(c, 300, 66, 1.05, v === 0 ? '#c94f5e' : '#31578f');
    P.lampShade(c, 420, 66, 0.95, '#e08a2e');
    // bench, plant, books, ticket, slippers
    P.rr(c, 404, 452, 168, 18, 6, '#7a4a2a', '#3a2412');
    P.line(c, 420, 470, 416, 494, '#4a2f1c', 6); P.line(c, 556, 470, 560, 494, '#4a2f1c', 6);
    P.plant(c, 540, 352, 1.15, '#b23a48', v === 0 ? 8 : 4);
    P.rr(c, 512, 374, 56, 8, 3, '#6b4a26');
    P.bookRow(c, 44, 404, 9, ['#c94f5e', '#31578f', '#e0a32e', '#2e7d6b', '#7a4a9e'], 41);
    P.cup(c, 268, 392, 0.95, '#7fb3d9');
    P.ticketStub(c, 322, 380, 68, v === 0 ? '#f6d98a' : '#a8d8b9', 'Nº 12');
    P.person(c, 168, 470, 1.0, '#31578f', '#f2c79b', '#222', '#e0a32e');
    // carpet with diamonds
    c.fillStyle = '#5e2438'; c.fillRect(0, 470, 600, 30);
    for (let i = 0; i < 10; i++) {
      const dx = 34 + i * 60;
      const col = i === 1 && v === 1 ? '#57b96e' : '#f3d27a';
      P.poly(c, [[dx, 474], [dx + 13, 485], [dx, 496], [dx - 13, 485]], col);
    }
    P.rr(c, 96, 420, 52, 14, 7, '#e8b4c8'); P.rr(c, 104, 436, 52, 14, 7, '#d98fb0');
    for (let i = 0; i < 6; i++) P.star(c, 52 + i * 96, 58, 4, 'rgba(255,240,200,.8)');
    // coat rack with hats and scarves, radiator, framed prints
    P.line(c, 146, 214, 146, 292, '#5a3d22', 6);
    P.line(c, 146, 226, 118, 212, '#5a3d22', 4); P.line(c, 146, 226, 174, 212, '#5a3d22', 4);
    P.hat(c, 116, 208, 0.72, '#7a3b4f'); P.hat(c, 178, 208, 0.72, '#2e7d6b', false);
    P.rr(c, 136, 232, 11, 44, 5, '#e0a32e'); P.rr(c, 152, 232, 11, 38, 5, '#7fb3d9');
    for (let i = 0; i < 7; i++) P.rr(c, 336 + i * 15, 392, 10, 52, 5, '#8a8f9a', '#4a4f5a');
    P.line(c, 332, 400, 442, 400, '#c8ccd4', 4);
    P.poster(c, 44, 214, 40, 50, '#173f3a', '#2e7d6b', 'train');
    P.circ(c, 268, 322, 15, '#f3d27a', '#8a6a35', 2); P.text(c, '☾', 268, 323, 16, '#4a2c4d');
  },
};
