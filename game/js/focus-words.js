/* js/focus-words.js - "Words you missed": the vocabulary words a student missed, kept by the game itself (roadmap item 22), and the page that shows them
   Provides: FOCUS_KEY, focusKeeps, focusSame, focusText, focusLoad, focusSave, focusAdd, focusRemove, focusCount, focusActive, focusAnswered, focusMissed, focusRow, renderFocusList, askClearFocus
   Needs: achEvent, achFocusSize, CONFIG, loadPref, savePref, questionTargets, glossarySenses, vocabRow, el, t, state, quizIsReal, openModal, closeModal, ICONS, childFocusList, syncMarkRemoved */
'use strict';
/* =========================================================================
 * FOCUS WORDS  (owner's idea and answers, 2026-12-10: docs/ROADMAP.md item 22)
 * Nobody marks a word: the game does. In a real vocabulary quiz (both modes):
 *   - a question answered wrong, skipped, or the one the time ran out on: its target word(s) go into the list, with the reason;
 *   - a Matching pair answered wrong: only the words of the wrong pairs;
 *   - a right answer in Multiple Choice, Fill in the Blanks or Matching takes the word out; a right True or False does not (a guess is 50%);
 *   - a Fill answer with a spelling slip changes nothing (the student knows the word).
 * One list for all levels, newest first, kept in the browser (lg-focus). Each row has the word, its meanings, the reason, and a button to remove it.
 * Saved: { v: 1, words: [{ level, word, type, reason: 'wrong' | 'skipped' | 'timeout', at }] }. A word is listed once (the newest reason wins).
 * ========================================================================= */
const FOCUS_KEY = 'lg-focus';
const focusKeeps = (level) => CONFIG.LEVELS.includes(level) || level === CONFIG.AWL.level;   // the levels and the Academic Word List

function focusLoad() {
  let saved = null;
  try { saved = JSON.parse(loadPref(FOCUS_KEY, 'null')); } catch (e) { saved = null; }
  if (!saved || saved.v !== 1 || !Array.isArray(saved.words)) return [];
  return saved.words.filter((w) => w && focusKeeps(w.level) && typeof w.word === 'string' && w.word
    && ['wrong', 'skipped', 'timeout'].includes(w.reason) && Number.isFinite(w.at));
}

function focusSave(words) {
  syncMarkRemoved(focusLoad(), words);
  savePref(FOCUS_KEY, JSON.stringify({ v: 1, words }));
  achFocusSize(words.length);   // Achievements: Clean Slate (js/achievements.js)
}

const focusSame = (w, level, word) => w.level === level && w.word.toLowerCase() === word.toLowerCase();

// A new list with the word on top (a word already there moves up with its new reason). When the list is full the oldest words go.
function focusAdd(words, level, word, type, reason, at = Date.now()) {
  const rest = words.filter((w) => !focusSame(w, level, word));
  return [{ level, word, type: type || null, reason, at }, ...rest].slice(0, CONFIG.FOCUS_MAX);
}

function focusRemove(words, level, word) {
  return words.filter((w) => !focusSame(w, level, word));
}

function focusCount() {
  return focusLoad().length;
}

// Only a real vocabulary quiz feeds the list, in either mode (owner, 2026-12-10: a teacher learns too, and clears the list with one button; grammar and teacher-made games have no words).
function focusActive() {
  return Boolean(state.quiz) && state.nav.category === 'vocabulary' && focusKeeps(state.nav.level) && quizIsReal(state.nav);
}

// Called by submitAnswer() with the question, its outcome and the renderer's state (Matching keeps its pairs there).
function focusAnswered(q, outcome, ui) {
  if (!focusActive()) return;
  const level = state.nav.level;
  let words = focusLoad();
  const before = words;
  let cleared = false;
  const targets = questionTargets(q);
  if (q.type === 'match') {
    q.pairs.forEach((pair, i) => {
      const ok = ui && ui.pairs && ui.pairs.get(i) === i;
      if (ok && words.some((w) => focusSame(w, level, pair.left))) cleared = true;
      words = ok ? focusRemove(words, level, pair.left) : focusAdd(words, level, pair.left, pair.type, 'wrong');
    });
  } else if (outcome === 'incorrect') {
    targets.forEach(({ word, type }) => { if (word) words = focusAdd(words, level, word, type, 'wrong'); });
  } else if (outcome === 'correct' && q.type !== 'tf') {
    targets.forEach(({ word }) => {
      if (!word) return;
      if (words.some((w) => focusSame(w, level, word))) cleared = true;
      words = focusRemove(words, level, word);
    });
  }
  if (words !== before) focusSave(words);
  if (cleared) achEvent('secondChance', level);   // a listed word answered right (js/achievements.js)
}

// A skipped question, or the one the time ran out on (reason 'skipped' | 'timeout').
function focusMissed(q, reason) {
  if (!focusActive()) return;
  let words = focusLoad();
  questionTargets(q).forEach(({ word, type }) => { if (word) words = focusAdd(words, state.nav.level, word, type, reason); });
  focusSave(words);
}

// ---- the page (a step of the Word list screen, js/vocab-list.js) ------------------------------
// One word: the Word list's own row (word, sound, meanings), then why it is here, and a round button to take it out.
function focusRow(entry, onRemove) {
  const row = vocabRow({ word: entry.word, senses: glossarySenses(entry.level, entry.word) });
  const why = el('p', { class: 'focus-why' }, [el('span', { class: 'focus-level', style: `--c: var(--lvl-${entry.level})`, text: entry.level }), ` · ${t(`focusWhy.${entry.reason}`)}`]);
  const remove = el('button', { type: 'button', class: 'icon-btn focus-remove', 'aria-label': t('focusRemove', { word: entry.word }), title: t('focusRemove', { word: entry.word }) });
  remove.innerHTML = ICONS.minus;
  remove.addEventListener('click', () => onRemove(entry));
  row.append(why, remove);
  row.classList.add('focus-item');
  return row;
}

// The page's two explanations have a teacher version (the list is the teacher's own play; students keep their own lists on their devices).
const focusText = (key) => (state.mode === 'teacher' ? `${key}Teacher` : key);

// Fills the list box: the words, or one line when there are none. refresh: runs after a word was removed (the page counts again).
function renderFocusList(box, refresh) {
  const words = focusLoad();
  if (!words.length) {
    box.replaceChildren(el('p', { class: 'vocab-empty', text: t(focusText('focusEmpty')) }));
    return;
  }
  if (state.child) { box.replaceChildren(childFocusList(words, refresh)); return; }
  const clear = el('button', { type: 'button', class: 'link-btn focus-clear', text: t('focusClear') });
  clear.addEventListener('click', () => askClearFocus(refresh));
  box.replaceChildren(
    el('p', { class: 'focus-note', text: t(focusText('focusHow')) }),
    el('ul', { class: 'vocab-words focus-words', lang: 'en' }, words.map((w) => focusRow(w, (entry) => { focusSave(focusRemove(focusLoad(), entry.level, entry.word)); refresh(); }))),
    clear,
  );
}

function askClearFocus(refresh) {
  openModal({
    title: t('focusClearTitle'),
    body: t('focusClearBody'),
    dismissible: true,
    buttons: [
      { label: t('cancel'), primary: true, onClick: closeModal },
      { label: t('focusClear'), onClick: () => { closeModal(); focusSave([]); refresh(); } },
    ],
  });
}
