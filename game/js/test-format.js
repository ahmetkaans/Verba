/* js/test-format.js - the plain-text format of a teacher-made test (roadmap item 10, "The test maker"): text in, a test object or a list of errors out
   Provides: parseTestText
   Needs: CONFIG */
'use strict';
/* =========================================================================
 * TEST FORMAT  (owner's format and limits, 2026-12-10: docs/ROADMAP.md item 10; the limits are CONFIG.TEST_LIMITS)
 * Pure: no screen, no saving, nothing runs. Header lines (TEST, TEACHER, LEVEL, DIFFICULTY, TIME), then question blocks that start with MC:, TF:, FILL: or MATCH:.
 *   MC:    the question, then option lines: "* right" (exactly one) and "- wrong" (2 or 3).
 *   TF:    the statement, then "ANSWER: true" or "ANSWER: false".
 *   FILL:  the sentence with ___ for the blank, then "ANSWER: word" and "BANK: word | word | word" (3 or 4 words, the answer among them).
 *   MATCH: the instruction, then four lines "left = right".
 *   Every block may end with "EXPLAIN: text". A question or explanation may continue on the next lines.
 * The result is { ok, test, errors }. test = { v: 1, name, teacher, level, difficulty, seconds, questions } with the questions in the stored shapes
 * of docs/QUESTION_TYPES.md (the right answer FIRST). An error is { line, code, params }: a code, not a sentence, so the screen can say it in either language.
 * Texts are kept as plain text; anything that looks like HTML is refused, so a test can never carry markup.
 * ========================================================================= */
function parseTestText(text) {
  const L = CONFIG.TEST_LIMITS;
  const errors = [];
  const err = (line, code, params = {}) => errors.push({ line, code, params });
  const source = String(text === undefined || text === null ? '' : text).replace(/\r\n?/g, '\n');
  if (source.length > L.maxChars) return { ok: false, test: null, errors: [{ line: 0, code: 'tooLong', params: { max: L.maxChars } }] };
  const head = { name: '', teacher: '', level: '', difficulty: '', seconds: '' };
  const seen = {};
  const blocks = [];
  let cur = null;
  source.split('\n').forEach((raw, i) => {
    const n = i + 1;
    const line = raw.trim();
    if (!line) return;
    const q = line.match(/^(MC|TF|FILL|MATCH)\s*:\s*(.*)$/i);
    if (q) {
      cur = { type: q[1].toLowerCase(), line: n, text: [q[2]], options: [], pairs: [], answer: null, bank: null, explain: null, inExplain: false };
      blocks.push(cur);
      return;
    }
    const h = line.match(/^(TEST|TEACHER|LEVEL|DIFFICULTY|TIME)\s*:\s*(.*)$/i);
    if (h) {
      const key = h[1].toLowerCase();
      if (cur) err(n, 'headerAfterQuestions', { key: h[1].toUpperCase() });
      else if (seen[key]) err(n, 'headerTwice', { key: h[1].toUpperCase() });
      else { seen[key] = true; head[{ test: 'name', time: 'seconds' }[key] || key] = h[2].trim(); }
      return;
    }
    if (!cur) { err(n, 'unknownLine'); return; }
    let m;
    if ((m = line.match(/^EXPLAIN\s*:\s*(.*)$/i))) { cur.explain = m[1].trim(); cur.inExplain = true; }
    else if ((m = line.match(/^ANSWER\s*:\s*(.*)$/i))) { cur.answer = m[1].trim(); cur.inExplain = false; }
    else if ((m = line.match(/^BANK\s*:\s*(.*)$/i))) { cur.bank = m[1].split('|').map((w) => w.trim()); cur.inExplain = false; }
    else if (cur.inExplain) cur.explain += `\n${line}`;
    else if (cur.type === 'mc' && (m = line.match(/^([*-])\s*(.+)$/))) cur.options.push({ right: m[1] === '*', text: m[2].trim() });
    else if (cur.type === 'match' && line.includes('=')) {
      const at = line.indexOf('=');
      cur.pairs.push({ left: line.slice(0, at).trim(), right: line.slice(at + 1).trim(), line: n });
    } else if (cur.type === 'match') err(n, 'matchLine');
    else cur.text.push(line);
  });

  // the header
  if (!head.name) err(0, 'needName');
  else if (head.name.length > L.maxName) err(0, 'nameTooLong', { max: L.maxName });
  if (!head.teacher) err(0, 'needTeacher');
  else if (head.teacher.length > L.maxName) err(0, 'teacherTooLong', { max: L.maxName });
  if (!CONFIG.LEVELS.includes(head.level.toUpperCase())) err(0, 'needLevel');
  const diff = head.difficulty.toLowerCase().replace(/[\s_-]/g, '');
  if (!['easy', 'medium', 'hard', 'veryhard'].includes(diff)) err(0, 'needDifficulty');
  let seconds = null;
  if (head.seconds) {
    seconds = /^\d+$/.test(head.seconds) ? parseInt(head.seconds, 10) : NaN;
    if (!(seconds >= L.minSeconds && seconds <= L.maxSeconds)) err(0, 'badTime', { min: L.minSeconds, max: L.maxSeconds });
  }
  if (blocks.length < L.minQuestions || blocks.length > L.maxQuestions) err(0, 'questionCount', { min: L.minQuestions, max: L.maxQuestions, n: blocks.length });

  // the questions
  const lower = (s) => s.toLowerCase();
  const dup = (list) => new Set(list.map(lower)).size !== list.length;
  const questions = [];
  blocks.forEach((b, k) => {
    const at = b.line;
    const num = k + 1;
    const prompt = b.text.join('\n').trim();
    const out = { type: b.type };
    if (!prompt) err(at, 'needText', { n: num });
    else if (prompt.length > L.maxPrompt) err(at, 'textTooLong', { n: num, max: L.maxPrompt });
    if (b.explain !== null && b.explain.length > L.maxExplain) err(at, 'explainTooLong', { n: num, max: L.maxExplain });
    if (b.type === 'mc') {
      const right = b.options.filter((o) => o.right);
      const wrong = b.options.filter((o) => !o.right);
      if (b.options.length < L.mcMin || b.options.length > L.mcMax) err(at, 'optionCount', { n: num, min: L.mcMin, max: L.mcMax });
      if (right.length !== 1) err(at, 'oneRight', { n: num });
      if (b.options.some((o) => o.text.length > L.maxOption)) err(at, 'optionTooLong', { n: num, max: L.maxOption });
      if (dup(b.options.map((o) => o.text))) err(at, 'optionTwice', { n: num });
      Object.assign(out, { prompt, options: [...right, ...wrong].map((o) => o.text) });
    } else if (b.type === 'tf') {
      const a = b.answer === null ? '' : lower(b.answer);
      if (a !== 'true' && a !== 'false') err(at, 'needTrueFalse', { n: num });
      Object.assign(out, { prompt, answer: a === 'true' });
    } else if (b.type === 'fill') {
      const parts = prompt.split(/_{3,}/);
      if (parts.length !== 2) err(at, 'oneBlank', { n: num });
      const word = b.answer || '';
      if (!word) err(at, 'needAnswer', { n: num });
      else if (word.length > L.maxBankWord) err(at, 'wordTooLong', { n: num, max: L.maxBankWord });
      const bank = b.bank || [];
      if (!b.bank) err(at, 'needBank', { n: num });
      else {
        if (bank.length < L.bankMin || bank.length > L.bankMax || bank.some((w) => !w)) err(at, 'bankCount', { n: num, min: L.bankMin, max: L.bankMax });
        if (word && !bank.includes(word)) err(at, 'bankNeedsAnswer', { n: num });
        if (dup(bank)) err(at, 'bankTwice', { n: num });
        if (bank.some((w) => w.length > L.maxBankWord)) err(at, 'wordTooLong', { n: num, max: L.maxBankWord });
      }
      Object.assign(out, { before: (parts[0] || '').trim(), after: (parts[1] || '').trim(), answer: word, bank: [word, ...bank.filter((w) => w !== word)] });
    } else {
      if (b.pairs.length !== L.pairs) err(at, 'pairCount', { n: num, pairs: L.pairs });
      if (b.pairs.some((p) => !p.left || !p.right)) err(at, 'pairEmpty', { n: num });
      if (b.pairs.some((p) => p.left.length > L.maxPair || p.right.length > L.maxPair)) err(at, 'pairTooLong', { n: num, max: L.maxPair });
      if (dup(b.pairs.map((p) => p.left)) || dup(b.pairs.map((p) => p.right))) err(at, 'pairTwice', { n: num });
      Object.assign(out, { prompt, pairs: b.pairs.map((p) => ({ left: p.left, right: p.right })) });
    }
    out.explanation = b.explain || '';
    questions.push(out);
  });

  // nothing that looks like HTML anywhere: a test is plain text
  if (/<\/?[a-z!]/i.test(source)) err(0, 'noHtml');
  errors.sort((a, b) => a.line - b.line);
  if (errors.length) return { ok: false, test: null, errors };
  return { ok: true, test: { v: 1, name: head.name, teacher: head.teacher, level: head.level.toUpperCase(), difficulty: diff, seconds, questions }, errors: [] };
}
