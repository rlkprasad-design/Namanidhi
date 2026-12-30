// Rules of Paramapada Sopanam (devotional Snakes and Ladders) with no DOM,
// so they can be exercised on their own. js/ladders.js is the screen
// that drives these.
//
// Rules:
//  - One die, 108 squares laid out as a pyramid; the single summit square
//    (108) is Paramapadam.
//  - The finish is exact: a roll that would go past 108 is not played and
//    the player stays where they are.
//  - Stopping at the foot of a ladder (a virtue) climbs to its top.
//  - Stopping on a snake's head (a vice) slides to its tail, unless the
//    player answers a hard question correctly to escape the bite.
//  - Stopping on a Nama square (lotus) asks a question of any difficulty;
//    a correct answer earns an extra roll. A wrong answer costs nothing.

export function buildBoard(data) {
  const jumps = new Map(); // square -> { kind, id, to }
  for (const l of data.ladders) jumps.set(l.foot, { kind: 'ladder', id: l.id, to: l.top });
  for (const s of data.snakes) jumps.set(s.head, { kind: 'snake', id: s.id, to: s.tail });
  return {
    size: data.size,
    rows: data.rows,
    chamberRows: data.chamberRows || [],
    chakras: data.chakras || [],
    ladders: data.ladders,
    snakes: data.snakes,
    jumps,
    nama: new Set(data.namaSquares),
  };
}

// Where a square sits in the pyramid. Row 0 is the base and runs left to
// right; row 1 runs right to left, and so on (boustrophedon). Returns
// { row, width, indexFromLeft }.
export function squareToRowCol(n, board) {
  let before = 0;
  for (let row = 0; row < board.rows.length; row++) {
    const width = board.rows[row];
    if (n <= before + width) {
      const i = n - before - 1;
      return { row, width, indexFromLeft: row % 2 === 0 ? i : width - 1 - i };
    }
    before += width;
  }
  throw new RangeError(`square ${n} is not on the board`);
}

// Row of a square (0 is the base row); -1 for the start, off the board.
export function rowOf(n, board) {
  return n < 1 ? -1 : squareToRowCol(n, board).row;
}

// The chakra band a square belongs to (index into board.chakras), or -1.
export function chakraOf(n, board) {
  return board.chakras.findIndex((c) => n >= c.from && n <= c.to);
}

export function rollDie(rng = Math.random) {
  return 1 + Math.floor(rng() * 6);
}

// The exact-finish rule: a roll that would pass the last square is not played.
export function moveBy(position, roll, board) {
  const target = position + roll;
  return target > board.size ? position : target;
}

// What happens on stopping at `square`.
export function landingEffect(square, board) {
  if (square === board.size) return { type: 'win' };
  const jump = board.jumps.get(square);
  if (jump) return { type: jump.kind, id: jump.id, to: jump.to };
  if (board.nama.has(square)) return { type: 'nama' };
  return { type: 'plain' };
}

// How likely the computer is to know an answer, by difficulty.
export const COMPUTER_ACCURACY = { easy: 0.85, medium: 0.65, difficult: 0.4 };

export function computerAnswersCorrectly(difficulty, rng = Math.random) {
  return rng() < (COMPUTER_ACCURACY[difficulty] ?? 0.6);
}

// ------------------------------------------------------------ questions

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Common spelling slips, as [pattern, replacement]. Each pattern is applied
// to one occurrence at a time, so every variant differs from the real name
// by a single small change (a long or short vowel sign, an aspirated or
// plain consonant, a retroflex or dental nasal, and so on).
const telugu = [
  ['ద', 'ధ'], ['ధ', 'ద'], ['త', 'థ'], ['థ', 'త'], ['ట', 'ఠ'], ['డ', 'ఢ'], ['క', 'ఖ'], ['గ', 'ఘ'],
  ['చ', 'ఛ'], ['జ', 'ఝ'], ['ప', 'ఫ'], ['బ', 'భ'], ['భ', 'బ'], ['శ', 'ష'], ['ష', 'స'], ['స', 'శ'],
  ['న', 'ణ'], ['ణ', 'న'], ['ల', 'ళ'], ['ళ', 'ల'],
  ['ి', 'ీ'], ['ీ', 'ి'], ['ు', 'ూ'], ['ూ', 'ు'], ['ె', 'ే'], ['ే', 'ె'], ['ొ', 'ో'], ['ో', 'ొ'],
];
const kannada = [
  ['ದ', 'ಧ'], ['ಧ', 'ದ'], ['ತ', 'ಥ'], ['ಥ', 'ತ'], ['ಟ', 'ಠ'], ['ಡ', 'ಢ'], ['ಕ', 'ಖ'], ['ಗ', 'ಘ'],
  ['ಚ', 'ಛ'], ['ಜ', 'ಝ'], ['ಪ', 'ಫ'], ['ಬ', 'ಭ'], ['ಭ', 'ಬ'], ['ಶ', 'ಷ'], ['ಷ', 'ಸ'], ['ಸ', 'ಶ'],
  ['ನ', 'ಣ'], ['ಣ', 'ನ'], ['ಲ', 'ಳ'], ['ಳ', 'ಲ'],
  ['ಿ', 'ೀ'], ['ೀ', 'ಿ'], ['ು', 'ೂ'], ['ೂ', 'ು'], ['ೆ', 'ೇ'], ['ೇ', 'ೆ'], ['ೊ', 'ೋ'], ['ೋ', 'ೊ'],
];
// Latin transliteration (the English pool is upper case). Regex sources so
// that a lone S is not turned into SHH, and so on.
const latin = [
  ['(?<!A)A(?!A)', 'AA'], ['AA', 'A'], ['(?<!E)I(?!I)', 'EE'], ['EE', 'I'], ['(?<!O)U(?!U)', 'OO'], ['OO', 'U'],
  ['T(?!H)', 'TH'], ['TH', 'T'], ['D(?!H)', 'DH'], ['DH', 'D'], ['B(?!H)', 'BH'], ['BH', 'B'],
  ['K(?!H)', 'KH'], ['KH', 'K'], ['G(?!H)', 'GH'], ['GH', 'G'], ['S(?!H)', 'SH'], ['SH', 'S'],
  ['V', 'W'], ['W', 'V'],
];

function scriptOf(word) {
  for (const ch of word) {
    const c = ch.codePointAt(0);
    if (c >= 0x0c00 && c <= 0x0c7f) return telugu;
    if (c >= 0x0c80 && c <= 0x0cff) return kannada;
  }
  return latin;
}

// Every single-change misspelling of `word`.
export function spellingVariants(word) {
  const rules = scriptOf(word);
  const out = new Set();
  for (const [from, to] of rules) {
    const re = new RegExp(from, 'g');
    let m;
    while ((m = re.exec(word)) !== null) {
      out.add(word.slice(0, m.index) + to + word.slice(m.index + m[0].length));
      if (m[0].length === 0) re.lastIndex += 1;
    }
  }
  out.delete(word);
  return [...out];
}

function editDistance(a, b) {
  const x = [...a];
  const y = [...b];
  let prev = Array.from({ length: y.length + 1 }, (_, i) => i);
  for (let i = 1; i <= x.length; i++) {
    const cur = [i];
    for (let j = 1; j <= y.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[y.length];
}

// Real names from the pool that look or sound most like `word`.
function similarNames(word, pool, taken, rng, count) {
  const scored = pool
    .filter((e) => e.word !== word && !taken.has(e.word))
    .map((e) => ({ w: e.word, d: editDistance(word, e.word) + rng() * 0.9 }))
    .sort((p, q) => p.d - q.d);
  const picks = [];
  for (const s of scored) {
    if (picks.length >= count) break;
    if (!taken.has(s.w) && !picks.includes(s.w)) picks.push(s.w);
  }
  return picks;
}

// Names that belong together. Options are drawn from the same group as the
// right answer, so they feel related. `group` is set by the game for the
// packs; the main bank uses its `source`.
const SOURCE_GROUPS = {
  mahabharata: 'mahabharata', ramayana: 'ramayana', bhagavatam: 'purana', purana: 'purana',
  ganesha: 'family', karthikeya: 'family', shiva_family: 'family', kshetram: 'kshetram', bhakti: 'bhakti',
};
export function groupOf(e) {
  return e.group || SOURCE_GROUPS[e.source] || null;
}

// A multiple-choice question: the meaning is the clue, the options are names.
//
//   difficulty  'easy' | 'medium' | 'difficult', or null for any difficulty.
//   confusing   true: the wrong options are tricky: spelling slips of the
//               right name plus real names that look or sound alike.
//               false: plain options drawn from the pool.
//   strict      stay inside `difficulty` even when it runs low (the used list
//               for that difficulty is reset instead of dropping to easier ones).
//
// `used` is a Set of words already asked this game (updated here). Returns
// null only if the pool is too small to make a question at all.
export function buildQuestion(pool, difficulty, used, rng = Math.random, opts = {}) {
  const { confusing = false, strict = false, optionCount = 4 } = opts;
  if (!pool || pool.length < optionCount) return null;

  let candidates = [];
  if (difficulty == null) {
    candidates = pool.filter((e) => !used.has(e.word));
  } else {
    const order = strict ? [difficulty] : [difficulty, ...['easy', 'medium', 'difficult'].filter((d) => d !== difficulty)];
    for (const d of order) {
      candidates = pool.filter((e) => e.difficulty === d && !used.has(e.word));
      if (candidates.length) break;
    }
  }
  if (!candidates.length) {
    pool.forEach((e) => { if (difficulty == null || e.difficulty === difficulty) used.delete(e.word); });
    candidates = pool.filter((e) => difficulty == null || e.difficulty === difficulty);
  }
  if (!candidates.length) candidates = pool;
  const entry = candidates[Math.floor(rng() * candidates.length)];
  used.add(entry.word);

  const realWords = new Set(pool.map((e) => e.word));
  const taken = new Set([entry.word]);
  const wrong = [];

  const g = groupOf(entry);
  const kin = (list) => (g ? list.filter((e) => groupOf(e) === g) : []);
  if (confusing) {
    const slips = shuffle(spellingVariants(entry.word).filter((v) => !realWords.has(v)), rng).slice(0, 2);
    slips.forEach((v) => { taken.add(v); wrong.push(v); });
    const want = optionCount - 1 - wrong.length;
    const pool2 = pool.filter((e) => e.meaning !== entry.meaning);
    // look-alike names from the same group first, then from anywhere
    similarNames(entry.word, kin(pool2), taken, rng, want).forEach((w) => { taken.add(w); wrong.push(w); });
    if (wrong.length < optionCount - 1) {
      similarNames(entry.word, pool2, taken, rng, optionCount - 1 - wrong.length).forEach((w) => { taken.add(w); wrong.push(w); });
    }
  } else {
    // same group and tier first, then same group, then same tier, then the rest
    const others = pool.filter((e) => e.word !== entry.word && e.meaning !== entry.meaning);
    const inGroup = new Set(kin(others));
    const tier = (e) => e.difficulty === entry.difficulty;
    const tiers = [
      shuffle(others.filter((e) => inGroup.has(e) && tier(e)), rng),
      shuffle(others.filter((e) => inGroup.has(e) && !tier(e)), rng),
      shuffle(others.filter((e) => !inGroup.has(e) && tier(e)), rng),
      shuffle(others.filter((e) => !inGroup.has(e) && !tier(e)), rng),
    ];
    for (const e of tiers.flat()) {
      if (wrong.length >= optionCount - 1) break;
      if (taken.has(e.word)) continue;
      taken.add(e.word);
      wrong.push(e.word);
    }
  }
  const options = shuffle([entry.word, ...wrong], rng);
  return { word: entry.word, meaning: entry.meaning, difficulty: entry.difficulty, options, correctIndex: options.indexOf(entry.word) };
}
