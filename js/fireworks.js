/* fireworks.js — celebration particles + resetGame */

/* ------- Fireworks: an original re-implementation of the classic
   rocket->burst particle technique (see README credit). ------------- */
let fireworks = [], gravityV;
function fireInit() { gravityV = createVector(0, 0.16); }
function spawnFirework() {
  fireworks.push({
    // rocket
    pos: createVector(random(W * 0.2, W * 0.8), H),
    vel: createVector(random(-1, 1), random(-13, -9)),
    hue: random(360),
    exploded: false,
    parts: [],
  });
}
function fireBurstBoost() { for (let i = 0; i < 6; i++) spawnFirework(); }
function fireUpdate() {
  if (random() < 0.06) spawnFirework();
  colorMode(HSB, 360, 100, 100, 255);
  for (let i = fireworks.length - 1; i >= 0; i--) {
    const f = fireworks[i];
    if (!f.exploded) {
      f.vel.add(gravityV); f.pos.add(f.vel);
      if (f.vel.y >= 0) {
        f.exploded = true;
        for (let k = 0; k < 90; k++) {
          const v = p5.Vector.random2D(); v.mult(random(2, 8));
          f.parts.push({ pos: f.pos.copy(), vel: v, life: 255 });
        }
      }
    } else {
      for (let j = f.parts.length - 1; j >= 0; j--) {
        const p = f.parts[j];
        p.vel.mult(0.9); p.vel.add(gravityV); p.pos.add(p.vel); p.life -= 4;
        if (p.life < 0) f.parts.splice(j, 1);
      }
      if (f.parts.length === 0) fireworks.splice(i, 1);
    }
  }
  colorMode(RGB, 255);
}
function fireShow() {
  colorMode(HSB, 360, 100, 100, 255);
  noStroke();
  for (const f of fireworks) {
    if (!f.exploded) { fill(f.hue, 60, 100); circle(f.pos.x, f.pos.y, 4); }
    for (const p of f.parts) { fill(f.hue, 80, 100, p.life); circle(p.pos.x, p.pos.y, 3); }
  }
  colorMode(RGB, 255);
}

/* ---------------------------- reset ---------------------------------- */
function resetGame() {
  state = 'title';
  game.shards = { observatory: false, library: false, conservatory: false, clock: false };
  game.items = { lens: false, oil: false, key: false };
  game.studySolved = false; game.keystone = false; game.searchGlint = 0;
  game.gateSolved = false; game.doorOpen = 0; game.hintOpen = false;
  gateProgress = 0; lanternLit = [false, false, false, false, false, false];
  obsTrace = []; cipherShift = 0; poured = []; clkHour = 12; clkMin = 0;
  riddleIdx = 0; riddleShake = 0;
  dials = [0, 0, 0, 0]; fireworks = [];
  beep('click');
}
