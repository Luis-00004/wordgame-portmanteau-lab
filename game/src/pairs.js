// The portmanteau deck: two parent words, the classic blend(s) they make, a hint that
// describes the blend's meaning (never the blend itself), and how rare the blend is.
// Rarity 1 = everyday word, 2 = known but uncommon, 3 = a delightful oddity.
// Every game draws 10 of these, shuffled, so no two playthroughs are the same.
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

/** Draw `count` pairs from the deck in a shuffled order (Fisher-Yates with the RNG). */
export function drawDeck(count, seed) {
  const rng = makeRng(seed);
  const deck = PAIRS.slice();
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck.slice(0, count);
}
