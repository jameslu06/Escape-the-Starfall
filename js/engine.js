/* engine.js — p5 lifecycle: setup, draw, input dispatch */

/* =====================================================================
   p5 LIFECYCLE
   ===================================================================== */
function setup() {
  const cnv = createCanvas(W, H);
  cnv.parent('wrap');
  pixelDensity(Math.min(2, window.devicePixelRatio || 1));
  textFont('EB Garamond');
  fitToWindow();
  // seed ambient stars
  for (let i = 0; i < 140; i++) {
    stars.push({ x: random(W), y: random(H * 0.75), r: random(0.4, 1.6), tw: random(TWO_PI) });
  }
  for (let i = 0; i < 12; i++) candles.push(random(1000));
  fireInit();
}

function windowResized() { fitToWindow(); }
function fitToWindow() {
  const s = Math.min(window.innerWidth / W, window.innerHeight / H);
  scaleFactor = s;
  const c = document.querySelector('canvas');
  if (c) { c.style.width = (W * s) + 'px'; c.style.height = (H * s) + 'px'; }
}

function draw() {
  tSeed += 0.016;
  push();
  scale(1); // canvas already CSS-scaled; keep internal coords at W x H
  switch (state) {
    case 'title':        drawTitle(); break;
    case 'story':        drawStory(); break;
    case 'gate':         drawGate(); break;
    case 'hall':         drawHall(); break;
    case 'library':      drawLibrary(); break;
    case 'clock':        drawClock(); break;
    case 'observatory':  drawObservatory(); break;
    case 'conservatory': drawConservatory(); break;
    case 'study':        drawStudy(); break;
    case 'stargate':     drawStarGate(); break;
    case 'win':          drawWin(); break;
  }
  drawCursor();
  pop();
  mp = false; // consume edge
}

function mousePressed() {
  initAudio();
  mp = true;
  handleClick();
}
function touchStarted() {
  initAudio();
  mp = true;
  handleClick();
  return false;
}

/* dispatch clicks per-state (defined alongside each screen below) */
function handleClick() {
  switch (state) {
    case 'title':        clickTitle(); break;
    case 'story':        clickStory(); break;
    case 'gate':         clickGate(); break;
    case 'hall':         clickHall(); break;
    case 'library':      clickLibrary(); break;
    case 'clock':        clickClock(); break;
    case 'observatory':  clickObservatory(); break;
    case 'conservatory': clickConservatory(); break;
    case 'study':        clickStudy(); break;
    case 'stargate':     clickStarGate(); break;
    case 'win':          clickWin(); break;
  }
}
