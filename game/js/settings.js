/* js/settings.js - the Settings page and the Language toggle
   Provides: refreshSettings, setSmartBoard, settingText, settingSwitch, languageToggle, translateSettings,
             initSettings, openSettings, closeSettings, settingsUi, settingsFrom, MODES, setMode
   Needs: CONFIG, el, savePref, state, $, setLanguage, setMuted, setSayWords, moveOffered, moveButton, loadPref, MOVE_KEY, sound, t, LANGS, LANG_NAMES, setTheme, THEMES,
          currentTheme, halloweenOn, setHalloween, ICONS, setSameDuration, showScreen, renderResultsContent, saveGameMode, welcomeStorageWorks, setChild,
          installOffered, installApp, accountRender */
'use strict';
/* =========================================================================
 * SETTINGS  (a page of its own since 2026-11-21, before that a pop-up: language, theme, Trick or Treat, sound, same duration,
 *            SmartBoard mode; each remembered in localStorage)
 * ========================================================================= */
const MODES = ['student', 'teacher']; // who is playing (owner, 2026-12-09; docs/ROADMAP_TEACHER_MODE.md)
let settingsUi = null; // controls of the Settings page, kept in step by refreshSettings()

function refreshSettings() {
  if (!settingsUi) return;
  const isTurkish = state.lang === 'tr';
  settingsUi.languageToggle.setAttribute('aria-checked', String(isTurkish));
  settingsUi.languageToggle.setAttribute('aria-label', `${t('languageName')}: ${LANG_NAMES[state.lang]}`);
  settingsUi.languageToggle.querySelectorAll('.lang-lbl').forEach((lbl, i) => lbl.classList.toggle('is-on', LANGS[i] === state.lang));
  settingsUi.themeButtons.forEach((btn, i) => {
    btn.setAttribute('aria-pressed', String(THEMES[i] === currentTheme));
    btn.disabled = halloweenOn; // the Halloween theme is on: Auto / Light / Dark are grayed out
  });
  const themeHelpKey = halloweenOn ? 'halloweenThemeNote' : 'themeHelp';
  settingsUi.texts.forEach((entry) => { if (entry[0] === settingsUi.themeHelp) entry[1] = themeHelpKey; });
  settingsUi.themeHelp.textContent = t(themeHelpKey);
  settingsUi.halloweenSwitch.checked = halloweenOn;
  settingsUi.soundSwitch.checked = !sound.muted;
  settingsUi.moveRow.hidden = !moveOffered();
  settingsUi.installRow.hidden = !installOffered();
  settingsUi.saySwitch.checked = sound.say;
  settingsUi.durationSwitch.checked = state.nav.sameDuration;
  settingsUi.smartBoardSwitch.checked = state.smartBoard;
  settingsUi.modeButtons.forEach((btn, i) => { btn.setAttribute('aria-pressed', String(MODES[i] === state.mode)); });
  settingsUi.modeNote.hidden = state.mode !== 'teacher';
  settingsUi.childButtons.forEach((btn, i) => { btn.setAttribute('aria-pressed', String(Boolean(i) === state.child)); });
  accountRender();   // the account card and the Child Mode line (js/account-ui.js)
  // A quiz always runs in one mode: the switch is locked while a quiz is on screen.
  const locked = state.screen === 'quiz';
  settingsUi.smartBoardSwitch.disabled = locked;
  settingsUi.smartBoardLock.hidden = !locked;
}

// Student or Teacher. A browser that cannot save settings stays in Student mode (owner, 2026-12-09), so Teacher is grayed out there.
function setMode(value, save = true) {
  state.mode = value === 'teacher' && welcomeStorageWorks() ? 'teacher' : 'student';
  if (save) saveGameMode(state.mode);
  refreshSettings();
}

function setSmartBoard(value, save = true) {
  state.smartBoard = value;
  if (save) savePref('lg-smartboard', value ? '1' : '0');
  refreshSettings();
}

// A text of the Settings page: `texts` remembers [node, key, params] so translateSettings() can set it again.
function settingText(texts, tag, attrs, key, params) {
  const node = el(tag, attrs, [t(key, params)]);
  texts.push([node, key, params]);
  return node;
}

function settingSwitch(texts, id, nameKey, helpKey, helpParams, onChange) {
  const input = el('input', { type: 'checkbox', 'aria-describedby': `${id}-help` });
  input.addEventListener('change', () => onChange(input.checked));
  const row = el('div', { class: 'setting' }, [
    el('label', { class: 'setting-head' }, [
      settingText(texts, 'span', { class: 'setting-name' }, nameKey),
      el('span', { class: 'switch' }, [input, el('span', { class: 'slider' })]),
    ]),
    settingText(texts, 'p', { class: 'setting-help', id: `${id}-help` }, helpKey, helpParams),
  ]);
  return { row, input };
}

// The Language toggle: a sliding pill with both names always shown. A tap on a half chooses that side;
// Left / Right choose a side, Space / Enter switch to the other one.
function languageToggle() {
  const toggle = el('div', {
    class: 'lang-toggle', id: 'setting-language', role: 'switch', tabindex: '0', 'aria-checked': 'false',
    'aria-describedby': 'setting-language-help',
  }, [
    el('span', { class: 'lang-thumb' }),
    ...LANGS.map((lang) => el('span', { class: 'lang-lbl', lang, text: LANG_NAMES[lang] })),
  ]);
  toggle.addEventListener('click', (e) => {
    const box = toggle.getBoundingClientRect();
    setLanguage(e.clientX - box.left > box.width / 2 ? 'tr' : 'en');
  });
  toggle.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') setLanguage(state.lang === 'en' ? 'tr' : 'en');
    else if (e.key === 'ArrowLeft') setLanguage('en');
    else if (e.key === 'ArrowRight') setLanguage('tr');
    else return;
    e.preventDefault();
  });
  return toggle;
}

// Sets every text of the Settings page again (the language changed) without rebuilding it,
// so the Language toggle keeps its place and its slide plays. (The title and the Back button are static texts.)
function translateSettings() {
  if (!settingsUi) return;
  settingsUi.texts.forEach(([node, key, params]) => { node.textContent = t(key, params); });
  refreshSettings();
}

// The Settings page is built once, at start-up: three cards (Language; Look: Theme and Trick or Treat; Play: Sound, same duration,
// SmartBoard mode) under small headings.
function initSettings() {
  const texts = [];
  const languageControl = languageToggle();
  const languageRow = el('div', { class: 'setting' }, [
    el('div', { class: 'setting-head can-wrap' }, [settingText(texts, 'span', { class: 'setting-name' }, 'languageName'), languageControl]),
    settingText(texts, 'p', { class: 'setting-help', id: 'setting-language-help' }, 'languageHelp'),
  ]);
  const themeButtons = THEMES.map((theme) => {
    const btn = el('button', { type: 'button', 'aria-pressed': 'false' }, [settingText(texts, 'span', {}, `theme.${theme}`)]);
    btn.insertAdjacentHTML('afterbegin', ICONS[theme]);
    btn.addEventListener('click', () => setTheme(theme));
    return btn;
  });
  const themeHelp = settingText(texts, 'p', { class: 'setting-help', id: 'setting-theme-help' }, 'themeHelp');
  const themeRow = el('div', { class: 'setting' }, [
    el('div', { class: 'setting-head' }, [settingText(texts, 'span', { class: 'setting-name', id: 'setting-theme-name' }, 'themeName')]),
    el('div', { class: 'segmented', role: 'group', 'aria-labelledby': 'setting-theme-name', 'aria-describedby': 'setting-theme-help' }, themeButtons),
    themeHelp,
  ]);
  const halloweenRow = settingSwitch(texts, 'setting-halloween', 'halloweenName', 'halloweenHelp', null, (on) => setHalloween(on));
  const soundRow = settingSwitch(texts, 'setting-sound', 'soundName', 'soundHelp', null, (on) => setMuted(!on));
  const sayRow = settingSwitch(texts, 'setting-say', 'sayName', 'sayHelp', null, (on) => setSayWords(on));
  const durationRow = settingSwitch(texts, 'setting-duration', 'sameDuration', 'durationHelp',
    { n: CONFIG.SAME_DURATION_SECONDS }, (on) => setSameDuration(on));
  const smartBoardRow = settingSwitch(texts, 'setting-smartboard', 'smartBoardName', 'smartBoardHelp', null, (on) => setSmartBoard(on));
  const smartBoardLock = settingText(texts, 'p', { class: 'setting-help' }, 'smartBoardLock');
  smartBoardRow.row.append(smartBoardLock);
  // Bringing data from the old address (js/move.js): a card of its own, hidden once it has come.
  const moveNone = loadPref(MOVE_KEY, '') === 'none';
  const moveRow = el('div', { class: 'settings-card' }, [el('div', { class: 'setting' }, [
    el('div', { class: 'setting-head' }, [settingText(texts, 'span', { class: 'setting-name' }, 'moveName')]),
    settingText(texts, 'p', { class: 'setting-help' }, moveNone ? 'moveNone' : 'moveHelp'),
    ...(moveNone ? [] : [moveButton(t('moveButton'))]),
  ])]);
  if (!moveNone) texts.push([moveRow.querySelector('button'), 'moveButton']);
  // "Add to Home Screen" (js/web-app.js): a card of its own, only on a phone on the website.
  const installButton = settingText(texts, 'button', { type: 'button', class: 'pill firm' }, 'installButton');
  installButton.addEventListener('click', installApp);
  const installRow = el('div', { class: 'settings-card' }, [el('div', { class: 'setting' }, [
    el('div', { class: 'setting-head' }, [settingText(texts, 'span', { class: 'setting-name' }, 'installName')]),
    settingText(texts, 'p', { class: 'setting-help' }, 'installHelp'),
    el('div', { class: 'actions' }, [installButton]),
  ])]);
  const modeButtons = MODES.map((m) => {
    const btn = el('button', { type: 'button', 'aria-pressed': 'false', disabled: m === 'teacher' && !welcomeStorageWorks() }, [settingText(texts, 'span', {}, m === 'teacher' ? 'modeTeacher' : 'modeStudent')]);
    btn.insertAdjacentHTML('afterbegin', ICONS[m === 'teacher' ? 'modeTeacher' : 'modeStudent']);
    btn.addEventListener('click', () => setMode(m));
    return btn;
  });
  const modeNote = settingText(texts, 'p', { class: 'setting-help', id: 'setting-mode-help' }, 'modeTeacherNote');
  const modeRow = el('div', { class: 'setting' }, [
    el('div', { class: 'setting-head' }, [settingText(texts, 'span', { class: 'setting-name', id: 'setting-mode-name' }, 'modeName')]),
    el('div', { class: 'segmented', role: 'group', 'aria-labelledby': 'setting-mode-name', 'aria-describedby': 'setting-mode-help' }, modeButtons),
    modeNote,
  ]);
  const childButtons = ['childStandard', 'childMode'].map((key, i) => {
    const btn = el('button', { type: 'button', 'aria-pressed': 'false' }, [settingText(texts, 'span', {}, key)]);
    btn.addEventListener('click', () => setChild(Boolean(i)));
    return btn;
  });
  const childRow = el('div', { class: 'setting' }, [
    el('div', { class: 'setting-head' }, [settingText(texts, 'span', { class: 'setting-name', id: 'setting-child-name' }, 'childStyle')]),
    el('div', { class: 'segmented', role: 'group', 'aria-labelledby': 'setting-child-name' }, childButtons),
  ]);
  [modeRow, durationRow.row, smartBoardRow.row, halloweenRow.row].forEach((row) => row.classList.add('not-for-child'));
  settingsUi = { moveRow, installRow, childButtons, texts, modeButtons, modeNote, languageToggle: languageControl, themeButtons, themeHelp, halloweenSwitch: halloweenRow.input, soundSwitch: soundRow.input,
    saySwitch: sayRow.input, durationSwitch: durationRow.input, smartBoardSwitch: smartBoardRow.input, smartBoardLock };
  refreshSettings();
  const group = (key, rows) => [
    settingText(texts, 'h2', { class: 'settings-group' }, key),
    el('div', { class: 'settings-card' }, rows),
  ];
  $('#settings-body').replaceChildren(
    el('div', { class: 'settings-card' }, [childRow]),
    ...group('settingsGroupLanguage', [languageRow]),
    ...group('settingsGroupLook', [themeRow, halloweenRow.row]),
    ...group('settingsGroupPlay', [modeRow, soundRow.row, sayRow.row, durationRow.row, smartBoardRow.row]),
    installRow,
    moveRow,
  );
  $('#settings-back').addEventListener('click', closeSettings);
}

// The screen the Settings page was opened from (Back goes there).
let settingsFrom = null;

// The Settings button of the top bar: Settings is a page of its own (like History).
function openSettings() {
  if (state.screen !== 'settings') settingsFrom = state.screen;
  showScreen('settings');
  accountRender();   // its numbers are read anew
  $('#settings-title').focus({ preventScroll: true });
}

// Back from Settings: to the screen it was opened from (the results screen only while its play still exists; the quiz never; else the main menu).
function closeSettings() {
  let target = settingsFrom;
  if (!target || target === 'settings' || target === 'quiz' || (target === 'results' && !state.quiz)) target = 'level';
  if (target === 'results') renderResultsContent();
  showScreen(target);
}

