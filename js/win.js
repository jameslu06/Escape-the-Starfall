/* win.js — victory screen */

/* =====================================================================
   WIN SCREEN (original fireworks — Shiffman-style, cleanly rewritten)
   ===================================================================== */
function drawWin() {
  nightSky(0.15);
  fireUpdate();
  fireShow();
  // the keep with its gate flung open
  push();
  const base = H - 46;
  keepSilhouette(base);
  // open door glow
  fill(232, 147, 74, 140 + 60 * sin(tSeed * 2));
  ellipse(W / 2, base - 80, 70, 120);
  pop();

  push();
  textAlign(CENTER, CENTER);
  fill(0, 0, 0, 140); textFont('Cinzel'); textSize(60);
  text('YOU ESCAPED', W / 2 + 2, 132);
  fill(C.brassLt); text('YOU ESCAPED', W / 2, 130);
  textFont('EB Garamond'); textSize(20); fill(C.parch);
  text('The Constellation Gate swings wide. Dawn — and the moor road — wait beyond.', W / 2, 190);
  fill(C.astralLt); textFont('EB Garamond'); textSize(15);
  text('You searched the hall, read the stars, and answered Vane\u2019s riddles.', W / 2, 214);
  // time
  const secs = Math.max(0, Math.floor((game.finishMs - game.startMs) / 1000));
  const mm = Math.floor(secs / 60), ss = secs % 60;
  fill(C.astralLt); textFont('JetBrains Mono'); textSize(22);
  text('Escape time  ' + nf(mm, 2) + ':' + nf(ss, 2), W / 2, 234);
  pop();

  button('Play again', W / 2 - 90, 300, 180, 46, { size: 17 });
}
function clickWin() {
  if (inRect(W / 2 - 90, 300, 180, 46)) resetGame();
}
