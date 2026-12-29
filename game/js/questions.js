/* js/questions.js - the quiz key, which parts have real questions, getting and shuffling questions, lorem questions, checking a typed Fill answer
   Provides: quizKey, hasRealQuizzes, isInUnfinished, quizIsReal, getQuestions, generateLoremQuestions, prepareQuiz,
             orderQuestions, balancedPositions, runTooLong, mcPositions, editDistance, normalizeAnswer, fillAnswers, alsoCorrectForms, judgeFill,
             tfLabels, isManyBlanks, manyBlankParts, judgeManyBlanks, questionText, correctAnswerText
   Needs: CONFIG, state, hashString, mulberry32, makeLorem, QUESTION_BANK, fillBefore, fillAfter, questionsPerQuiz */
'use strict';
/* =========================================================================
 * QUESTIONS
 * ========================================================================= */
function quizKey(nav) {
  return `${nav.level}|${nav.category}|${nav.topic}|${nav.type}|${nav.difficulty}`;
}

// True when the question bank holds at least one real quiz below the given parts: hasRealQuizzes('A1'),
// hasRealQuizzes('A1', 'vocabulary'), hasRealQuizzes('A1', 'vocabulary', 1). Everything else shows lorem ipsum quizzes.
// This is how the menus know which buttons are "not finished" (they follow the data, nothing to edit by hand).
function hasRealQuizzes(...parts) {
  const prefix = `${parts.join('|')}|`;
  return Object.keys(QUESTION_BANK).some((key) => key.startsWith(prefix));
}

// True when a quiz (a full nav: level, category, topic) sits in a part that has no real questions yet.
function isInUnfinished(nav) {
  return !hasRealQuizzes(nav.level) || !hasRealQuizzes(nav.level, nav.category) || !hasRealQuizzes(nav.level, nav.category, nav.topic);
}

// True when this exact quiz (a full nav) has real questions in the bank, so getQuestions() does not fall back to lorem ipsum.
// (Unlike isInUnfinished(), which asks about a whole part: a real part can still hold a lorem quiz.) The history records only real quizzes.
function quizIsReal(nav) {
  if (nav.category === 'test') return nav === state.nav && Boolean(state.testNow) && !state.testTry;   // a teacher-made test: only the running one (js/test-play.js)
  const bank = QUESTION_BANK[quizKey(nav)];
  return Boolean(bank) && bank.length >= (nav.type === 'match' ? CONFIG.MATCH_MIN_QUESTIONS : questionsPerQuiz(nav));
}

// Stored shapes: the correct answer is first (mc options[0], fill bank[0]); prepareQuiz() shuffles.
function getQuestions(nav) {
  if (quizIsReal(nav)) {
    const bank = QUESTION_BANK[quizKey(nav)];
    // Matching quizzes have a variable length: use every question of the entry.
    return nav.type === 'match' ? bank : bank.slice(0, questionsPerQuiz(nav));
  }
  return generateLoremQuestions(nav);
}

function generateLoremQuestions(nav) {
  const L = makeLorem(mulberry32(hashString(quizKey(nav))));
  const count = nav.type === 'match'
    ? L.int(CONFIG.MATCH_MIN_QUESTIONS, CONFIG.MATCH_MAX_LOREM_QUESTIONS)
    : CONFIG.QUESTIONS_PER_QUIZ;
  const questions = [];
  for (let i = 0; i < count; i++) {
    const explanation = L.sentence(10, 16);
    if (nav.type === 'mc') {
      questions.push({ type: 'mc', prompt: L.sentence(6, 10, '?'), options: L.words(CONFIG.MC_OPTIONS), explanation });
    } else if (nav.type === 'tf') {
      const prompt = L.sentence(6, 10);
      questions.push({ type: 'tf', prompt, answer: i % 2 === 0, target: prompt.split(' ')[1], explanation });
    } else if (nav.type === 'fill') {
      const length = L.int(6, 9);                        // words in sentence incl. the blank
      const bankSize = L.int(CONFIG.FILL_BANK_MIN, CONFIG.FILL_BANK_MAX);
      const all = L.words(length - 1 + bankSize);
      const sentenceWords = all.slice(0, length - 1);
      const bankWords = all.slice(length - 1);           // bankWords[0] is the answer
      const pos = L.int(1, length - 2);                  // blank never first or last
      sentenceWords[0] = L.capitalize(sentenceWords[0]);
      questions.push({
        type: 'fill',
        before: sentenceWords.slice(0, pos).join(' '),
        after: sentenceWords.slice(pos).join(' ') + '.',
        answer: bankWords[0],
        bank: bankWords,
        explanation,
      });
    } else if (nav.type === 'match') {
      const w = L.words(CONFIG.MATCH_PAIRS * 2);
      const pairs = [];
      for (let p = 0; p < CONFIG.MATCH_PAIRS; p++) pairs.push({ left: w[p], right: w[p + CONFIG.MATCH_PAIRS] });
      questions.push({ type: 'match', prompt: L.sentence(5, 8), pairs, explanation });
    }
  }
  // Lorem true/false: 4 true and 4 false in a mixed (seeded) order, like real quizzes.
  return nav.type === 'tf' ? L.shuffle(questions) : questions;
}

/*
 * Mindful shuffling. Returns copies; the stored questions are never changed.
 * The seed makes the result repeatable: startQuiz() passes a fresh random seed for every play, so every play asks the
 * questions in a new order (owner, 2026-11-12; Retry means the same quiz, not the same order). Without a seed the quiz
 * key is used (the demo data and the tests).
 * Order of the work: 1. the questions are put in a random order (orderQuestions); 2. the Multiple Choice answer
 * positions are assigned in that order; 3. the options, bank words and pairs are shuffled.
 * - mc: each position holds the correct answer equally often (8 questions → each position twice),
 *       never more than MC_MAX_SAME_POSITION_IN_A_ROW times in a row (in the order asked). Sets q.answer (index).
 * - fill: bank order shuffled.
 * - match: the pairs (the left column) are shuffled, then the right-side order is shuffled, never the same order as
 *          the left side. Sets q.rightOrder.
 * - grammar quizzes (the key's category): every copy also gets q.grammar = true (judgeFill, tfLabels, the Matching columns).
 *          A grammar Multiple Choice question may have fewer than MC_OPTIONS options (mcPositions).
 */
function prepareQuiz(questions, key, seed) {
  const L = makeLorem(mulberry32(seed === undefined ? hashString(`shuffle|${key}`) : seed));
  const asked = orderQuestions(questions, L);
  const positions = mcPositions(asked.filter((q) => q.type === 'mc').map((q) => q.options.length), L);
  const grammar = key.split('|')[1] === 'grammar' ? { grammar: true } : {};
  let mcIndex = 0;
  return asked.map((stored) => {
    const q = { ...stored, ...grammar };
    if (q.type === 'mc') {
      const [correct, ...wrong] = q.options;
      const options = L.shuffle(wrong);
      const answer = positions[mcIndex++];
      options.splice(answer, 0, correct);
      return { ...q, options, answer };
    }
    if (q.type === 'fill') return { ...q, bank: L.shuffle(q.bank) };
    if (q.type === 'match') {
      const pairs = L.shuffle(q.pairs);
      const identity = pairs.map((_, i) => i);
      let order = L.shuffle(identity);
      while (order.every((v, i) => v === i)) order = L.shuffle(identity);
      return { ...q, pairs, rightOrder: order };
    }
    return { ...q };
  });
}

// The questions of a quiz in a random order (owner, 2026-11-12), so that the order of the answers is never a pattern
// (one, two, three ...) and never the order of the plan or of the pop-up list. With 3 or more questions the order is
// never the stored order or its reverse. True or False: never three questions in a row with the same answer (4 true and
// 4 false stay as they are); if 200 random tries do not give such an order, the true and false statements alternate.
function orderQuestions(questions, L) {
  const n = questions.length;
  if (n < 2) return questions.slice();
  const same = (a, b) => a.every((q, i) => q === b[i]);
  const runOfThree = (arr) => arr.some((q, i) => i >= 2 && q.type === 'tf' && arr[i - 1].answer === q.answer && arr[i - 2].answer === q.answer);
  let order = questions.slice();
  for (let tries = 0; tries < 200; tries++) {
    order = L.shuffle(questions);
    if (n >= 3 && (same(order, questions) || same(order.slice().reverse(), questions))) continue;
    if (!runOfThree(order)) return order;
  }
  if (questions.every((q) => q.type === 'tf')) {
    const yes = L.shuffle(questions.filter((q) => q.answer));
    const no = L.shuffle(questions.filter((q) => !q.answer));
    const first = yes.length >= no.length ? yes : no, second = first === yes ? no : yes;
    return first.flatMap((q, i) => (i < second.length ? [q, second[i]] : [q]));
  }
  return order;
}

function balancedPositions(count, slots, maxRun, L) {
  const list = Array.from({ length: count }, (_, i) => i % slots);
  let order = L.shuffle(list);
  for (let tries = 0; tries < 200 && runTooLong(order, maxRun); tries++) order = L.shuffle(list);
  return order;
}

// True when one position comes more than maxRun times in a row.
function runTooLong(arr, maxRun) {
  return arr.some((_, i) => i >= maxRun && arr.slice(i - maxRun, i + 1).every((v) => v === arr[i]));
}

// The answer position of each Multiple Choice question. optionCounts = the number of options of each question, in the
// order asked. Positions are balanced among the questions with the same number of options, so a position always has a
// button. When every question has the same number (every vocabulary quiz) this is one call of balancedPositions().
function mcPositions(optionCounts, L) {
  const max = CONFIG.MC_MAX_SAME_POSITION_IN_A_ROW;
  let positions = [];
  for (let tries = 0; tries < 200; tries++) {
    const bySize = new Map([...new Set(optionCounts)].map((n) => [n, balancedPositions(optionCounts.filter((c) => c === n).length, n, max, L)]));
    positions = optionCounts.map((n) => bySize.get(n).shift());
    if (!runTooLong(positions, max)) break;
  }
  return positions;
}

// Spelling: optimal string alignment distance (insert, delete, replace, or swap of two neighbors = 1).
function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}

// Lower case, one space between words, straight apostrophes. The word o'clock is also accepted without its
// apostrophe (oclock), so a student who forgets it still gets full points (owner, 2026-11-13). Only this word.
function normalizeAnswer(text) {
  return text.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[‘’]/g, "'").replace(/\bo'?clock\b/g, "o'clock");
}

// The forms of a Fill answer that count as correct, normalized: the answer itself, then the optional "accept"
// list of the question (for example "blond" with accept ["blonde"]). See docs/QUESTION_TYPES.md "Typed Fill in the Blanks".
function fillAnswers(q) {
  return [q.answer, ...(q.accept || [])].map(normalizeAnswer);
}

// The other correct forms for the "Also correct" note, as written in the question: none when the student typed
// the main answer, otherwise the main answer and the other accepted forms. Call it only for a correct answer.
function alsoCorrectForms(input, q) {
  const typed = normalizeAnswer(input);
  if (typed === normalizeAnswer(q.answer)) return [];
  return [q.answer, ...(q.accept || [])].filter((form) => normalizeAnswer(form) !== typed);
}

// Typed fill answer → 'correct' | 'misspelled' | 'incorrect' (see docs/QUESTION_TYPES.md "Typed Fill in the Blanks").
function judgeFill(input, q) {
  const typed = normalizeAnswer(input);
  const answers = fillAnswers(q);
  const others = q.bank.map(normalizeAnswer).filter((w) => !answers.includes(w));
  if (answers.includes(typed)) return 'correct';
  // Grammar: only an exact accepted form scores. A close spelling is often the wrong grammar form (play / plays).
  if (q.grammar || others.includes(typed)) return 'incorrect';
  // Misspelled = close to ONE accepted form and strictly closer to it than to every wrong bank word.
  const misspelled = answers.some((answer) => {
    if (answer.length <= CONFIG.SPELL_EXACT_MAX_LENGTH) return false; // very short answers (hi, oh, one, six) must be exact: one wrong letter often makes another real word
    const allowed = answer.length <= CONFIG.SPELL_SHORT_MAX_LENGTH ? CONFIG.SPELL_MAX_EDITS_SHORT : CONFIG.SPELL_MAX_EDITS_LONG;
    const toAnswer = editDistance(typed, answer);
    return toAnswer <= allowed && others.every((w) => toAnswer < editDistance(typed, w));
  });
  return misspelled ? 'misspelled' : 'incorrect';
}

// Two or three blanks (grammar only): q.answer is a list, one word or phrase per blank, q.between holds the text between
// the blanks and q.accept, when present, is one list of other correct forms per blank. See docs/QUESTION_TYPES.md.
function isManyBlanks(q) {
  return Array.isArray(q.answer);
}

// The sentence as a flat list: text, blank(0), text, blank(1), ..., text. Spaces as around a single blank.
function manyBlankParts(q, blank) {
  const texts = [q.before, ...(q.between || []), q.after];
  return texts.flatMap((text, i) => {
    const spaced = i === 0 ? fillBefore(text) : i === texts.length - 1 ? fillAfter(text) : fillBefore(fillAfter(text));
    return i < q.answer.length ? [spaced, blank(i)] : [spaced];
  });
}

// One entry per blank: is what was put there right? No half points: the question scores only when every entry is true.
function judgeManyBlanks(values, q) {
  return q.answer.map((answer, i) => [answer, ...((q.accept || [])[i] || [])].map(normalizeAnswer).includes(normalizeAnswer(values[i])));
}

// The two True or False answers, the "yes" one first. A grammar quiz asks whether the sentence is right (A1 words).
function tfLabels(q) {
  return q.grammar ? ['Yes', 'No'] : ['True', 'False'];
}

function questionText(q) {
  if (q.type === 'fill' && isManyBlanks(q)) return manyBlankParts(q, () => '___').join('');
  if (q.type === 'fill') return `${fillBefore(q.before)}___${fillAfter(q.after)}`;
  return q.prompt;
}

function correctAnswerText(q) {
  if (q.type === 'mc') return q.options[q.answer];
  if (q.type === 'tf') return tfLabels(q)[q.answer ? 0 : 1];
  if (q.type === 'fill') return isManyBlanks(q) ? q.answer.join(' / ') : q.answer;
  if (q.type === 'match') return q.pairs.map((p) => `${p.left} → ${p.right}`).join('; ');
  return '';
}

