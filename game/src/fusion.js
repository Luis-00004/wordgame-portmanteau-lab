// The fusion rule — the heart of the wordplay. A guess is a valid blend when it can be
// split into a beginning taken from one parent and an ending taken from the other, at
// least 2 letters from each side, and not simply the two whole words glued together
// (one parent may still contribute in full — STAYCATION is STAY + CATION). The two
// that shared letter is the "beautiful overlap", e.g. SMOG = SMO(KE) + (F)OG sharing O.
// A guess that matches the pair's classic answer is a Perfect Blend; any other
// rule-valid guess is a Wild Fusion: the player still invented a real blend, so it
// scores, just less. Anything else is rejected with one plain reason why.
export const MIN_WORD_LENGTH = 4;
export const MIN_SIDE_LETTERS = 2;
export const MAX_TRIES_PER_ROUND = 3;
export const PERFECT_BASE = 100;
export const WILD_BASE = 40;
export const OVERLAP_BONUS_PER_LETTER = 15;
export const RARITY_BONUS = { 1: 0, 2: 25, 3: 50 };

/**
 * Find how `word` fuses parents `a` and `b`: the longest prefix of one parent and the
 * longest suffix of the other that together cover the word (overlap allowed).
 * Returns { first, second, prefixLen, suffixLen, overlap } or null when no split fits.
 */
export function fusionParts(a, b, word) {
  const parents = [
    { first: a, second: b },
    { first: b, second: a },
  ];
  let best = null;
  for (const { first, second } of parents) {
    for (let p = MIN_SIDE_LETTERS; p < word.length; p += 1) {
      if (!first.startsWith(word.slice(0, p))) continue;
      for (let q = MIN_SIDE_LETTERS; q < word.length; q += 1) {
        if (p + q < word.length) continue; // the two parts must cover the whole word
        if (!second.endsWith(word.slice(word.length - q))) continue;
        // Gluing the two whole parents together is not a fusion — but one parent
        // may contribute in full (STAYCATION = STAY + CATION, EURASIA = EUR + ASIA).
        if (p === first.length && q === second.length) continue;
        const overlap = p + q - word.length;
        const candidate = { first, second, prefixLen: p, suffixLen: q, overlap };
        if (best === null || candidate.overlap > best.overlap) best = candidate;
      }
    }
  }
  return best;
}

/**
 * Judge one guess against a pair. Returns an object the UI renders verbatim:
 *   { ok, kind: 'perfect' | 'wild' | 'reject', reason, points, overlap, parts }
 * `used` is the set of guesses already tried this round (repeats are rejected).
 */
export function judgeGuess(pair, rawGuess, used) {
  const guess = rawGuess.trim().toUpperCase();
  if (guess.length === 0) {
    return { ok: false, kind: 'reject', reason: 'Type a word first — the lab needs something to fuse.' };
  }
  if (!/^[A-Z]+$/.test(guess)) {
    return { ok: false, kind: 'reject', reason: 'Only letters A–Z go into the chamber — no spaces or symbols.' };
  }
  if (guess.length < MIN_WORD_LENGTH) {
    return { ok: false, kind: 'reject', reason: `Too short — a fusion needs at least ${MIN_WORD_LENGTH} letters.` };
  }
  if (guess === pair.a || guess === pair.b) {
    return { ok: false, kind: 'reject', reason: 'That is just one parent word — fuse BOTH parents into one.' };
  }
  if (used.has(guess)) {
    return { ok: false, kind: 'reject', reason: 'You already tried that blend — invent a new one.' };
  }
  const parts = fusionParts(pair.a, pair.b, guess);
  const isClassic = pair.answers.includes(guess);
  if (isClassic) {
    const overlap = parts === null ? 0 : parts.overlap;
    const points = PERFECT_BASE + RARITY_BONUS[pair.rarity] + OVERLAP_BONUS_PER_LETTER * overlap;
    return { ok: true, kind: 'perfect', reason: 'Perfect blend!', points, overlap, parts };
  }
  if (parts !== null) {
    const points = WILD_BASE + OVERLAP_BONUS_PER_LETTER * parts.overlap;
    return {
      ok: true,
      kind: 'wild',
      reason: 'Wild fusion! Not the classic blend, but it fuses both parents.',
      points,
      overlap: parts.overlap,
      parts,
    };
  }
  return {
    ok: false,
    kind: 'reject',
    reason: `No fusion: start with one parent's beginning and end with the other's ending (at least ${MIN_SIDE_LETTERS} letters from each).`,
  };
}
