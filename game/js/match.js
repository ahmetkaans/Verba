/* js/match.js - the question screens, part 3: Matching, and the list that maps each question type to its screen
   Provides: renderMatch, matchCorrected, RENDERERS
   Needs: CONFIG, el, state, t, submitAnswer, renderMC, renderTF, renderFill */
'use strict';
// Either side can be tapped first (owner, 2026-12-09, mock-up "matching_tap"): the word, then its meaning, or the meaning, then its word.
// ui.selected = { side: 'left' | 'right', i } (i = the pair's index): the solid item. A tap on the other side makes the pair; a tap on the same
// side moves the selection (the same item again clears it); a tap on a paired item undoes that pair. The hint line says what to tap next.
function renderMatch(q, area) {
  const ui = { selected: null, pairs: new Map(), leftBtns: [], rightBtns: [], hint: el('p', { class: 'match-hint', 'aria-live': 'polite' }) };
  const leftCol = el('div', { class: 'match-col' });
  const rightCol = el('div', { class: 'match-col' });

  const isSelected = (side, i) => ui.selected !== null && ui.selected.side === side && ui.selected.i === i;
  const hintKey = () => (q.grammar ? 'matchHintPair' : ui.selected.side === 'left' ? 'matchHintMeaning' : 'matchHintWord');

  const refresh = () => {
    ui.leftBtns.forEach((btn, i) => {
      btn.classList.toggle('is-selected', isSelected('left', i));
      if (ui.pairs.has(i)) btn.dataset.pair = i + 1; else delete btn.dataset.pair;
    });
    ui.rightBtns.forEach((btn, ri) => {
      btn.classList.toggle('is-selected', isSelected('right', ri));
      const left = [...ui.pairs].find(([, r]) => r === ri);
      if (left) btn.dataset.pair = left[0] + 1; else delete btn.dataset.pair;
    });
    ui.hint.textContent = ui.selected ? t(hintKey()) : '';
    ui.hint.classList.toggle('is-on', ui.selected !== null);
    ui.check.disabled = ui.pairs.size !== q.pairs.length;
  };

  // side: 'left' | 'right'; i: the pair index of the tapped item
  const tap = (side, i) => {
    if (state.quiz.answered) return;
    const left = side === 'left' ? i : [...ui.pairs].find(([, r]) => r === i)?.[0];
    if (side === 'left' ? ui.pairs.has(i) : left !== undefined) {
      ui.pairs.delete(left);                      // a paired item: the tap undoes the pair
      ui.selected = null;
    } else if (ui.selected === null || ui.selected.side === side) {
      ui.selected = isSelected(side, i) ? null : { side, i };
    } else {
      ui.pairs.set(side === 'right' ? ui.selected.i : i, side === 'right' ? i : ui.selected.i);   // the other side: make the pair
      ui.selected = null;
    }
    refresh();
  };

  q.pairs.forEach((pair, i) => {
    const btn = el('button', { class: 'match-item', text: pair.left });
    btn.addEventListener('click', () => tap('left', i));
    ui.leftBtns[i] = btn;
    leftCol.append(btn);
  });

  q.rightOrder.forEach((ri) => {
    const btn = el('button', { class: 'match-item', text: q.pairs[ri].right });
    btn.addEventListener('click', () => tap('right', ri));
    ui.rightBtns[ri] = btn;
    rightCol.append(btn);
  });

  ui.check = el('button', { class: 'primary check-btn', text: t('check'), disabled: true });
  ui.check.addEventListener('click', () => {
    if (state.quiz.answered) return;
    let correctPairs = 0;
    q.pairs.forEach((_, i) => {
      const ri = ui.pairs.get(i);
      const ok = ri === i;
      if (ok) correctPairs++;
      ui.leftBtns[i].classList.add(ok ? 'is-correct' : 'is-wrong');
      ui.rightBtns[ri].classList.add(ok ? 'is-correct' : 'is-wrong');
    });
    const userAnswer = q.pairs.map((p, i) => `${p.left} → ${q.pairs[ui.pairs.get(i)].right}`).join('; ');
    // Partial points: the quiz is worth SCORE_MAX in total; each correct pair earns its share. No penalty.
    const points = (CONFIG.SCORE_MAX / state.quiz.questions.length) * (correctPairs / q.pairs.length);
    const outcome = correctPairs === q.pairs.length ? 'correct' : correctPairs > 0 ? 'partial' : 'incorrect';
    const note = outcome === 'partial' ? { key: 'pairsCorrect', params: { n: correctPairs, total: q.pairs.length } } : null;
    submitAnswer(outcome, userAnswer, points, note);
    area.querySelector('.match-columns').replaceWith(matchCorrected(q, ui.pairs));
    ui.hint.remove();
    ui.check.remove();
  });

  area.append(
    el('p', { class: 'prompt', text: q.prompt }),
    ui.hint,
    el('div', { class: q.grammar ? 'match-columns halves' : 'match-columns' }, [leftCol, rightCol]),
    ui.check,
  );
  state.quiz.ui = ui;
  refresh();
}

// After Check the two columns become one corrected list (owner's mock-up, 2026-12-25): each word with its right partner, green or red,
// and under a wrong one what the student chose, crossed out. No number badges, ticks or crosses.
function matchCorrected(q, chosen) {
  return el('div', { class: q.grammar ? 'match-fixed halves' : 'match-fixed' }, q.pairs.map((pair, i) => {
    const ok = chosen.get(i) === i;
    const row = el('div', { class: `match-fixed-row${ok ? '' : ' is-off'}` }, [
      el('strong', {}, [pair.left, el('span', { class: 'sr-only', lang: state.lang, text: ` (${t(ok ? 'status.correct' : 'status.incorrect')})` })]),
      el('span', { text: pair.right }),
    ]);
    if (!ok) row.append(el('small', {}, [el('span', { lang: state.lang, text: `${t('matchChose')} ` }), el('s', { text: q.pairs[chosen.get(i)].right })]));
    return row;
  }));
}

const RENDERERS = { mc: renderMC, tf: renderTF, fill: renderFill, match: renderMatch };

