/* js/grammar-popup.js - the pop-up before a grammar quiz (in place of "Words in this game"): Use, Form, Examples, Watch out
   Provides: grammarEntry, loremGrammar, markedNodes, grammarBody, openGrammarPopup
   Needs: GRAMMAR, el, state, t, getTopics, makeLorem, mulberry32, hashString, openModal */
'use strict';
/* =========================================================================
 * GRAMMAR POPUP  (one per topic, shown for all its quizzes; the data is GRAMMAR, from data/grammar/)
 * Its headings and texts are English: they are not translated yet (owner, 2026-11-26).
 * ========================================================================= */
function grammarEntry(level, topic) {
  const key = `${level}|grammar|${topic}`;
  return GRAMMAR[key] || loremGrammar(key);
}

// A topic whose pop-up is not written yet gets placeholder text in the same frame.
function loremGrammar(key) {
  const L = makeLorem(mulberry32(hashString(`grammar|${key}`)));
  return {
    use: L.sentence(8, 12),
    pattern: { type: 'table', head: L.words(3), rows: [L.words(3), L.words(3), L.words(3)] },
    examples: [L.sentence(3, 5), L.sentence(3, 5)],
    watchOut: { wrong: L.sentence(3, 5), right: L.sentence(3, 5) },
  };
}

// "I *am* here." with the words between the stars in bold.
function markedNodes(text) {
  return String(text).split('*').map((part, i) => (i % 2 ? el('strong', { text: part }) : part));
}

// The four parts. The only pattern type so far is a table: { type: 'table', head: [...], rows: [[...], ...] }.
function grammarBody(entry) {
  const label = (text) => el('h3', { class: 'gp-label', text });
  const row = (cells, tag) => el('tr', {}, cells.map((c) => el(tag, { text: c })));
  const { pattern, watchOut } = entry;
  return el('div', { class: 'grammar-pop', lang: 'en' }, [
    label('Use'),
    el('p', { text: entry.use }),
    label('Form'),
    el('table', {}, [el('thead', {}, [row(pattern.head, 'th')]), el('tbody', {}, pattern.rows.map((r) => row(r, 'td')))]),
    label('Examples'),
    ...entry.examples.map((example) => el('p', {}, markedNodes(example))),
    label('Watch out'),
    el('p', { class: 'gp-wrong' }, [el('span', { role: 'img', 'aria-label': 'Wrong:', text: '✗' }), ` ${watchOut.wrong}`]),
    el('p', { class: 'gp-right' }, [el('span', { role: 'img', 'aria-label': 'Right:', text: '✓' }), ` ${watchOut.right}`]),
  ]);
}

// start: begins the quiz. leave: back to the Difficulty screen (the arrow and the browser's Back button).
function openGrammarPopup(start, leave) {
  openModal({
    title: getTopics(state.nav)[state.nav.topic],
    body: grammarBody(grammarEntry(state.nav.level, state.nav.topic)),
    buttons: [{ label: t('start'), primary: true, onClick: start }],
    onBack: leave,
    onDismiss: leave,
  });
}
