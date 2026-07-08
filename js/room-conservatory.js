/* room-conservatory.js — pour the recipe */

/* =====================================================================
   ROOM 3 — THE CONSERVATORY (pour vials in the recipe order)
   ===================================================================== */
const VIALS = [
  { name: 'Frost',     col: [190, 230, 245] },
  { name: 'Ember',     col: [232, 147, 74]  },
  { name: 'Moonlight', col: [170, 180, 235] },
];
const RECIPE = ['Ember', 'Moonlight', 'Frost']; // correct pour order
let poured = [];
function drawConservatory() {
  roomFrame('The Conservatory', [110, W - 110]);
  // glass roof hint + hanging plants
  push();
  stroke(70, 110, 90, 120); strokeWeight(1);
  for (let x = 60; x < W - 40; x += 60) line(x, 40, x - 30, 150);
  noStroke();
  for (let i = 0; i < 8; i++) {
    fill(40, 80, 50); ellipse(120 + i * 100, 150, 40, 70);
    fill(50, 100, 60); ellipse(120 + i * 100, 140, 26, 50);
  }
  pop();

  // work bench
  push();
  fill(46, 32, 20); rect(W / 2 - 300, 380, 600, 40, 4);

  // three vials
  for (let i = 0; i < VIALS.length; i++) {
    const v = VIALS[i];
    const vx = W / 2 - 180 + i * 130, vy = 300;
    const hov = inRect(vx - 26, vy - 10, 52, 90);
    push();
    // stand
    fill(30, 20, 12); rect(vx - 30, vy + 78, 60, 8, 2);
    // glass
    fill(v.col[0], v.col[1], v.col[2], 70);
    stroke(220, 230, 240, 120); strokeWeight(hov ? 3 : 1.5);
    rect(vx - 18, vy, 36, 78, 6, 6, 14, 14);
    // liquid
    noStroke(); fill(v.col[0], v.col[1], v.col[2], 220);
    rect(vx - 15, vy + 26, 30, 49, 0, 0, 12, 12);
    // glow if pouring next-correct is optional; just label
    fill(C.parch); textFont('Cinzel'); textSize(13); textAlign(CENTER, TOP);
    text(v.name, vx, vy + 92);
    pop();
  }

  // beaker showing the mix
  push();
  const bx = W / 2 + 120, by = 300;
  stroke(220, 230, 240, 150); strokeWeight(2); noFill();
  rect(bx - 34, by, 68, 100, 6, 6, 16, 16);
  noStroke();
  // layered pours
  let ly = by + 96;
  for (let i = 0; i < poured.length; i++) {
    const v = VIALS.find(x => x.name === poured[i]);
    const h = 26;
    fill(v.col[0], v.col[1], v.col[2], 230);
    rect(bx - 31, ly - h, 62, h, 0, 0, i === 0 ? 14 : 0, i === 0 ? 14 : 0);
    ly -= h;
  }
  fill(C.parch); textFont('Cinzel'); textSize(12); textAlign(CENTER, TOP);
  text('Beaker', bx, by + 106);
  pop();

  // recipe plaque
  plaque(30, 120, 250, 150, "Vane\u2019s Recipe",
    'To distil a shard of starlight,\npour in this order:\n\n  1. Ember\n  2. Moonlight\n  3. Frost', 15);

  button('Empty beaker', W / 2 + 70, 430, 120, 30, { size: 12 });

  if (game.shards.conservatory) shardReveal('conservatory');
  backButton();
  inventoryBar();
  drawToast();
}
function clickConservatory() {
  if (inRect(20, 18, 96, 34)) { state = 'hall'; beep('click'); return; }
  if (game.shards.conservatory) { if (shardClicked('conservatory')) return; }
  if (inRect(W / 2 + 70, 430, 120, 30)) { poured = []; beep('click'); return; }
  for (let i = 0; i < VIALS.length; i++) {
    const vx = W / 2 - 180 + i * 130, vy = 300;
    if (inRect(vx - 26, vy - 10, 52, 90)) {
      const expected = RECIPE[poured.length];
      if (VIALS[i].name === expected) {
        poured.push(VIALS[i].name); beep('good');
        if (poured.length === RECIPE.length) solveRoom('conservatory');
      } else {
        poured = []; beep('bad'); say('The mix curdles. The beaker empties.');
      }
      return;
    }
  }
}
