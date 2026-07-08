/* study.js — Vane's Study: a riddle chamber reached through the hatch.
   Answer three riddles (multiple choice) to earn the KEYSTONE, which the
   final Constellation Gate requires. Wrong answers are harmless — retry. */

const STUDY_RIDDLES = [
  {
    q: 'I have no throat, yet I map the night;\nscholars read me though I never write.\nWhat am I?',
    opts: ['A star chart', 'A church bell', 'A lantern'],
    a: 0,
  },
  {
    q: 'I bar no gate with lock or key,\nyet answer me and I set you free.\nWhat am I?',
    opts: ['A shadow', 'A riddle', 'A river'],
    a: 1,
  },
  {
    q: 'I fall but do not bruise the ground;\nI blaze a moment, then am gone.\nVane named his keep for me.\nWhat am I?',
    opts: ['A leaf', 'The rain', 'A falling star'],
    a: 2,
  },
];
let riddleIdx = 0;   // which riddle is showing
let riddleShake = 0; // brief shake on a wrong answer

function drawStudy() {
  roomFrame('Vane\u2019s Study', [110, W - 110]);

  // a desk with a small orrery, to set the scene
  push();
  fill(40, 28, 18); rect(W / 2 - 220, 360, 440, 40, 4);
  stroke(C.brass); strokeWeight(2); noFill();
  circle(W / 2, 250, 150); circle(W / 2, 250, 96); circle(W / 2, 250, 48);
  noStroke(); fill(C.brassLt); circle(W / 2, 250, 14);
  fill(C.astralLt); circle(W / 2 + cos(tSeed) * 48, 250 + sin(tSeed) * 48, 7);
  fill(C.ember);   circle(W / 2 + cos(tSeed * 1.7) * 75, 250 + sin(tSeed * 1.7) * 75, 6);
  pop();

  if (game.studySolved) {
    // the reward: take the Keystone
    push();
    const cx = W / 2, cy = H - 210;
    fill(127, 183, 212, 40 + 30 * sin(tSeed * 2)); circle(cx, cy, 150);
    drawStar(cx, cy, C.astralLt, 30, true);
    drawStar(cx, cy, C.brassLt, 16, false);
    fill(C.ink); textFont('JetBrains Mono'); textSize(15); textAlign(CENTER, CENTER);
    text('KEY', cx, cy + 1);
    fill(C.parch); textFont('Cinzel'); textSize(13);
    text(game.keystone ? 'THE KEYSTONE IS YOURS' : 'THE KEYSTONE \u2014 take it', cx, cy + 52);
    pop();
  } else {
    // current riddle card
    const r = STUDY_RIDDLES[riddleIdx];
    const sh = riddleShake > 0 ? sin(riddleShake) * 4 : 0;
    if (riddleShake > 0) riddleShake -= 0.6;
    push(); translate(sh, 0);
    plaque(W / 2 - 250, 120, 500, 150, 'Vane\u2019s Riddle  (' + (riddleIdx + 1) + ' of 3)', r.q, 18);
    pop();
    // three answer buttons
    for (let i = 0; i < r.opts.length; i++) {
      button(r.opts[i], W / 2 - 250 + i * 170, 300, 156, 44, { size: 15 });
    }
    push();
    fill(C.parch2); textFont('EB Garamond'); textSize(13); textAlign(CENTER, TOP);
    text('Read the riddle, then choose. A wrong guess costs nothing but time.', W / 2, 420);
    pop();
  }

  backButton();
  inventoryBar();
  drawToast();
}

function clickStudy() {
  if (inRect(20, 18, 96, 34)) { state = 'hall'; beep('click'); return; }

  if (game.studySolved) {
    const cx = W / 2, cy = H - 210;
    if (inCircle(cx, cy, 40)) {
      game.keystone = true; beep('chime'); say('The Keystone is yours.'); state = 'hall';
    }
    return;
  }

  const r = STUDY_RIDDLES[riddleIdx];
  for (let i = 0; i < r.opts.length; i++) {
    if (inRect(W / 2 - 250 + i * 170, 300, 156, 44)) {
      if (i === r.a) {
        beep('good');
        if (riddleIdx < STUDY_RIDDLES.length - 1) { riddleIdx++; say('Correct. The next riddle appears.'); }
        else { game.studySolved = true; beep('chime'); say('All three answered. A Keystone forms.'); }
      } else {
        beep('bad'); riddleShake = 10; say('That is not the answer. Read again.');
      }
      return;
    }
  }
}
