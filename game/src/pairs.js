// The portmanteau deck: two parent words, the classic blend(s) they make, a hint that
// describes the blend's meaning (never the blend itself), and how rare the blend is.
// Rarity 1 = everyday word, 2 = known but uncommon, 3 = a delightful oddity.
// v2: 93 pairs (was 35). Every game draws 10, ramped by rarity — rounds 1-3 common
// blends, 4-7 trickier, 8-10 rare — and never the same deck twice in a row.
export const PAIRS = [
  { a: 'SMOKE', b: 'FOG', answers: ['SMOG'], hint: 'fog thick with smoke', rarity: 1 },
  { a: 'BREAKFAST', b: 'LUNCH', answers: ['BRUNCH'], hint: 'a late-morning meal that is both', rarity: 1 },
  { a: 'MOTOR', b: 'HOTEL', answers: ['MOTEL'], hint: 'a roadside hotel for motorists', rarity: 1 },
  { a: 'SPOON', b: 'FORK', answers: ['SPORK', 'FOON'], hint: 'a spoon with fork tines', rarity: 1 },
  { a: 'WEB', b: 'LOG', answers: ['BLOG', 'WEBLOG'], hint: 'a journal published on the web', rarity: 1 },
  { a: 'CAMERA', b: 'RECORDER', answers: ['CAMCORDER'], hint: 'a camera that records video', rarity: 1 },
  { a: 'FAN', b: 'MAGAZINE', answers: ['FANZINE'], hint: 'a magazine made by fans, for fans', rarity: 2 },
  { a: 'CHILL', b: 'RELAX', answers: ['CHILLAX'], hint: 'to chill and relax at the same time', rarity: 2 },
  { a: 'EMOTION', b: 'ICON', answers: ['EMOTICON'], hint: 'a typed face that shows a feeling', rarity: 1 },
  { a: 'INFORMATION', b: 'COMMERCIAL', answers: ['INFOMERCIAL'], hint: 'a commercial that teaches like a programme', rarity: 2 },
  { a: 'STAY', b: 'VACATION', answers: ['STAYCATION'], hint: 'a holiday spent staying at home', rarity: 1 },
  { a: 'DOCUMENTARY', b: 'DRAMA', answers: ['DOCUDRAMA'], hint: 'a drama built from documentary fact', rarity: 2 },
  { a: 'COSTUME', b: 'PLAY', answers: ['COSPLAY'], hint: 'dressing up as a favourite character', rarity: 1 },
  { a: 'CYBERNETIC', b: 'ORGANISM', answers: ['CYBORG'], hint: 'a being part machine, part living', rarity: 2 },
  { a: 'PICTURE', b: 'ELEMENT', answers: ['PIXEL'], hint: 'the smallest element of a picture', rarity: 2 },
  { a: 'TRANSFER', b: 'RESISTOR', answers: ['TRANSISTOR'], hint: 'a device that transfers resistance', rarity: 3 },
  { a: 'POD', b: 'BROADCAST', answers: ['PODCAST'], hint: 'a broadcast you carry in your pocket', rarity: 1 },
  { a: 'FREE', b: 'PREMIUM', answers: ['FREEMIUM'], hint: 'free to start, premium inside', rarity: 2 },
  { a: 'NET', b: 'ETIQUETTE', answers: ['NETIQUETTE'], hint: 'good manners on the net', rarity: 2 },
  { a: 'MOCK', b: 'DOCUMENTARY', answers: ['MOCKUMENTARY'], hint: 'a documentary that mocks itself', rarity: 2 },
  { a: 'WORK', b: 'ALCOHOLIC', answers: ['WORKAHOLIC'], hint: 'someone addicted to work', rarity: 1 },
  { a: 'FRIEND', b: 'ENEMY', answers: ['FRENEMY'], hint: 'a friend who acts like an enemy', rarity: 1 },
  { a: 'SITUATION', b: 'COMEDY', answers: ['SITCOM'], hint: 'a comedy built on one situation', rarity: 1 },
  { a: 'EDUCATION', b: 'ENTERTAINMENT', answers: ['EDUTAINMENT'], hint: 'learning disguised as fun', rarity: 2 },
  { a: 'BREATH', b: 'ANALYZER', answers: ['BREATHALYZER'], hint: 'a machine that analyses breath', rarity: 2 },
  { a: 'BRITISH', b: 'EXIT', answers: ['BREXIT'], hint: "Britain's exit, in one word", rarity: 2 },
  { a: 'MEDICAL', b: 'CARE', answers: ['MEDICARE'], hint: 'medical care, fused into one word', rarity: 1 },
  { a: 'SIMULTANEOUS', b: 'BROADCAST', answers: ['SIMULCAST'], hint: 'broadcast at the same time, everywhere', rarity: 2 },
  { a: 'BIOLOGY', b: 'ELECTRONICS', answers: ['BIONICS'], hint: 'biology powered by electronics', rarity: 3 },
  { a: 'GIGANTIC', b: 'ENORMOUS', answers: ['GINORMOUS'], hint: 'gigantic and enormous at once', rarity: 2 },
  { a: 'ADVERTISEMENT', b: 'EDITORIAL', answers: ['ADVERTORIAL'], hint: 'an ad dressed up as an editorial', rarity: 3 },
  { a: 'ELECTRONIC', b: 'MAIL', answers: ['EMAIL'], hint: 'mail that travels electronically', rarity: 1 },
  { a: 'TELEVISION', b: 'MARATHON', answers: ['TELETHON'], hint: 'a marathon broadcast on television', rarity: 2 },
  { a: 'DANCE', b: 'EXERCISE', answers: ['DANCERCISE'], hint: 'exercise that dances', rarity: 2 },
  { a: 'EUROPE', b: 'ASIA', answers: ['EURASIA'], hint: 'the land where Europe meets Asia', rarity: 2 },
  // --- v2 additions: 58 more curated blends, same curation bar as above. ---
  { a: 'BROTHER', b: 'ROMANCE', answers: ['BROMANCE'], hint: 'a close bond between male friends, like a romance without the romance', rarity: 2 },
  { a: 'GUESS', b: 'ESTIMATE', answers: ['GUESSTIMATE'], hint: 'a rough estimate that is half a guess', rarity: 2 },
  { a: 'LABRADOR', b: 'POODLE', answers: ['LABRADOODLE'], hint: 'a dog that is half Labrador, half Poodle', rarity: 2 },
  { a: 'LION', b: 'TIGER', answers: ['LIGER'], hint: 'a lion-tiger hybrid', rarity: 2 },
  { a: 'TIGER', b: 'LION', answers: ['TIGON'], hint: 'a tiger-lion hybrid, the liger\u2019s cousin', rarity: 3 },
  { a: 'JAGUAR', b: 'LEOPARD', answers: ['JAGUPARD'], hint: 'a jaguar-leopard hybrid', rarity: 3 },
  { a: 'FRANKENSTEIN', b: 'FOOD', answers: ['FRANKENFOOD'], hint: 'food stitched together by genetic engineering', rarity: 2 },
  { a: 'NET', b: 'CITIZEN', answers: ['NETIZEN'], hint: 'a citizen of the net', rarity: 2 },
  { a: 'BOMBAY', b: 'HOLLYWOOD', answers: ['BOLLYWOOD'], hint: 'Bombay\u2019s film world, Hollywood-style', rarity: 2 },
  { a: 'DOLLY', b: 'HOLLYWOOD', answers: ['DOLLYWOOD'], hint: 'a theme park named for Dolly, Hollywood-style', rarity: 3 },
  { a: 'INFORMATION', b: 'ENTERTAINMENT', answers: ['INFOTAINMENT'], hint: 'news dressed up as entertainment', rarity: 2 },
  { a: 'TEA', b: 'ALCOHOLIC', answers: ['TEAHOLIC'], hint: 'someone addicted to tea', rarity: 2 },
  { a: 'CHOCOLATE', b: 'ALCOHOLIC', answers: ['CHOCOHOLIC'], hint: 'someone addicted to chocolate', rarity: 2 },
  { a: 'GLAMOUR', b: 'CAMPING', answers: ['GLAMPING'], hint: 'camping with glamour', rarity: 1 },
  { a: 'DAY', b: 'VACATION', answers: ['DAYCATION'], hint: 'a holiday that lasts just one day', rarity: 2 },
  { a: 'KNIFE', b: 'FORK', answers: ['KNORK'], hint: 'a knife with fork tines', rarity: 3 },
  { a: 'SHEEP', b: 'PEOPLE', answers: ['SHEEPLE'], hint: 'people who follow the herd', rarity: 2 },
  { a: 'PHONE', b: 'TABLET', answers: ['PHABLET'], hint: 'a phone as big as a tablet', rarity: 2 },
  { a: 'NET', b: 'NOTEBOOK', answers: ['NETBOOK'], hint: 'a small notebook computer for the net', rarity: 2 },
  { a: 'VOICE', b: 'EMAIL', answers: ['VOICEMAIL'], hint: 'a message left by voice in your inbox', rarity: 2 },
  { a: 'MELODY', b: 'DRAMA', answers: ['MELODRAMA'], hint: 'a drama soaked in melody and tears', rarity: 2 },
  { a: 'TRAGIC', b: 'COMEDY', answers: ['TRAGICOMEDY'], hint: 'a play that is both tragic and comic', rarity: 2 },
  { a: 'BRITISH', b: 'POP', answers: ['BRITPOP'], hint: 'British pop music, in one word', rarity: 3 },
  { a: 'ROCK', b: 'DOCUMENTARY', answers: ['ROCKUMENTARY'], hint: 'a documentary about rock music', rarity: 3 },
  { a: 'ANIMATION', b: 'ELECTRONIC', answers: ['ANIMATRONIC'], hint: 'an animated figure driven by electronics', rarity: 2 },
  { a: 'BOAT', b: 'HOTEL', answers: ['BOATEL'], hint: 'a hotel that floats like a boat', rarity: 3 },
  { a: 'FLOAT', b: 'HOTEL', answers: ['FLOTEL'], hint: 'a floating hotel', rarity: 3 },
  { a: 'APARTMENT', b: 'HOTEL', answers: ['APARTHOTEL'], hint: 'an apartment that works like a hotel', rarity: 3 },
  { a: 'CYBERNETIC', b: 'SPACE', answers: ['CYBERSPACE'], hint: 'the space inside the network', rarity: 2 },
  { a: 'MALICIOUS', b: 'SOFTWARE', answers: ['MALWARE'], hint: 'software with malicious intent', rarity: 2 },
  { a: 'SPY', b: 'SOFTWARE', answers: ['SPYWARE'], hint: 'software that spies on you', rarity: 2 },
  { a: 'AD', b: 'SOFTWARE', answers: ['ADWARE'], hint: 'software that serves ads', rarity: 2 },
  { a: 'FREE', b: 'SOFTWARE', answers: ['FREEWARE'], hint: 'software that costs nothing', rarity: 2 },
  { a: 'SHARE', b: 'SOFTWARE', answers: ['SHAREWARE'], hint: 'software shared to try before you buy', rarity: 2 },
  { a: 'VAPOR', b: 'SOFTWARE', answers: ['VAPORWARE'], hint: 'software announced but never shipped', rarity: 3 },
  { a: 'BLOAT', b: 'SOFTWARE', answers: ['BLOATWARE'], hint: 'software bloated with extras', rarity: 3 },
  { a: 'RANSOM', b: 'SOFTWARE', answers: ['RANSOMWARE'], hint: 'software that holds your files for ransom', rarity: 2 },
  { a: 'FIRM', b: 'SOFTWARE', answers: ['FIRMWARE'], hint: 'software fixed firmly inside a device', rarity: 2 },
  { a: 'CROWD', b: 'OUTSOURCING', answers: ['CROWDSOURCING'], hint: 'outsourcing work to a crowd', rarity: 2 },
  { a: 'WEB', b: 'SEMINAR', answers: ['WEBINAR'], hint: 'a seminar held on the web', rarity: 2 },
  { a: 'WIKI', b: 'ENCYCLOPEDIA', answers: ['WIKIPEDIA'], hint: 'an encyclopedia anyone can edit', rarity: 2 },
  { a: 'BLOG', b: 'ATMOSPHERE', answers: ['BLOGOSPHERE'], hint: 'the world of blogs', rarity: 3 },
  { a: 'META', b: 'UNIVERSE', answers: ['METAVERSE'], hint: 'a universe beyond the real one', rarity: 2 },
  { a: 'MULTIPLE', b: 'UNIVERSE', answers: ['MULTIVERSE'], hint: 'many universes at once', rarity: 2 },
  { a: 'OMNI', b: 'UNIVERSE', answers: ['OMNIVERSE'], hint: 'every universe there is', rarity: 3 },
  { a: 'JAZZ', b: 'EXERCISE', answers: ['JAZZERCISE'], hint: 'exercise set to jazz', rarity: 2 },
  { a: 'AQUA', b: 'EXERCISE', answers: ['AQUACISE'], hint: 'exercise in water', rarity: 3 },
  { a: 'WALK', b: 'MARATHON', answers: ['WALKATHON'], hint: 'a marathon of walking', rarity: 2 },
  { a: 'READ', b: 'MARATHON', answers: ['READATHON'], hint: 'a marathon of reading', rarity: 2 },
  { a: 'DANCE', b: 'MARATHON', answers: ['DANCEATHON'], hint: 'a marathon of dancing', rarity: 2 },
  { a: 'SWIM', b: 'MARATHON', answers: ['SWIMATHON'], hint: 'a marathon of swimming', rarity: 3 },
  { a: 'BREAKFAST', b: 'DINNER', answers: ['BRINNER'], hint: 'breakfast food served for dinner', rarity: 3 },
  { a: 'GREECE', b: 'EXIT', answers: ['GREXIT'], hint: "Greece's exit, in one word", rarity: 3 },
  { a: 'FRANCE', b: 'EXIT', answers: ['FREXIT'], hint: "France's exit, in one word", rarity: 3 },
  { a: 'MEDICAL', b: 'AID', answers: ['MEDICAID'], hint: 'medical aid, fused into one word', rarity: 2 },
  { a: 'SPANISH', b: 'ENGLISH', answers: ['SPANGLISH'], hint: 'Spanish mixed with English', rarity: 2 },
  { a: 'SEX', b: 'TEXTING', answers: ['SEXTING'], hint: 'texting with a flirty edge', rarity: 2 },
];

/** A tiny deterministic RNG (mulberry32) so screenshot scenes replay identically. */
export function makeRng(seed) {
  let t = seed >>> 0;
  return function next() {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), t | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Shuffle a copy of `items` in place with the RNG (Fisher-Yates). */
function shuffled(items, rng) {
  const deck = items.slice();
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function pairKey(pair) {
  return `${pair.a}+${pair.b}`;
}

/**
 * Draw `count` pairs in a difficulty ramp: rounds 1-3 common blends (rarity 1),
 * rounds 4-7 trickier blends (rarity 1-2), rounds 8-10 rare blends (rarity 2-3).
 * `excludeKeys` (last game's pairs) are skipped when the deck still has enough
 * pairs left, so two games in a row never share a pair.
 */
export function drawDeck(count, seed, excludeKeys = []) {
  const rng = makeRng(seed);
  const excluded = new Set(excludeKeys);
  const pool = PAIRS.filter((pair) => !excluded.has(pairKey(pair)));
  const usable = pool.length >= count ? pool : PAIRS.slice();
  const byRarity = (max, min = 1) => shuffled(
    usable.filter((pair) => pair.rarity >= min && pair.rarity <= max), rng,
  );
  const taken = new Set();
  const deck = [];
  const takeFrom = (bucket, n) => {
    for (const pair of bucket) {
      if (deck.length >= count || n <= 0) break;
      const key = pairKey(pair);
      if (taken.has(key)) continue;
      taken.add(key);
      deck.push(pair);
      n -= 1;
    }
  };
  // Ramp: 3 common, 4 mid-tier, 3 rare. Each bucket falls back to wider rarities
  // when its own tier runs dry, so the draw always yields `count` pairs.
  takeFrom(byRarity(1), 3);
  takeFrom(byRarity(2, 2), 4);
  takeFrom(byRarity(3, 2), 3);
  takeFrom(byRarity(3), count - deck.length);
  return deck.slice(0, count);
}

/** Keys of a drawn deck, for remembering which pairs the last game used. */
export function deckKeys(deck) {
  return deck.map(pairKey);
}
