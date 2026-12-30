/* js/sync-data.js - what Google sign-in will sync: collect it from the browser, combine two copies, write it back and
   pack it for the cloud. No network and no Google code here (.gitignore/plans/PLAN_google_sync.md).
   Provides: SYNC_VERSION, SYNC_KEY, SYNC_SETTINGS, syncRead, syncSnapshot, syncUnion, syncCombine, syncStats, syncAchievements,
             syncFocus, syncWrite, syncMark, syncMarkRemoved, syncPack, syncUnpack
   Needs: CONFIG, addToStats, cleanStats, emptyStats */
'use strict';
/* =========================================================================
 * CLOUD SYNC DATA  (owner's answers, 2026-12-30: games and achievements combine, the newest setting wins, what was
 *                   cleared stays cleared, a game is counted once, by its id)
 * A snapshot: { v, history, stats, achievements, focus, childProgress, games, draft, dictRecent, settings,
 *               marks: { historyClearedAt, statsResetAt, focusRemoved: { "level|word": time } }, counted: [game ids] }
 * ========================================================================= */
const SYNC_VERSION = 1;
const SYNC_KEY = 'lg-sync'; // this browser's sync notes: what was cleared or removed here, and when
// The settings that follow the player. SmartBoard mode, the developer unlock and backups belong to the device.
const SYNC_SETTINGS = ['lg-lang', 'lg-theme', 'lg-halloween', 'lg-muted', 'lg-say', 'lg-same-duration', 'lg-show-all',
  'lg-overall-view', 'lg-mode', 'lg-child'];

// Something was cleared here: remember when, so combining does not bring it back. Only once an account is used in this browser.
function syncMark(change) {
  try {
    if (!localStorage.getItem('lg-account')) return;
    const marks = syncRead((key) => localStorage.getItem(key), SYNC_KEY, {});
    change(marks, Date.now());
    localStorage.setItem(SYNC_KEY, JSON.stringify(marks));
  } catch (e) { /* storage blocked */ }
}

// The missed words that are no longer in the list.
function syncMarkRemoved(before, after) {
  const keyOf = (w) => `${w.level}|${w.word.toLowerCase()}`;
  const kept = new Set(after.map(keyOf));
  const gone = before.map(keyOf).filter((key) => !kept.has(key));
  if (gone.length) syncMark((marks, now) => { marks.focusRemoved = marks.focusRemoved || {}; gone.forEach((key) => { marks.focusRemoved[key] = now; }); });
}

// A saved text as data; `fallback` when it is missing or damaged.
function syncRead(read, key, fallback) {
  try {
    const value = JSON.parse(read(key));
    return value === null || value === undefined ? fallback : value;
  } catch (e) {
    return fallback;
  }
}

// read(key) -> the saved text or null.
function syncSnapshot(read) {
  const history = syncRead(read, 'lg-history', {});
  const marks = syncRead(read, SYNC_KEY, {});
  const settings = {};
  SYNC_SETTINGS.forEach((key) => { const text = read(key); if (text !== null) settings[key] = text; });
  return {
    v: SYNC_VERSION,
    history: (history.plays || []).filter((p) => p && p.id && !p.demo),
    stats: cleanStats(syncRead(read, 'lg-stats', null)),
    achievements: syncRead(read, 'lg-achievements', null),
    focus: syncRead(read, 'lg-focus', {}).words || [],
    childProgress: syncRead(read, 'lg-child-progress', {}),
    games: syncRead(read, 'lg-games', null),
    draft: syncRead(read, 'lg-maker-draft', null), // the half-written test of the test maker (owner: it follows the player)
    dictRecent: syncRead(read, 'lg-dict-recent', []),
    settings,
    marks: {
      historyClearedAt: marks.historyClearedAt || 0,
      statsResetAt: marks.statsResetAt || 0,
      focusRemoved: marks.focusRemoved || {},
    },
    counted: [],
  };
}

const syncUnion = (a, b) => [...new Set([...(a || []), ...(b || [])])];

// The totals: the cloud's, plus each game of this browser that the cloud has not counted yet.
function syncStats(local, cloud, fresh) {
  if (local.marks.statsResetAt > cloud.marks.statsResetAt) return local.stats; // reset here since: the old totals are gone
  if (!cloud.stats) return cloud.marks.statsResetAt > local.marks.statsResetAt ? emptyStats() : local.stats;
  const stats = JSON.parse(JSON.stringify(cloud.stats));
  let newest = stats.last;
  fresh.filter((p) => p.at > cloud.marks.statsResetAt).forEach((p) => {
    if (addToStats(stats, p) && (!newest || stats.last.at > newest.at)) newest = stats.last;
  });
  stats.last = newest;
  return stats;
}

// Trophies: everything either copy earned (the earlier date), counters without counting a game twice.
function syncAchievements(local, cloud, freshCount) {
  if (!local || !cloud) return local || cloud;
  const out = { ...cloud, earned: { ...cloud.earned }, lv: { ...cloud.lv }, topics: { ...cloud.topics } };
  Object.entries(local.earned || {}).forEach(([id, at]) => {
    if (!out.earned[id] || at < out.earned[id]) { out.earned[id] = at; if (local.lv && local.lv[id]) out.lv[id] = local.lv[id]; }
  });
  out.plays = (cloud.plays || 0) + freshCount;
  ['types', 'diffs', 'levels'].forEach((key) => { out[key] = syncUnion(cloud[key], local[key]); });
  out.days = syncUnion(cloud.days, local.days).sort().slice(-60);
  Object.entries(local.topics || {}).forEach(([key, combos]) => { out.topics[key] = syncUnion(out.topics[key], combos); });
  out.peak = Math.max(cloud.peak || 0, local.peak || 0);
  out.backfilled = Boolean(cloud.backfilled || local.backfilled);
  return out;
}

// Words you missed: both lists, the newest note of a word; a word removed after that note stays removed.
function syncFocus(local, cloud, removed) {
  const words = new Map();
  [...cloud, ...local].forEach((w) => {
    const key = `${w.level}|${w.word.toLowerCase()}`;
    if ((removed[key] || 0) >= w.at) return;
    if (!words.has(key) || words.get(key).at < w.at) words.set(key, w);
  });
  return [...words.values()].sort((a, b) => b.at - a.at).slice(0, CONFIG.FOCUS_MAX);
}

// local: this browser; cloud: the saved copy, or null the first time; changed: the keys changed here since the last sync.
// Returns the combined snapshot, or null when the cloud copy was made by a newer game (never overwrite it).
function syncCombine(local, cloud, changed = []) {
  const finished = (list) => list.filter((p) => p.end === 'finished');
  if (!cloud) return { ...local, counted: finished(local.history).map((p) => p.id).slice(0, CONFIG.SYNC_COUNTED_MAX) };
  if (cloud.v > SYNC_VERSION) return null;
  const marks = {
    historyClearedAt: Math.max(local.marks.historyClearedAt, cloud.marks.historyClearedAt),
    statsResetAt: Math.max(local.marks.statsResetAt, cloud.marks.statsResetAt),
    focusRemoved: { ...cloud.marks.focusRemoved },
  };
  Object.entries(local.marks.focusRemoved).forEach(([key, at]) => { marks.focusRemoved[key] = Math.max(at, marks.focusRemoved[key] || 0); });

  const plays = new Map();
  [...cloud.history, ...local.history].forEach((p) => {
    if (p.at > marks.historyClearedAt && (!plays.has(p.id) || p.end === 'finished')) plays.set(p.id, p);
  });
  const history = [...plays.values()].sort((a, b) => b.at - a.at).slice(0, CONFIG.HISTORY_MAX);
  const known = new Set([...cloud.counted, ...cloud.history.map((p) => p.id)]);
  const fresh = finished(local.history).filter((p) => !known.has(p.id)).sort((a, b) => a.at - b.at); // oldest first

  const children = { ...cloud.childProgress };
  Object.entries(local.childProgress).forEach(([key, n]) => { children[key] = Math.max(n, children[key] || 0); });
  const settings = { ...local.settings, ...cloud.settings };
  changed.forEach((key) => { if (key in local.settings) settings[key] = local.settings[key]; });

  return {
    v: SYNC_VERSION,
    history,
    stats: syncStats(local, { ...cloud, marks: cloud.marks }, fresh),
    achievements: syncAchievements(local.achievements, cloud.achievements, fresh.length),
    focus: syncFocus(local.focus, cloud.focus, marks.focusRemoved),
    childProgress: children,
    // the playlists are one setting: the newest wins, so a removed game does not come back
    games: changed.includes('lg-games') || !cloud.games ? local.games : cloud.games,
    // one draft, the newest wins; deleted here or there, it stays deleted
    draft: changed.includes('lg-maker-draft') || cloud.draft === undefined ? local.draft : cloud.draft,
    dictRecent: syncUnion(local.dictRecent, cloud.dictRecent).slice(0, CONFIG.DICTIONARY_RECENT),
    settings,
    marks,
    counted: syncUnion(fresh.map((p) => p.id).reverse(), cloud.counted).slice(0, CONFIG.SYNC_COUNTED_MAX),
  };
}

// write(key, text) saves; remove(key) deletes. Called only when no quiz is running.
function syncWrite(snap, write, remove) {
  const put = (key, value) => (value === null ? remove(key) : write(key, JSON.stringify(value)));
  put('lg-history', snap.history.length ? { v: 1, plays: snap.history } : null);
  if (snap.stats) put('lg-stats', snap.stats);
  if (snap.achievements) put('lg-achievements', snap.achievements);
  put('lg-focus', { v: 1, words: snap.focus });
  put('lg-child-progress', snap.childProgress);
  if (snap.games) put('lg-games', snap.games);
  put('lg-maker-draft', snap.draft || null);
  put('lg-dict-recent', snap.dictRecent);
  put(SYNC_KEY, snap.marks);
  Object.entries(snap.settings).forEach(([key, text]) => write(key, text));
}

// For the cloud: the newest CONFIG.SYNC_HISTORY_MAX games, compressed where the browser can.
async function syncPack(snap) {
  const text = JSON.stringify({ ...snap, history: snap.history.slice(0, CONFIG.SYNC_HISTORY_MAX) });
  if (typeof CompressionStream !== 'function') return { v: snap.v, z: 'none', data: text };
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return { v: snap.v, z: 'gzip', data: btoa(binary) };
}

// Returns the snapshot, or null when it cannot be read here (then nothing is changed).
async function syncUnpack(packed) {
  try {
    if (!packed || packed.v > SYNC_VERSION) return null;
    if (packed.z === 'none') return JSON.parse(packed.data);
    const bytes = Uint8Array.from(atob(packed.data), (c) => c.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return JSON.parse(await new Response(stream).text());
  } catch (e) {
    return null;
  }
}
