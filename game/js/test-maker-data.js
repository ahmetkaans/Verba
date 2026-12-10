/* js/test-maker-data.js - the test maker's draft: the saved draft, blank questions, the check of one page, and the writer of the stored text format (roadmap item 10, stage 3)
   Provides: MAKER_KEY, MAKER_TYPES, makerNew, makerLoad, makerSave, makerClear, makerHasDraft, makerBlankQuestion, makerOneLine, makerQuestionText, makerFull, makerProblem, makerToText
   Needs: CONFIG, parseTestText, loadPref, savePref */
'use strict';
/* =========================================================================
 * TEST MAKER DATA  (owner's form, approved 2026-12-10: docs/ROADMAP.md item 10; the screens are in js/test-maker.js)
 * The draft is one object, saved in the browser at every change (key lg-maker-draft), so a closed tab loses nothing:
 *   { v: 1, step, name, teacher, level, type, diff, secs, secsTouched, n, i, qs, code }
 * step: 'a' (name, teacher, level) | 'b' (type) | 'c' (difficulty, seconds, number of questions) | 'q' (question i) | 'ready' | 'code'.
 * qs[i] by type:  mc { q, right, wrong[2-3], ex }  tf { q, ans (true/false/null), ex }  match { inst, pairs[4]=[left,right], ex }
 *                 fill { before, ans, after, bank[3] (the other words), ex }.
 * The form never writes rules of its own: makerToText() writes the stored plain-text format and parseTestText() (js/test-format.js) judges it,
 * so a game made here is exactly a game a pasted text would give. makerProblem() asks the same parser about one page.
 * ========================================================================= */
const MAKER_KEY = 'lg-maker-draft';
const MAKER_TYPES = ['mc', 'tf', 'match', 'fill'];

function makerNew() {
  return { v: 1, step: 'a', name: '', teacher: '', level: null, type: null, diff: null, secs: '', secsTouched: false, n: 8, i: 0, qs: [], code: null };
}

// The saved draft, or null. A damaged or edited draft is dropped rather than trusted.
function makerLoad() {
  let d = null;
  try { d = JSON.parse(loadPref(MAKER_KEY, 'null')); } catch (e) { d = null; }
  const L = CONFIG.TEST_LIMITS;
  const ok = d && typeof d === 'object' && d.v === 1 && ['a', 'b', 'c', 'q', 'ready', 'code'].includes(d.step)
    && typeof d.name === 'string' && typeof d.teacher === 'string' && Array.isArray(d.qs)
    && Number.isInteger(d.n) && d.n >= L.minQuestions && d.n <= L.maxQuestions && Number.isInteger(d.i) && d.i >= 0 && d.i < d.n
    && (d.type === null || MAKER_TYPES.includes(d.type)) && (d.level === null || CONFIG.LEVELS.includes(d.level))
    && (d.diff === null || CONFIG.DIFFICULTIES.some((x) => x.id === d.diff)) && typeof d.secs === 'string';
  return ok ? d : null;
}

function makerSave(d) {
  savePref(MAKER_KEY, JSON.stringify(d));
}

function makerClear() {
  try { localStorage.removeItem(MAKER_KEY); } catch (e) { /* ignore */ }
}

// A draft the teacher can still continue: started, and no code made yet.
function makerHasDraft(d) {
  return Boolean(d) && d.step !== 'code' && Boolean(d.name || d.step !== 'a');
}

// def: the default text of the Matching instruction (it is a text of the game, so the caller gives it in the chosen language).
function makerBlankQuestion(type, def) {
  if (type === 'mc') return { q: '', right: '', wrong: ['', ''], ex: '' };
  if (type === 'tf') return { q: '', ans: null, ex: '' };
  if (type === 'match') return { inst: def || '', pairs: [['', ''], ['', ''], ['', ''], ['', '']], ex: '' };
  return { before: '', ans: '', after: '', bank: ['', '', ''], ex: '' };
}

// One line: the text format is line by line, so a teacher's line break becomes a space.
function makerOneLine(s) {
  return String(s || '').replace(/\s+/g, ' ').trim();
}

// Are all the boxes of this page filled? (The explanation is never required.)
function makerFull(q, type) {
  const f = makerOneLine;
  if (type === 'mc') return Boolean(f(q.q) && f(q.right) && q.wrong.every((w) => f(w)));
  if (type === 'tf') return Boolean(f(q.q) && q.ans !== null);
  if (type === 'match') return Boolean(f(q.inst) && q.pairs.every((p) => f(p[0]) && f(p[1])));
  return Boolean(f(q.ans) && (f(q.before) || f(q.after)) && q.bank.filter((w) => f(w)).length >= CONFIG.TEST_LIMITS.bankMin - 1);
}

// The lines of one question in the stored format.
function makerQuestionText(q, type) {
  const f = makerOneLine;
  const lines = [];
  if (type === 'mc') {
    lines.push(`MC: ${f(q.q)}`, `* ${f(q.right)}`, ...q.wrong.map((w) => `- ${f(w)}`));
  } else if (type === 'tf') {
    lines.push(`TF: ${f(q.q)}`, `ANSWER: ${q.ans ? 'true' : 'false'}`);
  } else if (type === 'match') {
    lines.push(`MATCH: ${f(q.inst)}`, ...q.pairs.map((p) => `${f(p[0])} = ${f(p[1])}`));
  } else {
    const others = q.bank.map(f).filter(Boolean);
    lines.push(`FILL: ${[f(q.before), '___', f(q.after)].filter(Boolean).join(' ')}`, `ANSWER: ${f(q.ans)}`, `BANK: ${[f(q.ans), ...others].join(' | ')}`);
  }
  if (f(q.ex)) lines.push(`EXPLAIN: ${f(q.ex)}`);
  return lines.join('\n');
}

// The whole draft as the stored text. Only call it when every page is full.
function makerToText(d) {
  const head = [`TEST: ${makerOneLine(d.name)}`, `TEACHER: ${makerOneLine(d.teacher)}`, `LEVEL: ${d.level}`, `DIFFICULTY: ${d.diff}`, `TIME: ${d.secs}`];
  return `${head.join('\n')}\n\n${d.qs.slice(0, d.n).map((q) => makerQuestionText(q, d.type)).join('\n\n')}\n`;
}

// What is wrong with this one page, as the parser's error code, or null. The page is written three times in a dummy test (the least a test has),
// so the parser's own rules judge it: nothing is checked twice in two places.
function makerProblem(q, type) {
  // Two signs the text format reads as structure: the first = of a pair line, and the | between the words of the word bank. The parser cannot see them going wrong.
  if (type === 'match' && q.pairs.some((p) => makerOneLine(p[0]).includes('='))) return 'matchLine';
  if (type === 'fill' && [q.ans, ...q.bank].some((w) => makerOneLine(w).includes('|'))) return 'pipe';
  const block = makerQuestionText(q, type);
  const text = `TEST: x\nTEACHER: x\nLEVEL: A1\nDIFFICULTY: easy\n\n${[block, block, block].join('\n\n')}\n`;
  const r = parseTestText(text);
  return r.ok ? null : r.errors[0].code;
}
