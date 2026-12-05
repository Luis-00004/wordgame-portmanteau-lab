// Renders the game state into the DOM. render(game) is the only entry point: it shows
// exactly one of the three screens and fills every number and word from `game`, so a
// screenshot always shows the real state — rules, feedback and scores included.
import { ROUNDS_PER_GAME } from './config.js';
import { currentPair, finalSummary, SCREEN_TITLE, SCREEN_PLAY, SCREEN_OVER } from './state.js';

/** Letter colours for a finished blend: teal = from the first parent, amber = from the
 *  second, gold = shared by both (the overlap). Falls back to a 1-letter split so even
 *  blends like EMAIL (E + MAIL) colour sensibly. */
export function letterOrigins(pair, word) {
  const origins = new Array(word.length).fill('both');
  let best = null;
  for (const [first, second, firstTag, secondTag] of [
    [pair.a, pair.b, 'a', 'b'],
    [pair.b, pair.a, 'b', 'a'],
  ]) {
    for (let p = 1; p < word.length; p += 1) {
      if (!first.startsWith(word.slice(0, p))) continue;
      for (let q = 1; q < word.length; q += 1) {
        if (p + q < word.length) continue;
        if (!second.endsWith(word.slice(word.length - q))) continue;
        if (p === first.length && q === second.length) continue; // not a whole-word glue
        const overlap = p + q - word.length;
        if (best === null || overlap > best.overlap) best = { p, q, overlap, firstTag, secondTag };
      }
    }
  }
  if (best === null) return origins;
  for (let i = 0; i < word.length; i += 1) {
    const fromFirst = i < best.p;
    const fromSecond = i >= word.length - best.q;
    origins[i] = fromFirst && fromSecond ? 'both' : fromFirst ? best.firstTag : best.secondTag;
  }
  return origins;
}

function tile(word, origins) {
  return [...word].map((letter, i) => {
    const kind = origins ? origins[i] : 'plain';
    return `<span class="tile tile-${kind}">${letter}</span>`;
  }).join('');
}

function historyRow(entry) {
  const label = entry.kind === 'perfect' ? 'Perfect blend'
    : entry.kind === 'wild' ? 'Wild fusion'
    : entry.kind === 'missed' ? 'Missed' : entry.kind;
  const guess = entry.guess === '' ? `— (${entry.pair.answers[0]})` : entry.guess;
  return `<li class="log-row log-${entry.kind}">
    <span class="log-parents">${entry.pair.a} + ${entry.pair.b}</span>
    <span class="log-guess">${guess}</span>
    <span class="log-kind">${label}</span>
    <span class="log-points">+${entry.points}</span>
  </li>`;
}

function renderTitle(game) {
  return `
  <section class="panel howto" aria-label="How to play">
    <h2>How to play</h2>
    <p class="lede">You are the lab's word chemist. Each round pours you <strong>two words</strong> —
    your job is to <strong>invent one new word</strong> by fusing them together. You do not guess
    a word that already exists: you <em>create</em> it.</p>
    <div class="example" aria-label="Example fusion">
      <span class="flask-word flask-a">SMOKE</span>
      <span class="plus">+</span>
      <span class="flask-word flask-b">FOG</span>
      <span class="equals">=</span>
      <span class="blend-demo">${tile('SMOG', ['a', 'a', 'both', 'b'])}</span>
    </div>
    <ol class="rules">
      <li><strong>Fuse both parents.</strong> Your word must start with one parent's beginning and end with the other's ending — at least 2 letters from each side.</li>
      <li><strong>The classic blend scores most</strong> (100 pts + rarity). A brand-new fusion that follows the rule still scores (40 pts) — wild ideas count.</li>
      <li><strong>Shared letters are gold.</strong> Letters both parents contribute earn +15 each.</li>
      <li><strong>Streaks multiply.</strong> Consecutive successes raise your multiplier up to ×2. Three misses in a round reveal the classic blend.</li>
      <li><strong>10 rounds, about 3 minutes.</strong> The hint under each pair tells you what the classic blend means.</li>
    </ol>
    <p class="controls"><strong>Controls:</strong> type your word, press <kbd>Enter</kbd> or click <strong>Fuse it!</strong> — <strong>Skip</strong> reveals the answer and moves on.</p>
    <button id="start-button" class="big-button" type="button">Start the experiment</button>
    <p class="about">An original word game: no Wordle, no Scrabble, no crossword, no anagrams.
    Every blend is judged by the fusion rule, live, in your browser — no network, no dictionary download.</p>
  </section>`;
}

function renderPlay(game) {
  const pair = currentPair(game);
  const feedback = game.feedback;
  // The difficulty ramp, named out loud so the player feels it climb.
  const tier = game.roundIndex < 3 ? { label: 'Common blends', cls: 'tier-common' }
    : game.roundIndex < 7 ? { label: 'Trickier blends', cls: 'tier-tricky' }
    : { label: 'Rare blends', cls: 'tier-rare' };
  const multiplier = Math.min(1 + 0.2 * game.streak, 2);
  const streakBanner = game.streak >= 3
    ? `<p class="streak-banner" role="status">On a roll! ${game.streak} fusions in a row — multiplier ×${multiplier.toFixed(1)}. Keep fusing!</p>`
    : '';
  const feedbackHtml = feedback === null ? '<p class="feedback feedback-idle">Type a fusion and press <strong>Enter</strong>.</p>' : `
    <div class="feedback feedback-${feedback.kind}" role="status">
      <p class="feedback-text">${feedback.text}</p>
      ${feedback.detail ? `<p class="feedback-detail">${feedback.detail}</p>` : ''}
      ${feedback.points > 0 ? `<p class="feedback-points">+${feedback.points} points</p>` : ''}
    </div>`;
  const blendHtml = game.lastBlend === null ? '' : `
    <div class="last-blend" aria-label="Your last blend">
      <span class="last-blend-label">Your blend:</span>
      ${tile(game.lastBlend.word, letterOrigins(game.lastBlend.pair, game.lastBlend.word))}
      <span class="legend"><span class="swatch swatch-a"></span>${game.lastBlend.pair.a} <span class="swatch swatch-b"></span>${game.lastBlend.pair.b} <span class="swatch swatch-both"></span>shared</span>
    </div>`;
  const dots = game.deck.map((_, i) => {
    const done = i < game.roundIndex;
    const current = i === game.roundIndex;
    return `<span class="dot${done ? ' dot-done' : ''}${current ? ' dot-current' : ''}" title="Round ${i + 1}"></span>`;
  }).join('');
  return `
  <section class="panel play-panel" aria-label="Fusion round">
    <div class="round-head">
      <span class="round-label">Round ${game.roundIndex + 1} of ${ROUNDS_PER_GAME}</span>
      <span class="tier ${tier.cls}">${tier.label}</span>
      <span class="dots">${dots}</span>
      <span class="streak">Streak ×${(1 + 0.2 * game.streak).toFixed(1)} <span class="streak-count">(${game.streak} in a row)</span></span>
    </div>
    ${streakBanner}
    <div class="flasks${game.lastBlend === null ? '' : ' fused'}">
      <div class="flask flask-a"><span class="flask-tag">Parent 1</span><span class="flask-word">${pair.a}</span></div>
      <div class="fuse-symbol" aria-hidden="true">+</div>
      <div class="flask flask-b"><span class="flask-tag">Parent 2</span><span class="flask-word">${pair.b}</span></div>
    </div>
    <p class="hint">Hint — the classic blend means: <em>${pair.hint}</em></p>
    <div class="chamber">
      <label for="guess-input" class="chamber-label">Your new word</label>
      <input id="guess-input" type="text" autocomplete="off" autocapitalize="characters"
        spellcheck="false" maxlength="20" placeholder="TYPE A FUSION…" aria-label="Your fused word" value="${game.stagedInput ?? ''}">
      <div class="chamber-buttons">
        <button id="fuse-button" class="big-button" type="button">Fuse it!</button>
        <button id="skip-button" class="ghost-button" type="button">Skip</button>
      </div>
    </div>
    ${feedbackHtml}
    ${blendHtml}
    <ol class="lab-log" aria-label="Lab log">${game.history.map(historyRow).join('') || '<li class="log-empty">No fusions yet — the log fills as you play.</li>'}</ol>
  </section>`;
}

function renderOver(game) {
  const summary = finalSummary(game);
  const rows = game.history.map(historyRow).join('');
  return `
  <section class="panel over-panel" aria-label="Results">
    <h2>Experiment complete!</h2>
    <p class="final-score"><span class="final-number">${summary.total}</span> points</p>
    <p class="final-title">Rank: <strong>${summary.title}</strong></p>
    <p class="final-stats">${summary.perfect} perfect blends · ${summary.wild} wild fusions · ${summary.missed} missed · best streak ${summary.bestStreak}</p>
    <ol class="lab-log" aria-label="Full lab log">${rows}</ol>
    <button id="again-button" class="big-button" type="button">Play again</button>
    <p class="about">Portmanteau Lab — invent words, don't just guess them. 92 pairs in the deck: a fresh deck every game, never the same twice in a row.</p>
  </section>`;
}

/** Paint the whole app from `game`. Called after every state change. */
export function render(game) {
  const scoreEl = document.getElementById('score-value');
  const roundEl = document.getElementById('round-value');
  if (scoreEl !== null) scoreEl.textContent = String(game.score);
  if (roundEl !== null) {
    roundEl.textContent = game.screen === SCREEN_OVER
      ? `${ROUNDS_PER_GAME}/${ROUNDS_PER_GAME}`
      : `${Math.min(game.roundIndex + 1, ROUNDS_PER_GAME)}/${ROUNDS_PER_GAME}`;
  }
  const screenEl = document.getElementById('screen');
  if (screenEl === null) return;
  if (game.screen === SCREEN_TITLE) screenEl.innerHTML = renderTitle(game);
  else if (game.screen === SCREEN_PLAY) screenEl.innerHTML = renderPlay(game);
  else if (game.screen === SCREEN_OVER) screenEl.innerHTML = renderOver(game);
  const statusEl = document.getElementById('status');
  if (statusEl !== null) {
    statusEl.textContent = game.screen === SCREEN_OVER
      ? `Experiment complete: ${game.score} points, ${finalSummary(game).title}.`
      : game.screen === SCREEN_PLAY
        ? `Round ${game.roundIndex + 1} of ${ROUNDS_PER_GAME}: fuse ${currentPair(game).a} and ${currentPair(game).b}. Score ${game.score}.`
        : 'Portmanteau Lab: invent a new word from two parent words.';
  }
}
