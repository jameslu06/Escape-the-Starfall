/* audio.js — Web Audio sound effects (no audio files) */

/* =====================================================================
   AUDIO — synthesised with the vanilla Web Audio API (no libraries,
   no audio files). Initialised on the first user gesture.
   ===================================================================== */
let AC = null;
let audioReady = false;
function initAudio() {
  if (audioReady) return;
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state !== 'running') AC.resume();
    audioReady = true;
  } catch (e) { /* audio is optional */ }
}
// one short tone with an attack/decay envelope
function tone(freq, dur, type, vol, when) {
  const t0 = AC.currentTime + (when || 0);
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(AC.destination);
  o.start(t0); o.stop(t0 + dur + 0.03);
}
// named sound effects
function beep(type) {
  if (!audioReady) return;
  try {
    switch (type) {
      case 'click': tone(440, 0.06, 'triangle', 0.05); break;
      case 'good':  tone(523, 0.12, 'sine', 0.09); tone(784, 0.14, 'sine', 0.08, 0.06); break;
      case 'bad':   tone(150, 0.22, 'sawtooth', 0.08); break;
      case 'chime': tone(659, 0.45, 'sine', 0.08); tone(988, 0.55, 'sine', 0.06, 0.08); tone(1319, 0.65, 'sine', 0.04, 0.16); break;
      case 'open':  tone(196, 0.7, 'sine', 0.08); tone(294, 0.7, 'sine', 0.06, 0.06); tone(392, 0.9, 'sine', 0.05, 0.12); break;
      default:      tone(440, 0.06, 'triangle', 0.05);
    }
  } catch (e) {}
}
