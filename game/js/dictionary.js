/* js/dictionary.js - the Dictionary: every word of the glossaries with all its meanings, found while you type, on its own page
   Provides: secretPhrase, secretReveal, secretSound, dictState, DICT_RECENT_KEY, dictionaryRecent, dictionaryRemember, dictionaryRememberTyped, dictionaryRecentList, dictionaryPop, dictionaryCasing, dictionaryWords, dictionaryKey, dictionaryFind, dictionaryMark, dictionaryTag, dictionaryItem, dictionaryToggle,
             renderDictionary, searchDictionary, showDictionary, openDictionary, initDictionary
   Needs: isLevelLocked, devHash, getAudio, playNote, achEvent, prefersReducedMotion, achEvent, loadPref, savePref, prefersReducedMotion, CONFIG, QUESTION_BANK, GLOSSARY, ICONS, $, el, t, state, questionTargets, wordAudioButton, meaningNode, wordType, wordTypeNode, stopWordAudio, showScreen, pageOrigin, backToScreen */
'use strict';
/* =========================================================================
 * DICTIONARY  (owner, 2026-11-30; design chosen from mock-ups: "tap to open"; docs/GAME_SCREENS.md "Dictionary")
 * The words are built from the glossaries when the page is first opened: nothing is stored, and a new level or meaning shows up by
 * itself. A word is one entry, with ALL its meanings of every level.
 * - Level tags (owner): meanings from different levels get one tag for each level, beside its meanings; a word of one level has one tag,
 *   next to the word.
 * - Results change with every letter: the words that start with the letters first, then the words that have them inside. A word that is
 *   typed completely, or the only result, opens by itself; a tap opens or closes a row (one row at a time).
 * ========================================================================= */
// words: built once (dictionaryWords). query: the letters searched for. open: null = the automatic choice, '' = all closed, else the word
// opened by a tap. limit: how many rows are shown.
const dictState = { words: null, query: '', open: null, limit: 0, from: null, seen: null, locked: true };   // from: where Back goes

// The last words looked up, newest first, remembered in this browser ("lg-dict-recent"). A word counts when its row is opened, or when it
// was typed completely and the box is left or cleared.
const DICT_RECENT_KEY = 'lg-dict-recent';

function dictionaryRecent() {
  try {
    const list = JSON.parse(loadPref(DICT_RECENT_KEY, '[]'));
    return Array.isArray(list) ? list.filter((w) => typeof w === 'string').slice(0, CONFIG.DICTIONARY_RECENT) : [];
  } catch (e) { return []; }
}

function dictionaryRemember(word) {
  savePref(DICT_RECENT_KEY, JSON.stringify([word, ...dictionaryRecent().filter((w) => w !== word)].slice(0, CONFIG.DICTIONARY_RECENT)));
}

function dictionaryRememberTyped() {
  const key = dictionaryKey($('#dict-input').value);
  const hit = key && dictState.words.find((w) => dictionaryKey(w.word) === key);
  if (hit) dictionaryRemember(hit.word);
}

// The empty page: the recent words as one list; a tap searches for the word.
function dictionaryRecentList(words) {
  return el('div', { class: 'dict-recent' }, [el('h3', { text: t('dictRecent') }), ...words.map((word) => {
    const button = el('button', { type: 'button' }, [el('span', { lang: 'en', text: word })]);
    button.addEventListener('click', () => {
      $('#dict-input').value = word;
      searchDictionary();
    });
    return button;
  })]);
}

// New results come up one after another; a row that was already showing stays still.
function dictionaryPop(box) {
  if (prefersReducedMotion()) return;
  const seen = dictState.seen;
  dictState.seen = new Set();
  let fresh = 0;
  box.querySelectorAll('.dict-item').forEach((item) => {
    const word = item.querySelector('.dict-word').textContent;
    dictState.seen.add(word);
    if (seen && seen.has(word)) return;
    item.animate([{ opacity: 0, transform: 'translateY(14px) scale(0.94)' }, { opacity: 1, transform: 'none' }],
      { duration: 300, delay: Math.min(fresh++, 10) * 40, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)', fill: 'backwards' });
  });
}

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

// Every word of the glossaries, in alphabetical order: [{ word, levels: [{ level, senses }] }], levels in the order of CONFIG.LEVELS,
// then the Academic Word List once it is unlocked. A key written with a capital letter in the glossary (IT) stays as it is and stays a word of its own.
function dictionaryWords(glossary = GLOSSARY, bank = QUESTION_BANK) {
  const casing = dictionaryCasing(bank);
  const words = new Map();
  const levels = isLevelLocked(CONFIG.AWL.level) ? CONFIG.LEVELS : [...CONFIG.LEVELS, CONFIG.AWL.level];
  levels.forEach((level) => {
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
  const types = [...new Set(w.levels.flatMap((l) => l.senses.map((s) => wordType(s.type))))].join(', ');
  const button = el('button', { type: 'button', class: 'dict-open', 'aria-expanded': String(open) }, [
    dictionaryMark(w.word, query),
    el('span', { class: 'dict-types', lang: state.lang, text: types }),
    el('span', { class: `dict-tags${mixed ? ' is-mixed' : ''}` }, w.levels.map((l) => dictionaryTag(l.level))),
  ]);
  const detail = el('div', { class: 'dict-detail' }, w.levels.map(({ level, senses }) => {
    const lines = el('div', { class: 'dict-senses', lang: 'en' }, senses.map((s) => el('p', {}, [
      wordTypeNode('i', '', s.type), ' · ', meaningNode(s),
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
  if (open) dictionaryRemember(word);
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
    dictState.seen = null;
    const recent = dictionaryRecent();
    if (recent.length) box.replaceChildren(dictionaryRecentList(recent));
    else hint(t('dictHint', { n: dictState.words.length.toLocaleString(state.lang) }));
    return;
  }
  const { starts, inside } = dictionaryFind(dictState.words, query);
  const total = starts.length + inside.length;
  const typed = $('#dict-input').value.trim();
  if (!total) {
    dictState.seen = null;
    hint(t('dictNone', { q: typed }));
    return;
  }
  const first = starts[0] || inside[0];
  const auto = dictionaryKey(first.word) === query || total === 1 ? first.word : '';
  const open = dictState.open === null ? auto : dictState.open;
  box.replaceChildren();
  let left = state.child ? CONFIG.CHILD.dictionaryWords : dictState.limit;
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
      const top = window.scrollY;
      dictState.limit += CONFIG.DICTIONARY_PAGE_SIZE;
      renderDictionary();
      window.scrollTo(0, top);
      const next = box.querySelectorAll('.dict-open')[shown];
      if (next) next.focus({ preventScroll: true });
    });
    box.append(more);
  }
  dictionaryPop(box);
}

// The letters changed: a new search from the top, with the automatic choice again.
function searchDictionary() {
  Object.assign(dictState, { query: dictionaryKey($('#dict-input').value), open: null, limit: CONFIG.DICTIONARY_PAGE_SIZE });
  renderDictionary();
  window.scrollTo(0, 0);
}

// The page is drawn (also when Back returns to it): the labels in the menus' language, then the results of what is typed.
function showDictionary() {
  const locked = isLevelLocked(CONFIG.AWL.level);
  if (!dictState.words || dictState.locked !== locked) { dictState.words = dictionaryWords(); dictState.locked = locked; }   // an unlock adds words
  const input = $('#dict-input');
  input.placeholder = t('dictSearchCount', { n: dictState.words.length.toLocaleString(state.lang) });
  input.setAttribute('aria-label', t('dictPlaceholder'));
  $('#dict-clear').setAttribute('aria-label', t('dictClear'));
  dictState.query = dictionaryKey(input.value);
  dictState.limit = dictState.limit || CONFIG.DICTIONARY_PAGE_SIZE;
  renderDictionary();
}

// The top bar button: the page opens empty, with the cursor in the box.
function openDictionary() {
  dictState.from = pageOrigin('dictionary', dictState.from);
  $('#dict-input').value = '';
  Object.assign(dictState, { open: null, limit: CONFIG.DICTIONARY_PAGE_SIZE });
  showScreen('dictionary');
  $('#dict-input').focus({ preventScroll: true }); // inside the tap, so a phone opens its keyboard
}

// The easter egg (owner): the secret words typed in the search box, in any capitals, open a pop-up. Only their scrambled form is stored.
function secretPhrase(input) {
  if (devHash(input.value.toLowerCase().trim().replace(/\s+/g, ' ')) !== CONFIG.SECRET_PHRASE_HASH) return false;
  input.value = '';
  input.blur();
  searchDictionary();
  secretReveal();
  return true;
}

// "You are Heisenberg.": the screen cuts to black, two heartbeats, the words fade in, then the name hits with a deep boom and green
// smoke. A tap or a key closes it, and the secret achievement is given then (so its card does not land on the scene). With "reduce
// motion" nothing moves. It is in English in both languages, like the words that open it.
function secretReveal() {
  const smoke = el('span', { class: 'secret-smoke', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')]);
  const box = el('button', { type: 'button', class: 'secret', lang: 'en', 'aria-label': 'You are Heisenberg.' }, [
    smoke,
    el('span', { class: 'secret-words', 'aria-hidden': 'true' }, [el('span', { class: 'secret-small', text: 'You are' }), el('span', { class: 'secret-big', text: 'Heisenberg.' })]),
  ]);
  let ready = false;
  const close = () => {
    if (!ready) return;
    box.remove();
    document.removeEventListener('keydown', onKey, true);
    $('#dict-input').focus({ preventScroll: true });
    achEvent('heisenberg');   // Achievements (js/achievements.js)
  };
  const onKey = (e) => { e.preventDefault(); e.stopPropagation(); close(); };
  box.addEventListener('click', close);
  document.body.append(box);
  box.focus({ preventScroll: true });
  secretSound();
  document.addEventListener('keydown', onKey, true);
  setTimeout(() => { ready = true; }, prefersReducedMotion() ? 0 : CONFIG.SECRET_HOLD_MS);
}

// Two heartbeats, then a long low boom under the name. Made by the Web Audio API like the other sounds; silent when the sound is off.
function secretSound() {
  const ctx = getAudio();
  if (!ctx) return;
  const hit = CONFIG.SECRET_HIT_S;
  [
    { freq: 70, endFreq: 40, start: 0.3, duration: 0.25, gain: 0.3 }, { freq: 62, endFreq: 36, start: 0.55, duration: 0.3, gain: 0.22 },
    { freq: 70, endFreq: 40, start: 1.3, duration: 0.25, gain: 0.3 }, { freq: 62, endFreq: 36, start: 1.55, duration: 0.3, gain: 0.22 },
    { freq: 110, endFreq: 30, start: hit, duration: 2.6, gain: 0.5 }, { freq: 55, endFreq: 27.5, type: 'triangle', start: hit, duration: 3.2, gain: 0.4 },
    { freq: 220, endFreq: 55, type: 'sawtooth', start: hit, duration: 0.5, gain: 0.08 },
  ].forEach((note) => playNote(ctx, note));
}

function initDictionary() {
  $('#dict-btn-icon').innerHTML = ICONS.search;
  $('#dict-btn').addEventListener('click', openDictionary);
  $('#dict-back').addEventListener('click', () => backToScreen(dictState.from));
  $('#dict-input').addEventListener('input', () => { if (!secretPhrase($('#dict-input'))) searchDictionary(); });
  $('#dict-input').addEventListener('change', dictionaryRememberTyped);   // the box is left after typing
  $('#dict-clear').addEventListener('click', () => {
    dictionaryRememberTyped();
    $('#dict-input').value = '';
    searchDictionary();
    $('#dict-input').focus();
  });
  // The results are already there while typing: Enter only remembers the word and puts the phone keyboard away.
  $('#dict-form').addEventListener('submit', (e) => {
    e.preventDefault();
    dictionaryRememberTyped();
    $('#dict-input').blur();
  });

}
