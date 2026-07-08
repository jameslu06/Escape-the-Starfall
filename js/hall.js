/* hall.js — the Entrance Hall hub: four doors, the Constellation Gate,
   a hidden-object hunt (find three items), and the locked hatch to Vane's
   Study. Also draws Vane's journal. */

/* =====================================================================
   THE ENTRANCE HALL (hub)
   ===================================================================== */
const DOORS = [
  { key: 'observatory',  label: 'Observatory',  x: 120,  target: 'observatory',  needs: 'lens' },
  { key: 'library',      label: 'Library',      x: 340,  target: 'library'  },
  { key: 'conservatory', label: 'Conservatory', x: 560,  target: 'conservatory', needs: 'oil' },
  { key: 'clock',        label: 'Clock Room',   x: 780,  target: 'clock'    },
];

// Three items hidden around the hall art. Each must be spotted and clicked.
const HIDDEN_ITEMS = [
  { key: 'oil',  name: 'Oil Flask', x: 232, y: 466, r: 16 }, // on the floor between doors
  { key: 'lens', name: 'Star Lens', x: 672, y: 300, r: 15 }, // tucked on a ledge
  { key: 'key',  name: 'Iron Key',  x: W / 2 + 176, y: 118, r: 13 }, // hanging by the gate
];
const ITEM_MISS = { lens: 'The dome is pitch dark. You need the Star Lens.',
                    oil:  'Too dark to read in there. Find the Oil Flask.',
                    key:  'The Study hatch is chained. Find the Iron Key.' };

// Study hatch (a trapdoor in the floor, centre)
const STUDY_HATCH = { x: W / 2 - 72, y: 524, w: 144, h: 54 };

function drawHall() {
  roomFrame('The Entrance Hall', [70, W - 70]);
  const base = H - 130;

  // four doorways
  for (const d of DOORS) {
    const dx = d.x, dw = 130, dh = 210, dy = base - dh;
    push();
    fill(C.night); rect(dx - dw / 2, dy, dw, dh, 60, 60, 0, 0);
    stroke(C.stoneLt); strokeWeight(4); noFill();
    rect(dx - dw / 2, dy, dw, dh, 60, 60, 0, 0);
    noStroke();
    const solved = game.shards[d.key];
    const locked = d.needs && !game.items[d.needs];
    fill(solved ? color(40, 60, 40) : color(52, 36, 22));
    rect(dx - dw / 2 + 10, dy + 14, dw - 20, dh - 14, 50, 50, 0, 0);
    fill(C.brass); circle(dx + dw / 2 - 26, dy + dh / 2, 8);
    // a padlock hint on doors that still need an item
    if (locked) {
      fill(20, 22, 34); stroke(C.brass); strokeWeight(2);
      rect(dx - 12, dy + dh / 2 - 4, 24, 20, 3);
      noFill(); arc(dx, dy + dh / 2 - 4, 16, 16, PI, TWO_PI);
      noStroke();
    }
    // label banner
    fill(6, 8, 18, 220); rect(dx - 62, dy - 34, 124, 26, 4);
    fill(solved ? C.good : (locked ? C.parch2 : C.parch));
    textFont('Cinzel'); textSize(14); textAlign(CENTER, CENTER);
    text(d.label, dx, dy - 20);
    if (solved) drawStar(dx, dy + 26, C.brassLt, 12, true);
    pop();
  }

  // The Study hatch in the floor
  drawStudyHatch();

  // The Constellation Gate at back-center top
  push();
  const gx = W / 2, gy = 150;
  fill(6, 8, 20, 230); rect(gx - 150, gy - 84, 300, 120, 8);
  stroke(C.brass); noFill(); strokeWeight(2); rect(gx - 150, gy - 84, 300, 120, 8);
  noStroke();
  fill(game.gateSolved ? C.good : C.astralLt);
  textFont('Cinzel'); textSize(16); textAlign(CENTER, CENTER);
  text('THE CONSTELLATION GATE', gx, gy - 62);
  const n = Object.values(game.shards).filter(Boolean).length;
  fill(C.parch2); textFont('EB Garamond'); textSize(15);
  text(n + ' of 4 shards \u00b7 Keystone ' + (game.keystone ? 'set' : 'missing'), gx, gy - 36);
  button('Approach the Gate', gx - 90, gy - 14, 180, 38, { size: 14 });
  pop();

  // hidden items sit on top of the scene until collected
  drawHiddenItems();

  // top-left: your satchel + a search helper
  itemsHUD();
  button('Search the hall', 16, 150, 168, 30, { size: 12 });

  // Journal button (top-right)
  button('Read Vane\u2019s Journal', W - 230, 60, 200, 34, { size: 13 });

  if (game.searchGlint > 0) game.searchGlint--;
  inventoryBar();
  if (game.hintOpen) drawJournal();
  drawToast();
}

function clickHall() {
  if (game.hintOpen) { game.hintOpen = false; return; }

  // 1) pick up a hidden item if clicked
  for (const it of HIDDEN_ITEMS) {
    if (!game.items[it.key] && inCircle(it.x, it.y, it.r + 4)) {
      game.items[it.key] = true; beep('good'); say('Found the ' + it.name + '!');
      return;
    }
  }
  // 2) search helper
  if (inRect(16, 150, 168, 30)) { game.searchGlint = 200; beep('click'); say('You scan the hall for anything that glints\u2026'); return; }

  // 3) chamber doors (some need an item first)
  const base = H - 130;
  for (const d of DOORS) {
    const dx = d.x, dw = 130, dh = 210, dy = base - dh;
    if (inRect(dx - dw / 2, dy, dw, dh)) {
      if (d.needs && !game.items[d.needs]) { beep('bad'); say(ITEM_MISS[d.needs]); return; }
      state = d.target; beep('open'); return;
    }
  }
  // 4) the Study hatch
  if (inRect(STUDY_HATCH.x, STUDY_HATCH.y, STUDY_HATCH.w, STUDY_HATCH.h)) {
    if (!game.items.key) { beep('bad'); say(ITEM_MISS.key); return; }
    state = 'study'; beep('open'); return;
  }
  // 5) the gate + journal
  const gx = W / 2, gy = 150;
  if (inRect(gx - 90, gy - 14, 180, 38)) { state = 'stargate'; beep('open'); return; }
  if (inRect(W - 230, 60, 200, 34)) { game.hintOpen = true; beep('click'); }
}

/* ---- hidden items: small icons drawn into the scene ---- */
function drawHiddenItems() {
  for (const it of HIDDEN_ITEMS) {
    if (game.items[it.key]) continue;
    const glint = game.searchGlint > 0;
    push();
    // idle sparkle so it is find-able but not glaring; brighter while searching
    const tw = 0.5 + 0.5 * sin(tSeed * 3 + it.x);
    if (glint) {
      noFill(); stroke(C.brassLt); strokeWeight(2);
      circle(it.x, it.y, it.r * 2 + 10 + tw * 6);
      noStroke();
    }
    fill(255, 244, 200, (glint ? 200 : 70) * tw); circle(it.x, it.y, 4);
    itemIcon(it.key, it.x, it.y, 1, true);
    pop();
  }
}

/* Draw an item icon at (x,y). on=true full colour, else greyed (for the HUD). */
function itemIcon(kind, x, y, s, on) {
  push(); translate(x, y); scale(s);
  const lit = on;
  if (kind === 'lens') {
    stroke(lit ? C.brassLt : color(80, 86, 108)); strokeWeight(3);
    fill(lit ? color(150, 200, 220, 120) : color(50, 56, 78, 120));
    circle(0, 0, 22);
    noStroke(); fill(255, 255, 255, lit ? 120 : 40); ellipse(-4, -4, 7, 5);
  } else if (kind === 'oil') {
    noStroke(); fill(lit ? color(60, 42, 24) : color(50, 54, 72));
    rect(-4, -12, 8, 6, 1);                       // neck
    fill(lit ? C.ember : color(70, 76, 98));
    ellipse(0, 4, 20, 24);                          // body
    fill(255, 236, 150, lit ? 160 : 30); ellipse(-3, 1, 5, 8); // shine
  } else if (kind === 'key') {
    stroke(lit ? C.brass : color(80, 86, 108)); strokeWeight(3); noFill();
    circle(-6, 0, 12);                              // bow
    line(0, 0, 12, 0);                              // shaft
    line(12, 0, 12, 6); line(9, 0, 9, 5);           // teeth
  }
  pop();
}

/* ---- the Study hatch drawn in the floor ---- */
function drawStudyHatch() {
  const h = STUDY_HATCH, locked = !game.items.key;
  push();
  fill(8, 8, 14); rect(h.x, h.y, h.w, h.h, 4);
  fill(40, 30, 18); rect(h.x + 6, h.y + 6, h.w - 12, h.h - 12, 3);
  stroke(24, 18, 10); strokeWeight(2); noFill();
  line(h.x + 6, h.y + h.h / 2, h.x + h.w - 6, h.y + h.h / 2);
  noStroke();
  // iron ring handle
  stroke(C.brass); strokeWeight(3); noFill();
  circle(h.x + h.w / 2, h.y + h.h / 2, 18);
  noStroke();
  if (locked) { // chain + padlock across it
    stroke(120, 126, 150); strokeWeight(4);
    line(h.x + 14, h.y + 8, h.x + h.w - 14, h.y + h.h - 8);
    noStroke(); fill(20, 22, 34); stroke(C.brass); strokeWeight(2);
    rect(h.x + h.w / 2 - 10, h.y + h.h / 2 - 6, 20, 16, 3); noStroke();
  }
  // label
  fill(6, 8, 18, 220); rect(h.x + h.w / 2 - 66, h.y - 24, 132, 20, 3);
  fill(locked ? C.parch2 : C.good); textFont('Cinzel'); textSize(12);
  textAlign(CENTER, CENTER); text(locked ? 'Vane\u2019s Study \u2014 locked' : 'Vane\u2019s Study', h.x + h.w / 2, h.y - 14);
  pop();
}

/* ---- satchel HUD (top-left) showing the three findable items ---- */
function itemsHUD() {
  push();
  const x = 16, y = 60, w = 168, hh = 78;
  fill(6, 8, 18, 210); rect(x, y, w, hh, 6);
  stroke(C.brass); strokeWeight(1); noFill(); rect(x, y, w, hh, 6); noStroke();
  fill(C.parch2); textFont('Cinzel'); textSize(11); textAlign(LEFT, TOP);
  text('SATCHEL', x + 10, y + 8);
  const kinds = ['lens', 'oil', 'key'];
  const names = { lens: 'Lens', oil: 'Oil', key: 'Key' };
  for (let i = 0; i < 3; i++) {
    const cx = x + 34 + i * 50, cy = y + 46, got = game.items[kinds[i]];
    itemIcon(kinds[i], cx, cy, 0.9, got);
    fill(got ? C.parch : color(90, 96, 120));
    textFont('EB Garamond'); textSize(11); textAlign(CENTER, TOP);
    text(got ? names[kinds[i]] : '\u2014', cx, cy + 16);
  }
  pop();
}

function drawJournal() {
  push();
  fill(0, 0, 0, 170); rect(0, 0, W, H);
  noStroke(); fill(C.parch); rect(W / 2 - 270, 70, 540, 470, 8);
  fill(C.ink);
  textFont('Cinzel'); textSize(22); textAlign(CENTER, TOP);
  text("Vane\u2019s Journal", W / 2, 88);
  textFont('EB Garamond'); textAlign(LEFT, TOP); textSize(15);
  const lines = [
    "First, SEARCH this hall. I hid three things I always mislaid:",
    "a Star Lens, an Oil Flask, and an Iron Key. (Press \u201cSearch",
    "the hall\u201d if your eyes are tired.)",
    "",
    "   \u2022 The Lens lets you see the faint stars in the Observatory.",
    "   \u2022 The Oil lights the Conservatory so you can read.",
    "   \u2022 The Key opens the hatch to my Study.",
    "",
    "Each chamber holds one SHARD. A solved chamber shows a",
    "single DIGIT and a ROMAN NUMERAL (its dial: I..IV).",
    "",
    "In my Study, answer the three RIDDLES to earn the KEYSTONE.",
    "The Constellation Gate needs both the four digits AND the",
    "Keystone before the night will let you go.",
  ];
  let y = 128;
  for (const l of lines) { text(l, W / 2 - 244, y); y += 24; }
  fill(C.crimson); textAlign(CENTER, TOP); textSize(13);
  text('(click anywhere to close)', W / 2, 512);
  pop();
}
