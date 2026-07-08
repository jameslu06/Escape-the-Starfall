/* room-library.js — the cipher wheel */

/* =====================================================================
   ROOM 2 — THE LIBRARY (cipher wheel: rotate to decode)
   ===================================================================== */
const CIPHER_PLAIN = 'THREE';       // decodes to the word for digit 3
let cipherShift = 0;                // 0..25, correct is 3
const CIPHER_TEXT = shiftWord(CIPHER_PLAIN, 3); // "WKUHH"
function shiftWord(w, s) {
  return w.split('').map(ch => {
    const c = ch.charCodeAt(0) - 65;
    return String.fromCharCode(((c + s) % 26 + 26) % 26 + 65);
  }).join('');
}
function drawLibrary() {
  roomFrame('The Library', [80, W - 80]);
  // bookshelves
  push();
  for (let sx = 40; sx < W - 40; sx += 150) {
    if (sx > 320 && sx < 640) continue; // gap for the desk
    fill(46, 32, 20); rect(sx, 150, 120, 300, 4);
    for (let by = 160; by < 440; by += 46) {
      fill(30, 22, 14); rect(sx + 6, by, 108, 40);
      for (let b = 0; b < 7; b++) {
        fill([120, 60, 50][b % 3] + b * 6, 40 + b * 8, 30 + b * 5);
        fill(80 + (b * 37) % 120, 40 + (b * 23) % 90, 40 + (b * 51) % 100);
        rect(sx + 10 + b * 15, by + 3, 12, 34, 1);
      }
    }
  }
  pop();

  // the decoder desk
  push();
  fill(40, 28, 18); rect(W / 2 - 170, 300, 340, 150, 6);
  // ciphered card
  fill(C.parch); rect(W / 2 - 150, 315, 150, 90, 4);
  fill(C.ink); textFont('EB Garamond'); textSize(13); textAlign(CENTER, TOP);
  text('A card reads:', W / 2 - 75, 322);
  textFont('JetBrains Mono'); textSize(26); fill(C.crimson);
  text(CIPHER_TEXT, W / 2 - 75, 348);

  // the cipher wheel on the right
  const wx = W / 2 + 80, wy = 375, R = 62;
  fill(C.night); circle(wx, wy, R * 2 + 30);
  stroke(C.brass); strokeWeight(2); noFill(); circle(wx, wy, R * 2);
  circle(wx, wy, R * 2 - 34);
  noStroke();
  // outer ring letters (fixed), inner ring letters (rotated by shift)
  for (let i = 0; i < 26; i++) {
    const ang = -HALF_PI + i * TWO_PI / 26;
    fill(C.parch2); textFont('JetBrains Mono'); textSize(9); textAlign(CENTER, CENTER);
    const ox = wx + cos(ang) * (R - 6), oy = wy + sin(ang) * (R - 6);
    text(String.fromCharCode(65 + i), ox, oy);
    const inLetter = String.fromCharCode(65 + ((i + cipherShift) % 26));
    fill(C.brassLt);
    const ix = wx + cos(ang) * (R - 26), iy = wy + sin(ang) * (R - 26);
    text(inLetter, ix, iy);
  }
  fill(C.brass); textFont('Cinzel'); textSize(11); textAlign(CENTER, CENTER);
  text('shift ' + cipherShift, wx, wy);
  pop();

  // rotate buttons + live decode
  button('\u2039 turn', W / 2 + 10, 470 - 460 + 462, 70, 32, { size: 12 });
  button('turn \u203a', W / 2 + 92, 462, 70, 32, { size: 12 });
  // live decoded preview
  push();
  const decoded = shiftWord(CIPHER_TEXT, (26 - cipherShift) % 26);
  fill(C.parch); rect(W / 2 - 320, 462, 150, 32, 4);
  fill(C.ink); textFont('JetBrains Mono'); textSize(18); textAlign(CENTER, CENTER);
  text(decoded, W / 2 - 245, 478);
  pop();
  button('Lock it in', W / 2 - 155, 462, 100, 32, { size: 12 });

  plaque(30, 120, 250, 120, 'A Margin Note',
    'Turn the wheel until the card\nbecomes a WORD you can read.\nThat word is a number.', 15);

  if (game.shards.library) shardReveal('library');
  backButton();
  inventoryBar();
  drawToast();
}
function clickLibrary() {
  if (inRect(20, 18, 96, 34)) { state = 'hall'; beep('click'); return; }
  if (game.shards.library) { if (shardClicked('library')) return; }
  if (inRect(W / 2 + 10, 462, 70, 32)) { cipherShift = (cipherShift + 25) % 26; beep('click'); return; }
  if (inRect(W / 2 + 92, 462, 70, 32)) { cipherShift = (cipherShift + 1) % 26; beep('click'); return; }
  if (inRect(W / 2 - 155, 462, 100, 32)) {
    const decoded = shiftWord(CIPHER_TEXT, (26 - cipherShift) % 26);
    if (decoded === CIPHER_PLAIN) solveRoom('library');
    else { beep('bad'); say('"' + decoded + '" is not a word. Keep turning.'); }
  }
}
