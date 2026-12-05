# Portmanteau Lab — a word game people want to play

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Luis-00004/wordgame-portmanteau-lab/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Luis-00004/wordgame-portmanteau-lab/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**make.fun entry** for ["Build a Word Game People Want to Play"](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) by [@luis-00004](https://github.com/Luis-00004).
Play it: serve `game/` with any static server (`node serve.ts`, then http://localhost:8080) — no install, no network, keyboard + mouse.

## The game

You are the lab's word chemist. Each round pours you **two parent words** — your job is to **invent one new word** by fusing them together. You don't guess a word that already exists: you *create* it.

```
SMOKE + FOG = SMOG
```

## The twist

Most word games ask you to guess, unscramble or arrange words that already exist. Portmanteau Lab is **generative wordplay**: the player invents the word. A live fusion rule judges every guess — it must start with one parent's beginning and end with the other's ending (≥2 letters from each side) — so a brand-new blend the dictionary never saw still scores as a *Wild Fusion*, while the classic blend scores as a *Perfect Blend*. Letters both parents share glow gold and earn an overlap bonus; consecutive successes raise a streak multiplier up to ×2.

## Rules (also shown in the game)

1. **Fuse both parents.** Your word must start with one parent's beginning and end with the other's ending — at least 2 letters from each side.
2. **The classic blend scores most** (100 pts + rarity bonus). A brand-new fusion that follows the rule still scores (40 pts) — wild ideas count.
3. **Shared letters are gold.** Letters both parents contribute earn +15 each.
4. **Streaks multiply.** Consecutive successes raise your multiplier up to ×2. Three misses in a round reveal the classic blend.
5. **10 rounds, about 3 minutes.** The hint under each pair tells you what the classic blend means.

Every rejected guess explains itself in one line (too short, only one parent used, no fusion, already tried…). 92 curated pairs are in the deck; each game draws 10, ramped by rarity (rounds 1–3 common blends, 4–7 trickier, 8–10 rare) and never the same deck twice in a row.

## Controls

Type your word, press **Enter** or click **Fuse it!** — **Skip** reveals the answer and moves on. Enter on the title/results screen starts (or restarts) the game.

## Files

- `game/index.html` — the page (DOM + CSS, system fonts, no network)
- `game/src/pairs.js` — the 34-pair deck + seeded shuffle
- `game/src/fusion.js` — the fusion rule, validation and scoring
- `game/src/state.js` — the game state machine (title → 10 rounds → results)
- `game/src/render.js` — paints the screens from state, including letter tiles
- `game/src/shots.js` — deterministic screenshot scenes (`?shot=start|play|feedback|end`)
- `game/src/sound.js` — tiny synthesized blips (WebAudio, no audio files)
- `game/src/main.js` — wiring: buttons, keyboard, screenshot mode
- `main.ts` — the hand-in program: copies `game/` + `screenshots/` to `/output`, writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — 4 real renders of the game (title, mid-game, feedback, results)

## About

An original word game: no Wordle, no Scrabble, no crossword, no anagrams, no hangman. Built with the make.fun starter kit as a technical template only (its block-dodger game was replaced entirely). License: MIT.
