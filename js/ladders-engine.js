// Rules of Paramapada Sopanam (devotional Snakes and Ladders) with no DOM,
// so they can be exercised on their own. js/ladders.js is the screen
// that drives these.
//
// Rules:
//  - One die, squares 1 to 100. Reaching or passing 100 wins (the gentle rule).
//  - Stopping at the foot of a ladder (a virtue) climbs to its top.
//  - Stopping on a snake's head (a vice) slides to its tail, unless the
//    player answers a question correctly to escape the bite.
//  - Stopping on a Nama square (lotus) asks a question; a correct answer
//    earns an extra roll. A wrong answer costs nothing.

export const FINAL_SQUARE = 100;

export function buildBoard(data) {
  const jumps = new Map(); // square -> { kind, id, to }
  for (const l of data.ladders) jumps.set(l.foot, { kind: 'ladder', id: l.id, to: l.top });
  for (const s of data.snakes) jumps.set(s.head, { kind: 'snake', id: s.id, to: s.tail });
  return {
    size: data.size,
    ladders: data.ladders,
    snakes: data.snakes,
    jumps,
    nama: new Set(data.namaSquares),
    tiers: data.tiers,
  };
}

// Squares are numbered boustrophedon: row 0 (bottom) runs left to right,
// row 1 right to left, and so on. Returns { row, col } with row 0 at the bottom.
export function squareToRowCol(n) {
  const i = n - 1;
  const row = Math.floor(i / 10);
  const colInRow = i % 10;
  return { row, col: row % 2 === 0 ? colInRow : 9 - colInRow };
}

export function difficultyForSquare(n, board) {
  if (n <= board.tiers.easy[1]) return 'easy';
  if (n <= board.tiers.medium[1]) return 'medium';
  return 'difficult';
}

export function rollDie(rng = Math.random) {
  return 1 + Math.floor(rng() * 6);
}

// Where a roll takes a player, before any ladder, snake or Nama effect.
export function moveBy(position, roll) {
  return Math.min(FINAL_SQUARE, position + roll);
}

// What happens on stopping at `square`.
export function landingEffect(square, board) {
  if (square >= FINAL_SQUARE) return { type: 'win' };
  const jump = board.jumps.get(square);
  if (jump) return { type: jump.kind, id: jump.id, to: jump.to };
  if (board.nama.has(square)) return { type: 'nama' };
  return { type: 'plain' };
}

// How likely the computer is to know an answer, by difficulty.
export const COMPUTER_ACCURACY = { easy: 0.85, medium: 0.65, difficult: 0.45 };

export function computerAnswersCorrectly(difficulty, rng = Math.random) {
  return rng() < (COMPUTER_ACCURACY[difficulty] ?? 0.6);
}

function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// A multiple-choice question: the meaning is the clue, the options are names.
// `used` is a Set of words already asked this game (updated here). Falls back
// to other difficulties, then to repeats, if a tier runs out. Returns null
// only if the pool is too small to make a question at all.
export function buildQuestion(pool, difficulty, used, rng = Math.random, optionCount = 4) {
  if (!pool || pool.length < optionCount) return null;
  const order = [difficulty, ...['easy', 'medium', 'difficult'].filter((d) => d !== difficulty)];
  let candidates = [];
  for (const d of order) {
    candidates = pool.filter((e) => e.difficulty === d && !used.has(e.word));
    if (candidates.length) break;
  }
  if (!candidates.length) { used.clear(); candidates = pool.filter((e) => e.difficulty === difficulty); }
  if (!candidates.length) candidates = pool;
  const entry = candidates[Math.floor(rng() * candidates.length)];
  used.add(entry.word);

  const others = pool.filter((e) => e.word !== entry.word && e.meaning !== entry.meaning);
  const sameTier = shuffle(others.filter((e) => e.difficulty === entry.difficulty), rng);
  const rest = shuffle(others.filter((e) => e.difficulty !== entry.difficulty), rng);
  const distractors = [];
  const seen = new Set([entry.word]);
  for (const e of [...sameTier, ...rest]) {
    if (distractors.length >= optionCount - 1) break;
    if (seen.has(e.word)) continue;
    seen.add(e.word);
    distractors.push(e.word);
  }
  const options = shuffle([entry.word, ...distractors], rng);
  return { word: entry.word, meaning: entry.meaning, difficulty: entry.difficulty, options, correctIndex: options.indexOf(entry.word) };
}
