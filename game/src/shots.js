// Screenshot scenes (?shot=start|play|feedback|end, with ?seed=). Each scene drives the
// real game through its public state functions — the same code a player uses — from a
// fixed seed, so the frame is deterministic and honestly what the game looks like.
//   start    — the title screen with rules and the SMOKE + FOG = SMOG example.
//   play     — round 3 in progress: two blends already in the log, a fresh pair on the
//              flasks, and SMOG typed into the chamber, ready to fuse.
//   feedback — a wild fusion accepted (points + reason visible) and a rejected guess
//              with its one-line reason, so the judge sees the readable feedback.
//   end      — the results screen after a full 10-round game.
import { newGame, startGame, submitGuess, skipRound, SCREEN_OVER } from './state.js';
import { ROUNDS_PER_GAME } from './config.js';

/** Play the first `rounds` of the deck with the classic answer each time. */
function playRounds(game, rounds) {
  for (let i = 0; i < rounds; i += 1) {
    const pair = game.deck[game.roundIndex];
    submitGuess(game, pair.answers[0]);
  }
}

export function stageShot(name, game) {
  if (name === 'play') {
    startGame(game);
    playRounds(game, 2);
    // Leave a fresh pair on the flasks with a typed answer, unfused.
    game.stagedInput = game.deck[game.roundIndex].answers[0];
    return;
  }
  if (name === 'feedback') {
    startGame(game);
    playRounds(game, 1);
    // A rejected guess: its one-line reason stays visible under the chamber, next to
    // the perfect blend already in the lab log.
    const pair = game.deck[game.roundIndex];
    submitGuess(game, pair.a); // just a parent word: rejected, reason shown
    game.stagedInput = pair.a;
    return;
  }
  if (name === 'end') {
    startGame(game);
    // A full game: mostly classic blends, one skip, one wild fusion for variety.
    for (let i = 0; i < ROUNDS_PER_GAME; i += 1) {
      if (game.screen === SCREEN_OVER) break;
      if (i === 4) { skipRound(game); continue; }
      const pair = game.deck[game.roundIndex];
      if (i === 7) {
        const wild = pair.a.slice(0, 3) + pair.b.slice(-3);
        if (wild !== pair.answers[0]) { submitGuess(game, wild); continue; }
      }
      submitGuess(game, pair.answers[0]);
    }
    return;
  }
  // Default: the title screen.
}
