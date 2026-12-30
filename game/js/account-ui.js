/* js/account-ui.js - the sign-in screens: the "Your account" card in Settings and on the last welcome page, the line under
   Game style in Child Mode, the two questions, and the reading sheet for the Terms of Use and the Privacy Notice
   Provides: ACCOUNT_IN_APP, GOOGLE_MARK, accountUi, accountBody, accountRender, accountAsk, accountLegalSheet, accountWelcomePage, accountSkipping, initAccount, accountButton, accountIconLine, ACCOUNT_LOCK, ACCOUNT_DISK
   Needs: account, accountEnabled, accountStart, accountSignIn, accountSignOut, accountDelete, ACCOUNT_TEXTS, cloudLink, state, t, el, $, wel, WELCOME, WELCOME_BUILDERS, renderWelcome, showNote, copyText */
'use strict';
/* =========================================================================
 * ACCOUNT SCREENS  (owner's mock-ups, 2026-12-30: .gitignore/drafts/mockups/google_signin and google_welcome)
 * Standard Mode only; nothing here is shown where sign-in is not offered (accountEnabled).
 * ========================================================================= */
// Apps with a browser inside, where Google refuses to sign in.
const ACCOUNT_IN_APP = /Instagram|FBAN|FBAV|FB_IAB|\bLine\/|; wv\)/;
// Google's own "G" (branding guidelines).
const GOOGLE_MARK = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const ACCOUNT_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const ACCOUNT_DISK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/></svg>';

const accountUi = { card: null, childLine: null };

function accountButton(text, cls, run) {
  const button = el('button', { type: 'button', class: cls, text });
  button.addEventListener('click', run);
  return button;
}

function accountIconLine(icon, text) {
  const line = el('p', { class: 'account-safe' });
  line.innerHTML = icon;
  line.append(text);
  return line;
}

// What is inside the card, for Settings and for the welcome page.
function accountBody() {
  const error = account.error ? [el('p', { class: 'account-error', role: 'alert', text: t(account.error) })] : [];
  if (account.status === 'in') {
    const { name, email } = account.user;
    return [
      el('div', { class: 'account-who' }, [el('span', { class: 'account-dot', 'aria-hidden': 'true', text: (name || email || '?').charAt(0).toUpperCase() }),
        el('p', {}, [el('span', { text: name }), el('small', { text: email })])]),
      ...(account.error ? error : [el('p', { class: 'account-sync', role: 'status', text: t(account.saving ? 'accountSaving' : 'accountSaved') })]),
      el('div', { class: 'account-links' }, [accountButton(t('accountSignOut'), 'account-link', () => accountAsk('out')),
        accountButton(t('accountDeleteData'), 'account-link', () => accountAsk('delete'))]),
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
    el('p', { class: 'setting-help', text: t('accountHelp') }),
    el('label', { class: 'account-consent' }, [adultBox, el('span', { text: t('accountAdult') })]),
    google,
    ...error,
    accountIconLine(ACCOUNT_LOCK, t('accountSafe')),
    accountIconLine(ACCOUNT_DISK, t('accountKept')),
    // one sentence (owner, 2026-12-30): one line on a computer, wrapped on a phone
    el('p', { class: 'account-legal' }, [t('accountAcceptStart'), accountButton(t('termsOfUse'), 'account-inline', () => accountLegalSheet('terms')), t('accountAcceptAnd'),
      accountButton(t('privacyNotice'), 'account-inline', () => accountLegalSheet('privacy')), t('accountAcceptEnd')]),
  ];
}

// Draws the card (and the welcome page, when it is the one on screen) again from the account's state.
function accountRender() {
  if (!accountUi.card) return;
  accountUi.card.hidden = state.child;
  accountUi.card.replaceChildren(el('div', { class: 'setting' }, [
    el('div', { class: 'setting-head' }, [el('span', { class: 'setting-name', text: t('accountName') })]),
    ...accountBody(),
  ]));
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
    const asks = {
      combine: ['accountCombineTitle', 'accountCombineBody', [choice('accountCombineNo', false, false), choice('accountCombineYes', true, true)]],
      out: ['accountSignOut', 'accountOutBody', [choice('accountKeep', false, false, () => accountSignOut(false)), choice('accountRemove', true, true, () => accountSignOut(true))]],
      delete: ['accountDeleteTitle', 'accountDeleteBody', [choice('cancel', true, false), choice('accountDeleteYes', false, true, accountDelete)]],
    };
    const [title, body, buttons] = asks[kind];
    dialog.append(el('h2', { text: t(title) }), el('p', { text: t(body) }), el('div', { class: 'account-ask-buttons' }, buttons));
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); done(false); });
    document.body.append(dialog);
    dialog.showModal();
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
  accountRender();
  accountStart();
}
