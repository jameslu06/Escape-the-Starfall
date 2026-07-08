/* gate.js — Stage 0: the sealed outer gate (light lanterns in order) */

/* =====================================================================
   STAGE 0 — THE EXTERIOR GATE (light the lanterns in numeral order)
   Homage to the original "light the windows" puzzle, rebuilt as a
   clean ordering puzzle with an examine-and-sequence mechanic.
   ===================================================================== */
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
// Lanterns placed on the facade, numerals deliberately scrambled in space
let lanterns = [
  { x: 200, y: 250, num: 'III' },
  { x: 300, y: 180, num: 'V'   },
  { x: 480, y: 150, num: 'I'   },
  { x: 660, y: 180, num: 'VI'  },
  { x: 760, y: 250, num: 'II'  },
  { x: 480, y: 300, num: 'IV'  },
];
let gateProgress = 0;          // how many correct lanterns lit so far
let lanternLit = [false, false, false, false, false, false];

function drawGate() {
  nightSky(game.doorOpen * 0.5);
  moon(120, 110, 40);
  // castle facade
  push();
  const base = H - 46;
  // main body
  fill(C.night2); rect(W / 2 - 240, base - 340, 480, 360);
  fill(C.stone);  rect(W / 2 - 240, base - 340, 480, 40);
  // towers
  fill(C.night2);
  rect(W / 2 - 320, base - 300, 90, 320);
  rect(W / 2 + 230, base - 300, 90, 320);
  // battlements
  fill(C.stone);
  for (let x = W / 2 - 240; x < W / 2 + 240; x += 40) rect(x, base - 356, 24, 22);
  // roofs
  fill(C.stoneLt);
  triangle(W / 2 - 320, base - 300, W / 2 - 230, base - 300, W / 2 - 275, base - 380);
  triangle(W / 2 + 230, base - 300, W / 2 + 320, base - 300, W / 2 + 275, base - 380);
  // brick texture
  stroke(0, 0, 0, 30); strokeWeight(1);
  for (let y = base - 300; y < base; y += 34) line(W / 2 - 240, y, W / 2 + 240, y);
  noStroke();
  pop();

  // door (opens when solved)
  const doorX = W / 2, doorTop = H - 46 - 170, doorW = 120, doorH = 170;
  push();
  fill(2, 3, 8); rect(doorX - doorW / 2, doorTop, doorW, doorH, 60, 60, 0, 0);
  // two leaves swinging open
  const op = game.doorOpen;
  fill(70, 46, 26);
  const leafW = doorW / 2 * (1 - op * 0.92);
  rect(doorX - doorW / 2, doorTop, leafW, doorH, 60, 0, 0, 0);
  rect(doorX + doorW / 2 - leafW, doorTop, leafW, doorH, 0, 60, 0, 0);
  if (op > 0.02) { // warm glow spilling out
    fill(232, 147, 74, 120 * op);
    rect(doorX - doorW / 2 + leafW, doorTop + 6, doorW - leafW * 2, doorH - 6);
  }
  // iron studs
  fill(30, 20, 12);
  for (let yy = doorTop + 20; yy < doorTop + doorH - 10; yy += 34) {
    circle(doorX - doorW / 4, yy, 5); circle(doorX + doorW / 4, yy, 5);
  }
  pop();

  // lanterns
  for (let i = 0; i < lanterns.length; i++) {
    const L = lanterns[i];
    const lit = lanternLit[i];
    push();
    // bracket
    stroke(40, 30, 18); strokeWeight(4); line(L.x, L.y - 26, L.x, L.y - 40);
    noStroke();
    // glow
    if (lit) { fill(232, 147, 74, 70); circle(L.x, L.y, 90); }
    // lantern body
    fill(lit ? color(60, 44, 22) : color(24, 26, 40));
    stroke(C.brass); strokeWeight(2);
    rect(L.x - 16, L.y - 22, 32, 44, 4);
    // glass
    noStroke();
    fill(lit ? C.ember : color(30, 34, 52));
    rect(L.x - 11, L.y - 16, 22, 32, 2);
    if (lit) { fill(255, 236, 150); circle(L.x, L.y, 10); }
    // numeral
    fill(lit ? C.ink : C.parch2);
    textFont('JetBrains Mono'); textSize(13); textAlign(CENTER, CENTER);
    text(L.num, L.x, L.y + 1);
    pop();
  }

  // riddle plaque
  plaque(W - 320, H - 210, 300, 150, 'A Plate Beside the Door',
    'Six lanterns sleep. Wake them in the\ntrue order of their numbers —\nfirst I, and last VI.\n\nMiss the order, and they all go dark.',
    16);

  // progress pips
  push();
  textAlign(LEFT, CENTER); textFont('Cinzel'); fill(C.parch2); textSize(13);
  text('Lit in order: ' + gateProgress + ' / 6', 24, 30);
  pop();

  if (game.doorOpen > 0.02) {
    game.doorOpen = Math.min(1, game.doorOpen + 0.01);
    button('Enter the Keep', W / 2 - 90, 40, 180, 40, { size: 15 });
  }
  drawToast();
}

function clickGate() {
  if (game.doorOpen > 0.4 && inRect(W / 2 - 90, 40, 180, 40)) {
    state = 'hall'; beep('open'); return;
  }
  if (game.doorOpen > 0.02) return; // already solving open animation
  for (let i = 0; i < lanterns.length; i++) {
    const L = lanterns[i];
    if (inCircle(L.x, L.y, 26)) {
      if (L.num === ROMAN[gateProgress]) {
        lanternLit[i] = true; gateProgress++; beep('good');
        if (gateProgress === 6) { say('The bolt lifts...'); game.doorOpen = 0.03; beep('open'); }
      } else {
        // wrong — reset
        lanternLit = [false, false, false, false, false, false];
        gateProgress = 0; beep('bad'); say('They gutter out. Start again.');
      }
      return;
    }
  }
}
