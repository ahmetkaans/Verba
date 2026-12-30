/* js/child.js - Child Mode: the short path (level, theme, play), the progress of each theme and the simpler pages
   Provides: CHILD_KEY, CHILD_PROGRESS_KEY, childPath, childGames, childProgress, childCount, childStep, childScreen, childBack, setChild, loadChild, childTopbar, childTopics, childStart, childFinished, childHistoryRow, childFocusList
   Needs: CONFIG, state, $, el, t, fmt, loadPref, savePref, showScreen, startQuiz, getTopics, openModal, closeModal, renderTopicButtons, settingsFrom, renderHistoryList, renderVocab, historyTitle, historyDay,
          historyPlayAgain, quizIsReal, glossarySenses, wordAudioButton, meaningNode, focusLoad, focusSave, focusRemove, ICONS, refreshSettings, listPop, renderDifficultyButtons, isTestGame */
'use strict';
/* =========================================================================
 * CHILD MODE  (owner's mock-up and answers, 2026-12-29: docs/DECISIONS.md, "Child Mode")
 * A second, simpler face of the same game. Nothing of the player's own settings is overwritten: while state.child is on, the quiz uses one
 * fixed time and taps instead of typing, and leaving Child Mode brings the player's own choices back.
 * The path is Level -> Theme -> play: the game picks the question type (CONFIG.CHILD.types, in order) and, after all of them, the next
 * difficulty. How far each theme is: { "A1|0": games finished } in 'lg-child-progress'. A finished game counts whatever its score.
 * The Academic Word List keeps its own path (Stage, Round, Easy or Hard).
 * ========================================================================= */
const CHILD_KEY = 'lg-child';
const CHILD_PROGRESS_KEY = 'lg-child-progress';

// Child Mode's short path: a vocabulary theme of a level.
const childPath = (nav) => state.child && nav.category === 'vocabulary' && CONFIG.LEVELS.includes(nav.level);

const childGames = () => CONFIG.CHILD.types.length * CONFIG.DIFFICULTIES.length;   // all the games of one theme

function childProgress() {
  let saved = null;
  try { saved = JSON.parse(loadPref(CHILD_PROGRESS_KEY, '{}')); } catch (e) { saved = null; }
  return saved && typeof saved === 'object' ? saved : {};
}

const childCount = (level, topic) => Math.max(0, Math.floor(Number(childProgress()[`${level}|${topic}`]) || 0));

// The game a theme plays after `n` finished ones (after the last one it stays at the last difficulty).
function childStep(n) {
  const types = CONFIG.CHILD.types;
  return { type: types[n % types.length], difficulty: CONFIG.DIFFICULTIES[Math.min(CONFIG.DIFFICULTIES.length - 1, Math.floor(n / types.length))].id };
}

function childStart(level, topic) {
  Object.assign(state.nav, { level, category: 'vocabulary', topic, ...childStep(childCount(level, topic)) });
  startQuiz();
}

// Called for every screen about to be shown: Child Mode has no Category, Question type or Difficulty page inside a level.
function childScreen(name) {
  if (!state.child) return name;
  if (name === 'playlist') listPop.tab = 'teacher';   // a child only sees the teacher's games
  if (['category', 'type', 'difficulty'].includes(name) && CONFIG.LEVELS.includes(state.nav.level) && state.nav.category !== 'test') {
    state.nav.category = 'vocabulary';
    return 'topic';
  }
  return name;
}

// The Back arrow on the theme page goes to the levels; true when it was handled here.
function childBack(target) {
  if (!(childPath(state.nav) && state.screen === 'topic' && target === 'category')) return false;
  showScreen('level');
  return true;
}

// The top bar: the game's round icon buttons, each with a word under it (css/child.css shows the words and hides the rest).
function childTopbar() {
  const on = state.child;
  document.body.classList.toggle('child', on);
  document.body.classList.toggle('child-teacher', on && Boolean(state.lists.teacher));
  ['vocab-btn', 'games-btn'].forEach((id) => {
    const btn = $(`#${id}`);
    btn.classList.toggle('icon-btn', on);
    btn.classList.toggle('pill-btn', !on);
  });
  Object.entries({ 'home-btn': 'childHome', 'vocab-btn': 'childWords', 'games-btn': 'childTeacher', 'ach-btn': 'childAwards', 'history-btn': 'historyTitle', 'settings-btn': 'settings' })
    .forEach(([id, key]) => $(`#${id}`).setAttribute('data-child-label', t(key)));
}

function setChild(value, save = true) {
  state.child = Boolean(value);
  if (save) savePref(CHILD_KEY, state.child ? '1' : '0');
  childTopbar();
  renderDifficultyButtons();
  refreshSettings();
  if (state.screen === 'topic') renderTopicButtons();
  // The page behind Settings is shown again without being built: History and the word page are built anew here.
  if (settingsFrom === 'history') renderHistoryList();
  if (settingsFrom === 'vocab') {
    if (state.child) state.vocab.step = 'focus';
    renderVocab(false);
  }
}

function loadChild() {
  setChild(loadPref(CHILD_KEY, '0') === '1', false);
}

// The theme cards: the game's own topic buttons, with the progress at the right. Dots = games finished at this difficulty,
// beside them the difficulty's name (owner, 2026-12-30; nothing before the first game); a finished theme has five stars, a
// "Completed" tag and no dots.
function childTopics() {
  const level = state.nav.level;
  const types = CONFIG.CHILD.types.length;
  [...$('#topic-buttons').querySelectorAll('.menu-btn')].forEach((old, i) => {
    const btn = old.cloneNode(true);   // the art and the name stay, the normal click does not
    const n = childCount(level, i);
    const full = n >= childGames();
    btn.querySelectorAll('.menu-done').forEach((x) => x.remove());
    btn.classList.remove('is-done');
    btn.classList.add('is-child');
    btn.classList.toggle('is-full', full);
    if (full) btn.append(el('span', { class: 'next-tag child-done', text: t('childDone') }));
    btn.append(el('span', { class: 'child-progress' }, [
      ...(full ? [] : [el('span', { class: 'child-dots', 'aria-label': t('childDots', { n: n % types, max: types }), role: 'img' }, CONFIG.CHILD.types.map((x, k) => el('b', { class: k < n % types ? 'is-on' : '' })))]),
      ...(full ? [el('span', { class: 'child-stars', role: 'img', 'aria-label': t('childStars', { n: 5 }), text: '★★★★★' })] : []),
      ...(!full && n ? [el('span', { class: 'child-level', text: t(`difficulty.${childStep(n).difficulty}`) })] : []),
    ]));
    btn.addEventListener('click', () => childStart(level, i));
    old.replaceWith(btn);
  });
}

// A finished quiz moves its theme on when it was the game the theme was at (a Retry of an earlier game does not).
function childFinished() {
  const nav = state.nav;
  if (!childPath(nav) || state.testTry || isTestGame(nav)) return;
  const n = childCount(nav.level, nav.topic);
  const step = childStep(n);
  if (n >= childGames() || step.type !== nav.type || step.difficulty !== nav.difficulty) return;
  const done = n + 1;
  savePref(CHILD_PROGRESS_KEY, JSON.stringify({ ...childProgress(), [`${nav.level}|${nav.topic}`]: done }));
  if (done % CONFIG.CHILD.types.length) return;
  const theme = getTopics(nav)[nav.topic];
  openModal({
    title: t('childWellDone'),
    body: done >= childGames() ? t('childThemeDone', { theme }) : t('childLevelDone', { theme, level: t(`difficulty.${nav.difficulty}`) }),
    dismissible: true,
    buttons: [{ label: 'OK', primary: true, onClick: closeModal }],
  });
}

// One History card: the game's own row with the level stripe, the theme, the score, the day and "Play again".
function childHistoryRow(p) {
  const quit = p.end === 'quit';
  const again = el('button', { type: 'button', class: 'history-again', text: t('historyPlayAgain') });
  again.addEventListener('click', () => historyPlayAgain(p));
  const canPlay = !quit || (quizIsReal(p) && getTopics(p)[p.topic] === p.topicName);
  return el('li', {}, [el('div', { class: 'history-row', 'data-level': p.level }, [
    historyTitle(p),
    ...(quit || p.graded === false ? [] : [el('span', { class: 'history-score', text: fmt(Number(p.score) || 0) })]),
    el('span', { class: 'history-meta', text: `${quit ? `${t('historyQuitTag')} · ` : ''}${p.level} · ${historyDay(p.at)}` }),
    ...(canPlay ? [again] : []),
  ])]);
}

// Words you missed: only the word, its sound, a remove button and one meaning, in the Dictionary's own list. refresh: runs after a removal.
function childFocusList(words, refresh) {
  return el('ul', { class: 'dict-list child-words', lang: 'en' }, words.map((w) => {
    const label = t('focusRemove', { word: w.word });
    const remove = el('button', { type: 'button', class: 'icon-btn focus-remove', 'aria-label': label, title: label });
    remove.innerHTML = ICONS.minus;
    remove.addEventListener('click', () => { focusSave(focusRemove(focusLoad(), w.level, w.word)); refresh(); });
    return el('li', { class: 'dict-item' }, [
      el('div', { class: 'dict-row' }, [el('span', { class: 'dict-word', text: w.word }), wordAudioButton(w.word), remove]),
      el('p', {}, glossarySenses(w.level, w.word).slice(0, 1).map(meaningNode)),
    ]);
  }));
}
