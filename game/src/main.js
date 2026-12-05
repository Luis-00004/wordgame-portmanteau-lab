// Wiring: builds the game, paints it, and connects the buttons and keyboard.
// `?shot=start|play|feedback|end&seed=N` stages a deterministic screenshot scene
// instead of waiting for a player (see src/shots.js).
import { newGame, startGame, submitGuess, skipRound, playAgain, SCREEN_PLAY, SCREEN_OVER } from './state.js';
import { render } from './render.js';
import { stageShot } from './shots.js';
import { playFuse, playWild, playReject, playFanfare } from './sound.js';

const params = new URLSearchParams(window.location.search);
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : (Math.random() * 0xffffffff) >>> 0;
const shot = params.get('shot');

// Fixed-seed screenshot scenes skip the last-deck memory, so they stay deterministic;
// a real (random-seed) game remembers its deck and never repeats it next game.
const game = newGame(seed, { persist: !Number.isInteger(seedParam) });

function paint() {
  render(game);
  const input = document.getElementById('guess-input');
  if (input !== null && game.screen === SCREEN_PLAY) input.focus();
}

function submitFromInput() {
  const input = document.getElementById('guess-input');
  if (input === null) return;
  const before = game.roundIndex;
  const result = submitGuess(game, input.value);
  if (result.accepted) {
    if (game.feedback !== null && game.feedback.kind === 'perfect') playFuse();
    else if (game.feedback !== null && game.feedback.kind === 'wild') playWild();
  } else if (game.screen === SCREEN_PLAY) playReject();
  if (game.screen === SCREEN_OVER && before !== game.roundIndex) playFanfare();
  paint();
}

// Buttons are re-created on every paint, so listen on the document and match by id.
document.addEventListener('click', (event) => {
  const target = event.target instanceof HTMLElement ? event.target.closest('button') : null;
  if (target === null) return;
  if (target.id === 'start-button') {
    startGame(game);
    paint();
  } else if (target.id === 'fuse-button') {
    submitFromInput();
  } else if (target.id === 'skip-button') {
    skipRound(game);
    paint();
  } else if (target.id === 'again-button') {
    playAgain(game);
    paint();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && game.screen === SCREEN_PLAY) {
    const input = document.getElementById('guess-input');
    if (input !== null && document.activeElement === input) {
      event.preventDefault();
      submitFromInput();
    }
  } else if (event.key === 'Enter' && game.screen !== SCREEN_PLAY) {
    // Enter on the title / results screen starts (or restarts) the game.
    if (game.screen === SCREEN_OVER) playAgain(game);
    else startGame(game);
    paint();
  }
});

if (shot !== null) stageShot(shot, game);
paint();
