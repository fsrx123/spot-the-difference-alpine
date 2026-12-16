// Paints one panel of Emberpine Lodge: a cosy alpine cabin interior.
// `changed` is the set of difference ids that differ in this panel; the
// left panel passes an empty set, the right panel passes the round's ids.

import { PANEL_W, PANEL_H } from './rounds.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function blob(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function star(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function pine(ctx, x, baseY, h, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x - 2, baseY - h * 0.12, 4, h * 0.12);
  for (let i = 0; i < 3; i++) {
    const w = h * (0.42 - i * 0.09);
    const y = baseY - h * 0.1 - i * h * 0.26;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x, y - h * 0.38);
    ctx.closePath();
    ctx.fill();
  }
}

function drawRoom(ctx, round) {
  // Log wall.
  ctx.fillStyle = round.wall;
  ctx.fillRect(0, 0, PANEL_W, 306);
  for (let y = 18; y < 306; y += 30) {
    ctx.fillStyle = round.wallDark;
    ctx.fillRect(0, y, PANEL_W, 4);
    ctx.fillStyle = 'rgba(255,214,160,0.13)';
    ctx.fillRect(0, y + 4, PANEL_W, 3);
  }
  // Log ends down the corners.
  for (let y = 8; y < 300; y += 30) {
    blob(ctx, 10, y + 12, 9, 11, round.wallDark);
    blob(ctx, 550, y + 12, 9, 11, round.wallDark);
    blob(ctx, 10, y + 12, 4.5, 5.5, round.wall);
    blob(ctx, 550, y + 12, 4.5, 5.5, round.wall);
  }
  // Floor planks.
  ctx.fillStyle = round.floor;
  ctx.fillRect(0, 306, PANEL_W, PANEL_H - 306);
  ctx.strokeStyle = 'rgba(60,32,14,0.55)';
  ctx.lineWidth = 2;
  for (let x = -60; x < PANEL_W + 60; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 306);
    ctx.lineTo(x - 26, PANEL_H);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(40,20,8,0.35)';
  ctx.fillRect(0, 302, PANEL_W, 6);
  // Warm light wash.
  const glow = ctx.createRadialGradient(420, 250, 30, 420, 250, 340);
  glow.addColorStop(0, round.glow);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

function drawWindow(ctx, round, changed) {
  const x = 42, y = 42, w = 152, h = 176;
  // Frame and arch.
  ctx.fillStyle = '#4e2d18';
  rr(ctx, x - 8, y - 8, w + 16, h + 16, 14); ctx.fill();
  ctx.save();
  rr(ctx, x, y, w, h, 9); ctx.clip();
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, round.sky[0]);
  sky.addColorStop(0.55, round.sky[1]);
  sky.addColorStop(1, round.sky[2]);
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Stars.
  ctx.fillStyle = 'rgba(255,244,214,0.9)';
  const stars = [[62, 62], [92, 52], [120, 70], [70, 92], [176, 58], [104, 84], [158, 96]];
  for (const [sx, sy] of stars) { ctx.beginPath(); ctx.arc(sx, sy, 1.7, 0, Math.PI * 2); ctx.fill(); }
  // Moon: crescent normally, full when changed.
  if (changed.has('moon')) {
    blob(ctx, 148, 84, 19, 19, '#f7e7bd');
    blob(ctx, 141, 78, 4, 4, '#e3cd96');
    blob(ctx, 155, 92, 3, 3, '#e3cd96');
  } else {
    blob(ctx, 148, 84, 18, 18, '#f7e7bd');
    blob(ctx, 159, 77, 15, 15, round.sky[0]);
  }
  // Mountains with snow caps.
  ctx.fillStyle = '#3d4a6e';
  ctx.beginPath();
  ctx.moveTo(x, 168); ctx.lineTo(96, 104); ctx.lineTo(140, 150); ctx.lineTo(168, 118); ctx.lineTo(x + w, 168);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#eef3fb';
  ctx.beginPath();
  ctx.moveTo(84, 120); ctx.lineTo(96, 104); ctx.lineTo(109, 121); ctx.lineTo(100, 117); ctx.lineTo(93, 124);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(158, 130); ctx.lineTo(168, 118); ctx.lineTo(178, 131); ctx.lineTo(170, 127);
  ctx.closePath(); ctx.fill();
  // Snowfield and pines.
  ctx.fillStyle = '#dfe9f7';
  ctx.fillRect(x, 166, w, h - 124);
  pine(ctx, 58, 196, 52, '#22453a');
  pine(ctx, 182, 200, 62, '#1c3b31');
  pine(ctx, 164, 192, 40, '#2a5546');
  if (changed.has('snowman')) {
    blob(ctx, 82, 196, 15, 13, '#ffffff');
    blob(ctx, 82, 176, 10.5, 10, '#ffffff');
    blob(ctx, 78.5, 173, 1.7, 1.7, '#26303c');
    blob(ctx, 85.5, 173, 1.7, 1.7, '#26303c');
    ctx.fillStyle = '#e07830';
    ctx.beginPath(); ctx.moveTo(82, 176); ctx.lineTo(94, 179); ctx.lineTo(82, 181); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6b4226'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(70, 190); ctx.lineTo(56, 178); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(94, 190); ctx.lineTo(106, 180); ctx.stroke();
    ctx.fillStyle = '#c94f30'; ctx.fillRect(72, 183, 20, 5);
  }
  ctx.restore();
  // Mullions and sill.
  ctx.fillStyle = '#4e2d18';
  ctx.fillRect(x + w / 2 - 3, y, 6, h);
  ctx.fillRect(x, y + h / 2 - 3, w, 6);
  ctx.fillStyle = '#68401f';
  rr(ctx, x - 14, y + h + 6, w + 28, 12, 5); ctx.fill();
  // Windowsill plant; blooms when changed.
  ctx.fillStyle = '#b5563a';
  ctx.beginPath();
  ctx.moveTo(162, 224); ctx.lineTo(192, 224); ctx.lineTo(187, 204); ctx.lineTo(167, 204);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2e6b4a'; ctx.lineWidth = 3;
  for (const [lx, ly] of [[168, 188], [177, 180], [187, 189]]) {
    ctx.beginPath(); ctx.moveTo(177, 206); ctx.quadraticCurveTo(lx, 196, lx, ly); ctx.stroke();
    blob(ctx, lx, ly, 7, 5, '#3d8a5c');
  }
  if (changed.has('plant')) {
    for (const [fx, fy] of [[166, 184], [179, 174], [190, 185]]) {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        blob(ctx, fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 4.4, 4.4, '#e86a92');
      }
      blob(ctx, fx, fy, 3.2, 3.2, '#ffd166');
    }
  }
}

function drawGarland(ctx, changed) {
  const colour = changed.has('garland') ? '#e9a13b' : '#c94f30';
  ctx.strokeStyle = '#2e5d4b';
  ctx.lineWidth = 4;
  for (const [x0, x1] of [[16, 200], [200, 384], [384, 544]]) {
    ctx.beginPath();
    ctx.moveTo(x0, 16);
    ctx.quadraticCurveTo((x0 + x1) / 2, 52, x1, 16);
    ctx.stroke();
    for (let i = 1; i <= 4; i++) {
      const t = i / 5;
      const gx = x0 + (x1 - x0) * t;
      const gy = 16 + 36 * 2 * t * (1 - t) + 6;
      star(ctx, gx, gy, 8, i % 2 ? colour : '#f2c14e');
    }
  }
}

function drawShelf(ctx, changed) {
  const x = 216, y = 84;
  // Owl perched on top when changed.
  if (changed.has('owl')) {
    blob(ctx, 258, 54, 17, 20, '#8a6a45');
    blob(ctx, 258, 60, 11, 13, '#d9c39a');
    blob(ctx, 251, 46, 6.5, 6.5, '#fff6e0');
    blob(ctx, 265, 46, 6.5, 6.5, '#fff6e0');
    blob(ctx, 251, 46, 3, 3, '#26303c');
    blob(ctx, 265, 46, 3, 3, '#26303c');
    ctx.fillStyle = '#e07830';
    ctx.beginPath(); ctx.moveTo(254, 52); ctx.lineTo(262, 52); ctx.lineTo(258, 57); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6b4e2e';
    ctx.beginPath(); ctx.moveTo(243, 38); ctx.lineTo(249, 30); ctx.lineTo(252, 40); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(273, 38); ctx.lineTo(267, 30); ctx.lineTo(264, 40); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#4e2d18';
  rr(ctx, x, y, 84, 158, 6); ctx.fill();
  ctx.fillStyle = '#5f3820';
  rr(ctx, x + 6, y + 6, 72, 146, 4); ctx.fill();
  const spines = ['#a63d40', '#2e6b8a', '#e0a458', '#4a7a52', '#7a4a7e', '#c96f3a', '#3a6ea6'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const sy = y + 12 + shelf * 50;
    let bx = x + 11;
    for (let b = 0; b < 6; b++) {
      const bw = 9 + ((b * 7 + shelf * 3) % 4);
      let colour = spines[(b + shelf * 2) % spines.length];
      if (changed.has('book') && shelf === 1 && b === 2) colour = '#e8e3d5';
      ctx.fillStyle = colour;
      rr(ctx, bx, sy + (b % 3), bw, 36 - (b % 3), 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,240,210,0.75)';
      ctx.fillRect(bx + 2, sy + 6 + (b % 3), bw - 4, 2.4);
      bx += bw + 2.5;
    }
    ctx.fillStyle = '#4e2d18';
    ctx.fillRect(x + 6, sy + 38, 72, 6);
  }
  // Little painting below the shelf; motif swaps when changed.
  ctx.fillStyle = '#8a5a33';
  rr(ctx, 208, 170, 60, 52, 4); ctx.fill();
  ctx.fillStyle = '#bcd3e8';
  rr(ctx, 213, 175, 50, 42, 3); ctx.fill();
  if (changed.has('picture')) {
    pine(ctx, 238, 214, 36, '#2e5d4b');
    blob(ctx, 252, 184, 6, 6, '#f2b879');
  } else {
    ctx.fillStyle = '#5a6e96';
    ctx.beginPath(); ctx.moveTo(216, 214); ctx.lineTo(238, 184); ctx.lineTo(260, 214); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(231, 194); ctx.lineTo(238, 184); ctx.lineTo(245, 194); ctx.lineTo(238, 190); ctx.closePath(); ctx.fill();
  }
}

function drawLantern(ctx, changed) {
  ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(318, 0); ctx.lineTo(318, 44); ctx.stroke();
  const lit = !changed.has('lantern');
  if (lit) {
    const halo = ctx.createRadialGradient(318, 74, 4, 318, 74, 62);
    halo.addColorStop(0, 'rgba(255,196,96,0.55)');
    halo.addColorStop(1, 'rgba(255,196,96,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(250, 6, 136, 136);
  }
  ctx.fillStyle = '#33302e';
  ctx.beginPath(); ctx.moveTo(300, 52); ctx.lineTo(336, 52); ctx.lineTo(328, 42); ctx.lineTo(308, 42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? '#ffd98a' : '#8d99a6';
  rr(ctx, 304, 52, 28, 42, 6); ctx.fill();
  ctx.strokeStyle = '#33302e'; ctx.lineWidth = 3;
  rr(ctx, 304, 52, 28, 42, 6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(318, 52); ctx.lineTo(318, 94); ctx.stroke();
  if (lit) blob(ctx, 318, 76, 6, 10, '#ff9a3c');
  ctx.fillStyle = '#33302e';
  ctx.fillRect(302, 94, 32, 6);
}

function drawFireplace(ctx, changed, t) {
  const x = 336, y = 148, w = 168, h = 188;
  // Stone body.
  ctx.fillStyle = '#7d7468';
  rr(ctx, x, y, w, h, 10); ctx.fill();
  const stones = ['#8d8478', '#6f665b', '#978b7a', '#7d7468'];
  let seed = 7;
  for (let row = 0; row < 7; row++) {
    let sx = x + 6 + (row % 2) * 16;
    while (sx < x + w - 26) {
      seed = (seed * 37 + 11) % 97;
      const sw = 30 + (seed % 22);
      ctx.fillStyle = stones[seed % stones.length];
      rr(ctx, sx, y + 8 + row * 26, Math.min(sw, x + w - 6 - sx), 20, 8); ctx.fill();
      sx += sw + 5;
    }
  }
  // Firebox.
  ctx.fillStyle = '#241410';
  rr(ctx, x + 34, y + 74, 100, 104, 40); ctx.fill();
  // Logs and flames.
  ctx.fillStyle = '#5a3a20';
  rr(ctx, x + 52, y + 152, 66, 13, 6); ctx.fill();
  rr(ctx, x + 60, y + 140, 52, 12, 6); ctx.fill();
  const flick = Math.sin(t * 9) * 3;
  const flame = (cx, base, fh, fw, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(cx - fw, base);
    ctx.quadraticCurveTo(cx - fw, base - fh * 0.55, cx + flick, base - fh);
    ctx.quadraticCurveTo(cx + fw, base - fh * 0.55, cx + fw, base);
    ctx.closePath(); ctx.fill();
  };
  flame(x + 84, y + 156, 62, 26, '#e05a26');
  flame(x + 84, y + 156, 44, 17, '#f28c38');
  flame(x + 84, y + 156, 26, 10, '#ffd166');
  blob(ctx, x + 66, y + 158, 4, 3, '#ffb35c');
  blob(ctx, x + 104, y + 160, 3.4, 2.6, '#ffb35c');
  // Hearth.
  ctx.fillStyle = '#5d554b';
  rr(ctx, x - 8, y + h - 8, w + 16, 14, 5); ctx.fill();
  // Mantel beam.
  ctx.fillStyle = '#4e2d18';
  rr(ctx, x - 12, y - 16, w + 24, 18, 5); ctx.fill();
  ctx.fillStyle = 'rgba(255,214,160,0.25)';
  ctx.fillRect(x - 12, y - 16, w + 24, 4);
  // Candles: three, or two when changed.
  const candleXs = changed.has('candles') ? [352, 386] : [352, 369, 386];
  for (const cx of candleXs) {
    ctx.fillStyle = '#f3e5c8';
    rr(ctx, cx - 5, y - 44, 10, 28, 3); ctx.fill();
    blob(ctx, cx, y - 50, 4, 7, '#ffb35c');
    blob(ctx, cx, y - 48, 2, 4, '#ffe9b8');
  }
  // Clock: hands move when changed.
  blob(ctx, 426, y - 36, 21, 21, '#8a5a33');
  blob(ctx, 426, y - 36, 16.5, 16.5, '#f7ead2');
  ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  const [ha, ma] = changed.has('clock') ? [9.5, 6] : [7, 12];
  const hand = (val, len) => {
    const a = (val / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(426, y - 36);
    ctx.lineTo(426 + Math.cos(a) * len, y - 36 + Math.sin(a) * len);
    ctx.stroke();
  };
  hand(ha, 9); hand(ma, 13);
  blob(ctx, 426, y - 36, 2.4, 2.4, '#c94f30');
  // Tiny pine sprig vase on the mantel.
  ctx.fillStyle = '#2e6b8a';
  rr(ctx, 466, y - 38, 16, 22, 5); ctx.fill();
  pine(ctx, 474, y - 34, 34, '#2e5d4b');
  // Stockings: one always, a second appears when changed.
  const stocking = (sx, colour) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(sx, y + 4); ctx.lineTo(sx + 17, y + 4); ctx.lineTo(sx + 17, y + 30);
    ctx.quadraticCurveTo(sx + 30, y + 38, sx + 24, y + 48);
    ctx.quadraticCurveTo(sx + 16, y + 56, sx + 6, y + 48);
    ctx.lineTo(sx, y + 40);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f7ead2';
    ctx.fillRect(sx, y + 2, 17, 7);
  };
  stocking(356, '#a63d40');
  if (changed.has('stocking')) stocking(466, '#2e6b4a');
  // Wood pile beside the fireplace; one extra log when changed.
  const logs = [[306, 332], [330, 332], [318, 316]];
  if (changed.has('firewood')) logs.push([318, 300]);
  for (const [lx, ly] of logs) {
    blob(ctx, lx, ly, 15, 12, '#8a5a33');
    blob(ctx, lx, ly, 10, 8, '#c99a63');
    blob(ctx, lx, ly, 4.5, 3.6, '#a67c4a');
  }
}

function drawFurniture(ctx, changed) {
  // Rug with medallion.
  blob(ctx, 282, 386, 148, 30, '#8e3b34');
  blob(ctx, 282, 386, 128, 24, '#a6493f');
  blob(ctx, 282, 386, 96, 17, '#8e3b34');
  ctx.fillStyle = changed.has('rug') ? '#2e6b8a' : '#e9a13b';
  ctx.beginPath();
  ctx.moveTo(282, 372); ctx.lineTo(312, 386); ctx.lineTo(282, 400); ctx.lineTo(252, 386);
  ctx.closePath(); ctx.fill();
  blob(ctx, 282, 386, 9, 5, '#f7ead2');
  // Armchair.
  ctx.fillStyle = '#5d7a52';
  rr(ctx, 58, 252, 104, 96, 22); ctx.fill();
  ctx.fillStyle = '#4c6743';
  rr(ctx, 70, 264, 80, 62, 16); ctx.fill();
  ctx.fillStyle = '#67855c';
  rr(ctx, 48, 296, 34, 62, 15); ctx.fill();
  rr(ctx, 138, 296, 34, 62, 15); ctx.fill();
  ctx.fillStyle = '#75936a';
  rr(ctx, 78, 316, 64, 34, 12); ctx.fill();
  // Cushion.
  ctx.save();
  ctx.translate(110, 298); ctx.rotate(-0.16);
  ctx.fillStyle = '#d98a5a';
  rr(ctx, -24, -20, 48, 40, 10); ctx.fill();
  ctx.fillStyle = '#b5563a';
  rr(ctx, -24, -4, 48, 7, 3); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#4e2d18';
  ctx.fillRect(66, 352, 10, 18);
  ctx.fillRect(144, 352, 10, 18);
  // Side table with teapot and mug.
  ctx.fillStyle = '#4e2d18';
  rr(ctx, 176, 306, 76, 10, 4); ctx.fill();
  ctx.fillRect(184, 316, 8, 44);
  ctx.fillRect(236, 316, 8, 44);
  // Teapot; steam curls vanish when changed.
  blob(ctx, 196, 292, 17, 14, '#3a6ea6');
  ctx.fillStyle = '#3a6ea6';
  ctx.beginPath(); ctx.moveTo(180, 288); ctx.lineTo(166, 278); ctx.lineTo(180, 298); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2c557f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(214, 292, 9, -1.1, 1.1); ctx.stroke();
  blob(ctx, 196, 278, 5, 4, '#2c557f');
  if (!changed.has('teapot')) {
    ctx.strokeStyle = 'rgba(247,234,210,0.85)'; ctx.lineWidth = 2.6;
    for (const sx of [188, 198]) {
      ctx.beginPath();
      ctx.moveTo(sx, 270);
      ctx.bezierCurveTo(sx - 5, 260, sx + 5, 254, sx, 244);
      ctx.stroke();
    }
  }
  // Mug; colour swaps when changed.
  ctx.fillStyle = changed.has('mug') ? '#2e8a7a' : '#c94f30';
  rr(ctx, 224, 288, 20, 18, 4); ctx.fill();
  ctx.strokeStyle = changed.has('mug') ? '#2e8a7a' : '#c94f30'; ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.arc(247, 297, 6.5, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = '#f7ead2';
  ctx.fillRect(224, 288, 20, 4);
  // Sleeping cat on the rug; coat swaps when changed.
  const coat = changed.has('cat') ? '#8d99a6' : '#e08a3c';
  const coatDark = changed.has('cat') ? '#6e7a87' : '#c46f28';
  blob(ctx, 282, 368, 44, 20, coat);
  blob(ctx, 246, 360, 17, 15, coat);
  ctx.fillStyle = coat;
  ctx.beginPath(); ctx.moveTo(234, 350); ctx.lineTo(238, 336); ctx.lineTo(246, 348); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(250, 347); ctx.lineTo(258, 335); ctx.lineTo(260, 350); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = coatDark; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const sx of [272, 290, 306]) {
    ctx.beginPath(); ctx.moveTo(sx, 352); ctx.quadraticCurveTo(sx + 4, 366, sx, 380); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(322, 374); ctx.quadraticCurveTo(344, 372, 340, 354); ctx.stroke();
  ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(238, 361); ctx.quadraticCurveTo(242, 364, 246, 361); ctx.stroke();
  blob(ctx, 233, 366, 2.6, 2, '#c96f7a');
  // Skis leaning by the wall; repainted when changed.
  const skiColour = changed.has('skis') ? '#2e6b8a' : '#c94f30';
  ctx.strokeStyle = skiColour; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(516, 342); ctx.lineTo(532, 196); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(532, 342); ctx.lineTo(546, 200); ctx.stroke();
  ctx.strokeStyle = '#f7ead2'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(523, 282); ctx.lineTo(537, 284); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(524, 300); ctx.lineTo(538, 302); ctx.stroke();
  // Mittens on a peg line; one goes missing when changed.
  ctx.strokeStyle = '#2b1a12'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(492, 104); ctx.lineTo(540, 104); ctx.stroke();
  const mitten = (mx, colour) => {
    ctx.fillStyle = colour;
    rr(ctx, mx, 110, 17, 26, 8); ctx.fill();
    blob(ctx, mx + 18, 126, 6, 8, colour);
    ctx.fillStyle = '#f7ead2';
    ctx.fillRect(mx, 108, 17, 6);
  };
  mitten(496, '#a63d40');
  if (!changed.has('mittens')) mitten(520, '#2e6b8a');
}

export function drawScene(ctx, round, changed, t = 0) {
  drawRoom(ctx, round);
  drawWindow(ctx, round, changed);
  drawGarland(ctx, changed);
  drawShelf(ctx, changed);
  drawLantern(ctx, changed);
  drawFireplace(ctx, changed, t);
  drawFurniture(ctx, changed);
  // Soft vignette for a storybook finish.
  const v = ctx.createRadialGradient(280, 210, 240, 280, 210, 430);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(20,8,4,0.28)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
