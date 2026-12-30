/* js/web-app.js - the website as an app: no new exercise while offline, and "Add to Home Screen" (never in a
   double-clicked copy, which stays offline as before)
   Provides: onWebsite, offlineNow, offlineStopsStart, offlineNote, openOfflineNotice, connectionBack, isPhone, isInstalled,
             installOffered, installApp, initWebApp, installEvent
   Needs: state, $, el, t, openModal, closeModal, modalState, showNote, showScreen, refreshSettings, account */
'use strict';
/* =========================================================================
 * WEB APP  (owner, 2026-12-30: a new exercise cannot start offline; a running one can be finished; a phone can keep the
 *           website on its Home Screen)
 * ========================================================================= */
let installEvent = null; // the browser's own "install this app" offer (Android, some desktops); iPhone has none

function onWebsite() {
  return location.protocol === 'http:' || location.protocol === 'https:';
}

function offlineNow() {
  return onWebsite() && navigator.onLine === false;
}

// The connection drops: only the small bar of "My playlist" (owner: a pop-up would distract in a game); the timer runs on.
function offlineNote() {
  const signedIn = account.status === 'in';                                 // a signed-in player: saved to the account later
  showNote(t(state.screen === 'quiz' ? 'offlineSaved' : signedIn ? 'accountErrNetwork' : 'offlineNote'));   // in a game: the result stays on the device
  if (state.screen === 'quiz') $('#note-bar').classList.add('is-wide');             // phones: two even, centred lines
}

// The pop-up "please connect": only when someone tries to start an exercise.
function openOfflineNotice() {
  openModal({
    kind: 'offline',
    title: t('offlineNote'),
    body: el('p', { class: 'net-note', text: t('offlineStart') }),
    buttons: [{ label: t('ok'), primary: true, onClick: closeModal }],
    dismissible: true,
  });
}

// The connection is back: that pop-up goes by itself.
function connectionBack() {
  if (modalState.kind === 'offline') closeModal();
}

// Asked by startQuiz() before anything changes: true = no connection, nothing starts.
function offlineStopsStart() {
  if (!offlineNow()) return false;
  state.pendingList = null;
  closeModal();
  if (state.screen === 'quiz') showScreen('level'); // Retry after a time-out: the finished game is left
  openOfflineNotice();
  return true;
}

function isPhone() {
  return window.matchMedia('(pointer: coarse)').matches && Math.min(window.screen.width, window.screen.height) < 600;
}

// Already opened from the Home Screen?
function isInstalled() {
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

// The Settings card shows only on a phone, on the website, when the game is not installed yet.
function installOffered() {
  return onWebsite() && isPhone() && !isInstalled();
}

// Android offers its own window; elsewhere the steps are told (an iPhone can only be added through the Share menu).
function installApp() {
  if (installEvent) {
    const offer = installEvent;
    installEvent = null; // the browser lets an offer be used once
    offer.prompt();
    return;
  }
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent);
  openModal({
    title: t('installName'),
    body: el('p', { class: 'net-note', text: t(apple ? 'installStepsApple' : 'installStepsOther') }),
    buttons: [{ label: t('ok'), primary: true, onClick: closeModal }],
    dismissible: true,
  });
}

function initWebApp() {
  if (!onWebsite()) return;
  // Linked here, not in the page: a double-clicked copy may not read a manifest and would report an error.
  const manifest = document.createElement('link');
  manifest.rel = 'manifest';
  manifest.href = 'manifest.webmanifest';
  document.head.append(manifest);
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e; });
  window.addEventListener('appinstalled', () => { installEvent = null; refreshSettings(); });
  window.addEventListener('offline', offlineNote);
  window.addEventListener('online', connectionBack);
  // Only so that opening the app without a connection shows "please connect" (sw.js stores nothing).
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (offlineNow()) offlineNote();
}
