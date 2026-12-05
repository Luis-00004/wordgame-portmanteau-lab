// The game state machine: title -> playing (10 rounds) -> over. One object holds the
// whole session; render.js only reads it, never mutates it. Every transition goes
// through a named function here, so the screenshot autopilot can drive the same paths
// a player does (startGame, submitGuess, skipRound, playAgain).
import { ROUNDS_PER_GAME, STREAK_STEP, STREAK_CAP, FAIL_COST, gradeTitle } from './config.js';
import { drawDeck, deckKeys } from './pairs.js';
import { judgeGuess, MAX_TRIES_PER_ROUND, RARITY_BONUS, OVERLAP_BONUS_PER_LETTER } from './fusion.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** localStorage key remembering the last game's pairs, so the next game never repeats them. */
const LAST_DECK_KEY = 'portmanteau-lab-last-deck';

function storage() {
  try {
    return typeof globalThis !== 'undefined' ? globalThis.localStorage ?? null : null;
  } catch {
    return null;
  }
}

function loadLastDeckKeys() {
  const store = storage();
  if (store === null) return [];
  try {
    const parsed = JSON.parse(store.getItem(LAST_DECK_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter((k) => typeof k === 'string') : [];
  } catch {
    return [];
  }
}

function saveDeckKeys(keys) {
  const store = storage();
  if (store === null) return;
  try {
    store.setItem(LAST_DECK_KEY, JSON.stringify(keys));
  } catch {
    // Private mode / no storage: the game still plays, just without the memory.
  }
}

/**
 * A fresh session: `seed` fixes the deck order (screenshots pass a fixed seed).
 * `opts.persist` false (screenshot scenes) skips the last-deck memory so scenes
 * stay deterministic; real games remember their deck and never repeat it next game.
 */
export function newGame(seed, opts = {}) {
  const persist = opts.persist !== false;
  const deck = drawDeck(ROUNDS_PER_GAME, seed, persist ? loadLastDeckKeys() : []);
  if (persist) saveDeckKeys(deckKeys(deck));
  return {
    screen: SCREEN_TITLE,
    seed,
    deck,
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    tries: 0,
    usedThisRound: new Set(),
    feedback: null, // { kind, text, detail, points } shown under the chamber
    stagedInput: '', // text pre-typed into the chamber (screenshot scenes use this)
    lastBlend: null, // { word, parts } for the letter-coloured display
    history: [], // one entry per finished round: { pair, guess, kind, points }
    perfectCount: 0,
    wildCount: 0,
  };
}

export function currentPair(game) {
  return game.deck[game.roundIndex];
}

export function startGame(game) {
  game.screen = SCREEN_PLAY;
  game.feedback = null;
  game.lastBlend = null;
}

function finishRound(game, guess, kind, points) {
  const pair = currentPair(game);
  game.history.push({ pair, guess, kind, points });
  if (kind === 'perfect') game.perfectCount += 1;
  if (kind === 'wild') game.wildCount += 1;
  game.score += points;
  game.roundIndex += 1;
  game.tries = 0;
  game.usedThisRound = new Set();
  if (game.roundIndex >= ROUNDS_PER_GAME) {
    game.screen = SCREEN_OVER;
    game.feedback = null;
  }
}

/**
 * Submit one guess. Returns { accepted } — the caller re-renders either way.
 * A rejected guess costs FAIL_COST from the round's potential and counts a try;
 * three failed tries reveal the classic answer and end the round at 0 points.
 */
export function submitGuess(game, rawGuess) {
  if (game.screen !== SCREEN_PLAY) return { accepted: false };
  game.stagedInput = '';
  const pair = currentPair(game);
  const verdict = judgeGuess(pair, rawGuess, game.usedThisRound);
  const guess = rawGuess.trim().toUpperCase();
  if (!verdict.ok) {
    game.tries += 1;
    if (/^[A-Z]+$/.test(guess) && guess.length > 0) game.usedThisRound.add(guess);
    game.streak = 0;
    game.feedback = { kind: 'reject', text: verdict.reason, detail: '', points: 0 };
    if (game.tries >= MAX_TRIES_PER_ROUND) {
      game.feedback = {
        kind: 'reveal',
        text: `Out of tries — the classic blend was ${pair.answers[0]}.`,
        detail: `It means: ${pair.hint}.`,
        points: 0,
      };
      finishRound(game, '', 'missed', 0);
    }
    return { accepted: false };
  }
  const streakMultiplier = Math.min(1 + STREAK_STEP * game.streak, STREAK_CAP);
  const tryPenalty = FAIL_COST * game.tries;
  const points = Math.max(0, Math.round(verdict.points * streakMultiplier) - tryPenalty);
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.lastBlend = { word: guess, parts: verdict.parts, pair };
  const overlapNote = verdict.overlap > 0
    ? ` Overlap bonus +${verdict.overlap * OVERLAP_BONUS_PER_LETTER} for ${verdict.overlap} shared letter${verdict.overlap > 1 ? 's' : ''}.`
    : '';
  const streakNote = game.streak > 1 ? ` Streak ×${streakMultiplier.toFixed(1)}.` : '';
  const penaltyNote = tryPenalty > 0 ? ` −${tryPenalty} for ${game.tries} earlier miss${game.tries > 1 ? 'es' : ''}.` : '';
  const detail = verdict.kind === 'perfect'
    ? `Classic blend: 100 base${RARITY_BONUS[pair.rarity] > 0 ? ` + ${RARITY_BONUS[pair.rarity]} rarity` : ''}.${overlapNote}${streakNote}${penaltyNote}`
    : `Not the classic blend (${pair.answers[0]}), but a real fusion — wild ideas count.${overlapNote}${streakNote}${penaltyNote}`;
  game.feedback = {
    kind: verdict.kind,
    text: verdict.kind === 'perfect'
      ? `Perfect blend! ${guess} = ${pair.a} + ${pair.b}.`
      : `Wild fusion! ${guess} fuses ${pair.a} + ${pair.b} in a new way.`,
    detail,
    points,
  };
  finishRound(game, guess, verdict.kind, points);
  return { accepted: true };
}

/** Give up on this round: reveal the classic answer, score 0, streak resets. */
export function skipRound(game) {
  if (game.screen !== SCREEN_PLAY) return;
  game.stagedInput = '';
  const pair = currentPair(game);
  game.streak = 0;
  game.feedback = {
    kind: 'reveal',
    text: `Skipped — the classic blend was ${pair.answers[0]}.`,
    detail: `It means: ${pair.hint}.`,
    points: 0,
  };
  finishRound(game, '', 'missed', 0);
}

export function playAgain(game) {
  const fresh = newGame((Math.random() * 0xffffffff) >>> 0);
  Object.assign(game, fresh, { screen: SCREEN_PLAY });
}

/** Final tally for the results screen. */
export function finalSummary(game) {
  return {
    total: game.score,
    title: gradeTitle(game.score),
    perfect: game.perfectCount,
    wild: game.wildCount,
    missed: ROUNDS_PER_GAME - game.perfectCount - game.wildCount,
    bestStreak: game.bestStreak,
  };
}
