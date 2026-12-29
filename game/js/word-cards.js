/* js/word-cards.js - the flashcards of the "Game words" pop-up: one word per card, slid away like a real card
   Provides: wordCards
   Needs: CONFIG, state, $, el, t, wordAudioButton, meaningNode, stopWordAudio */
'use strict';
/* =========================================================================
 * WORD CARDS  (owner's choice from mock-ups, 2026-12-25; docs/DESIGN_COMPONENTS.md "Word cards")
 * openWordPreview() puts wordCards() into the pop-up. A card is slid with the finger or the mouse (or the arrows / arrow keys):
 * it leaves to that side, and the next word is already lying underneath. Only the top card can be touched or read.
 * ========================================================================= */

// items = [{ word, senses: [{ type, meaning, audio? }] }]; senses[0] is the meaning this quiz tests (the only one shown at first).
function wordCards(items) {
  const { SWIPE_PX, THROW_MS } = CONFIG.WORD_CARDS;
  const chevron = (path) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = el('div', { class: 'wc-stage', 'aria-live': 'polite' });
  const num = el('span', { class: 'wc-num', lang: state.lang });
  const prev = el('button', { type: 'button', class: 'wc-arrow', 'aria-label': t('cardPrev') });
  const next = el('button', { type: 'button', class: 'wc-arrow', 'aria-label': t('cardNext') });
  prev.innerHTML = chevron('M14.5 5.5 8 12l6.5 6.5');
  next.innerHTML = chevron('M9.5 5.5 16 12l-6.5 6.5');
  const root = el('div', { class: 'wc' }, [stage, el('div', { class: 'wc-nav' }, [prev, num, next])]);
  root.style.setProperty('--wc-throw', `${THROW_MS}ms`);

  let at = 0;
  let peek = null;       // the neighbor card under the one being slid: { i, card }
  let throws = 0;        // a card thrown earlier stays above one thrown later, as in a real pile
  let startX = null;     // where the finger went down; null when no card is held

  // Nothing clips a sliding card, as long as the pop-up's content fits it; on a short screen the pop-up scrolls instead.
  const fit = () => {
    const modal = root.closest('.modal');
    if (!modal || root.querySelector('.is-out')) return;
    modal.classList.add('has-cards');
    modal.classList.toggle('cards-fit', modal.scrollHeight <= modal.clientHeight + 1);
  };

  const senseLine = (word, sense) => [meaningNode(sense), ...(sense.audio ? [wordAudioButton(word, sense.audio)] : [])];

  // The meanings the quiz does not test wait behind a button; the space opens smoothly.
  const moreMeanings = (word, rest) => {
    const label = t(rest.length > 1 ? 'cardMoreMany' : 'cardMoreOne', { n: rest.length });
    const list = el('div', { class: 'wc-extra-inner' }, rest.map((s) => el('p', { lang: 'en' }, [el('span', { class: 'wc-type', text: s.type }), ...senseLine(word, s)])));
    const extra = el('div', { class: 'wc-extra' }, [list]);
    const button = el('button', { type: 'button', class: 'wc-more', lang: state.lang, text: label, 'aria-expanded': 'false' });
    button.addEventListener('click', () => {
      const open = extra.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? t('cardLess') : label;
      setTimeout(fit, CONFIG.WORD_CARDS.OPEN_MS);
    });
    return [button, extra];
  };

  const makeCard = (i) => {
    const { word, senses } = items[i];
    const card = el('div', { class: 'wc-card' }, [
      el('div', { class: 'wc-head' }, [el('span', { class: 'wc-word', lang: 'en', text: word }), wordAudioButton(word)]),
      el('span', { class: 'wc-type', lang: 'en', text: senses[0].type }),
      el('p', { class: 'wc-mean', lang: 'en' }, senseLine(word, senses[0])),
      ...(senses.length > 1 ? moreMeanings(word, senses.slice(1)) : []),
    ]);
    let moved = 0;   // how far the finger has gone
    let base = 0;    // where the card already was when it was caught
    const release = (change) => {
      if (startX === null) return;
      startX = null;
      card.classList.remove('is-held');
      const side = moved < 0 ? 1 : -1;
      if (change && Math.abs(moved) > SWIPE_PX) show(at + side, side);
      if (card.classList.contains('is-out')) return;   // it leaves from where the finger let go
      dropPeek();
      card.style.transform = '';                        // springs back
    };
    card.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target.closest('button')) return;
      fit();
      startX = e.clientX;
      moved = 0;
      base = new DOMMatrix(getComputedStyle(card).transform).m41;
      card.classList.remove('is-arriving');
      card.classList.add('is-held');
      card.style.transform = `translateX(${base}px)`;
    });
    card.addEventListener('pointermove', (e) => {
      if (startX === null) return;
      moved = e.clientX - startX;
      const far = Math.abs(moved) > 6;
      if (far && !card.hasPointerCapture(e.pointerId)) { try { card.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ } }
      const want = at + (moved < 0 ? 1 : -1);
      const stuck = want < 0 || want >= items.length;   // no card on that side: it resists
      if (stuck || !far) dropPeek();
      else if (peek?.i !== want) {
        dropPeek();
        peek = { i: want, card: makeCard(want) };
        peek.card.classList.add('is-under');
        peek.card.inert = true;
        stage.prepend(peek.card);
      }
      const x = base + (stuck ? moved / 4 : moved);
      card.style.transform = `translateX(${x}px) rotate(${x / 28}deg)`;
    });
    card.addEventListener('pointerup', () => release(true));
    card.addEventListener('pointercancel', () => release(false));
    return card;
  };

  const dropPeek = () => { peek?.card.remove(); peek = null; };

  // The top card leaves to the side: side 1 = to the left, -1 = to the right. It stays solid until it is gone.
  const throwAway = (card, side) => {
    if (still()) { card.remove(); return; }
    const now = getComputedStyle(card);
    card.style.transform = now.transform;                                       // from where it is now
    card.style.setProperty('--spin', now.getPropertyValue('--spin'));           // the edge keeps its colors
    card.style.setProperty('--side', side);
    card.style.zIndex = 1000 - throws++;
    card.classList.remove('is-arriving', 'is-held');
    card.classList.add('is-out');
    card.inert = true;
    setTimeout(() => card.remove(), THROW_MS + 40);
  };

  function show(to, thrown) {
    const old = stage.querySelector('.wc-card:not(.is-out):not(.is-under)');
    if (to < 0 || to >= items.length || (old && to === at)) return;
    fit();
    stopWordAudio();
    const side = thrown || (to > at ? 1 : -1);
    at = to;
    if (old) throwAway(old, side);
    if (peek?.i === at) {                       // already lying there: it just comes up
      const { card } = peek;
      peek = null;
      card.classList.remove('is-under');
      card.inert = false;
    } else {
      dropPeek();
      const card = makeCard(at);
      if (old) {
        card.classList.add('is-arriving');
        setTimeout(() => card.classList.remove('is-arriving'), THROW_MS);
      }
      stage.append(card);
    }
    num.replaceChildren(el('b', { text: String(at + 1) }), t('cardTotal', { n: items.length }));
    stage.classList.toggle('is-last', at === items.length - 1);
    prev.disabled = at === 0;
    next.disabled = at === items.length - 1;
  }

  prev.addEventListener('click', () => show(at - 1));
  next.addEventListener('click', () => show(at + 1));
  // The arrow keys work wherever the focus is in this pop-up (it starts on the Start button). The listener leaves with the cards.
  const keys = (e) => {
    if (!root.isConnected || $('#modal-overlay').hidden) { document.removeEventListener('keydown', keys); return; }
    if (root.closest('[inert]') || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault();
    show(at + (e.key === 'ArrowRight' ? 1 : -1));
  };
  show(0);
  requestAnimationFrame(() => { document.addEventListener('keydown', keys); fit(); });
  return root;
}
