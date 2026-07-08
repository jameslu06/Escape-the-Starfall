/* config.js — resolution, palette, game state, tiny hit-test utils */

/* =====================================================================
   ESCAPE THE STARFALL
   An original point-and-click escape-room game built with p5.js.

   Rebuilt and expanded from a student's "Escape the Castle" p5 sketch.
   ALL art, story, puzzles, and sound in this file are original and
   drawn/synthesised at runtime — no external images or audio, so there
   is nothing copyrighted to infringe. The particle-firework technique
   is a clean re-implementation of the classic approach popularised by
   Daniel Shiffman (The Coding Train); credited in the README.
   ===================================================================== */


'use strict';

/* ---------- Fixed design resolution (scaled to fit the window) -------- */
const W = 960, H = 640;
let scaleFactor = 1;

/* ---------- Palette (named tokens, used everywhere) ------------------- */
const C = {
  night:   '#0b1026',  // deep sky
  night2:  '#141a30',  // obsidian stone
  stone:   '#232b45',
  stoneLt: '#33406a',
  parch:   '#e8dcc0',  // parchment
  parch2:  '#d8c79c',
  ink:     '#2a2416',
  brass:   '#c9a24b',  // mechanism / starlight gold
  brassLt: '#f0d585',
  ember:   '#e8934a',  // candle flame
  astral:  '#7fb7d4',  // magic glow
  astralLt:'#bfe6f5',
  crimson: '#8b3a3a',  // seals
  good:    '#8fd06a',
};

/* ---------- Game state ------------------------------------------------ */
let state = 'title';   // title, story, gate, hall, library, clock, observatory,
                       // conservatory, study, stargate, win
const game = {
  // which shards the player has collected
  shards: { observatory:false, library:false, conservatory:false, clock:false },
  // each room reveals one digit + one roman-numeral slot for the final gate
  digit:   { observatory:7, library:3, conservatory:1, clock:9 },
  numeral: { observatory:'I', library:'II', conservatory:'III', clock:'IV' },
  // items found by searching the Entrance Hall (a mini hidden-object hunt)
  items:   { lens:false, oil:false, key:false },
  studySolved: false, // Vane's three riddles answered
  keystone:    false, // the Keystone taken from the Study (the Gate needs it)
  searchGlint: 0,     // frames left of the "search the hall" glint hint
  gateSolved: false,
  doorOpen: 0,        // exterior door open amount (0..1)
  startMs: 0,
  finishMs: 0,
  hintOpen: false,
};

/* ---------- Small utilities ------------------------------------------ */
let stars = [];       // ambient background stars
let candles = [];     // flicker seeds
let tSeed = 0;
let mp = false;       // "mouse pressed this frame" (edge-triggered)

function mx() { return mouseX; }
function my() { return mouseY; }

function inRect(x, y, w, h) {
  return mx() >= x && mx() <= x + w && my() >= y && my() <= y + h;
}
function inCircle(cx, cy, r) {
  return dist(mx(), my(), cx, cy) <= r;
}
