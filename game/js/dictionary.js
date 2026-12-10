/* js/dictionary.js - the Dictionary: every word of the glossaries with all its meanings, found while you type, in a panel that slides down from the top
   Provides: dictState, dictionaryCasing, dictionaryWords, dictionaryKey, dictionaryFind, dictionaryMark, dictionaryTag, dictionaryItem, dictionaryToggle,
             renderDictionary, searchDictionary, fitDictionary, openDictionary, closeDictionary, initDictionary
   Needs: achEvent, CONFIG, QUESTION_BANK, GLOSSARY, ICONS, $, el, t, state, questionTargets, wordAudioButton, stopWordAudio, updateInert,
          walkerModalClosed, bhOverlayOpened, bhOverlayClosed */
'use strict';
/* =========================================================================
 * DICTIONARY  (owner, 2026-11-30; design chosen from mock-ups: "tap to open"; docs/GAME_SCREENS.md "Dictionary")
 * The words are built from the glossaries when the panel is first opened: nothing is stored, and a new level or meaning shows up by
 * itself. A word is one entry, with ALL its meanings of every level.
 * - Level tags (owner): meanings from different levels get one tag for each level, beside its meanings; a word of one level has one tag,
 *   next to the word.
 * - Results change with every letter: the words that start with the letters first, then the words that have them inside. A word that is
 *   typed completely, or the only result, opens by itself; a tap opens or closes a row (one row at a time).
 * ========================================================================= */
// words: built once (dictionaryWords). query: the letters searched for. open: null = the automatic choice, '' = all closed, else the word
// opened by a tap. limit: how many rows are shown.
const dictState = { words: null, query: '', open: null, limit: 0, timer: 0 };

// The glossary keys are lower case, so the capital letter of a word (April, Monday) comes from the questions: a word that the questions
// never write in lower case is shown as they write it. Returns a map: key -> the word to show.
function dictionaryCasing(bank = QUESTION_BANK) {
  const written = new Map();
  Object.entries(bank).forEach(([quiz, questions]) => {
    if (quiz.split('|')[1] !== 'vocabulary') return;
    questions.forEach((q) => questionTargets(q).forEach(({ word }) => {
      if (!word) return;
      const key = word.toLowerCase();
      if (word === key || !written.has(key)) written.set(key, word);
    }));
  });
  return written;
}

// Every word of the glossaries, in alphabetical order: [{ word, levels: [{ level, senses }] }], levels in the order of CONFIG.LEVELS.
// A key written with a capital letter in the glossary (IT) stays as it is and stays a word of its own.
function dictionaryWords(glossary = GLOSSARY, bank = QUESTION_BANK) {
  const casing = dictionaryCasing(bank);
  const words = new Map();
  CONFIG.LEVELS.forEach((level) => {
    Object.entries(glossary[level] || {}).forEach(([key, entry]) => {
      if (!words.has(key)) words.set(key, { word: key === key.toLowerCase() ? casing.get(key) || key : key, levels: [] });
      words.get(key).levels.push({ level, senses: [].concat(entry) });
    });
  });
  return [...words.values()].sort((a, b) => a.word.localeCompare(b.word, 'en', { sensitivity: 'base' }));
}

// What is compared: lower case, one kind of apostrophe, single spaces. The Turkish capital İ and dotless ı count as i, so a Turkish
// keyboard finds English words too.
function dictionaryKey(text) {
  return text.replace(/[İı]/g, 'i').toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ').trim();
}

// { starts, inside }: the words that start with the letters (a word typed completely comes first) and the words that have them inside.
function dictionaryFind(words, query) {
  const starts = [];
  const inside = [];
  words.forEach((w) => {
    const at = dictionaryKey(w.word).indexOf(query);
    if (at === 0) starts.push(w);
    else if (at > 0) inside.push(w);
  });
  const exact = starts.findIndex((w) => dictionaryKey(w.word) === query);
  if (exact > 0) starts.unshift(...starts.splice(exact, 1));
  return { starts, inside };
}

// The word with the typed letters marked.
function dictionaryMark(word, query) {
  const at = dictionaryKey(word).indexOf(query);
  const span = el('span', { class: 'dict-word', lang: 'en' });
  if (at < 0) span.append(word);
  else span.append(word.slice(0, at), el('mark', { text: word.slice(at, at + query.length) }), word.slice(at + query.length));
  return span;
}

// A level tag in the level's color.
function dictionaryTag(level) {
  return el('span', { class: 'dict-tag', style: `--chip: var(--lvl-${level})`, text: level });
}

// One result: the row (the word, its types, its level tags, the pronunciation button) and, under it, its meanings.
function dictionaryItem(w, query, open) {
  const mixed = w.levels.length > 1;
  const types = [...new Set(w.levels.flatMap((l) => l.senses.map((s) => s.type)))].join(', ');
  const button = el('button', { type: 'button', class: 'dict-open', 'aria-expanded': String(open) }, [
    dictionaryMark(w.word, query),
    el('span', { class: 'dict-types', lang: 'en', text: types }),
    el('span', { class: `dict-tags${mixed ? ' is-mixed' : ''}` }, w.levels.map((l) => dictionaryTag(l.level))),
  ]);
  const detail = el('div', { class: 'dict-detail' }, w.levels.map(({ level, senses }) => {
    const lines = el('div', { class: 'dict-senses', lang: 'en' }, senses.map((s) => el('p', {}, [
      el('i', { text: s.type }), ` · ${s.meaning}`,
      // A meaning said another way has its own recording and button ("audio" in the glossary; owner, 2026-12-05).
      ...(s.audio ? [wordAudioButton(w.word, s.audio)] : []),
      // An example sentence (owner, 2026-12-05): an optional "example" of a sense; the label follows the language setting, the sentence stays English.
      ...(s.example ? [el('span', { class: 'dict-ex' }, [el('b', { text: t('dictExample'), lang: state.lang }), s.example])] : []),
    ])));
    return el('div', { class: mixed ? 'dict-block is-mixed' : 'dict-block', style: `--chip: var(--lvl-${level})` }, mixed ? [dictionaryTag(level), lines] : [lines]);
  }));
  detail.hidden = !open;
  const item = el('li', { class: `dict-item${open ? ' is-open' : ''}` }, [
    el('div', { class: 'dict-row' }, [button, wordAudioButton(w.word)]),
    detail,
  ]);
  button.addEventListener('click', () => dictionaryToggle(item, w.word));
  return item;
}

// A tap on a row opens it (and closes the one that was open) or closes it. The list is not built again, so the focus stays and a
// sound that is playing goes on.
function dictionaryToggle(item, word) {
  const open = !item.classList.contains('is-open');
  if (open) achEvent('wordDetective');   // Achievements (js/achievements.js)
  dictState.open = open ? word : '';
  document.querySelectorAll('#dict-results .dict-item').forEach((other) => {
    const on = open && other === item;
    other.classList.toggle('is-open', on);
    other.querySelector('.dict-open').setAttribute('aria-expanded', String(on));
    other.querySelector('.dict-detail').hidden = !on;
  });
}

// Builds the results of dictState.query: a hint before anything is typed, else the two groups and, when there are more words than
// dictState.limit, the More button.
function renderDictionary() {
  const box = $('#dict-results');
  const query = dictState.query;
  stopWordAudio();
  $('#dict-clear').hidden = !$('#dict-input').value;
  const hint = (text) => box.replaceChildren(el('p', { class: 'dict-hint', role: 'status', text }));
  if (!query) {
    hint(t('dictHint', { n: dictState.words.length.toLocaleString(state.lang) }));
    return;
  }
  const { starts, inside } = dictionaryFind(dictState.words, query);
  const total = starts.length + inside.length;
  const typed = $('#dict-input').value.trim();
  if (!total) {
    hint(t('dictNone', { q: typed }));
    return;
  }
  const first = starts[0] || inside[0];
  const auto = dictionaryKey(first.word) === query || total === 1 ? first.word : '';
  const open = dictState.open === null ? auto : dictState.open;
  box.replaceChildren();
  let left = dictState.limit;
  [['dictStarts', starts], ['dictInside', inside]].forEach(([key, words]) => {
    if (!words.length || left <= 0) return;
    const shown = words.slice(0, left);
    left -= shown.length;
    box.append(
      el('h3', { class: 'dict-group', text: `${t(key, { q: typed })} · ${words.length}` }),
      el('ul', { class: 'dict-list' }, shown.map((w) => dictionaryItem(w, query, w.word === open))),
    );
  });
  if (total > dictState.limit) {
    const more = el('button', { type: 'button', class: 'dict-more', text: t('dictMore') });
    more.addEventListener('click', () => {
      const shown = dictState.limit;
      const top = box.scrollTop;
      dictState.limit += CONFIG.DICTIONARY_PAGE_SIZE;
      renderDictionary();
      box.scrollTop = top;
      const next = box.querySelectorAll('.dict-open')[shown];
      if (next) next.focus({ preventScroll: true });
    });
    box.append(more);
  }
}

// The letters changed: a new search from the top, with the automatic choice again.
function searchDictionary() {
  Object.assign(dictState, { query: dictionaryKey($('#dict-input').value), open: null, limit: CONFIG.DICTIONARY_PAGE_SIZE });
  renderDictionary();
  $('#dict-results').scrollTop = 0;
}

// A phone keyboard covers the lower part of the page: the panel is only as tall as the part that can still be seen.
function fitDictionary() {
  const view = window.visualViewport;
  if (!view || $('#dict-overlay').hidden) return;
  const overlay = $('#dict-overlay');
  overlay.style.setProperty('--dict-room', `${view.height}px`);
  overlay.style.setProperty('--dict-top', `${view.offsetTop}px`);
}

// The panel always opens empty, in the language of the menus (the language can't change while it is open).
function openDictionary() {
  if (!dictState.words) dictState.words = dictionaryWords();
  clearTimeout(dictState.timer);
  const input = $('#dict-input');
  input.value = '';
  input.placeholder = t('dictPlaceholder');
  input.setAttribute('aria-label', t('dictPlaceholder'));
  $('#dict-clear').setAttribute('aria-label', t('dictClear'));
  $('#dict-search').setAttribute('aria-label', t('dictSearch'));
  searchDictionary();
  const overlay = $('#dict-overlay');
  overlay.hidden = false;
  fitDictionary();
  void overlay.offsetWidth; // let the browser draw the closed position first, so the slide-down plays
  overlay.classList.add('is-open');
  updateInert();
  bhOverlayOpened('dict'); // the browser's Back button closes it first (js/browser-history.js)
  input.focus({ preventScroll: true }); // inside the tap, so a phone opens its keyboard
}

function closeDictionary() {
  const overlay = $('#dict-overlay');
  if (!overlay.classList.contains('is-open')) return;
  stopWordAudio();
  overlay.classList.remove('is-open');
  updateInert();
  bhOverlayClosed();
  clearTimeout(dictState.timer);
  dictState.timer = setTimeout(() => { overlay.hidden = true; }, CONFIG.DICTIONARY_CLOSE_MS); // a timer, so it also hides with reduced motion
  $('#dict-btn').focus({ preventScroll: true });
  walkerModalClosed();
}

function initDictionary() {
  $('#dict-btn-icon').innerHTML = ICONS.search;
  $('#dict-search').innerHTML = ICONS.search;
  $('#dict-btn').addEventListener('click', openDictionary);
  $('#dict-close').addEventListener('click', closeDictionary);
  $('#dict-input').addEventListener('input', searchDictionary);
  $('#dict-clear').addEventListener('click', () => {
    $('#dict-input').value = '';
    searchDictionary();
    $('#dict-input').focus();
  });
  // The results are already there while typing: the search button (or Enter) only puts the phone keyboard away.
  $('#dict-form').addEventListener('submit', (e) => {
    e.preventDefault();
    $('#dict-input').blur();
  });
  $('#dict-overlay').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeDictionary(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && $('#dict-overlay').classList.contains('is-open')) closeDictionary();
  });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', fitDictionary);
    window.visualViewport.addEventListener('scroll', fitDictionary);
  }
}
