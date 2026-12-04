// Tiny synthesized sound effects (WebAudio, no audio files): a soft bubble on a
// successful fusion, a low thunk on a rejection, a little arpeggio on the final screen.
// Sounds are best-effort — the game plays fine with audio off or unavailable.
let context = null;

function audio() {
  if (context === null) {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioContext) return null;
    context = new AudioContext();
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

function blip(frequency, startAt, duration, type, volume) {
  const ctx = audio();
  if (ctx === null) return;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, ctx.currentTime + startAt);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startAt + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(ctx.currentTime + startAt);
  oscillator.stop(ctx.currentTime + startAt + duration);
}

export function playFuse() {
  blip(523, 0, 0.12, 'sine', 0.12);
  blip(784, 0.08, 0.18, 'sine', 0.12);
}

export function playWild() {
  blip(440, 0, 0.1, 'triangle', 0.1);
  blip(659, 0.07, 0.14, 'triangle', 0.1);
}

export function playReject() {
  blip(160, 0, 0.15, 'sawtooth', 0.05);
}

export function playFanfare() {
  [523, 659, 784, 1047].forEach((frequency, index) => blip(frequency, index * 0.11, 0.22, 'sine', 0.12));
}
