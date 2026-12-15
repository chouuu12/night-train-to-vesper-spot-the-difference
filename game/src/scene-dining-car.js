// Plate II — the dining car: three laid tables under snowy windows.
import * as P from './paint-primitives.js';

export const diningCar = {
  id: 'dining', numeral: 'II', name: 'Dining Car', minutes: 3,
  blurb: 'Soup, silver, and a menu board that keeps rewriting itself.',
  differences: [
    { x: 300, y: 78, r: 36, label: 'the chandelier candle' },
    { x: 116, y: 92, r: 34, label: 'the left window moon' },
    { x: 508, y: 150, r: 34, label: 'the right window pine' },
    { x: 150, y: 330, r: 34, label: 'the teapot colour' },
    { x: 300, y: 308, r: 34, label: 'the middle bottle label' },
    { x: 498, y: 322, r: 34, label: 'a missing cup' },
    { x: 300, y: 172, r: 36, label: 'the menu board special' },
    { x: 96, y: 438, r: 34, label: 'the waiter’s scarf' },
    { x: 512, y: 438, r: 34, label: 'the plant leaves' },
    { x: 300, y: 448, r: 34, label: 'the rug medallion' },
  ],
  paint(c, v) {
    P.wallpaper(c, 600, 500, '#173f3a', 'rgba(243,210,122,.16)', 23);
    c.fillStyle = '#0f2c29'; c.fillRect(0, 0, 600, 40);
    P.text(c, '· DINING CAR · SUPPER AT NINE ·', 300, 21, 16, '#f3d27a');
    P.windowNight(c, 34, 58, 116, 150, 51, v === 0);
    P.windowNight(c, 450, 58, 116, 150, 52, true);
    if (v === 0) P.pineTree(c, 508, 196, 0.9);
    P.curtain(c, 30, 54, 28, 158, '#c94f5e'); P.curtain(c, 126, 54, 28, 158, '#c94f5e');
    P.curtain(c, 446, 54, 28, 158, '#e0a32e'); P.curtain(c, 542, 54, 28, 158, '#e0a32e');
    // menu board, hung below the chandelier so both stay readable
    P.rr(c, 196, 112, 208, 104, 8, '#22332b', '#c8a24a');
    P.text(c, '— MENU —', 300, 130, 18, '#f3d27a');
    const dishes = ['Leek soup', v === 0 ? 'Plum dumplings' : 'Pear dumplings', 'Smoked trout', 'Honey cake'];
    dishes.forEach((d, i) => {
      P.text(c, d, 216, 154 + i * 17, 14.5, '#fdf3da', 'left', '400');
      P.text(c, ['4', '6', '9', '5'][i], 384, 154 + i * 17, 14.5, '#f3d27a');
      P.line(c, 344, 158 + i * 17, 370, 158 + i * 17, 'rgba(253,243,218,.5)', 1.5);
    });
    // string lights + framed prints fill the wall between windows and tables
    for (let i = 0; i < 13; i++) {
      const lx = 36 + i * 44, ly = 232 + Math.sin(i * 1.15) * 9;
      P.circ(c, lx, ly, 4.6, ['#ffd76e', '#e4578e', '#7fd8ff', '#a8d8b9'][i % 4]);
      if (i < 12) P.line(c, lx, ly, lx + 44, 232 + Math.sin((i + 1) * 1.15) * 9, 'rgba(243,210,122,.55)', 1.6);
    }
    P.poster(c, 168, 246, 46, 58, '#7a2e4d', '#c94f5e', 'train');
    P.poster(c, 386, 246, 46, 58, '#22355e', '#31578f', 'moon');
    P.lampShade(c, 300, 252, 0.72, '#e0a32e');
    // chandelier
    P.line(c, 300, 40, 300, 66, '#c8a24a', 4);
    P.circ(c, 300, 82, 15, '#c8a24a', '#7a5a1e', 2);
    [-52, -26, 0, 26, 52].forEach((dx, i) => {
      const cy = 96 - Math.abs(dx) * 0.28;
      P.line(c, 300, 84, 300 + dx, cy + 12, '#c8a24a', 3.4);
      P.rr(c, 300 + dx - 4, cy - 16, 8, 18, 3, '#fdf6df');
      const lit = !(v === 1 && i === 2);
      if (lit) { P.glow(c, 300 + dx, cy - 22, 24, 'rgba(255,196,86,.6)'); P.circ(c, 300 + dx, cy - 21, 4.6, '#ffcf6e'); }
      else P.line(c, 300 + dx, cy - 16, 300 + dx + 3, cy - 26, '#888', 2);
    });
    // three tables with settings
    const tables = [150, 300, 452];
    tables.forEach((tx, i) => {
      P.chair(c, tx - 62, 356, 0.92, ['#c94f5e', '#31578f', '#2e7d6b'][i]);
      P.chair(c, tx + 62, 356, 0.92, ['#e0a32e', '#7a4a9e', '#c94f5e'][i]);
      P.roundTable(c, tx, 336, 132);
      P.plateFood(c, tx - 34, 330, 0.95, ['#e8a13a', '#c94f5e', '#7ac74f'][i]);
      P.plateFood(c, tx + 36, 334, 0.95, ['#7ac74f', '#e8a13a', '#c94f5e'][i]);
      P.cup(c, tx - 52, 316, 0.8, '#7fb3d9');
      if (!(v === 1 && i === 2)) P.cup(c, tx + 54, 318, 0.8, '#e8b4c8');
      P.bottle(c, tx + (i === 1 ? 0 : -8), 330, 0.92, ['#2e7d6b', '#7a2e4d', '#31578f'][i],
        i === 1 && v === 1 ? '#a8d8b9' : '#f6ead0');
      P.plant(c, tx + 14, 306, 0.55, '#c8a24a', 5, '#e4578e');
      for (let k = 0; k < 4; k++) P.circ(c, tx - 44 + k * 28, 352, 3, '#d9e2ee');
    });
    P.teapot(c, 150, 318, 1.0, v === 0 ? '#31578f' : '#c94f5e');
    // waiter, side plant, shelf of glasses
    P.person(c, 96, 478, 1.12, '#243447', '#c98a5e', '#111', v === 0 ? '#c94f5e' : '#2e7d6b');
    P.rr(c, 66, 402, 60, 8, 3, '#c8d4e2');
    P.cup(c, 82, 392, 0.75, '#ffffff', false); P.bottle(c, 112, 400, 0.8, '#7a2e4d');
    P.plant(c, 512, 428, 1.25, '#31578f', v === 0 ? 9 : 5);
    P.rr(c, 428, 238, 140, 8, 3, '#6b4a26');
    for (let i = 0; i < 6; i++) { P.cup(c, 446 + i * 22, 226, 0.62, ['#7fb3d9', '#e8b4c8', '#a8d8b9'][i % 3], false); }
    P.bookRow(c, 40, 262, 7, ['#c94f5e', '#e0a32e', '#31578f', '#2e7d6b'], 61);
    P.rr(c, 30, 262, 118, 8, 3, '#6b4a26');
    // rug
    c.fillStyle = '#6d2438'; c.fillRect(120, 424, 360, 62);
    P.rr(c, 128, 430, 344, 50, 4, null, '#f3d27a');
    P.poly(c, [[300, 432], [330, 455], [300, 478], [270, 455]], v === 0 ? '#f3d27a' : '#57b96e');
    P.circ(c, 300, 455, 9, '#6d2438');
    for (let i = 0; i < 6; i++) { P.poly(c, [[160 + i * 56, 444], [170 + i * 56, 455], [160 + i * 56, 466], [150 + i * 56, 455]], 'rgba(243,210,122,.75)'); }
    P.floorBoards(c, 486, 600, 14, ['#4a3220', '#543a24']);
  },
};
