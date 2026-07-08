/* room-clock.js — set the great clock */

/* =====================================================================
   ROOM 4 — THE CLOCK ROOM (set the hands to the ninth hour)
   ===================================================================== */
let clkHour = 12, clkMin = 0;   // target 9:00
function drawClock() {
  roomFrame('The Clock Room', [120, W - 120]);
  // giant clock face
  const cx = W / 2, cy = 260, R = 150;
  push();
  fill(30, 24, 16); circle(cx, cy, R * 2 + 40);
  fill(C.parch); circle(cx, cy, R * 2);
  stroke(C.ink); strokeWeight(3); noFill(); circle(cx, cy, R * 2);
  // hour ticks + numerals
  for (let h = 1; h <= 12; h++) {
    const ang = -HALF_PI + h * TWO_PI / 12;
    const x1 = cx + cos(ang) * (R - 6), y1 = cy + sin(ang) * (R - 6);
    const x2 = cx + cos(ang) * (R - 20), y2 = cy + sin(ang) * (R - 20);
    stroke(C.ink); strokeWeight(3); line(x1, y1, x2, y2);
    noStroke(); fill(C.ink); textFont('Cinzel'); textSize(20); textAlign(CENTER, CENTER);
    const nx = cx + cos(ang) * (R - 40), ny = cy + sin(ang) * (R - 40);
    text(h, nx, ny);
  }
  // hands
  const hourAng = -HALF_PI + ((clkHour % 12) + clkMin / 60) * TWO_PI / 12;
  const minAng  = -HALF_PI + (clkMin / 60) * TWO_PI;
  stroke(C.ink); strokeWeight(7); line(cx, cy, cx + cos(hourAng) * (R * 0.5), cy + sin(hourAng) * (R * 0.5));
  strokeWeight(4); stroke(C.crimson); line(cx, cy, cx + cos(minAng) * (R * 0.78), cy + sin(minAng) * (R * 0.78));
  noStroke(); fill(C.brass); circle(cx, cy, 16);
  pop();

  // digital readout
  push();
  fill(6, 8, 18, 220); rect(cx - 60, cy + R + 24, 120, 40, 4);
  fill(C.brassLt); textFont('JetBrains Mono'); textSize(26); textAlign(CENTER, CENTER);
  text(nf(clkHour, 2) + ':' + nf(clkMin, 2), cx, cy + R + 45);
  pop();

  // controls
  button('Hour +', cx - 210, cy + R + 24, 90, 40, { size: 14 });
  button('Minute +', cx + 120, cy + R + 24, 90, 40, { size: 14 });
  button('Set the hour', cx - 60, cy + R + 76, 120, 34, { size: 13 });

  plaque(30, 120, 250, 150, 'An Engraving',
    'The great clock stopped the night\nthe star fell. Vane wrote only:\n\n"Set the hands where they froze —\nthe ninth hour, sharp."', 15);

  if (game.shards.clock) shardReveal('clock');
  backButton();
  inventoryBar();
  drawToast();
}
function clickClock() {
  if (inRect(20, 18, 96, 34)) { state = 'hall'; beep('click'); return; }
  if (game.shards.clock) { if (shardClicked('clock')) return; }
  const cx = W / 2, cy = 260, R = 150;
  if (inRect(cx - 210, cy + R + 24, 90, 40)) { clkHour = clkHour % 12 + 1; beep('click'); return; }
  if (inRect(cx + 120, cy + R + 24, 90, 40)) { clkMin = (clkMin + 5) % 60; beep('click'); return; }
  if (inRect(cx - 60, cy + R + 76, 120, 34)) {
    if (clkHour === 9 && clkMin === 0) solveRoom('clock');
    else { beep('bad'); say('The mechanism won\u2019t catch. Not the right hour.'); }
  }
}
