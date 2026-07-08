/* screens.js — title & story screens */

/* =====================================================================
   TITLE SCREEN
   ===================================================================== */
function drawTitle() {
  nightSky(0);
  moon(W - 150, 120, 46);
  // silhouette keep on the horizon
  push();
  fill(8, 10, 22);
  const base = H - 46;
  rect(0, base - 150, W, 200);
  // towers
  keepSilhouette(base);
  pop();

  // title
  push();
  textAlign(CENTER, CENTER);
  fill(0, 0, 0, 120);
  textFont('Cinzel'); textSize(58);
  text('ESCAPE THE', W / 2 + 2, 172);
  fill(C.parch); text('ESCAPE THE', W / 2, 170);
  textSize(74);
  fill(C.brass); text('STARFALL', W / 2, 236);
  // subtle starlight sweep under title
  fill(C.astral); noStroke();
  for (let i = 0; i < 40; i++) {
    const a = 100 * (0.5 + 0.5 * sin(tSeed * 2 + i));
    fill(127, 183, 212, a); circle(W / 2 - 200 + i * 10, 280, 2);
  }
  textFont('EB Garamond'); textSize(19); fill(C.parch2);
  text('A point-and-click escape room in five locked chambers', W / 2, 320);
  pop();

  button('Begin', W / 2 - 90, 380, 180, 52, { size: 20 });

  push();
  textAlign(CENTER, CENTER); textFont('EB Garamond'); fill(C.parch2); textSize(14);
  text('Click to examine. Solve each room to earn a star-shard, then set the Constellation Gate.',
       W / 2, 470);
  fill(120, 128, 150); textSize(12);
  text('Best with sound on · original artwork & music generated in your browser', W / 2, 496);
  pop();
}
function clickTitle() {
  if (inRect(W / 2 - 90, 380, 180, 52)) { state = 'story'; beep('open'); }
}

// A small keep silhouette used on the title/story screens
function keepSilhouette(base) {
  fill(8, 10, 22);
  rect(W / 2 - 180, base - 210, 360, 260);
  // side towers
  rect(W / 2 - 260, base - 170, 70, 220);
  rect(W / 2 + 190, base - 170, 70, 220);
  // battlements
  for (let x = W / 2 - 180; x < W / 2 + 180; x += 30) rect(x, base - 224, 18, 18);
  // conical roofs
  triangle(W / 2 - 260, base - 170, W / 2 - 190, base - 170, W / 2 - 225, base - 250);
  triangle(W / 2 + 190, base - 170, W / 2 + 260, base - 170, W / 2 + 225, base - 250);
  triangle(W / 2 - 50, base - 210, W / 2 + 50, base - 210, W / 2, base - 300);
  // lit window dots
  fill(C.ember);
  circle(W / 2 - 225, base - 120, 6);
  circle(W / 2 + 225, base - 120, 6);
  circle(W / 2, base - 150, 7);
}

/* =====================================================================
   STORY SCREEN
   ===================================================================== */
const STORY = [
  "The storm drove you off the moor road and up to the only shelter for miles:",
  "STARFALL — long abandoned, home once to the astronomer Alder Vane,",
  "who vanished the night a star is said to have fallen into his tower.",
  "",
  "You step inside to dry off. Behind you, the great door swings shut and locks",
  "with a sound like a struck bell. Vane's journal lies open on a lectern:",
  "",
  "  \"The Keep answers only to the Constellation Gate. I hid its four shards",
  "   in the chambers I loved best. Solve them, read what each shard shows,",
  "   and set them in the Gate by their number. Then — and only then — the",
  "   night will let you go.\"",
  "",
  "Dawn is hours away. Find the four star-shards. Open the Gate. Escape.",
];
function drawStory() {
  nightSky(0);
  push();
  // vignette panel
  noStroke(); fill(6, 8, 18, 180); rect(80, 60, W - 160, H - 150, 8);
  stroke(C.brass); noFill(); rect(80, 60, W - 160, H - 150, 8);
  noStroke();
  fill(C.brass); textFont('Cinzel'); textSize(26); textAlign(CENTER, TOP);
  text('The Sealed Door', W / 2, 84);
  textFont('EB Garamond'); textAlign(LEFT, TOP); textSize(18);
  let y = 140;
  for (const line of STORY) {
    fill(line.trim().startsWith('"') || line.trim().startsWith('\u201c') ? C.astralLt : C.parch);
    text(line, 120, y); y += 30;
  }
  pop();
  button('Step to the door', W / 2 - 110, H - 76, 220, 44, { size: 17 });
}
function clickStory() {
  if (inRect(W / 2 - 110, H - 76, 220, 44)) {
    state = 'gate'; game.startMs = millis(); beep('click');
  }
}
