/* js/menu-art.js - the pictures and examples of the menu pages: Category, Topic, Question type
   Provides: MENU_ART, THEME_ART_RULES, GRAMMAR_EXAMPLES, dressMenuButton
   Needs: CONFIG, state, el, t */
'use strict';
/* =========================================================================
 * MENU ART  (owner's mock-up, 2026-12-25; docs/DESIGN_COMPONENTS.md "Menu page cards")
 * renderButtons() (js/navigation.js) calls dressMenuButton() for an item with a `look`:
 * 'category' = the home page card with the level colour, 'topic' = one row per topic (a vocabulary theme has a small drawing,
 * a grammar topic its number and an example), 'type' = the question type's symbol above its name.
 * ========================================================================= */
const MENU_ART = {
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 1.5 2.5 2 4 2s3-.5 4-2"/><path d="M9 9h.01M15 9h.01"/>',
  hash: '<path d="M5 9h14M4 15h14M10 4 8 20M16 4l-2 16"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6"/><path d="M16 5.5a3 3 0 0 1 0 5.5M18 14.5c2 .8 3 2.8 3 5.5"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11.5V17c3 2.5 9 2.5 12 0v-5.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  house: '<path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  fork: '<path d="M6 3v8a2 2 0 0 0 4 0V3M8 3v18"/><path d="M17 3c-2 1-3 4-3 8h3v10"/>',
  shirt: '<path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3c-1 3-7 3-8 0z"/>',
  bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4.5 3.5-1.8 5h-5.4l-1.8-5z"/>',
  heart: '<path d="M12 20s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.5-8 11-8 11z"/>',
  leaf: '<path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z"/><path d="M5 19 14 10"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4.5h6V7M3 13h18"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.400 0-2.500-.6-3-1.600M12 5.5v2M12 16.5v2"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 11c.8.7 1 1.2 1 2h5c0-.8.2-1.3 1-2A6 6 0 0 0 12 3z"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  note: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  columns: '<path d="m3 9 9-6 9 6z"/><path d="M5 9v9M10 9v9M14 9v9M19 9v9M3 21h18"/>',
  arrows: '<path d="M4 8h13M13 4l4 4-4 4"/><path d="M20 16H7M11 12l-4 4 4 4"/>',
  warning: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>',
  star: '<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.700l6.200-.9z"/>',
  book: '<path d="M12 6c-2-1.5-5-2-8-1.5V18c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5c-3-.5-6 0-8 1.5z"/><path d="M12 6v13.5"/>',
  // question types
  mc: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="12" r="2" fill="currentColor"/><circle cx="5" cy="18" r="2"/><path d="M10 6h10M10 12h10M10 18h10"/>',
  fill: '<path d="M3 19h18"/><path d="M5 15l1-4 8-8 3 3-8 8z"/>',
  match: '<circle cx="5" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="19" cy="7" r="2"/><circle cx="19" cy="17" r="2"/><path d="M7 8l10 8M7 16l10-8"/>',
};

// A theme gets the drawing of the first rule its name matches, so a new theme still gets a fitting one (else the book).
const THEME_ART_RULES = [
  [/^greetings|^feelings/i, 'smile'], [/^numbers/i, 'hash'], [/^relationships|^people/i, 'people'], [/^personality/i, 'person'],
  [/war|conflict$|^crime|^law/i, 'shield'], [/science/i, 'flask'], [/politics|government|society/i, 'columns'], [/money|economy/i, 'coin'],
  [/^home|daily routine|daily life/i, 'house'], [/^food/i, 'fork'], [/clothes/i, 'shirt'], [/shopping|^town/i, 'bag'],
  [/health|body/i, 'heart'], [/school|education/i, 'cap'], [/^work|^jobs|^business/i, 'briefcase'], [/travel|transport/i, 'globe'],
  [/^places|directions/i, 'pin'], [/nature|environment|weather/i, 'leaf'], [/sport|free time|leisure/i, 'ball'], [/^arts/i, 'note'],
  [/media|technology/i, 'screen'], [/communication|opinion/i, 'chat'], [/^time/i, 'clock'], [/change|cause/i, 'arrows'],
  [/problems/i, 'warning'], [/describing|quality/i, 'star'], [/ideas|learning/i, 'bulb'],
];

// One short example under each grammar topic, the form in [brackets] (stays English). Key: the topic name.
const GRAMMAR_EXAMPLES = {
  'To be (am / is / are)': 'I [am] a student.', 'A / an / the': '[A] cat, [an] apple, [the] sun.', 'Present simple': 'She [works] here.',
  'Present continuous': 'He [is reading] now.', 'Past simple of "to be" (was / were)': 'They [were] at home.', 'Past simple': 'We [played] football.',
  'Going to': 'I [am going to] swim.', 'Imperatives': '[Open] your book.', "Can / can't / could / couldn't": 'She [can] dance.',
  'Questions (yes/no and wh-)': '[Where] do you live?', 'There is / there are': '[There is] a dog.',
  'How much / how many (countable and uncountable)': '[How many] apples?', 'Personal pronouns': '[He] likes [me].',
  "Possessives (my, mine, 's)": 'This is [my] bag.', 'This / that / these / those': '[These] are my shoes.',
  'Adjectives with very / really': 'It is [very] cold.', 'Comparatives and superlatives': 'Tom is [taller] than Ben.',
  'Adverbs of frequency': 'I [always] walk.', 'Prepositions of place': 'The cat is [under] the table.',
  'Prepositions of time (in / on / at)': '[On] Monday, [at] six.', "Like / love / hate + -ing and I'd like": 'I [like swimming].',
};

// Turns a plain menu button (its first child is the name) into the card its page uses. `item.look` says which.
function dressMenuButton(btn, item) {
  const name = btn.firstChild.textContent;
  btn.firstChild.remove();
  if (item.look === 'difficulty') {
    const step = CONFIG.DIFFICULTIES.findIndex((d) => d.id === item.id);
    btn.classList.add('menu-diff');
    btn.style.setProperty('--chip', `var(--lvl-${state.nav.level})`);
    btn.style.setProperty('--diff-glow', `${12 + step * 9}%`);
    btn.prepend(
      el('span', { class: 'menu-diff-bars', 'aria-hidden': 'true' }, CONFIG.DIFFICULTIES.map((d, i) => el('i', { class: i <= step ? 'is-on' : '' }))),
      el('span', { class: 'menu-name', text: name }),
    );
    return;
  }
  if (item.look === 'category') {
    btn.classList.add('level-btn', 'menu-cat');
    btn.style.setProperty('--chip', `var(--lvl-${state.nav.level})`);
    btn.prepend(el('span', { class: 'menu-name', text: name }));
    return;
  }
  const art = (key) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MENU_ART[key]}</svg>`;
  const picture = el('span', { class: 'menu-ic', 'aria-hidden': 'true' });
  const text = el('span', { class: 'menu-name', text: name });
  if (item.look === 'type') {
    btn.classList.add('menu-type');
    // True or False has letters in place of a drawing (owner): T · F; grammar's "Correct or Incorrect" C · I; in Turkish D · Y
    if (item.id === 'tf') picture.textContent = state.lang === 'tr' ? 'D · Y' : (state.nav.category === 'grammar' ? 'C · I' : 'T · F');
    else picture.innerHTML = art(item.id);
  } else {
    btn.classList.add('menu-topic');
    if (state.nav.category === 'grammar') {
      picture.textContent = String(item.id + 1);
      const example = GRAMMAR_EXAMPLES[name];
      if (example) {
        // the parts between [ ] are the form: every second piece
        text.append(el('small', {}, example.split(/[[\]]/).map((piece, i) => (i % 2 ? el('b', { text: piece }) : piece))));
      }
    } else {
      const rule = THEME_ART_RULES.find(([pattern]) => pattern.test(name));
      picture.innerHTML = art(rule ? rule[1] : 'book');
    }
  }
  btn.prepend(picture, text);
  if (item.done) {   // a finished topic: a small tick before the arrow (js/achievements-data.js achTopicDone)
    btn.classList.add('is-done');
    btn.append(el('span', { class: 'menu-done', lang: state.lang }, [el('span', { class: 'sr-only', text: t('gameRowDone') })]));
  }
}
