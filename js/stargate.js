/* stargate.js — the final Constellation Gate (4 dials + Keystone) */

/* =====================================================================
   THE CONSTELLATION GATE (final 4-dial lock)
   ===================================================================== */
let dials = [0, 0, 0, 0];   // slots I..IV
function drawStarGate() {
  nightSky(game.gateSolved ? 0.4 : 0.05);
  // big gate arch
  push();
  const cx = W / 2, cy = 300;
  fill(6, 8, 20); rect(cx - 260, 90, 520, 420, 12);
  stroke(C.brass); strokeWeight(3); noFill(); rect(cx - 260, 90, 520, 420, 12);
  noStroke();
  fill(C.astralLt); textFont('Cinzel'); textSize(24); textAlign(CENTER, TOP);
  text('THE CONSTELLATION GATE', cx, 110);

  // four dials
  const solvedCount = Object.values(game.shards).filter(Boolean).length;
  for (let i = 0; i < 4; i++) {
    const dx = cx - 195 + i * 130, dy = 250;
    // numeral label
    fill(C.brass); textFont('Cinzel'); textSize(16); textAlign(CENTER, CENTER);
    text(['I', 'II', 'III', 'IV'][i], dx, dy - 90);
    // dial window
    fill(10, 12, 24); stroke(C.brass); strokeWeight(2);
    rect(dx - 40, dy - 55, 80, 110, 6); noStroke();
    // up/down arrows
    fill(inRect(dx - 30, dy - 78, 60, 22) ? C.brassLt : C.brass);
    triangle(dx - 14, dy - 60, dx + 14, dy - 60, dx, dy - 76);
    fill(inRect(dx - 30, dy + 56, 60, 22) ? C.brassLt : C.brass);
    triangle(dx - 14, dy + 60, dx + 14, dy + 60, dx, dy + 76);
    // digit
    fill(C.brassLt); textFont('JetBrains Mono'); textSize(48); textAlign(CENTER, CENTER);
    text(dials[i], dx, dy + 2);
  }
  pop();

  // reminder of collected shards
  push();
  textAlign(CENTER, TOP); textFont('EB Garamond'); textSize(15); fill(C.parch2);
  const known = ['I', 'II', 'III', 'IV'].map((num) => {
    const room = Object.keys(game.numeral).find(r => game.numeral[r] === num);
    return game.shards[room] ? (num + '=' + game.digit[room]) : (num + '=?');
  }).join('    ');
  text('Your shards:  ' + known, W / 2, 430);
  fill(game.keystone ? C.good : C.crimson); textFont('Cinzel'); textSize(14);
  text(game.keystone ? 'Keystone \u2014 set' : 'Keystone \u2014 missing (solve Vane\u2019s Study)', W / 2, 452);
  pop();

  button('Open the Gate', W / 2 - 100, 470, 200, 44, { size: 16 });
  // back
  if (inRect(20, 18, 96, 34)) {}
  push();
  const hov = inRect(20, 18, 96, 34);
  stroke(C.brass); strokeWeight(1.5); fill(hov ? color(60, 52, 30) : color(20, 24, 40, 200));
  rect(20, 18, 96, 34, 4); noStroke(); fill(hov ? C.brassLt : C.brass);
  textAlign(CENTER, CENTER); textFont('Cinzel'); textSize(14); text('\u2039 Hall', 68, 36);
  pop();
  drawToast();
}
function clickStarGate() {
  if (inRect(20, 18, 96, 34)) { state = 'hall'; beep('click'); return; }
  const cx = W / 2;
  for (let i = 0; i < 4; i++) {
    const dx = cx - 195 + i * 130, dy = 250;
    if (inRect(dx - 30, dy - 78, 60, 22)) { dials[i] = (dials[i] + 1) % 10; beep('click'); return; }
    if (inRect(dx - 30, dy + 56, 60, 22)) { dials[i] = (dials[i] + 9) % 10; beep('click'); return; }
  }
  if (inRect(W / 2 - 100, 470, 200, 44)) {
    // correct code by numeral: I=7 (observatory), II=3 (library), III=1 (conservatory), IV=9 (clock)
    const want = [game.digit.observatory, game.digit.library, game.digit.conservatory, game.digit.clock];
    const dialsRight = dials[0] === want[0] && dials[1] === want[1] && dials[2] === want[2] && dials[3] === want[3];
    if (dialsRight && !game.keystone) {
      beep('bad'); say('The dials align \u2014 but the Gate needs the Keystone from Vane\u2019s Study.');
    } else if (dialsRight && game.keystone) {
      game.gateSolved = true; game.finishMs = millis(); state = 'win'; beep('open'); fireBurstBoost();
    } else {
      beep('bad'); say('The stars stay dark. Check every numeral.');
    }
  }
}
