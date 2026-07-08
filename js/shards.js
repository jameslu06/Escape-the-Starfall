/* shards.js — shard reveal / collect / solve helpers */

/* =====================================================================
   SHARD REVEAL (shown in a room once solved) + collect click
   ===================================================================== */
function shardReveal(room) {
  push();
  const cx = W / 2, cy = H - 200;
  // pedestal glow
  fill(201, 162, 75, 40 + 30 * sin(tSeed * 2)); circle(cx, cy, 130);
  drawStar(cx, cy, C.brassLt, 30, true);
  fill(C.ink); textFont('JetBrains Mono'); textSize(20); textAlign(CENTER, CENTER);
  text(game.numeral[room] + ' \u00b7 ' + game.digit[room], cx, cy + 1);
  fill(C.parch); textFont('Cinzel'); textSize(13);
  text('SHARD RECOVERED — take it', cx, cy + 52);
  pop();
}
function shardClicked(room) {
  const cx = W / 2, cy = H - 200;
  if (inCircle(cx, cy, 40)) { beep('chime'); say('Shard ' + game.numeral[room] + ' is yours.'); state = 'hall'; return true; }
  return false;
}
function solveRoom(room) {
  if (game.shards[room]) return;
  game.shards[room] = true;
  beep('chime');
  say('A shard forms: ' + game.numeral[room] + ' shows ' + game.digit[room]);
}
