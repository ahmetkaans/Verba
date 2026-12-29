/* js/navigation.js - screens, the path line, the button builder (with the gray "not finished" buttons), difficulty buttons, the same-duration switch
   Provides: breadcrumbParts, refreshBreadcrumb, markTopbarButton, showScreen, showScreenRaw, renderButtons, getQuestionSeconds, setSameDuration,
             renderDifficultyButtons, SCREEN_DEPTH, pageOrigin, backToScreen
   Needs: gameAddButton, hideNote, typeName, bhNavigate, walkerModalClosed, stopConfetti, stopWordAudio, clearQuizRun, HISTORY_SCREENS, vocabAccent, CONFIG, el, findById, savePref, state, $, t, getTopics, renderCategoryButtons,
          renderTopicButtons, renderTypeButtons, openUnfinishedConfirm, refreshSettings, startQuiz, ICONS, dressMenuButton, openLockedLevel, isTestGame, testTypeName, pageSwapLeave, pageSwapArrive,
          leaveGamesList, renderGamesList, showDictionary, historyView, settingsFrom, listPop, dictState, renderResultsContent, renderVocab, difficultiesFor, awlCrumb, isAwl, childScreen, childTopbar */
'use strict';
/* =========================================================================
 * NAVIGATION / MENUS
 * ========================================================================= */
const SCREEN_DEPTH = { level: 0, category: 1, topic: 2, type: 3, difficulty: 4, quiz: 5, results: 5 };

function breadcrumbParts() {
  const nav = state.nav;
  return [
    nav.level,
    nav.category ? t(`category.${nav.category}`) : null,
    nav.topic !== null ? getTopics(nav)[nav.topic] : null,
    nav.type ? (isTestGame(nav) ? testTypeName(state.testNow) : typeName(nav.type, nav.category)) : null,
    nav.difficulty ? `${t(`difficulty.${nav.difficulty}`)} (${t('secondsShort', { n: getQuestionSeconds() })})` : null,
  ];
}

// The path line (Level › Category › …) of the screen being shown.
function refreshBreadcrumb() {
  const crumb = $(`#screen-${state.screen} .breadcrumb`);
  if (!crumb) return;
  if (isAwl(state.nav)) { crumb.textContent = awlCrumb(); return; }
  const parts = breadcrumbParts();
  // Only what is needed to know where you are (owner, 2026-12-25): from the topic on; before a topic, the level and category; in a quiz
  // only the topic and the question type. The menu tree shows the whole path.
  const known = parts.slice(0, SCREEN_DEPTH[state.screen]);
  crumb.textContent = (state.screen === 'quiz' ? parts.slice(2, 4) : known.length > 2 ? known.slice(2) : known).join(' · ');
}

// Shows a screen and makes the browser's history match (bhNavigate, js/browser-history.js): every normal change of screen goes through here.
function showScreen(name) {
  showScreenRaw(name);
  bhNavigate();
}

// A top bar button: always shown. current = the page behind this button is the page you are on: the button is disabled (no click, no hover,
// no ripple), has aria-current="page" and the class is-current (a "pressed" look in layout.css, not the dimmed look of a disabled button).
function markTopbarButton(btn, current) {
  btn.hidden = false;
  btn.disabled = current;
  btn.classList.toggle('is-current', current);
  if (current) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
}

// Shows a screen only (no history step): used by showScreen and by the browser's Back and Forward (bhShow).
function showScreenRaw(name) {
  name = childScreen(name);   // Child Mode skips some pages (js/child.js)
  childTopbar();
  const onHistory = HISTORY_SCREENS.includes(name);
  const onVocab = name === 'vocab';   // the Vocabulary screen (js/vocab-list.js): its own path and level accent
  const onSettings = name === 'settings'; // the Settings page (js/settings.js): no path, neutral accent
  const onList = name === 'playlist';      // My playlist (js/games-list-popup.js)
  const onDict = name === 'dictionary';    // the Dictionary (js/dictionary.js)
  const ownPage = onSettings || onList || onDict;
  const leftSettings = ['settings', 'playlist', 'dictionary'].includes(state.screen) && !ownPage;
  if (state.screen === 'playlist' && !onList) leaveGamesList();
  const swap = pageSwapLeave(name);   // the page change animation (js/page-swap.js)
  state.screen = name;
  stopConfetti();
  stopWordAudio();   // a pronunciation that is playing stops when the screen changes (js/word-audio.js)
  if (name !== 'quiz') clearQuizRun(); // the quiz is over or left: this tab removes its own note, so a closed tab or a reload is no longer a quit
  if (name !== 'difficulty' && !onHistory && !ownPage) state.nextHint = null; // the History screens keep the "Next" mark for the way back
  document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== `screen-${name}`; });
  // Level accent: neutral on the level screen, the History screens and the Settings page, the chosen level's color everywhere inside a level.
  if (onVocab) vocabAccent();
  else if (name === 'level' || onHistory || ownPage) delete document.body.dataset.level;
  else if (state.nav.level) document.body.dataset.level = state.nav.level;
  // Credits and the theme/mute bar are shown on every page except the game (quiz) page.
  $('#credits-footer').hidden = name === 'quiz';
  $('#topbar').hidden = name === 'quiz';
  $('#topbar').classList.toggle('has-brand', name === 'level' || onVocab || onHistory || ownPage);   // the brand "Verba" next to the Main menu button: home and the pages of the top bar
  hideNote();   // a notification never stays over another screen
  // The top bar looks the same on every screen that has it (owner, 2026-11-21): Main menu, Word list, Dictionary, My playlist, Achievements, History, the menu tree and Settings, always all of them.
  // The button of the page you are on looks "current" (pressed) and does nothing. The menu tree always opens: on the quiz screens it shows the quiz
  // path, on the Word list, the Settings page and the History screens a SHORT path (js/menu-tree.js, treeSteps()).
  markTopbarButton($('#vocab-btn'), onVocab);          // on the Word list
  markTopbarButton($('#home-btn'), name === 'level');  // on the main menu
  markTopbarButton($('#ach-btn'), name === 'achievements');
  markTopbarButton($('#history-btn'), onHistory && name !== 'achievements');   // on the History screens
  markTopbarButton($('#settings-btn'), onSettings);    // on the Settings page
  markTopbarButton($('#games-btn'), onList);           // on My playlist
  markTopbarButton($('#dict-btn'), onDict);            // on the Dictionary
  markTopbarButton($('#tree-btn'), false);             // the tree is never "current": it always opens
  if (leftSettings) walkerModalClosed();    // leaving a page where the Halloween walker waits: its few seconds start now
  refreshBreadcrumb();
  // These grids depend on the chosen level / category (the gray "not finished" buttons too): built each time they are shown.
  if (name === 'category') renderCategoryButtons();
  if (name === 'topic') renderTopicButtons();
  if (name === 'type') renderTypeButtons();
  if (name === 'difficulty') renderDifficultyButtons();
  if (onList) renderGamesList();
  if (onDict) showDictionary();
  window.scrollTo(0, 0);
  pageSwapArrive(swap);
}

// The screen a page's Back should return to, when it is opened now. If the way back from here already leads through that page, its old
// origin is kept, so two pages never send each other back and forth.
function pageOrigin(self, previous) {
  const from = { history: () => historyView.from, 'history-detail': () => historyView.from, achievements: () => historyView.from,
    settings: () => settingsFrom, playlist: () => listPop.from, dictionary: () => dictState.from };
  let s = state.screen;
  for (let i = 0; i < 6 && from[s]; i++) {
    if (s === self) return previous;
    s = from[s]();
  }
  return state.screen;
}

// The Back button of a page: to where it was opened from (the results screen only while its play still exists; the quiz never).
function backToScreen(from) {
  let target = from;
  if (!target || target === 'quiz' || (target === 'results' && !state.quiz)) target = 'level';
  if (target === 'results') renderResultsContent();
  showScreen(target);
  if (target === 'vocab') renderVocab();
}

// item.unfinished: the part behind the button has no real questions yet. The button is grayed, carries a small tag, and
// asks "Go back / Go there" before it leads anywhere; it is a normal, clickable button (not disabled).
// item.addon (a node, or null): the card is wrapped with a button on top of it (the "+" of a difficulty card); the wrapper is then the grid cell.
function renderButtons(container, items, onClick) {
  container.replaceChildren(...items.map((item) => {
    const btn = el('button', { class: 'menu-btn' }, [item.label]);
    if (item.lang) btn.lang = item.lang; // text that is not translated (topic names) says so
    if (item.sub) btn.append(el('small', { text: item.sub }));
    if (item.tag) {
      btn.classList.add('is-next');
      btn.append(el('span', { class: 'next-tag', text: item.tag }));
    }
    if (item.locked) {
      // a locked level (js/dev-lock.js): the same soft look as an unfinished button, with a lock in its tag; it asks for the developer password
      btn.classList.add('is-unfinished', 'is-locked');
      const tag = el('span', { class: 'unfinished-tag lock-tag', lang: state.lang });
      tag.innerHTML = ICONS.lock;
      tag.append(t('lockedTag'));
      btn.append(tag);
    } else if (item.unfinished) {
      btn.classList.add('is-unfinished');
      btn.append(el('span', { class: 'unfinished-tag', lang: state.lang, text: t('unfinishedTag') }));
    }
    btn.addEventListener('click', () => {
      if (item.onLocked) item.onLocked();
      else if (item.locked) openLockedLevel(item.lockLevel || item.id, () => onClick(item));
      else if (item.unfinished) openUnfinishedConfirm(() => onClick(item));
      else onClick(item);
    });
    if (item.look) dressMenuButton(btn, item);
    if (!('addon' in item)) return btn;
    const wrap = el('div', { class: `menu-btn-wrap${item.addon ? ' has-add' : ''}` }, [btn]);
    if (item.addon) wrap.append(item.addon);
    return wrap;
  }));
}

function getQuestionSeconds() {
  if (state.nav.category === 'test' && state.testNow) return state.testNow.seconds || findById(CONFIG.DIFFICULTIES, state.nav.difficulty).seconds;   // a teacher-made test: its own time
  if (state.nav.sameDuration || state.child) return CONFIG.SAME_DURATION_SECONDS;
  return findById(difficultiesFor(state.nav), state.nav.difficulty).seconds;
}

// The "same duration" switch lives on the Difficulty screen and in Settings; both always show this one value.
function setSameDuration(value, save = true) {
  state.nav.sameDuration = value;
  if (save) savePref('lg-same-duration', value ? '1' : '0');
  $('#same-duration-switch').checked = value;
  renderDifficultyButtons();
  refreshSettings();
}

function renderDifficultyButtons() {
  const items = difficultiesFor(state.nav).map((d) => ({
    ...d,
    label: t(`difficulty.${d.id}`),
    sub: state.nav.sameDuration ? null : t('secondsShort', { n: d.seconds }),   // one shared time is said once, above the cards
    look: 'difficulty',
    tag: state.nextHint && state.nextHint.difficulty === d.id ? t('nextTag') : null,
    addon: gameAddButton({ ...state.nav, difficulty: d.id }),   // the "+" / "-" that puts this game on My playlist (none when it cannot be played)
  }));
  $('#difficulty-time').hidden = !state.nav.sameDuration;
  $('#difficulty-time').textContent = t('eachQuestion', { n: CONFIG.SAME_DURATION_SECONDS });
  renderButtons($('#difficulty-buttons'), items, (d) => {
    state.nav.difficulty = d.id;
    startQuiz();
  });
}

