/* room-observatory.js — trace the constellation */

/* =====================================================================
   ROOM 1 — THE OBSERVATORY (trace the constellation in order)
   ===================================================================== */
// star field; target is a specific ordered subset forming "the Wanderer"
const obsStars = [
  { x: 300, y: 180 }, // 0
  { x: 420, y: 130 }, // 1
  { x: 540, y: 200 }, // 2
  { x: 470, y: 300 }, // 3
  { x: 350, y: 320 }, // 4
  { x: 640, y: 150 }, // 5 (decoy)
  { x: 250, y: 260 }, // 6 (decoy)
  { x: 600, y: 330 }, // 7 (decoy)
];
const OBS_TARGET = [1, 2, 3, 4, 0]; // correct click order
let obsTrace = [];
function drawObservatory() {
  roomFrame('The Observatory', [90, W - 90]);
  // domed ceiling opening to the sky
  push();
  fill(4, 6, 16); ellipse(W / 2, 150, 720, 360);
  // ambient sky stars inside dome
  for (let i = 0; i < 60; i++) {
    const a = 80 + 80 * sin(tSeed + i);
    fill(200, 210, 255, a);
    circle(W / 2 - 320 + (i * 53) % 640, 60 + (i * 37) % 240, random(0.5, 1.5));
  }
  pop();

  // draw traced lines so far
  push();
  stroke(C.astralLt); strokeWeight(2);
  for (let i = 1; i < obsTrace.length; i++) {
    const a = obsStars[obsTrace[i - 1]], b = obsStars[obsTrace[i]];
    line(a.x, a.y, b.x, b.y);
  }
  pop();

  // the clickable stars
  for (let i = 0; i < obsStars.length; i++) {
    const s = obsStars[i];
    const on = obsTrace.includes(i);
    const hov = inCircle(s.x, s.y, 18);
    drawStar(s.x, s.y, on ? C.brassLt : (hov ? C.astralLt : color(180, 195, 235)), on ? 12 : 9, on);
  }

  // clue plaque with the target shape
  plaque(30, H - 250, 250, 150, 'Chart: "The Wanderer"',
    'Trace her as she walks the sky —\nfollow the drawn path, star to star,\nin one unbroken line.', 15);
  // mini diagram of target
  push();
  translate(150, H - 150);
  const mini = [[0, -30], [40, -50], [70, -15], [40, 25], [-15, 30]];
  stroke(C.brass); strokeWeight(1.5); noFill();
  beginShape();
  for (const p of mini) vertex(p[0] * 0.7, p[1] * 0.7);
  endShape();
  noStroke(); fill(C.brassLt);
  for (let i = 0; i < mini.length; i++) {
    drawStar(mini[i][0] * 0.7, mini[i][1] * 0.7, C.brassLt, 5, false);
    fill(C.parch); textFont('JetBrains Mono'); textSize(10); textAlign(CENTER, CENTER);
    text(i + 1, mini[i][0] * 0.7 + 10, mini[i][1] * 0.7 - 8);
    fill(C.brassLt);
  }
  pop();

  if (game.shards.observatory) shardReveal('observatory');
  backButton();
  inventoryBar();
  drawToast();
}
function clickObservatory() {
  if (inRect(20, 18, 96, 34)) { state = 'hall'; beep('click'); return; }
  if (game.shards.observatory) { if (shardClicked('observatory')) return; }
  for (let i = 0; i < obsStars.length; i++) {
    if (inCircle(obsStars[i].x, obsStars[i].y, 18)) {
      if (obsTrace.includes(i)) return;
      const next = OBS_TARGET[obsTrace.length];
      if (i === next) {
        obsTrace.push(i); beep('good');
        if (obsTrace.length === OBS_TARGET.length) { solveRoom('observatory'); }
      } else {
        obsTrace = []; beep('bad'); say('The line breaks. The stars reset.');
      }
      return;
    }
  }
}
