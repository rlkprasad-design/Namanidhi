// Local-device state: player identity (name-only, no login) and a
// local fallback tally so the app still works fully offline / before a
// Supabase project is configured.
//
// Puzzle/Japam logs and draw queues are namespaced per language (see
// LANGUAGE_KEY) AND per player name, so a shared family device switching
// names via "మార్చు"/"Change" gives each person their own independent
// difficulty ramp, draw-queue cycling, and local scoreboard totals -
// without the per-player split, one person's play history would leak
// into whoever switches to a different name next, and a "fresh" second
// player would inherit the first player's experience level instead of
// starting at the easy end themselves. This is also the fallback used
// before a Supabase backend is configured (or while offline) - once
// configured, both languages sync to the shared scoreboard too (see
// syncsToBackend in app.js), each kept as its own per-language,
// per-player tally there as well (Supabase's is keyed by player_id, not
// name, so it was never subject to this device-sharing bug).

const PLAYER_NAME_KEY = 'namanidhi.playerName';
const PLAYER_ID_KEY = 'namanidhi.playerId';
const INTRO_SEEN_KEY = 'namanidhi.introSeen';
const LANGUAGE_KEY = 'namanidhi.language';
const DRAW_QUEUES_KEY = 'namanidhi.drawQueues';
const STOTRAM_DRAW_QUEUES_KEY = 'namanidhi.stotramDrawQueues';
const WORD_EXPOSURE_KEY = 'namanidhi.wordExposure';
const LEGACY_MIGRATED_KEY = 'namanidhi.legacyDataMigrated';
const GENERAL_DIFFICULTY_FILTER_KEY = 'namanidhi.generalDifficultyFilter';
const TODAYS_PUZZLE_COMPLETION_KEY = 'namanidhi.todaysPuzzleCompletion';

function playerScopedKey(baseKey, playerName) {
  return `${baseKey}.${playerName || '_default'}`;
}

function puzzleLogKey(lang, playerName) {
  const base = lang === 'te' ? 'namanidhi.puzzleLog' : `namanidhi.puzzleLog.${lang}`;
  return playerScopedKey(base, playerName);
}

function japamLogKey(lang, playerName) {
  const base = lang === 'te' ? 'namanidhi.japamLog' : `namanidhi.japamLog.${lang}`;
  return playerScopedKey(base, playerName);
}

// One-time migration for devices that had data saved before per-player
// scoping existed: copies each older, unscoped key's data onto whoever is
// the CURRENTLY active player name at the moment this runs (call once,
// early at boot) - never lazily on every read, since that would make
// every subsequently-added new name on the device also inherit the
// original player's history instead of starting its own clean record.
// Safe to call on every boot; does nothing once the flag is set.
export function migrateLegacyDataOnce() {
  if (localStorage.getItem(LEGACY_MIGRATED_KEY) === '1') return;
  const currentPlayer = localStorage.getItem(PLAYER_NAME_KEY);
  if (currentPlayer) {
    const legacyKeys = [
      'namanidhi.puzzleLog', 'namanidhi.puzzleLog.en',
      'namanidhi.japamLog', 'namanidhi.japamLog.en',
      DRAW_QUEUES_KEY, STOTRAM_DRAW_QUEUES_KEY,
    ];
    for (const legacyKey of legacyKeys) {
      const legacy = localStorage.getItem(legacyKey);
      const scoped = playerScopedKey(legacyKey, currentPlayer);
      if (legacy !== null && localStorage.getItem(scoped) === null) {
        localStorage.setItem(scoped, legacy);
      }
    }
  }
  localStorage.setItem(LEGACY_MIGRATED_KEY, '1');
}

export function hasSeenIntro() {
  return localStorage.getItem(INTRO_SEEN_KEY) === '1';
}

export function markIntroSeen() {
  localStorage.setItem(INTRO_SEEN_KEY, '1');
}

export function getLanguage() {
  return localStorage.getItem(LANGUAGE_KEY);
}

export function setLanguage(lang) {
  localStorage.setItem(LANGUAGE_KEY, lang);
}

export function getPlayerName() {
  return localStorage.getItem(PLAYER_NAME_KEY);
}

export function setPlayerName(name) {
  localStorage.setItem(PLAYER_NAME_KEY, name.trim());
}

export function getPlayerId() {
  return localStorage.getItem(PLAYER_ID_KEY);
}

export function setPlayerId(id) {
  if (id) localStorage.setItem(PLAYER_ID_KEY, id);
}

// The per-difficulty "shuffle then cycle through every word before
// repeating" draw queues (see grid.js/app.js) used to live only in memory,
// so a word that had just been shown could resurface right after any page
// reload - closing the tab, the phone locking, etc. - which is normal,
// frequent behavior for casual daily play, not an edge case. Persisting
// them here makes the "no repeat until the tier fully cycles" guarantee
// hold across reloads too, not just within one continuous session.
function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}');
  } catch {
    return {};
  }
}

export function getPersistedDrawQueues(playerName) {
  return readJson(playerScopedKey(DRAW_QUEUES_KEY, playerName));
}

export function setPersistedDrawQueues(queues, playerName) {
  localStorage.setItem(playerScopedKey(DRAW_QUEUES_KEY, playerName), JSON.stringify(queues));
}

export function getPersistedStotramDrawQueues(playerName) {
  return readJson(playerScopedKey(STOTRAM_DRAW_QUEUES_KEY, playerName));
}

export function setPersistedStotramDrawQueues(queues, playerName) {
  localStorage.setItem(playerScopedKey(STOTRAM_DRAW_QUEUES_KEY, playerName), JSON.stringify(queues));
}

// How many times each word has been shown to this player, so a word can be
// retired from rotation once it's been asked MAX_WORD_EXPOSURES times (see
// grid.js) instead of cycling forever. Scoped per player (like the draw
// queues above) and further nested by `scopeKey` (e.g. "te::general" for
// the Puranas pool, or "te::rama-raksha" for a single stotram) since each
// pool's words are drawn - and should be capped - independently.
export function getWordExposureCounts(scopeKey, playerName) {
  const store = readJson(playerScopedKey(WORD_EXPOSURE_KEY, playerName));
  return store[scopeKey] || {};
}

export function recordWordExposures(words, scopeKey, playerName) {
  const store = readJson(playerScopedKey(WORD_EXPOSURE_KEY, playerName));
  const scoped = store[scopeKey] || {};
  for (const word of words) scoped[word] = (scoped[word] || 0) + 1;
  store[scopeKey] = scoped;
  localStorage.setItem(playerScopedKey(WORD_EXPOSURE_KEY, playerName), JSON.stringify(store));
}

// Which difficulty tiers (see grid.js's DIFFICULTIES) the Puranas/general
// pool draws from - defaults to all three (today's always-mixed behavior)
// until a player explicitly narrows it via the checkboxes on that mode's
// card. Scoped per player, not per language, since "I only want Diamond"
// is a preference about the player, not the script they're reading in.
export function getGeneralDifficultyFilter(playerName) {
  try {
    const list = JSON.parse(localStorage.getItem(playerScopedKey(GENERAL_DIFFICULTY_FILTER_KEY, playerName)) || '[]');
    return Array.isArray(list) && list.length ? list : ['easy', 'medium', 'difficult'];
  } catch {
    return ['easy', 'medium', 'difficult'];
  }
}

export function setGeneralDifficultyFilter(tiers, playerName) {
  localStorage.setItem(playerScopedKey(GENERAL_DIFFICULTY_FILTER_KEY, playerName), JSON.stringify(tiers));
}

// Marks Today's Puzzle as already played for this player+language+day, so
// reopening it later the same day shows the result they already got
// instead of handing them a second, fresh attempt at what's meant to be
// one shared daily puzzle. Scoped per player like the rest of this file -
// a guest who plays before naming themselves is scoped under the shared
// '_default' bucket (see playerScopedKey), same as every other guest-safe
// key here; if they later attach a name and reload the same day, they get
// a fresh attempt under their own name - an accepted, rare edge case
// rather than something worth a device-wide (cross-player) lock.
function todaysPuzzleCompletionKey(lang, playerName) {
  const base = lang === 'te' ? TODAYS_PUZZLE_COMPLETION_KEY : `${TODAYS_PUZZLE_COMPLETION_KEY}.${lang}`;
  return playerScopedKey(base, playerName);
}

export function getTodaysPuzzleCompletion(lang, playerName) {
  try {
    return JSON.parse(localStorage.getItem(todaysPuzzleCompletionKey(lang, playerName)) || 'null');
  } catch {
    return null;
  }
}

export function setTodaysPuzzleCompletion(lang, playerName, completion) {
  localStorage.setItem(todaysPuzzleCompletionKey(lang, playerName), JSON.stringify(completion));
}

function readLog(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
}

function appendLog(key, entry) {
  const list = readLog(key);
  list.push(entry);
  localStorage.setItem(key, JSON.stringify(list));
}

export function recordPuzzleProgressLocal(entry, lang = 'te', playerName) {
  appendLog(puzzleLogKey(lang, playerName), { ...entry, completed_at: new Date().toISOString() });
}

export function recordJapamLocal(entry, lang = 'te', playerName) {
  appendLog(japamLogKey(lang, playerName), { ...entry, occurred_at: new Date().toISOString() });
}

export function getLocalPuzzleTotals(lang = 'te', playerName) {
  const list = readLog(puzzleLogKey(lang, playerName));
  return {
    entriesFound: list.reduce((sum, e) => sum + (e.entries_found || 0), 0),
    pearls: list.reduce((sum, e) => sum + (e.pearls_found || 0), 0),
    gems: list.reduce((sum, e) => sum + (e.gems_found || 0), 0),
    diamonds: list.reduce((sum, e) => sum + (e.diamonds_found || 0), 0),
    puzzlesCompleted: list.length,
  };
}

// Counts calendar days from `dateStr` through today, inclusive of both
// ends - a first japam logged earlier today counts as 1 day of practice,
// not 0, so a same-day average shows the day's real count rather than
// being undefined or infinite.
export function daysElapsedInclusive(dateStr) {
  const start = new Date(dateStr);
  const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const today = new Date();
  const todayDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((todayDay - startDay) / 86400000) + 1;
}

// The daily average only counts days the player actually did japam, so
// days off (a count of zero) do not drag the average down.
function distinctActiveDays(list) {
  return new Set(list.filter((e) => (e.count || 0) > 0).map((e) => new Date(e.occurred_at).toDateString())).size;
}

export function getLocalJapamTotals(lang = 'te', playerName) {
  const list = readLog(japamLogKey(lang, playerName));
  const today = new Date().toDateString();
  const total = list.reduce((sum, e) => sum + (e.count || 0), 0);
  const activeDays = distinctActiveDays(list);
  return {
    total,
    today: list
      .filter((e) => new Date(e.occurred_at).toDateString() === today)
      .reduce((sum, e) => sum + (e.count || 0), 0),
    average: activeDays ? Math.round(total / activeDays) : 0,
  };
}

// Paramapada Sopanam (devotional Snakes and Ladders) tally, kept only on
// this device and per player name, same as the other local-only data.
function laddersStatsKey(playerName) {
  return playerScopedKey('namanidhi.laddersStats', playerName);
}

export function getLaddersStats(playerName) {
  const stored = readJson(laddersStatsKey(playerName));
  return {
    played: Number(stored.played) || 0,
    won: Number(stored.won) || 0,
    asked: Number(stored.asked) || 0,
    correct: Number(stored.correct) || 0,
  };
}

export function recordLaddersGame({ won, asked, correct }, playerName) {
  const stats = getLaddersStats(playerName);
  stats.played += 1;
  if (won) stats.won += 1;
  stats.asked += asked;
  stats.correct += correct;
  try {
    localStorage.setItem(laddersStatsKey(playerName), JSON.stringify(stats));
  } catch { /* storage unavailable: the game still works without a tally */ }
  return stats;
}
