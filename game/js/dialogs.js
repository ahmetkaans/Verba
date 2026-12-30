/* js/dialogs.js - the pop-up engine, the inert page behind it, the "not finished yet" question, the reload notice, Credits
   Provides: updateInert, openModal, closeModal, fitModalToKeyboard, openUnfinishedConfirm, wasReloaded, openReloadNotice, creditsNotices, openCredits, openVoiceCredit, modalState
   Needs: achEvent, el, $, t, CREDITS, VOICE_LINKS, stopWordAudio, bhOverlayOpened, bhOverlayClosed, state */
'use strict';
/* =========================================================================
 * MODAL
 * ========================================================================= */
const modalState = { dismissible: false, opener: null, kind: null, onDismiss: null }; // kind: 'settings' while Settings is open (it is built again when the language changes)

// While a pop-up, the menu tree or the Dictionary is open, the page behind it can't be reached with the keyboard
// (Tab, Shift+Tab) or a screen reader: it is made `inert`. Called whenever one of them opens or closes.
function updateInert() {
  const active = !$('#modal-overlay').hidden || $('#tree-overlay').classList.contains('is-open');
  ['#topbar', '#app', '#credits-footer'].forEach((sel) => { $(sel).inert = active; });
}

// onBack (optional): shows a left arrow button before the title that runs it (used by the "Words in this game" pop-up).
// title (optional): without one the title row is hidden and the sentence of the pop-up is its name (the reload notice).
// onDismiss (optional): what the browser's Back button does to this pop-up when it is not dismissible (the Quit question: Cancel; the words
// pop-up: its arrow). A pop-up with neither (Time out, Game over) stays: the player has to choose. A dismissible one is simply closed.
function openModal({ title = '', body, buttons, dismissible = false, onBack = null, kind = null, onDismiss = null }) {
  modalState.kind = kind;
  modalState.onDismiss = onDismiss;
  $('#modal-overlay .modal').classList.remove('has-cards', 'cards-fit');   // set by the word cards (js/word-cards.js)
  $('#modal-title').textContent = title;
  $('#modal-title').hidden = !title;
  $('#modal-overlay .modal-head').hidden = !title && !onBack;
  $('#modal-overlay .modal').setAttribute('aria-labelledby', title ? 'modal-title' : 'modal-body');
  $('#modal-back').hidden = !onBack;
  $('#modal-back').onclick = onBack;
  $('#modal-body').replaceChildren(typeof body === 'string' ? el('p', { text: body }) : body);
  $('#modal-actions').replaceChildren(...buttons.map((b) => {
    const btn = el('button', { class: [b.primary ? 'primary' : '', b.class || ''].join(' ').trim(), text: b.label });   // b.class: extra css classes (the locked-level pop-up)
    btn.addEventListener('click', b.onClick);
    return btn;
  }));
  if ($('#modal-overlay').hidden) modalState.opener = document.activeElement; // focus goes back here when it closes
  modalState.dismissible = dismissible;
  $('#modal-overlay').hidden = false;
  updateInert();
  bhOverlayOpened('modal'); // the browser's Back button closes the pop-up first (js/browser-history.js)
  $('#modal-overlay .modal').scrollTop = 0; // a long pop-up (the word list) always opens at its top
  const focusTarget = $('#modal-actions .primary') || $('#modal-actions button');
  if (focusTarget) focusTarget.focus({ preventScroll: true }); // focusing the button must not scroll the pop-up down to it
}

function closeModal() {
  if ($('#modal-overlay').hidden) return;
  stopWordAudio();   // a pronunciation that is playing in the words pop-up stops with it
  $('#modal-overlay').hidden = true;
  fitModalToKeyboard();   // the room for a phone keyboard goes with the pop-up
  modalState.kind = null;
  modalState.onDismiss = null;
  updateInert();
  bhOverlayClosed();
  const opener = modalState.opener;
  modalState.opener = null;
  if (opener && opener.isConnected && !opener.disabled) opener.focus({ preventScroll: true });
}

// Phones: the keyboard covers the lower part of the page. A pop-up with a text field (the locked-level password) is centred in the part
// that can still be seen. Not tied to the focus: a tap on a button below the field must not move that button away first.
function fitModalToKeyboard() {
  const view = window.visualViewport;
  if (!view) return;
  const overlay = $('#modal-overlay');
  const field = overlay.hidden ? null : overlay.querySelector('#modal-body input');
  const covered = field ? Math.max(0, Math.round(window.innerHeight - view.height - view.offsetTop)) : 0;
  const open = covered > 80;   // less than that is a browser bar, not a keyboard
  overlay.style.setProperty('--modal-kb', open ? `${covered}px` : '0px');
  overlay.style.setProperty('--modal-top', open ? `${Math.round(view.offsetTop)}px` : '0px');
  if (open && document.activeElement === field) field.scrollIntoView({ block: 'nearest' });
}

// Asks before entering a part that has no real questions yet (a grayed-out menu button, or Next exercise leading there).
// "Go back" (the main button) stays where the student was; "Go there" runs onGo.
function openUnfinishedConfirm(onGo) {
  openModal({
    title: t('unfinishedTitle'),
    body: t('unfinishedBody'),
    dismissible: true,
    buttons: [
      { label: t('goBack'), primary: true, onClick: closeModal },
      { label: t('goThere'), onClick: () => { closeModal(); onGo(); } },
    ],
  });
}

// The page was reloaded: the game starts again on the main menu, and this notice says so. Shown only after a reload
// (not on the first visit), if the browser can tell; if it can't, there is no notice and nothing else changes.
function wasReloaded() {
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    return Boolean(nav) && nav.type === 'reload';
  } catch (e) {
    return false;
  }
}

function openReloadNotice() {
  openModal({
    body: t('reloadedBody'),
    dismissible: true,
    buttons: [{ label: t('ok'), primary: true, onClick: closeModal }],
  });
}

// The legal notices, together at the end of Credits: the voice credit (a pop-up) and the two pages of game/legal/ in the
// game's language (a new tab, so the game stays as it is).
function creditsNotices() {
  const voice = el('button', { type: 'button', class: 'notice-link', text: t('aboutVoice') });
  voice.addEventListener('click', openVoiceCredit);
  const page = (kind, key) => el('a', { class: 'notice-link', href: `legal/${kind}-${state.lang === 'tr' ? 'tr' : 'en'}.html`, target: '_blank', rel: 'noopener', text: t(key) });
  const links = [voice, page('privacy', 'privacyNotice'), page('terms', 'termsOfUse')];
  // the project's page (a child is not sent to another website)
  if (!state.child) links.push(el('a', { class: 'notice-link', href: 'https://github.com/ahmetkaans/Verba', target: '_blank', rel: 'noopener', text: 'GitHub' }));
  return el('li', { class: 'credit-notices' }, links);
}

function openCredits() {
  achEvent('behindTheScenes');   // Achievements (js/achievements.js)
  openModal({
    title: t('credits'),
    body: el('ul', { class: 'credits' }, [...CREDITS.map(({ name, role }) => el('li', {}, [
      el('span', { class: 'credit-name', text: name }),
      el('span', { class: 'credit-role', text: t(role) }),
    ])), el('li', { class: 'credit-source', lang: 'en' }, [
      el('span', { class: 'credit-name', text: 'Academic Word List' }),
      el('span', { class: 'credit-role' }, ['Coxhead, A. (2000). A new academic word list. ', el('i', { text: 'TESOL Quarterly, 34' }), '(2), 213–238.']),
    ]), creditsNotices()]),
    buttons: [{ label: t('close'), primary: true, onClick: closeModal }],
    dismissible: true,
  });
}

// "About voice": the credit for the word recordings (game/audio/). A second pop-up opened from Credits; its arrow goes back to Credits.
// The names, licences and links are fixed text; the links are in VOICE_LINKS (js/topics.js) and open in a new tab.
function openVoiceCredit() {
  openModal({
    title: t('voice.title'),
    body: el('div', { class: 'voice-credit' }, [
      el('p', { text: t('voice.p1') }),
      el('p', { text: t('voice.p2') }),
      el('p', { text: t('voice.p3') }),
      el('ul', { class: 'voice-links' }, VOICE_LINKS.map(({ key, label, url }) => el('li', {}, [
        el('a', { href: url, target: '_blank', rel: 'noopener', text: key ? t(key) : label }),
      ]))),
    ]),
    buttons: [{ label: t('close'), primary: true, onClick: closeModal }],
    dismissible: true,
    onBack: openCredits,
  });
}

