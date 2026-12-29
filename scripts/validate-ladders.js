#!/usr/bin/env node
// Checks data/ladders-board.json (the Paramapada Sopanam board) for
// rules that would make the game unplayable or unfair. No dependencies.
const fs = require('fs');
const board = JSON.parse(fs.readFileSync('data/ladders-board.json', 'utf8'));
const LANGS = ['te', 'en', 'kn'];
const errors = [];
const err = (m) => errors.push(m);
const size = board.size;
if (!Array.isArray(board.rows) || board.rows.reduce((a, b) => a + b, 0) !== size) { console.log('✗ rows must add up to size\nFAILED'); process.exit(1); }
if (board.rows[board.rows.length - 1] !== 1) { console.log('✗ the top row must be the single summit square\nFAILED'); process.exit(1); }
if (board.layout) {
  const cells = board.layout.cells;
  if (cells.length !== size) err(`layout needs ${size} cells, found ${cells.length}`);
  const perRow = {};
  for (const [n, row] of cells) perRow[row] = (perRow[row] || 0) + 1;
  board.rows.forEach((w, r) => { if (perRow[r] !== w) err(`layout row ${r} has ${perRow[r]} cells, rows says ${w}`); });
  const seen = new Set(cells.map((c) => c[0]));
  for (let n = 1; n <= size; n++) if (!seen.has(n)) err(`layout is missing square ${n}`);
  for (const c of board.chakras || []) if (!seen.has(c.from)) err(`chakra ${c.id} starts on a square that is not on the board`);
}
const used = new Map(); // square -> role
const claim = (sq, role) => {
  if (!Number.isInteger(sq) || sq < 2 || sq > size) { err(`${role}: square ${sq} must be a whole number from 2 to ${size - 1}`); return; }
  if (used.has(sq)) err(`${role}: square ${sq} is already used as ${used.get(sq)}`);
  else used.set(sq, role);
};
const ids = new Set();
for (const l of board.ladders) {
  if (ids.has(l.id)) err(`duplicate id ${l.id}`); ids.add(l.id);
  if (!(l.top > l.foot)) err(`ladder ${l.id}: top must be above foot`);
  claim(l.foot, `ladder ${l.id} foot`); claim(l.top, `ladder ${l.id} top`);
}
for (const s of board.snakes) {
  if (ids.has(s.id)) err(`duplicate id ${s.id}`); ids.add(s.id);
  if (!(s.head > s.tail)) err(`snake ${s.id}: head must be above tail`);
  claim(s.head, `snake ${s.id} head`); claim(s.tail, `snake ${s.id} tail`);
}
for (const n of board.namaSquares) claim(n, `nama square`);
for (const c of board.chakras || []) claim(c.from, `chakra ${c.id} icon`);
for (const item of [...board.ladders, ...board.snakes]) {
  for (const f of ['name', 'meaning']) for (const lang of LANGS) {
    if (typeof item[f]?.[lang] !== 'string' || !item[f][lang].trim()) err(`${item.id}: missing ${f}.${lang}`);
  }
}
if (board.ladders.length < 6 || board.snakes.length < 6) err('need at least 6 ladders and 6 snakes');
console.log(errors.length ? errors.map((e) => `✗ ${e}`).join('\n') + '\nFAILED' : `PASSED: ${board.ladders.length} ladders, ${board.snakes.length} snakes, ${board.namaSquares.length} nama squares.`);
process.exitCode = errors.length ? 1 : 0;
