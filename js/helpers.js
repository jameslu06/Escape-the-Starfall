/* helpers.js — shared drawing: sky, plaques, buttons, inventory, toast, room frame */

/* =====================================================================
   SHARED DRAWING HELPERS
   ===================================================================== */
function nightSky(brightness) {
  const b = brightness === undefined ? 0 : brightness;
  // vertical gradient
  for (let y = 0; y < H; y++) {
    const t = y / H;
    const c = lerpColor(color(6 + b * 40, 10 + b * 30, 30 + b * 20),
                        color(20 + b * 60, 26 + b * 50, 60 + b * 30), t);
    stroke(c); line(0, y, W, y);
  }
  noStroke();
  // stars
  for (const s of stars) {
    const a = 120 + 120 * sin(tSeed * 1.5 + s.tw);
    fill(230, 235, 255, a * (1 - b * 0.7));
    circle(s.x, s.y, s.r * 2);
  }
}

function moon(x, y, r) {
  noStroke();
  fill(255, 250, 235, 40); circle(x, y, r * 2.6);
  fill(245, 244, 230); circle(x, y, r * 2);
  fill(230, 232, 220); circle(x - r * 0.35, y - r * 0.2, r * 0.5);
  fill(232, 234, 222); circle(x + r * 0.3, y + r * 0.3, r * 0.35);
}

// A flickering candle flame at (x,y)
function candleFlame(x, y, seed, scl) {
  scl = scl || 1;
  const f = (noise(seed + tSeed * 2) - 0.5) * 4 * scl;
  push();
  translate(x + f, y);
  noStroke();
  fill(232, 147, 74, 90); ellipse(0, 0, 22 * scl, 40 * scl);      // glow
  fill(C.ember); ellipse(0, 2 * scl, 9 * scl, 20 * scl);          // flame
  fill(255, 236, 150); ellipse(0, 5 * scl, 4 * scl, 11 * scl);    // core
  pop();
}

// Parchment plaque with wrapped text
function plaque(x, y, w, h, title, body, bodySize) {
  push();
  // shadow + parchment
  noStroke(); fill(0, 0, 0, 60); rect(x + 4, y + 5, w, h, 6);
  fill(C.parch); rect(x, y, w, h, 6);
  // torn edge tint
  fill(0, 0, 0, 12); rect(x, y, w, 8);
  fill(C.ink);
  textAlign(CENTER, TOP);
  if (title) {
    textFont('Cinzel'); textSize(15);
    text(title, x + w / 2, y + 12);
  }
  textFont('EB Garamond'); textSize(bodySize || 15);
  textAlign(CENTER, TOP);
  const ty = title ? y + 40 : y + 14;
  text(body, x + 16, ty, w - 32, h - (ty - y) - 12);
  pop();
}

// A framed button; returns true when hovered
function button(label, x, y, w, h, opts) {
  opts = opts || {};
  const hov = inRect(x, y, w, h);
  push();
  stroke(opts.stroke || C.brass); strokeWeight(1.5);
  fill(hov ? color(60, 52, 30) : color(28, 24, 16, 220));
  rect(x, y, w, h, 4);
  noStroke();
  fill(hov ? C.brassLt : C.brass);
  textAlign(CENTER, CENTER); textFont('Cinzel'); textSize(opts.size || 15);
  text(label, x + w / 2, y + h / 2 + 1);
  pop();
  return hov;
}

// Back arrow button in top-left; returns hover
function backButton() {
  const hov = inRect(20, 18, 96, 34);
  push();
  stroke(C.brass); strokeWeight(1.5);
  fill(hov ? color(60, 52, 30) : color(20, 24, 40, 200));
  rect(20, 18, 96, 34, 4);
  noStroke(); fill(hov ? C.brassLt : C.brass);
  textAlign(CENTER, CENTER); textFont('Cinzel'); textSize(14);
  text('‹ Hall', 68, 36);
  pop();
  return hov;
}

// Inventory ribbon along the bottom showing collected shards
function inventoryBar() {
  push();
  const y = H - 46;
  noStroke(); fill(6, 8, 18, 230); rect(0, y, W, 46);
  stroke(C.brass); strokeWeight(1); line(0, y, W, y);
  noStroke();
  fill(C.parch2); textFont('Cinzel'); textSize(12); textAlign(LEFT, CENTER);
  text('STAR-SHARDS', 20, y + 23);
  const rooms = ['observatory', 'library', 'conservatory', 'clock'];
  let sx = 150;
  for (const r of rooms) {
    const got = game.shards[r];
    push(); translate(sx, y + 23);
    // small star
    drawStar(0, 0, got ? C.brassLt : color(60, 66, 90), got ? 11 : 9, got);
    noStroke();
    fill(got ? C.parch : color(90, 96, 120));
    textAlign(LEFT, CENTER); textFont('JetBrains Mono'); textSize(13);
    if (got) text(game.numeral[r] + '  ' + game.digit[r], 18, 1);
    else { textFont('EB Garamond'); textSize(12); text('— locked —', 18, 1); }
    pop();
    sx += 185;
  }
  pop();
}

// Draw a five-point star
function drawStar(cx, cy, col, r, glow) {
  push(); translate(cx, cy);
  if (glow) { noStroke(); fill(red(col), green(col), blue(col), 60); circle(0, 0, r * 3.2); }
  fill(col); noStroke();
  beginShape();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.44;
    const a = -HALF_PI + i * PI / 5;
    vertex(cos(a) * rad, sin(a) * rad);
  }
  endShape(CLOSE);
  pop();
}

let cursorPulse = 0;
function drawCursor() {
  // subtle custom reticle so the whole thing feels intentional
  cursorPulse += 0.08;
  push();
  noFill(); stroke(C.brassLt); strokeWeight(1);
  const r = 9 + sin(cursorPulse) * 1.5;
  circle(mx(), my(), r * 2);
  stroke(C.brass);
  line(mx() - r - 4, my(), mx() - r, my());
  line(mx() + r, my(), mx() + r + 4, my());
  line(mx(), my() - r - 4, mx(), my() - r);
  line(mx(), my() + r, mx(), my() + r + 4);
  pop();
}

/* Small toast messages (fade out) */
let toast = { msg: '', t: 0 };
function say(msg) { toast.msg = msg; toast.t = 240; beep('click'); }
function drawToast() {
  if (toast.t <= 0) return;
  toast.t--;
  const a = Math.min(255, toast.t * 3);
  push();
  textFont('EB Garamond'); textSize(18); textAlign(CENTER, CENTER);
  const w = textWidth(toast.msg) + 44;
  noStroke(); fill(10, 12, 24, a * 0.9);
  rect(W / 2 - w / 2, H - 120, w, 40, 6);
  const pc = color(C.parch); pc.setAlpha(a); fill(pc); text(toast.msg, W / 2, H - 99);
  pop();
}

/* =====================================================================
   INTERIOR ROOM FRAME (shared stone walls / floor for indoor rooms)
   ===================================================================== */
function roomFrame(title, torchXs) {
  // walls
  background(C.night2);
  // back wall stone gradient
  for (let y = 0; y < H; y++) {
    const t = y / H;
    stroke(lerpColor(color(28, 34, 56), color(14, 18, 32), t)); line(0, y, W, y);
  }
  noStroke();
  // brick lines
  stroke(0, 0, 0, 40); strokeWeight(1);
  for (let y = 40; y < H - 130; y += 46) {
    line(0, y, W, y);
    const off = (Math.floor(y / 46) % 2) * 60;
    for (let x = off; x < W; x += 120) line(x, y, x, y + 46);
  }
  noStroke();
  // floor
  fill(18, 14, 22); quad(0, H - 130, W, H - 130, W, H - 46, 0, H - 46);
  fill(0, 0, 0, 40);
  for (let x = -200; x < W; x += 90) {
    quad(x, H - 130, x + 40, H - 130, x + 90, H - 46, x - 30, H - 46);
  }
  // wall torches
  (torchXs || [140, W - 140]).forEach((tx, i) => {
    push();
    stroke(90, 70, 40); strokeWeight(6); line(tx, 120, tx, 150);
    noStroke(); candleFlame(tx, 112, i * 37 + 3, 1.4);
    // pool of light
    fill(232, 147, 74, 12); circle(tx, 300, 360);
    pop();
  });
  // title banner
  push();
  noStroke(); fill(6, 8, 18, 210); rect(0, 0, W, 12);
  fill(C.brass); textFont('Cinzel'); textSize(22); textAlign(CENTER, TOP);
  text(title, W / 2, 20);
  pop();
}
