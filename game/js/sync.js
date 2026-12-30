/* js/sync.js - the signed-in account: when to save, combining with the cloud copy, signing in and out, deleting.
   The screens are in js/account-ui.js, the Google code in js/cloud.js, the combining rules in js/sync-data.js.
   Provides: ACCOUNT_KEY, account, accountEnabled, accountNotes, accountSignature, accountHasLocal, accountSync, accountRemember, accountStart, accountSignIn, accountSignOut, accountDelete, accountCheck, accountChanged, accountSeen, accountBusyScreen, accountReload, accountSyncOnce, accountFailed, accountForget, ACCOUNT_DATA, ACCOUNT_BACKUPS, accountRead, accountWrite, accountRemove, stableText, accountRunning
   Needs: CONFIG, state, cloudLink, syncSnapshot, syncCombine, syncWrite, syncPack, syncUnpack, SYNC_SETTINGS, SYNC_KEY, hashString, loadPref, savePref,
          setLanguage, setTheme, setHalloween, setMuted, setSayWords, setSameDuration, setChild, setMode, loadGameMode, loadGameLists,
          accountRender, accountAsk, showNote, t, $, WELCOME */
'use strict';
/* =========================================================================
 * ACCOUNT  (owner, 2026-12-30: optional, 18 and older; games combine, the newest setting wins)
 * One function, accountSync(), does every save and every pull: read the cloud copy, combine, write both, in one transaction.
 * The browser keeps "lg-account": who is signed in here and what was last saved (to see which settings changed since).
 * ========================================================================= */
const ACCOUNT_KEY = 'lg-account';
// The saved data that follows the player (the settings are SYNC_SETTINGS), and the backups that leave with it.
const ACCOUNT_DATA = ['lg-history', 'lg-stats', 'lg-achievements', 'lg-focus', 'lg-child-progress', 'lg-games', 'lg-dict-recent', 'lg-maker-draft'];
const ACCOUNT_BACKUPS = ['lg-history-backup', 'lg-stats-backup'];

const account = {
  status: 'out',        // 'out' | 'busy' | 'in'
  user: null,           // { uid, name, email }
  adult: false,         // the "18 or older" tick (never saved in the browser; the cloud record keeps the date)
  error: '',            // a key of the account texts
  saving: false,
  verified: false,      // Google has confirmed this player in this visit; nothing is sent to the cloud before
  starting: 0,          // the newest start-up check (an older answer is ignored)
  unsaved: false,       // the last save did not reach the cloud
  savedAt: 0,
  seenSignature: null,  // the saved data as it was after the last sync
  writes: [],           // times of the last writes: a fault must not write in a loop
};

// The website only; for the public only when CONFIG.GOOGLE_SIGNIN is true (owner's word needed), on this computer always.
function accountEnabled() {
  if (!/^https?:$/.test(location.protocol) || /playtest/.test(location.search)) return false;
  return CONFIG.GOOGLE_SIGNIN || ['localhost', '127.0.0.1'].includes(location.hostname);
}

const accountRead = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };
const accountWrite = (key, text) => { localStorage.setItem(key, text); };
const accountRemove = (key) => { localStorage.removeItem(key); };

function accountNotes() {
  try { return JSON.parse(accountRead(ACCOUNT_KEY)) || null; } catch (e) { return null; }
}

// Everything synced, as one text: it differs exactly when something was saved in this browser.
function accountSignature() {
  return JSON.stringify([...ACCOUNT_DATA, ...SYNC_SETTINGS].map(accountRead));
}

// The settings, playlists and test draft that changed here since the last sync (none before the first one).
function accountChanged(seen) {
  if (!seen) return [];
  return [...SYNC_SETTINGS, 'lg-games', 'lg-maker-draft'].filter((key) => hashString(String(accountRead(key))) !== seen[key]);
}

function accountSeen() {
  return Object.fromEntries([...SYNC_SETTINGS, 'lg-games', 'lg-maker-draft'].map((key) => [key, hashString(String(accountRead(key)))]));
}

// Is there anything of a player in this browser (settings do not count)?
function accountHasLocal() {
  const s = syncSnapshot(accountRead);
  return Boolean(s.history.length || (s.stats && s.stats.plays) || (s.achievements && Object.keys(s.achievements.earned || {}).length)
    || s.focus.length || Object.keys(s.childProgress).length || (s.games && s.games.mine && s.games.mine.keys.length) || s.draft);
}

const stableText = (value) => JSON.stringify(value, (key, v) => (v && typeof v === 'object' && !Array.isArray(v)
  ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v));

// Never change anything under a running quiz or an open question; the welcome pop-up is fine.
function accountBusyScreen() {
  return state.screen === 'quiz' || (!$('#modal-overlay').hidden && !WELCOME.open);
}

// The saved data was replaced: the parts that keep a copy in memory read it again, and the screen is drawn anew.
function accountReload() {
  setTheme(loadPref('lg-theme', 'auto'), false);
  setHalloween(loadPref('lg-halloween', '0') === '1', false);
  if (accountRead('lg-muted') !== null) setMuted(accountRead('lg-muted') === '1');   // these two save: never invent a choice
  if (accountRead('lg-say') !== null) setSayWords(accountRead('lg-say') === '1');
  setSameDuration(loadPref('lg-same-duration', '0') === '1', false);
  setMode(loadGameMode(), false);
  state.lists = loadGameLists();
  setChild(loadPref('lg-child', '0') === '1', false);
  setLanguage(loadPref('lg-lang', 'en'), false);
}

let accountRunning = null;

// One save and pull. Gives true when the browser and the cloud agree afterwards.
function accountSync() {
  if (accountRunning) return accountRunning;
  accountRunning = accountSyncOnce().finally(() => { accountRunning = null; accountRender(); });
  return accountRunning;
}

async function accountSyncOnce() {
  const notes = accountNotes();
  if (account.status !== 'in' || !account.user || !account.verified) return false;
  if (!notes || notes.uid !== account.user.uid) { account.status = 'out'; account.user = null; return false; } // signed out in another tab
  if (accountBusyScreen()) return false;
  const now = Date.now();
  account.writes = account.writes.filter((at) => now - at < 600000);
  if (account.writes.length >= CONFIG.SYNC_MAX_WRITES) return false;
  const before = accountSignature();
  const local = syncSnapshot(accountRead);
  const changed = accountChanged(notes.seen);
  let combined = null;
  account.saving = true;
  accountRender();
  try {
    await cloudLink.update(account.user.uid, async (record) => {
      const saved = record ? await syncUnpack(record) : null;
      if (record && !saved) throw Object.assign(new Error('unreadable'), { code: record.v > local.v ? 'newer' : 'unreadable' });
      combined = syncCombine(local, saved, changed);
      if (!combined) throw Object.assign(new Error('newer'), { code: 'newer' });
      const packed = await syncPack(combined);
      if (saved && stableText(await syncUnpack(packed)) === stableText(saved)) return null; // nothing new for the cloud
      account.writes.push(now);
      return packed;
    });
  } catch (e) {
    account.saving = false;
    accountFailed(e);
    return false;
  }
  account.saving = false;
  // Saved data changed while the cloud was answering, a quiz started, or the player left: keep the browser as it is; the next run combines.
  const still = accountNotes();
  if (account.status === 'in' && !still) return false;
  if (accountSignature() !== before || accountBusyScreen() || !still || still.uid !== account.user.uid) return false;
  try {
    syncWrite(combined, accountWrite, accountRemove);
  } catch (e) {
    account.error = 'accountErrFull';
    return false;
  }
  const after = accountSignature();
  if (after !== before) accountReload();
  account.seenSignature = accountSignature();
  savePref(ACCOUNT_KEY, JSON.stringify({ ...still, seen: accountSeen() }));
  if (account.unsaved) showNote(t('accountSavedNote'));
  account.unsaved = false;
  account.error = '';
  account.savedAt = Date.now();
  return true;
}

function accountFailed(e) {
  const code = String((e && e.code) || '');
  if (code === 'newer') account.error = 'accountErrNewer';
  else if (code === 'unreadable') account.error = 'accountErrRead';
  else if (/unavailable|network|offline|deadline/.test(code) || !navigator.onLine) account.error = 'accountErrNetwork';
  else account.error = 'accountErrSave';
  account.unsaved = true;
  account.seenSignature = accountSignature(); // tried: again after the next change, when back online or back on the tab
}

// What this browser remembers of the signed-in player, so the card can show before (or without) Google's answer.
function accountRemember(user, seen) {
  savePref(ACCOUNT_KEY, JSON.stringify({ uid: user.uid, name: user.name, email: user.email, photo: user.photo || '', seen }));
}

// At start-up, when back online or back on the tab, and after js/cloud.js is replaced in a test: is someone signed in here?
async function accountStart() {
  const notes = accountNotes();
  if (!accountEnabled() || !notes) return;
  const turn = ++account.starting;
  if (notes.email) {
    account.user = { uid: notes.uid, name: notes.name, email: notes.email, photo: notes.photo };
    account.status = 'in';
    account.saving = true;
  } else {
    account.status = 'busy';
  }
  accountRender();
  try {
    const user = await cloudLink.restore();
    if (turn !== account.starting) return;
    account.saving = false;
    if (user && user.uid === notes.uid) {
      account.user = user;
      account.status = 'in';
      account.verified = true;
      accountRemember(user, notes.seen);
      await accountSync();
    } else {
      account.status = 'out'; // Google says nobody (or someone else) is signed in here
      account.user = null;
    }
  } catch (e) {
    // offline or Google's code blocked: still this player, to be synced later
    if (turn !== account.starting) return;
    account.saving = false;
    if (notes.email) {
      account.unsaved = true;
    } else {
      account.status = 'out';
      account.error = 'accountErrNetwork';
    }
  }
  accountRender();
}

// Called by the Google button (a tap: the pop-up may open).
async function accountSignIn() {
  if (!account.adult || account.status === 'busy') return;
  account.status = 'busy';
  account.error = '';
  accountRender();
  try {
    const user = await cloudLink.signIn();
    const notes = accountNotes();
    // Another person's games must never slip into this account unasked (shared computers).
    if (accountHasLocal() && (!notes || notes.uid !== user.uid) && !(await accountAsk('combine'))) {
      await cloudLink.signOut();
      account.status = 'out';
      accountRender();
      return;
    }
    accountRemember(user, notes && notes.uid === user.uid ? notes.seen : null);
    if (!notes || notes.uid !== user.uid) accountRemove(SYNC_KEY);
    account.user = user;
    account.status = 'in';
    account.verified = true;
    account.starting += 1;
    await accountSync();
  } catch (e) {
    const code = String((e && e.code) || '');
    account.status = 'out';
    if (/popup-closed|cancelled-popup|user-cancelled/.test(code)) account.error = '';
    else if (/popup-blocked/.test(code)) account.error = 'accountErrPopup';
    else account.error = /network/.test(code) || !navigator.onLine ? 'accountErrNetwork' : 'accountErrSignIn';
  }
  accountRender();
}

function accountForget() {
  [ACCOUNT_KEY, SYNC_KEY].forEach(accountRemove);
  account.starting += 1;
  Object.assign(account, { status: 'out', verified: false, saving: false, user: null, adult: false, unsaved: false, savedAt: 0, seenSignature: null, error: '' });
}

// remove: also take this player's data out of this browser (only once it is safely in the account).
async function accountSignOut(remove) {
  if (remove) {
    if (accountRunning) await accountRunning;
    if (!(await accountSync())) {
      account.error = 'accountErrKeep';
      accountRender();
      return false;
    }
  }
  account.status = 'busy';
  try { await cloudLink.signOut(); } catch (e) { /* offline: forgotten here anyway */ }
  accountForget();
  if (remove) {
    [...ACCOUNT_DATA, ...ACCOUNT_BACKUPS].forEach(accountRemove);
    accountReload();
  }
  accountRender();
  return true;
}

// "Delete my data": the cloud record and the sign-in. The data in this browser stays.
async function accountDelete() {
  if (accountRunning) await accountRunning;
  account.status = 'busy';
  account.error = '';
  accountRender();
  try {
    await cloudLink.destroy(account.user.uid);
    accountForget();
    showNote(t('accountDeleted'));
  } catch (e) {
    account.status = 'in';
    account.error = /popup/.test(String(e && e.code)) ? 'accountErrPopup' : 'accountErrDelete';
  }
  accountRender();
}

// Every few seconds: save when something changed.
function accountCheck() {
  if (account.status === 'in' && account.seenSignature !== accountSignature()) accountSync();
}

if (accountEnabled()) {
  setInterval(accountCheck, CONFIG.SYNC_CHECK_MS);
  // the connection drops: what is not saved yet waits (js/web-app.js says so); saving it later is announced
  window.addEventListener('offline', () => { if (account.status === 'in') { account.unsaved = true; accountRender(); } });
  window.addEventListener('online', () => { if (account.verified) accountSync(); else accountStart(); });
  document.addEventListener('visibilitychange', () => {
    if (account.status !== 'in') return;
    if (!account.verified) { if (document.visibilityState === 'visible') accountStart(); return; }
    if (document.visibilityState === 'hidden') accountCheck();
    else if (Date.now() - account.savedAt > CONFIG.SYNC_PULL_MIN_MS) accountSync();
  });
}
