/* js/account-ui.js - the sign-in screens: the "Your account" card in Settings and on the last welcome page, the line under
   Game style in Child Mode, the two questions, and the reading sheet for the Terms of Use and the Privacy Notice
   Provides: ACCOUNT_IN_APP, GOOGLE_MARK, accountUi, accountFace, accountBody, accountRender, accountAsk, accountLegalSheet, accountWelcomePage, accountSkipping, accountOpening, initAccount, accountButton, accountTile, accountNumbers, accountBadge, ACCOUNT_STATES, ACCOUNT_LOCK, ACCOUNT_DEVICES, ACCOUNT_CUP, ACCOUNT_DANGER, ACCOUNT_BIN
   Needs: account, accountEnabled, accountStart, accountSignIn, accountSignOut, accountDelete, ACCOUNT_TEXTS, cloudLink, state, t, el, $, wel, WELCOME, WELCOME_BUILDERS, renderWelcome, showNote, copyText, CONFIG, accountNotes, syncSnapshot, accountRead, statsFromPlays, overallResult */
'use strict';
/* =========================================================================
 * ACCOUNT SCREENS  (owner's mock-ups, 2026-12-30: .gitignore/drafts/mockups/google_signin and google_welcome)
 * Nothing here is shown where sign-in is not offered (accountEnabled). Sign-in itself: Standard Mode only.
 * ========================================================================= */
// Apps with a browser inside, where Google refuses to sign in.
const ACCOUNT_IN_APP = /Instagram|FBAN|FBAV|FB_IAB|\bLine\/|; wv\)/;
// Google's own "G" (branding guidelines).
const GOOGLE_MARK = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const ACCOUNT_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const ACCOUNT_DEVICES = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="13" height="10" rx="2"/><rect x="14" y="9" width="7" height="11" rx="2"/><path d="M6 18h5"/></svg>';
const ACCOUNT_CUP = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/></svg>';
const ACCOUNT_DANGER = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>';
const ACCOUNT_BIN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1L5 6M10 11v6M14 11v6"/></svg>';

const accountUi = { card: null, childLine: null };

function accountButton(text, cls, run) {
  const button = el('button', { type: 'button', class: cls, text });
  button.addEventListener('click', run);
  return button;
}

// One of the three small tiles: a number or an icon over its words.
function accountTile(top, words, icon) {
  const big = el('b', { text: icon ? '' : top });
  if (icon) big.innerHTML = icon;
  return el('div', { class: 'account-tile' }, [big, el('span', { text: words })]);
}

// What the account holds, shown when signed in (the average is the History screen's overall result). It only READS:
// loadStats() and achLoad() save when nothing is saved yet, and a save during a sync would look like a change made here.
function accountNumbers() {
  const saved = syncSnapshot(accountRead);
  const result = overallResult(saved.stats || statsFromPlays(saved.history), false);
  return el('div', { class: 'account-tiles' }, [
    accountTile(String(result.plays), t('accountGames')),
    accountTile(String(Object.keys((saved.achievements && saved.achievements.earned) || {}).length), t('accountTrophies')),
    accountTile(result.overall === null ? '–' : String(Math.round(result.overall)), t('accountAverage')),
  ]);
}

// The player's Google photo; the first letter of the name when there is none or it cannot load (offline).
function accountFace({ name, email, photo }) {
  const dot = el('span', { class: 'account-dot', 'aria-hidden': 'true', text: (name || email || '?').charAt(0).toUpperCase() });
  if (photo) {
    const picture = el('img', { alt: '', referrerpolicy: 'no-referrer' }); // Google refuses the picture to some addresses otherwise
    picture.addEventListener('load', () => dot.replaceChildren(picture));
    picture.src = photo;
  }
  return dot;
}

// The corner of the card: is everything in the account? A sign and a word.
const ACCOUNT_STATES = {
  accountSynced: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  accountSyncing: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8M18.5 2v4h-4M5.5 22v-4h4"/></svg>',
  accountToSync: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
};
function accountBadge() {
  const state = account.saving ? 'accountSyncing' : account.unsaved || !navigator.onLine ? 'accountToSync' : 'accountSynced';
  const badge = el('em', { class: `account-badge is-${state.slice(7).toLowerCase()}`, role: 'status' });
  badge.innerHTML = ACCOUNT_STATES[state];
  badge.append(t(state));
  return badge;
}

// What is inside the card, for Settings and for the welcome page.
function accountBody() {
  const error = account.error ? [el('p', { class: 'account-error', role: 'alert', text: t(account.error) })] : [];
  if (account.status === 'in') {
    const { name, email } = account.user;
    const out = accountButton(t('accountSignOut'), 'account-pill account-out', () => accountAsk('out'));
    const remove = accountButton(t('accountDeleteData'), 'account-pill account-del', () => accountAsk('delete'));
    return [
      // the badge shares the name's line, so it sits in the corner without a row of its own
      el('div', { class: 'account-who' }, [accountFace(account.user), el('div', {}, [el('p', {}, [el('span', { text: name }), accountBadge()]), el('small', { text: email })])]),
      accountNumbers(),
      ...error,
      ...(state.child ? [] : [el('div', { class: 'account-actions' }, [out, remove])]), // a child cannot sign out or delete
    ];
  }
  if (account.status === 'busy') return [el('p', { class: 'account-sync', role: 'status', text: t('accountWait') })];
  if (ACCOUNT_IN_APP.test(navigator.userAgent)) {
    return [el('p', { class: 'setting-help', text: t('accountInApp') }),
      accountButton(t('accountCopy'), 'pill firm', () => { copyText(location.href.split('#')[0]); showNote(t('accountCopied')); })];
  }
  const google = accountButton('', 'google-btn', accountSignIn);
  google.innerHTML = GOOGLE_MARK;
  google.append(t('accountSignIn'));
  google.disabled = !account.adult;
  const adultBox = el('input', { type: 'checkbox' });
  adultBox.checked = account.adult;
  adultBox.addEventListener('change', () => {
    account.adult = adultBox.checked;
    google.disabled = !account.adult;
    if (account.adult) cloudLink.load().catch(() => {}); // Google's code is asked for only now; the tap below then opens its window at once
  });
  return [
    el('p', { class: 'account-free', text: t('accountFree') }),
    el('div', { class: 'account-tiles' }, [accountTile('', t('accountPerkDevice'), ACCOUNT_DEVICES), accountTile('', t('accountPerkTrophy'), ACCOUNT_CUP), accountTile('', t('accountPerkLock'), ACCOUNT_LOCK)]),
    el('label', { class: 'account-consent' }, [adultBox, el('span', { text: t('accountAdult') })]),
    google,
    ...error,
    // one sentence (owner, 2026-12-30): one line on a computer, wrapped on a phone
    el('p', { class: 'account-legal' }, [t('accountAcceptStart'), accountButton(t('termsOfUse'), 'account-inline', () => accountLegalSheet('terms')), t('accountAcceptAnd'),
      accountButton(t('privacyNotice'), 'account-inline', () => accountLegalSheet('privacy')), t('accountAcceptEnd')]),
  ];
}

// Draws the card (and the welcome page, when it is the one on screen) again from the account's state.
function accountRender() {
  if (!accountUi.card) return;
  // Child Mode: the details only for a signed-in (so 18 or older) player; no sign-in is offered there (owner, 2026-12-30)
  accountUi.card.hidden = state.child && account.status !== 'in';
  // signed out, the card opens with an invitation; signed in, with the player
  const head = account.status === 'in' ? [] : [el('h3', { class: 'account-head', text: t('accountHead') })];
  accountUi.card.replaceChildren(el('div', { class: 'setting' }, [...head, ...accountBody()]));
  accountUi.childLine.hidden = !(state.child && account.status === 'in');
  accountUi.childLine.textContent = t('accountChild');
  if (WELCOME.open && WELCOME.page === WELCOME_BUILDERS.indexOf(accountWelcomePage)) renderWelcome();
}

function accountWelcomePage() {
  return [
    wel('h2', 'welcome-title', [t('accountName')], { id: 'welcome-heading', tabindex: '-1' }),
    wel('div', 'welcome-card account-welcome', accountBody()),
  ];
}

// The last welcome page's main button says "Continue without signing in" while nobody is.
function accountSkipping() {
  return WELCOME_BUILDERS[WELCOME.page] === accountWelcomePage && account.status !== 'in';
}

// The three questions. 'combine' gives a promise of true (add) or false; 'out' and 'delete' act by themselves.
function accountAsk(kind) {
  // The game's one pop-up may be the welcome pop-up: ask in a pop-up of our own, on top of everything.
  return new Promise((resolve) => {
    const dialog = el('dialog', { class: 'account-ask' });
    const done = (answer) => { dialog.close(); dialog.remove(); resolve(answer); };
    const choice = (key, primary, answer, run) => accountButton(t(key), primary ? 'primary' : '', () => { done(answer); if (run) run(); });
    const danger = (button) => { button.classList.add('account-danger'); button.insertAdjacentHTML('afterbegin', ACCOUNT_BIN); return button; };
    const asks = {
      combine: ['accountCombineTitle', 'accountCombineBody', [choice('accountCombineNo', false, false), choice('accountCombineYes', true, true)]],
      out: ['accountSignOut', 'accountOutBody', [choice('accountKeep', false, false, () => accountSignOut(false)), choice('accountRemove', true, true, () => accountSignOut(true))]],
      delete: ['accountDeleteTitle', 'accountDeleteBody', [choice('cancel', true, false), danger(choice('accountDeleteYes', false, true, accountDelete))]],
    };
    const [title, body, buttons] = asks[kind];
    const heading = el('h2');
    if (kind === 'delete') heading.innerHTML = ACCOUNT_DANGER; // what cannot be undone carries the warning sign
    heading.append(t(title));
    dialog.append(heading, ...t(body).split('\n').map((text) => el('p', { text })), el('div', { class: 'account-ask-buttons' }, buttons));
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); done(false); });
    document.body.append(dialog);
    dialog.showModal();
    // Deleting cannot be undone: its button works only after a wait, shown as a line that runs out (owner, 2026-12-30).
    if (kind === 'delete') {
      const wait = CONFIG.ACCOUNT_DELETE_WAIT_MS;
      const button = dialog.querySelector('.account-danger');
      button.disabled = true;
      dialog.append(el('i', { class: 'account-wait', 'aria-hidden': 'true', style: `animation-duration: ${wait}ms` }));
      setTimeout(() => { button.disabled = false; }, wait);
    }
  });
}

// The reading sheet: the pages of game/legal/ with a switch between the two documents and between the two languages.
function accountLegalSheet(kind) {
  let page = kind;
  let lang = state.lang === 'tr' ? 'tr' : 'en'; // starts in the game's language; the button changes this sheet only
  const dialog = el('dialog', { class: 'legal-sheet' });
  const frame = el('iframe', { class: 'legal-sheet-page', title: t('accountName') });
  const close = () => { dialog.close(); dialog.remove(); };
  const tabs = ['terms', 'privacy'].map((name) => accountButton('', '', () => { page = name; show(); }));
  const flip = accountButton('', 'legal-sheet-lang', () => { lang = lang === 'tr' ? 'en' : 'tr'; show(); });
  const cross = accountButton('×', 'legal-sheet-x', close);
  const done = accountButton(t('close'), 'pill firm legal-sheet-done', close);
  function show() {
    const words = (key) => ACCOUNT_TEXTS[lang][key];
    tabs[0].textContent = words('accountSheetTerms');
    tabs[1].textContent = words('accountSheetPrivacy');
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(['terms', 'privacy'][i] === page)));
    flip.textContent = words('accountSheetOther');
    flip.setAttribute('aria-label', words('accountSheetOtherLabel'));
    done.textContent = lang === 'tr' ? 'Kapat' : 'Close';
    const theme = document.documentElement.dataset.theme;
    frame.src = `legal/${page}-${lang}.html${theme === 'light' || theme === 'dark' ? `#${theme}` : ''}`;
  }
  cross.setAttribute('aria-label', t('close'));
  dialog.append(el('div', { class: 'legal-sheet-top' }, [el('div', { class: 'segmented' }, tabs), flip, cross]), frame, done);
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
  document.body.append(dialog);
  show();
  dialog.showModal();
}

// The opening greets a signed-in player (owner's mock-up "welcome back 2", 2026-12-30): after the name, the name gives way to
// the photo, "Welcome back" and the sync state. Takes the time the name alone would leave; gives the time the opening leaves.
function accountOpening(splash, leave) {
  const notes = accountEnabled() ? accountNotes() : null;
  if (!notes || !notes.name || !$('#modal-overlay').hidden) return leave;
  const end = leave + CONFIG.OPENING.GREET_MS;
  const state = el('span', { class: 'opening-state' });
  const you = el('div', { class: 'opening-you' }, [
    el('span', { class: 'opening-face' }, [accountFace(notes)]),
    el('p', {}, [t('accountWelcomeBack'), el('strong', { text: notes.name.split(' ')[0] })]),
    state,
  ]);
  const show = () => {
    const key = account.savedAt ? 'accountSynced' : account.unsaved || !navigator.onLine ? 'accountToSync' : 'accountSyncing';
    state.textContent = t(key);
    state.classList.toggle('is-synced', key === 'accountSynced');
  };
  [...splash.children].forEach((letter) => letter.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(1.06)' }], { duration: 300, delay: leave, fill: 'forwards' }));
  you.animate([{ opacity: 0, transform: 'scale(0.7)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: leave + 200, easing: 'cubic-bezier(.34, 1.4, .64, 1)', fill: 'both' });
  splash.style.pointerEvents = 'auto'; // the page behind is not there to be tapped yet
  splash.append(you);
  show();
  const timer = setInterval(show, 100);
  setTimeout(() => clearInterval(timer), end);
  return end;
}

// Called once at start-up, after Settings is built.
function initAccount() {
  if (!accountEnabled()) return;
  accountUi.card = el('div', { class: 'settings-card account-card' });
  $('#settings-body').firstElementChild.after(accountUi.card);
  accountUi.childLine = el('p', { class: 'setting-help', role: 'status' });
  accountUi.childLine.hidden = true;
  $('#setting-child-name').closest('.setting').append(accountUi.childLine);
  WELCOME_BUILDERS.push(accountWelcomePage);
  if (WELCOME.open) renderWelcome(); // one more step in the count
  ['online', 'offline'].forEach((name) => window.addEventListener(name, accountRender)); // the corner badge follows
  accountRender();
  accountStart();
}
