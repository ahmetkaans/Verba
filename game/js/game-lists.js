/* js/game-lists.js - the games lists (My playlist, the teacher's list) and the share codes: data only, no screen
   Provides: GAME_LISTS_KEY, GAME_MODE_KEY, GAME_KEY_RE, SIX_DIGITS_RE, HASH_CODE_RE, gameKey, parseGameKey, gameStatus, emptyGameList, addGame, removeGame, restoreGame, moveGame,
             finishGame, clearFinished, nextGame, gameCounts, cleanGameList, encodeGames, decodeGames, parseCode, codeFromHash, makeTeacherList,
             loadGameLists, saveGameLists, loadGameMode, saveGameMode, serviceCall, serviceError, createCode, createTestCode, openCode
   Needs: parseTestText, CONFIG, getTopics, quizIsReal, isLevelLocked, isPartLocked, loadPref, savePref */
'use strict';
/* =========================================================================
 * GAME LISTS  (owner's design, 2026-12-09: docs/ROADMAP_TEACHER_MODE.md; build plan step 1)
 * A game = one quiz: level, category, topic, question type, difficulty. Its KEY is a short text, e.g. "A2.v3.mc.2":
 *   level . category letter + topic number . type . difficulty number (1 Easy ... 4 Very Hard).
 * The topic number is the topic's place in its list (the same number the question bank uses), so a key never changes while the data files stay in order.
 * A list = { keys: [...] } (the order the player sees); the teacher's list also has finished: [...] (keys with a tick) and code (the six digits it came from).
 * Every function here takes a list and gives back a NEW list; nothing is saved unless saveGameLists() is called (the screens come in later steps).
 * The share service (a Google Sheet behind a small script, `.gitignore/drafts/sheet_service/`, later deployed) only stores keys: createCode() / openCode().
 * ========================================================================= */
const GAME_LISTS_KEY = 'lg-games';  // both lists in one saved text: {"v":1,"mine":{...},"teacher":{...} or null}
const GAME_MODE_KEY = 'lg-mode';    // 'student' or 'teacher'
const GAME_KEY_RE = new RegExp('^[A-C][12]\\.[a-z][0-9]{1,3}\\.(mc|fill|tf|match)\\.[1-4]$'); // the shape only; the service checks the same shape (written as text: the file-map check would read a bare end sign as a name)
const SIX_DIGITS_RE = new RegExp('^\\d{6}$');
const HASH_CODE_RE = new RegExp('^#(\\d{6})$');

// ---- one game <-> its key -------------------------------------------------
function gameKey(nav) {
  const code = CONFIG.GAMES_LIST_CATEGORY_CODES[nav.category];
  const diff = CONFIG.DIFFICULTIES.findIndex((d) => d.id === nav.difficulty) + 1;
  if (!code || !diff) return null;
  return `${nav.level}.${code}${nav.topic}.${nav.type}.${diff}`;
}

// A key -> { level, category, topic, type, difficulty } or null when it names nothing that exists.
function parseGameKey(key) {
  if (typeof key !== 'string' || !GAME_KEY_RE.test(key)) return null;
  const [level, section, type, diff] = key.split('.');
  const category = Object.keys(CONFIG.GAMES_LIST_CATEGORY_CODES).find((c) => CONFIG.GAMES_LIST_CATEGORY_CODES[c] === section[0]);
  const difficulty = CONFIG.DIFFICULTIES[Number(diff) - 1];
  const topic = Number(section.slice(1));
  if (!CONFIG.LEVELS.includes(level) || !category || !difficulty || !CONFIG.TYPES.some((x) => x.id === type)) return null;
  if (!CONFIG.CATEGORIES.some((c) => c.id === category)) return null;
  if (String(topic) !== section.slice(1) || topic >= getTopics({ level, category }).length) return null; // no leading zeros: one text per game
  return { level, category, topic, type, difficulty: difficulty.id };
}

// 'ok' (can be played now), 'missing' (names nothing), 'unfinished' (no real questions yet), 'locked' (a locked level or part).
function gameStatus(key) {
  const nav = parseGameKey(key);
  if (!nav) return 'missing';
  if (isLevelLocked(nav.level) || isPartLocked(nav.level, nav.category)) return 'locked';
  return quizIsReal(nav) ? 'ok' : 'unfinished';
}

// ---- a list ---------------------------------------------------------------
function emptyGameList() {
  return { keys: [] };
}

// Result of add/remove/move: { list, result }. result: 'added', 'duplicate', 'full', 'invalid' | 'removed', 'absent' | 'moved', 'same', 'range'.
function addGame(list, key) {
  if (!parseGameKey(key)) return { list, result: 'invalid' };
  if (list.keys.includes(key)) return { list, result: 'duplicate' };
  if (list.keys.length >= CONFIG.GAMES_LIST_MAX) return { list, result: 'full' };
  return { list: { ...list, keys: [...list.keys, key] }, result: 'added' };
}

// Removing a game also takes away its tick: adding it again is a new entry. index tells where it was, for Undo.
function removeGame(list, key) {
  const index = list.keys.indexOf(key);
  if (index < 0) return { list, result: 'absent', index: -1 };
  const next = { ...list, keys: list.keys.filter((k) => k !== key) };
  if (list.finished) next.finished = list.finished.filter((k) => k !== key);
  return { list: next, result: 'removed', index };
}

// Undo of a removal: the key goes back to its place (a place past the end means the end). Not for a full list or a key already there.
function restoreGame(list, key, index) {
  if (!parseGameKey(key) || list.keys.includes(key)) return { list, result: 'duplicate' };
  if (list.keys.length >= CONFIG.GAMES_LIST_MAX) return { list, result: 'full' };
  const keys = [...list.keys];
  keys.splice(Math.max(0, Math.min(index, keys.length)), 0, key);
  return { list: { ...list, keys }, result: 'added' };
}

function moveGame(list, from, to) {
  const n = list.keys.length;
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < 0 || from >= n || to >= n) return { list, result: 'range' };
  if (from === to) return { list, result: 'same' };
  const keys = [...list.keys];
  keys.splice(to, 0, keys.splice(from, 1)[0]);
  return { list: { ...list, keys }, result: 'moved' };
}

// A finished game gets a tick and moves to the end of the list (the screen shows it gliding there). Only the teacher's list keeps ticks.
function finishGame(list, key) {
  if (!list.keys.includes(key) || !list.finished || list.finished.includes(key)) return list;
  return { ...list, keys: [...list.keys.filter((k) => k !== key), key], finished: [...list.finished, key] };
}

function clearFinished(list) {
  return list.finished ? { ...list, finished: [] } : list;
}

// The next game of "Play all in order": the first key without a tick; null when every game has one (the button then reads "Play all again").
function nextGame(list) {
  const done = list.finished || [];
  return list.keys.find((k) => !done.includes(k)) || null;
}

function gameCounts(list) {
  const finished = list.finished ? list.keys.filter((k) => list.finished.includes(k)).length : 0;
  return { total: list.keys.length, finished, max: CONFIG.GAMES_LIST_MAX };
}

// A list from outside (saved text or a code): only real keys, no repeats, at most GAMES_LIST_MAX, ticks only on keys that are in it.
// Whether a game can be played now is NOT decided here (that changes with the data): the screens ask gameStatus().
function cleanGameList(raw) {
  const out = { keys: [] };
  const src = raw && typeof raw === 'object' ? raw : {};
  const keys = Array.isArray(src.keys) ? src.keys : [];
  for (const k of keys) {
    if (out.keys.length >= CONFIG.GAMES_LIST_MAX) break;
    if (parseGameKey(k) && !out.keys.includes(k)) out.keys.push(k);
  }
  if (Array.isArray(src.finished)) out.finished = src.finished.filter((k, i, a) => out.keys.includes(k) && a.indexOf(k) === i);
  if (typeof src.code === 'string' && SIX_DIGITS_RE.test(src.code)) out.code = src.code;
  return out;
}

// ---- the text a code holds ------------------------------------------------
function encodeGames(keys) {
  return keys.join('~');
}

// Text -> { keys, skipped: { missing, unfinished, locked, repeated, extra }, total } (total = how many keys the text held).
// A game that cannot be played is skipped and counted (owner: "skip them and tell the student how many").
function decodeGames(text) {
  const skipped = { missing: 0, unfinished: 0, locked: 0, repeated: 0, extra: 0 };
  const keys = [];
  const parts = typeof text === 'string' && text ? text.split('~') : [];
  for (const k of parts) {
    const status = gameStatus(k);
    if (status !== 'ok') skipped[status] += 1;
    else if (keys.includes(k)) skipped.repeated += 1;
    else if (keys.length >= CONFIG.GAMES_LIST_MAX) skipped.extra += 1;
    else keys.push(k);
  }
  return { keys, skipped, total: parts.length };
}

// What a student typed or pasted ("482 913", "482-913") -> six digits, or null.
function parseCode(input) {
  const digits = String(input === undefined || input === null ? '' : input).replace(/[\s-]/g, '');
  return SIX_DIGITS_RE.test(digits) ? digits : null;
}

// The address part after "#": "#482913" -> "482913", anything else -> null.
function codeFromHash(hash) {
  const m = HASH_CODE_RE.exec(String(hash || ''));
  return m ? m[1] : null;
}

// A new teacher's list from an opened code: no ticks.
function makeTeacherList(code, keys) {
  return { keys: [...keys], finished: [], code };
}

// ---- saving ---------------------------------------------------------------
// Damaged or missing text -> two empty lists (never an error). The teacher's list stays null until a code is opened.
function loadGameLists() {
  let saved = null;
  try { saved = JSON.parse(loadPref(GAME_LISTS_KEY, 'null')); } catch (e) { saved = null; }
  const ok = saved && typeof saved === 'object' && saved.v === 1;
  const src = ok && saved.mine && typeof saved.mine === 'object' ? saved.mine : null;
  const mine = cleanGameList(src ? { ...src, finished: Array.isArray(src.finished) ? src.finished : [] } : null);   // the ticks of the student's own list (Student mode only)
  mine.finished = mine.finished || [];
  delete mine.code;
  const teacher = ok && saved.teacher && typeof saved.teacher === 'object' ? cleanGameList({ ...saved.teacher, finished: saved.teacher.finished || [] }) : null;
  return { mine, teacher: teacher && teacher.code ? teacher : null };
}

function saveGameLists(lists) {
  savePref(GAME_LISTS_KEY, JSON.stringify({ v: 1, mine: { keys: lists.mine.keys, finished: lists.mine.finished || [] }, teacher: lists.teacher }));
}

function loadGameMode() {
  return loadPref(GAME_MODE_KEY, 'student') === 'teacher' ? 'teacher' : 'student';
}

function saveGameMode(mode) {
  savePref(GAME_MODE_KEY, mode === 'teacher' ? 'teacher' : 'student');
}

// ---- the share service ----------------------------------------------------
// Both calls give a promise of { ok: true, ... } or { ok: false, error } and never reject.
// error: 'no_service' (no address yet), 'network' (no internet, or Google too slow), 'busy', 'try_again', 'full' (the service said so),
//        'not_found', 'bad_code', 'unsupported' (a kind or version this game does not know), 'bad_answer'.
// fetchFn is only for tests.
function serviceCall(url, options, fetchFn) {
  if (!CONFIG.GAMES_SERVICE_URL) return Promise.resolve({ ok: false, error: 'no_service' });
  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), CONFIG.GAMES_SERVICE_TIMEOUT_MS) : null;
  const done = () => { if (timer) clearTimeout(timer); };
  return Promise.resolve()
    .then(() => fetchFn(url, controller ? { ...options, signal: controller.signal } : options))
    .then((response) => response.json())
    .then((answer) => { done(); return answer; }, () => { done(); return { ok: false, error: 'network' }; });
}

function serviceError(answer) {
  if (!answer || typeof answer !== 'object' || answer.ok !== false) return 'bad_answer';
  const known = ['not_found', 'bad_code', 'busy', 'try_again', 'full', 'network', 'no_service'];
  return known.includes(answer.error) ? answer.error : 'bad_answer';
}

// The same ordered keys always give the same code (the service sees to that). keys: real keys, at most GAMES_LIST_MAX. Gives a promise.
function createCode(keys, fetchFn = (typeof fetch === 'function' ? fetch : null)) {
  if (!keys.length || keys.length > CONFIG.GAMES_LIST_MAX || !keys.every((k) => parseGameKey(k))) return Promise.resolve({ ok: false, error: 'bad_answer' });
  if (!fetchFn) return Promise.resolve({ ok: false, error: 'network' });
  const body = JSON.stringify({ a: 'create', kind: 'games', v: 1, data: encodeGames(keys) });
  return serviceCall(CONFIG.GAMES_SERVICE_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body }, fetchFn).then((answer) => (
    answer && answer.ok === true && SIX_DIGITS_RE.test(String(answer.code)) ? { ok: true, code: String(answer.code) } : { ok: false, error: serviceError(answer) }
  ));
}

// A teacher-made test gets a six-digit code too (roadmap item 10). What is saved is the test's plain text (the format of js/test-format.js), so every
// reader checks it with the same strict parser. -> a promise of { ok: true, code } or { ok: false, error } ('bad_test' = the text has errors, answer.errors says which).
function createTestCode(text, fetchFn = (typeof fetch === 'function' ? fetch : null)) {
  const parsed = parseTestText(text);
  if (!parsed.ok) return Promise.resolve({ ok: false, error: 'bad_test', errors: parsed.errors });
  if (!fetchFn) return Promise.resolve({ ok: false, error: 'network' });
  const data = String(text).replace(/\r\n?/g, '\n').trim();
  const body = JSON.stringify({ a: 'create', kind: 'test', v: 1, data });
  return serviceCall(CONFIG.GAMES_SERVICE_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body }, fetchFn).then((answer) => (
    answer && answer.ok === true && SIX_DIGITS_RE.test(String(answer.code)) ? { ok: true, code: String(answer.code) } : { ok: false, error: serviceError(answer) }
  ));
}

// -> a promise of { ok: true, code, keys, skipped, total } (keys = the games that can be played here), or for a teacher-made test
// { ok: true, kind: 'test', code, test }, or { ok: false, error }.

function openCode(input, fetchFn = (typeof fetch === 'function' ? fetch : null)) {
  const code = parseCode(input);
  if (!code) return Promise.resolve({ ok: false, error: 'bad_code' });
  if (!fetchFn) return Promise.resolve({ ok: false, error: 'network' });
  return serviceCall(CONFIG.GAMES_SERVICE_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ a: 'open', code }) }, fetchFn).then((answer) => {
    if (answer && answer.ok === true) {
      if (answer.v === 1 && answer.kind === 'test' && typeof answer.data === 'string') {
        const parsed = parseTestText(answer.data);
        return parsed.ok ? { ok: true, kind: 'test', code, test: parsed.test } : { ok: false, error: 'unsupported' };
      }
      if (answer.kind !== 'games' || answer.v !== 1 || typeof answer.data !== 'string') return { ok: false, error: 'unsupported' };
      const decoded = decodeGames(answer.data);
      return { ok: true, code, keys: decoded.keys, skipped: decoded.skipped, total: decoded.total };
    }
    return { ok: false, error: serviceError(answer) };
  });
}
