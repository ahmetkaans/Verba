/* js/achievements-data.js - achievements: the list, the saved store and the rules (which play or event earns which one); no screen code
   Provides: ACH_KEY, ACH_LIST, ACH_GROUPS, achBlank, achLoad, achSave, achDayKey, achStreak, achTopicNeeded, achTopicDone, achPlayFromQuiz, achPlayFromRecord, achApplyPlay, achBackfill, achEarnOne, achGroupIds
   Needs: CONFIG, loadPref, savePref, loadHistory, isTestGame, quizIsReal */
'use strict';
/* =========================================================================
 * ACHIEVEMENT RULES  (roadmap item 16; owner's decisions and approved mock-up 2026-12-10; docs/GAME_RESULTS.md, "Achievements")
 * A one-time event gives a trophy, forever. The store has a key of its own (lg-achievements): "Clear history" and "Reset calculation" never touch it.
 * Saved as { v:1, earned:{ id: time }, lv:{ id: level the trophy was earned in (its color; none = neutral) }, plays, types:[], diffs:[], levels:[], topics:{ "A1|vocabulary|0": ["mc|easy", ...] }, days:["2026-12-10", ...], peak, backfilled }.
 * Rules (the owner's list of 27, the seven hidden ones last):
 *   - every finished real quiz counts as a play (grammar too; a teacher-made test too, but only for the play counts, the days and Night Owl);
 *   - a try-out never counts (except Test Pilot, which needs one);
 *   - the first time the game starts with this feature it counts the plays already in the History and gives their trophies silently (achBackfill).
 * ========================================================================= */
const ACH_KEY = 'lg-achievements';
const ACH_GROUPS = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'];   // names: texts achGroup.g1 ...
// id = the key of its texts (ach.<id>.name / .tag). hidden: shown as "?????" until earned.
const ACH_LIST = [
  { id: 'firstSteps', group: 'g1' }, { id: 'helloVerba', group: 'g1' }, { id: 'wordDetective', group: 'g1' },
  { id: 'warmingUp', group: 'g2', plays: 10 }, { id: 'regular', group: 'g2', plays: 25 }, { id: 'dedicated', group: 'g2', plays: 50 }, { id: 'centurion', group: 'g2', plays: 100 },
  { id: 'flawless', group: 'g3' }, { id: 'noMercy', group: 'g3' }, { id: 'comeback', group: 'g3' },
  { id: 'fourOfAKind', group: 'g4' }, { id: 'allGears', group: 'g4' }, { id: 'topicMaster', group: 'g4' }, { id: 'levelUp', group: 'g4' },
  { id: 'threeInARow', group: 'g5' }, { id: 'weekWarrior', group: 'g5' },
  { id: 'cleanSlate', group: 'g6' }, { id: 'secondChance', group: 'g6' },
  { id: 'testPilot', group: 'g7', teacher: true }, { id: 'classIsOpen', group: 'g7', teacher: true },
  { id: 'lastSecond', group: 'g8', hidden: true }, { id: 'skipDay', group: 'g8', hidden: true }, { id: 'nightOwl', group: 'g8', hidden: true },
  { id: 'speedReader', group: 'g8', hidden: true }, { id: 'spookySeason', group: 'g8', hidden: true }, { id: 'behindTheScenes', group: 'g8', hidden: true },
  { id: 'heisenberg', group: 'g8', hidden: true },
];

function achBlank() {
  return { v: 1, earned: {}, lv: {}, plays: 0, types: [], diffs: [], levels: [], topics: {}, days: [], peak: 0, backfilled: false };
}

// The saved store (a damaged or unknown one is replaced by a blank one: trophies are never worth a crash). The first time there is none, it is built from the History.
function achLoad() {
  let store = null;
  try { store = JSON.parse(loadPref(ACH_KEY, 'null')); } catch (e) { store = null; }
  const ok = store && store.v === 1 && store.earned && typeof store.earned === 'object' && Array.isArray(store.days) && Array.isArray(store.types);
  if (ok) { if (!store.lv) store.lv = {}; return store; }
  store = achBlank();
  try { achBackfill(store); } catch (e) { /* the History is not readable: start blank */ }
  achSave(store);
  return store;
}

function achSave(store) {
  savePref(ACH_KEY, JSON.stringify(store));
}

const achGroupIds = (group) => ACH_LIST.filter((a) => a.group === group).map((a) => a.id);

// "2026-12-10" in the device's own time (a streak counts days by the local midnight).
function achDayKey(at) {
  const d = new Date(at);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

// How many days in a row end on `day` (the days are "YYYY-MM-DD" keys).
function achStreak(days, day) {
  const have = new Set(days);
  let n = 0;
  const d = new Date(`${day}T12:00:00`);
  while (have.has(achDayKey(d.getTime()))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// Every "type|difficulty" a topic has a real quiz for: Topic Master needs all of them.
function achTopicNeeded(level, category, topic) {
  const need = [];
  CONFIG.TYPES.forEach((ty) => CONFIG.DIFFICULTIES.forEach((df) => {
    if (quizIsReal({ level, category, topic, type: ty.id, difficulty: df.id })) need.push(`${ty.id}|${df.id}`);
  }));
  return need;
}

// A topic is finished (the tick on the topic list) when every question type it has a real quiz for was done at least once, in any
// difficulty. It reads this store, so "Clear history" never removes a tick.
function achTopicDone(store, level, category, topic) {
  const need = achTopicNeeded(level, category, topic).map((combo) => combo.split('|')[0]);
  const done = new Set((store.topics[`${level}|${category}|${topic}`] || []).map((combo) => combo.split('|')[0]));
  return need.length > 0 && need.every((type) => done.has(type));
}

// What the rules need to know about a finished quiz that is just ended (state.quiz / state.nav). Also: the result of one History record (achPlayFromRecord).
function achPlayFromQuiz(quiz, nav, now = Date.now()) {
  const recs = quiz.records;
  const first3 = recs.slice(0, 3);
  return {
    at: now, level: nav.level, category: nav.category, topic: nav.topic, type: nav.type, difficulty: nav.difficulty,
    test: isTestGame(nav), total: quiz.questions.length, over: Boolean(quiz.over),
    perfect: !quiz.over && recs.every((r) => r.status === 'correct'),
    skipped: recs.filter((r) => r.status === 'skipped').length,
    comeback: !quiz.over && first3.length === 3 && first3.every((r) => r.status === 'incorrect' || r.status === 'skipped'),
    ms: quiz.startedAt ? now - quiz.startedAt : null,
    lastSecond: Boolean(quiz.lastSecond),
  };
}

function achPlayFromRecord(rec) {
  const miss = new Map((rec.missed || []).map((m) => [m.n, m.status]));
  const first3 = [1, 2, 3].map((n) => miss.get(n));
  return {
    at: rec.at, level: rec.level, category: rec.category, topic: rec.topic, type: rec.type, difficulty: rec.difficulty,
    test: Boolean(rec.testData), total: rec.total, over: Boolean(rec.over),
    perfect: !rec.over && rec.score >= rec.max && (rec.counts ? rec.counts.correct === rec.total : true),
    skipped: rec.counts ? rec.counts.skipped : 0,
    comeback: !rec.over && first3.every((s) => s === 'incorrect' || s === 'skipped'),
    ms: null, lastSecond: false,   // not kept in the History: these two only count from now on
  };
}

// Applies one finished play to the store and returns the ids it earned now (store.earned[id] gets the play's time).
function achApplyPlay(store, p) {
  const before = new Set(Object.keys(store.earned));
  const give = (id) => { if (!store.earned[id]) { store.earned[id] = p.at; store.lv[id] = p.level; } };   // the trophy keeps the level of the play that earned it (its color)
  store.plays += 1;
  const day = achDayKey(p.at);
  if (!store.days.includes(day)) store.days = [...store.days, day].sort().slice(-60);
  if (!p.test) {
    if (CONFIG.TYPES.some((x) => x.id === p.type) && !store.types.includes(p.type)) store.types.push(p.type);   // AWL's mixed quiz is no type
    if (!store.diffs.includes(p.difficulty)) store.diffs.push(p.difficulty);
    if (CONFIG.LEVELS.includes(p.level) && !store.levels.includes(p.level)) store.levels.push(p.level);   // AWL is no level
    const key = `${p.level}|${p.category}|${p.topic}`;
    const combos = new Set(store.topics[key] || []);
    combos.add(`${p.type}|${p.difficulty}`);
    store.topics[key] = [...combos];
    if (achTopicNeeded(p.level, p.category, p.topic).every((c) => combos.has(c))) give('topicMaster');
    if (p.perfect) give('flawless');
    if (p.perfect && p.difficulty === 'veryhard') give('noMercy');
    if (p.comeback) give('comeback');
    if (p.lastSecond) give('lastSecond');
    if (!p.over && p.total === CONFIG.QUESTIONS_PER_QUIZ && p.ms !== null && p.ms < 60000) give('speedReader');
  }
  give('firstSteps');
  ACH_LIST.filter((a) => a.plays && store.plays >= a.plays).forEach((a) => give(a.id));
  if (store.types.length >= CONFIG.TYPES.length) give('fourOfAKind');
  if (store.diffs.length >= CONFIG.DIFFICULTIES.length) give('allGears');
  if (store.levels.length >= 2) give('levelUp');
  if (!p.test && p.skipped >= 5) give('skipDay');
  const streak = achStreak(store.days, day);
  if (streak >= 3) give('threeInARow');
  if (streak >= 7) give('weekWarrior');
  if (new Date(p.at).getHours() < 5) give('nightOwl');   // after midnight: 00:00 to 04:59
  return Object.keys(store.earned).filter((id) => !before.has(id));
}

// First start with achievements: the plays already in the History give their trophies silently (oldest first, each with its own date).
function achBackfill(store) {
  const saved = loadHistory();
  const plays = saved ? saved.plays.filter((r) => r.end === 'finished').slice().reverse() : [];
  plays.forEach((rec) => achApplyPlay(store, achPlayFromRecord(rec)));
  store.backfilled = true;
}

// A one-time event (not a quiz): returns true when it is new. level: the level it was earned in, or null (neutral color). The caller shows the pop-up.
function achEarnOne(store, id, at = Date.now(), level = null) {
  if (store.earned[id]) return false;
  store.earned[id] = at;
  if (level) store.lv[id] = level;
  return true;
}
