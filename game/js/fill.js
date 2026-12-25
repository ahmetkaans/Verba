/* js/fill.js - the question screens, part 2: Fill in the Blanks, typed and tapped (SmartBoard), one blank or several (grammar)
   Provides: fillBefore, fillAfter, renderFill, keepBlankAboveKeyboard, renderFillTap, manyBlankSentence, submitManyBlanks,
             renderFillMany, renderFillTapMany, glueBlanks, revealBlanks
   Needs: CONFIG, $, el, questionNodes, state, t, normalizeAnswer, alsoCorrectForms, judgeFill, isManyBlanks, manyBlankParts, judgeManyBlanks, submitAnswer, pointsRight, pointsWrong */
'use strict';
// An opening quote and the closing punctuation are put in one unbreakable piece with their blank.
function glueBlanks(sentence) {
  sentence.querySelectorAll('.blank-input, .blank-slot').forEach((box) => {
    const glue = el('span', { class: 'blank-glue' });
    const prior = box.previousSibling;
    const next = box.nextSibling;
    const open = prior && prior.nodeType === 3 && /["'(\u201c\u2018]+$/.exec(prior.textContent);
    const close = next && next.nodeType === 3 && /^\s*[.,!?;:"'\u201d\u2019)]+/.exec(next.textContent);
    box.before(glue);
    if (open) { glue.append(open[0]); prior.textContent = prior.textContent.slice(0, -open[0].length); }
    glue.append(box);
    if (close) { glue.append(close[0].trim()); next.textContent = next.textContent.slice(close[0].length); }
    // a typed blank grows only when the typed word is longer than it, so its width never gives the answer's length away
    if (box.tagName === 'INPUT') box.addEventListener('input', () => {
      box.style.width = '';
      if (box.scrollWidth > box.clientWidth) box.style.width = `${box.scrollWidth + 8}px`;
    });
  });
}

// After the answer is handed in: each blank becomes a slot of the same width. items: { box, typed, right, status: 'right' | 'near' | 'wrong' }.
// The right word rises into the slot while the line turns green from left to right and one band of light crosses the word; a wrong
// (or misspelled) word lifts out of the way, shrinks and is crossed out above. With "reduce motion" nothing moves.
function revealBlanks(items) {
  const check = $('#quiz-question .check-btn');
  if (check) check.remove();
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  items.forEach(({ box, typed, right, status }, index) => {
    const width = box.offsetWidth;
    const lineColor = getComputedStyle(box).borderBottomColor;
    const good = status === 'right';
    const word = el('span', { class: 'blank-word', text: good ? typed : right });
    const line = el('i', { class: 'blank-line' });
    const slot = el('span', { class: `blank-done${status === 'near' ? ' is-near' : ''}` }, [word, line]);
    slot.style.width = `${width}px`;
    const strike = good ? null : el('i');
    const mine = good ? null : el('del', { class: 'blank-mine' }, [el('span', {}, [typed, strike])]);
    if (mine) slot.append(mine);
    box.replaceWith(slot);
    const delay = index * 450;
    const wider = word.offsetWidth + 6;
    if (wider > width) {   // a longer right word widens its blank, smoothly
      slot.style.width = `${wider}px`;
      if (!still) slot.animate([{ width: `${width}px` }, { width: `${wider}px` }], { duration: 500, delay, easing: 'ease-in-out', fill: 'backwards' });
    }
    if (still) return;
    const glide = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const soft = 'cubic-bezier(0.65, 0, 0.35, 1)';
    const move = (node, frames, at, duration, easing = glide) => node.animate(frames, { duration, delay: delay + at, easing, fill: 'backwards' });
    const at = good ? 0 : 320;
    const was = el('i', { class: 'blank-line' });   // the old line, until the green one has crossed it
    was.style.background = lineColor;
    line.before(was);
    was.animate([{ opacity: 1 }, { opacity: 1, offset: 0.99 }, { opacity: 0 }], { duration: delay + at + 950, fill: 'forwards' });
    move(line, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], at + 150, 800, soft);
    const green = getComputedStyle(word).color;
    if (good) move(word, [{ color: getComputedStyle(document.body).color }, { color: green }], 0, 650, 'ease');
    else move(word, [{ opacity: 0, transform: 'translateY(12px)', filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], at, 700);
    // the band of light: the word is painted with a moving gradient for a moment, then gets its plain color back
    setTimeout(() => {
      word.style.cssText = `background:linear-gradient(105deg, ${green} 40%, #fff 50%, ${green} 60%) 100% 0 / 300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent`;
      word.animate([{ backgroundPosition: '100% 0' }, { backgroundPosition: '0% 0' }], { duration: 900, easing: soft }).onfinish = () => { word.style.cssText = ''; };
    }, delay + at + 700);
    if (!mine) return;
    const red = getComputedStyle(mine).color;
    move(mine, [{ transform: 'translateY(1.35em) scale(1.667)', color: red }, { transform: 'none', color: red }], 120, 760);
    move(strike, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], 820, 420);
  });
}

// Typed fill: the word bank is shown above the sentence; the student types one word into the blank.
// Spaces around the blank like normal print: none after an opening quote ("___) and none before
// punctuation or a closing quote (___. / ___!" / ___,).
function fillBefore(text) { return !text || text.endsWith('"') ? text || '' : `${text} `; }
function fillAfter(text) { return !text || /^[.,!?;:"']/.test(text) ? text || '' : ` ${text}`; }

function renderFill(q, area) {
  if (isManyBlanks(q)) { renderFillMany(q, area); return; }
  const bank = el('div', { class: 'word-bank' }, q.bank.map((word) => el('span', { class: 'chip', text: word })));
  const input = el('input', {
    class: 'blank-input',
    type: 'text',
    autocomplete: 'off',
    autocorrect: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    enterkeyhint: 'done',
    'aria-label': t('yourAnswer'),
  });
  const check = el('button', { class: 'primary check-btn', text: t('check'), disabled: true });
  const submit = () => {
    const typed = input.value.trim();
    if (!typed || state.quiz.answered) return;
    const result = judgeFill(typed, q);
    if (result === 'correct') {
      input.classList.add('is-correct');
      // Typed an accepted form (not the main answer): full points, plus the note "Also correct: ..." with the other form(s).
      const others = alsoCorrectForms(typed, q);
      submitAnswer('correct', typed, pointsRight(), others.length ? { key: 'alsoCorrect', params: { answer: others.join(', ') } } : null);
    } else if (result === 'misspelled') {
      input.classList.add('is-partial');
      submitAnswer('partial', typed, pointsRight() * CONFIG.FILL_MISSPELLED_SHARE,
        { key: 'spellingWarning', params: { answer: q.answer, typed } });
    } else {
      input.classList.add('is-wrong');
      submitAnswer('incorrect', typed, -pointsWrong());
    }
    revealBlanks([{ box: input, typed, right: q.answer, status: result === 'correct' ? 'right' : result === 'misspelled' ? 'near' : 'wrong' }]);
  };
  input.addEventListener('input', () => { check.disabled = !input.value.trim(); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
  check.addEventListener('click', submit);
  area.append(
    el('p', { class: 'instructions', text: t('typeInstruction') }),
    bank,
    el('p', { class: 'prompt fill-sentence' }, [...questionNodes(fillBefore(q.before)), input, ...questionNodes(fillAfter(q.after))]),
    check,
  );
  glueBlanks(area.querySelector('.fill-sentence'));
  state.quiz.ui = { input, check };
  input.focus({ preventScroll: true });
  keepBlankAboveKeyboard(input);
}

// The sentence of a question with two or more blanks; blank(i) is the box or slot of blank number i.
function manyBlankSentence(q, blank) {
  const parts = manyBlankParts(q, blank).flatMap((part) => (typeof part === 'string' ? questionNodes(part) : [part]));
  return el('p', { class: 'prompt fill-sentence' }, parts);
}

// Marks every box right or wrong and hands the question in: all blanks right, or nothing.
function submitManyBlanks(q, values, boxes) {
  const right = judgeManyBlanks(values, q);
  right.forEach((ok, i) => boxes[i].classList.add(ok ? 'is-correct' : 'is-wrong'));
  const all = right.every(Boolean);
  const main = values.every((value, i) => normalizeAnswer(value) === normalizeAnswer(q.answer[i]));
  submitAnswer(all ? 'correct' : 'incorrect', values.join(' / '), all ? pointsRight() : -pointsWrong(),
    all && !main ? { key: 'alsoCorrect', params: { answer: q.answer.join(' / ') } } : null);
  revealBlanks(boxes.map((box, i) => ({ box, typed: values[i], right: q.answer[i], status: right[i] ? 'right' : 'wrong' })));
}

// Typed, two or more blanks: one box per blank. Enter goes to the next empty box; with all boxes filled it checks.
function renderFillMany(q, area) {
  const bank = el('div', { class: 'word-bank' }, q.bank.map((word) => el('span', { class: 'chip', text: word })));
  const inputs = q.answer.map((_, i) => el('input', {
    class: 'blank-input',
    type: 'text',
    autocomplete: 'off',
    autocorrect: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    enterkeyhint: i === q.answer.length - 1 ? 'done' : 'next',
    'aria-label': `${t('yourAnswer')} ${i + 1}`,
  }));
  const check = el('button', { class: 'primary check-btn', text: t('check'), disabled: true });
  const values = () => inputs.map((input) => input.value.trim());
  const submit = () => {
    if (!values().every(Boolean) || state.quiz.answered) return;
    submitManyBlanks(q, values(), inputs);
  };
  inputs.forEach((input) => {
    input.addEventListener('input', () => { check.disabled = !values().every(Boolean); });
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const empty = inputs.find((box) => !box.value.trim());
      if (empty) empty.focus(); else submit();
    });
  });
  check.addEventListener('click', submit);
  area.append(el('p', { class: 'instructions', text: t('typeManyInstruction') }), bank, manyBlankSentence(q, (i) => inputs[i]), check);
  glueBlanks(area.querySelector('.fill-sentence'));
  state.quiz.ui = { inputs, check };
  inputs[0].focus({ preventScroll: true });
  inputs.forEach(keepBlankAboveKeyboard);
}

// SmartBoard, two or more blanks: a tapped word goes into the marked blank (the first empty one, or the empty one the
// student tapped). Tapping a filled blank empties it. A bank word stays available, so it can fill two blanks.
function renderFillTapMany(q, area) {
  const ui = { placed: q.answer.map(() => null), target: null };
  const next = () => (ui.target !== null && ui.placed[ui.target] === null ? ui.target : ui.placed.indexOf(null));
  const check = el('button', { class: 'primary check-btn', text: t('check'), disabled: true });
  const slots = q.answer.map((_, i) => {
    const slot = el('button', { class: 'blank-slot', type: 'button', 'aria-label': `${t('theBlank')} ${i + 1}` });
    slot.addEventListener('click', () => {
      if (state.quiz.answered) return;
      ui.placed[i] = null;
      ui.target = i;
      refresh();
    });
    return slot;
  });
  const chips = q.bank.map((word) => {
    const chip = el('button', { class: 'chip', type: 'button', text: word });
    chip.addEventListener('click', () => {
      const i = next();
      if (state.quiz.answered || i < 0) return;
      ui.placed[i] = word;
      ui.target = null;
      refresh();
    });
    return chip;
  });
  const refresh = () => {
    const open = next();
    slots.forEach((slot, i) => {
      slot.textContent = ui.placed[i] || '';
      slot.classList.toggle('is-filled', ui.placed[i] !== null);
      slot.classList.toggle('is-next', i === open);
    });
    check.disabled = ui.placed.includes(null);
  };
  check.addEventListener('click', () => {
    if (ui.placed.includes(null) || state.quiz.answered) return;
    slots.forEach((slot) => slot.classList.remove('is-next'));
    submitManyBlanks(q, ui.placed, slots);
  });
  area.append(el('p', { class: 'instructions', text: t('tapManyInstruction') }), el('div', { class: 'word-bank' }, chips),
    manyBlankSentence(q, (i) => slots[i]), check);
  glueBlanks(area.querySelector('.fill-sentence'));
  state.quiz.ui = ui;
  refresh();
}

// Phones: when the on-screen keyboard opens it covers the sentence. Give the page room for the keyboard
// (the CSS variable --kb-height) and scroll the sentence into the visible part above it.
// Listeners are set up once and only act while a typed blank is focused.
function keepBlankAboveKeyboard(input) {
  const vv = window.visualViewport;
  if (!vv) return;
  const reveal = () => {
    const active = document.activeElement;
    const kb = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    const typing = active && active.classList && active.classList.contains('blank-input');
    document.documentElement.style.setProperty('--kb-height', typing && kb > 80 ? `${kb}px` : '0px');
    if (!typing || kb <= 80) return;
    const room = vv.height - 12;                      // visible height above the keyboard
    // Keep the whole sentence in view when it fits. A dialogue (one line per speaker, the blank in the last line) can be taller than the
    // space above the keyboard: then keep the blank's own line in view and let the first lines scroll off the top.
    let box = (active.closest('.fill-sentence') || active).getBoundingClientRect();
    if (box.height > room - 16) box = active.getBoundingClientRect();
    if (box.bottom > room) window.scrollBy({ top: box.bottom - room + 12, behavior: 'auto' });
  };
  if (!keepBlankAboveKeyboard.watching) {
    keepBlankAboveKeyboard.watching = true;
    vv.addEventListener('resize', reveal);
    document.addEventListener('focusin', () => setTimeout(reveal, 250)); // after the keyboard has slid up
    document.addEventListener('focusout', () => setTimeout(reveal, 100));
  }
  input.addEventListener('focus', () => setTimeout(reveal, 250));
}

// SmartBoard mode: the same question, answered with taps. Tap a bank word and it goes into the blank;
// tap the placed word (or the blank) to take it back. No "misspelled" case: the word is right or wrong.
function renderFillTap(q, area) {
  if (isManyBlanks(q)) { renderFillTapMany(q, area); return; }
  const ui = { placed: null }; // index into q.bank of the word in the blank
  const chips = q.bank.map((word, i) => {
    const chip = el('button', { class: 'chip', type: 'button', text: word });
    chip.addEventListener('click', () => {
      if (state.quiz.answered) return;
      ui.placed = ui.placed === i ? null : i;         // tapping a word puts it in the blank (replacing another); tapping the placed one takes it back
      refresh();
    });
    return chip;
  });
  const slot = el('button', { class: 'blank-slot', type: 'button', 'aria-label': t('theBlank') });
  slot.addEventListener('click', () => {
    if (state.quiz.answered) return;
    ui.placed = null;                                 // tapping the word in the blank takes it out
    refresh();
  });
  const check = el('button', { class: 'primary check-btn', text: t('check'), disabled: true });
  const refresh = () => {
    chips.forEach((chip, i) => chip.classList.toggle('is-used', ui.placed === i));
    slot.textContent = ui.placed === null ? '' : q.bank[ui.placed];
    slot.classList.toggle('is-filled', ui.placed !== null);
    check.disabled = ui.placed === null;
  };
  check.addEventListener('click', () => {
    if (ui.placed === null || state.quiz.answered) return;
    const word = q.bank[ui.placed];
    if (normalizeAnswer(word) === normalizeAnswer(q.answer)) {
      slot.classList.add('is-correct');
      submitAnswer('correct', word, pointsRight());
    } else {
      slot.classList.add('is-wrong');
      submitAnswer('incorrect', word, -pointsWrong());
    }
    revealBlanks([{ box: slot, typed: word, right: q.answer, status: slot.classList.contains('is-correct') ? 'right' : 'wrong' }]);
  });
  area.append(
    el('p', { class: 'instructions', text: t('tapInstruction') }),
    el('div', { class: 'word-bank' }, chips),
    el('p', { class: 'prompt fill-sentence' }, [...questionNodes(fillBefore(q.before)), slot, ...questionNodes(fillAfter(q.after))]),
    check,
  );
  glueBlanks(area.querySelector('.fill-sentence'));
  state.quiz.ui = ui;
  refresh();
}

