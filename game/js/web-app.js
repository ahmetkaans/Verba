/* js/web-app.js - the website as an app: no new exercise while offline, and "Add to Home Screen" (never in a
   double-clicked copy, which stays offline as before)
   Provides: onWebsite, offlineNow, offlineStopsStart, openOfflineNotice, connectionLost, connectionBack, isPhone, isInstalled,
             installOffered, installApp, initWebApp, installEvent
   Needs: state, $, t, openModal, closeModal, modalState, showNote, showScreen, pauseTimer, resumeTimer, refreshSettings */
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

// The pop-up "please connect". Over another pop-up only the small bar shows, so nothing the player is choosing is lost.
// A running question waits while it is read.
function openOfflineNotice(textKey) {
  if (!$('#modal-overlay').hidden) {
    if (modalState.kind !== 'offline') showNote(t(textKey));
    return;
  }
  const timer = state.screen === 'quiz' && state.quiz ? state.quiz.timer : null;
  const wasRunning = !!timer && timer.intervalId !== null;
  pauseTimer();
  const done = () => { closeModal(); if (wasRunning) resumeTimer(); };
  openModal({
    kind: 'offline',
    title: t('offlineTitle'),
    body: t(textKey),
    buttons: [{ label: t('ok'), primary: true, onClick: done }],
    onDismiss: done,
  });
}

// Asked by startQuiz() before anything changes: true = no connection, nothing starts.
function offlineStopsStart() {
  if (!offlineNow()) return false;
  state.pendingList = null;
  closeModal();
  if (state.screen === 'quiz') showScreen('level'); // Retry after a time-out: the finished game is left
  openOfflineNotice('offlineStart');
  return true;
}

function connectionLost() {
  if (!onWebsite()) return;
  openOfflineNotice(state.screen === 'quiz' ? 'offlineDuring' : 'offlineStart');
}

// The connection is back: our own pop-up goes by itself, and a question that waited goes on.
function connectionBack() {
  if (modalState.kind === 'offline' && !$('#modal-overlay').hidden) modalState.onDismiss();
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
    body: t(apple ? 'installStepsApple' : 'installStepsOther'),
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
  window.addEventListener('offline', connectionLost);
  window.addEventListener('online', connectionBack);
  // Only so that opening the app without a connection shows "please connect" (sw.js stores nothing).
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (offlineNow()) connectionLost();
}
