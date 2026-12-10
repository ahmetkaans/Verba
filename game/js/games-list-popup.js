/* js/games-list-popup.js - the "My playlist" menu button and its pop-up: the games in clear rows, remove with Undo, drag to reorder, the teacher's code (teacher mode, build plan step 4)
   Provides: listPop, listSource, renderAfterMove, gamesTabs, GAMES_LIST_COPIED_MS, GAMES_LIST_DONE_MS, GAMES_LIST_GLIDE_MS, gameIsDone, listNextKey, startFromList, afterListGame, finishAnimation, gameRowInfo, shareLinkFor, copyText, openGamesList, closeGamesList, renderGamesList, gameRow, gamesCodeBox, removeListGame, startRowDrag, moveRowWithKey, saveListChange, makeCode, initGamesList
   Needs: makerEntryButton, gamesTeacherNodes, gamesFoundView, gamesCheckView, refreshResultsAdd, initResultsAdd, finishGame, startQuiz, ICONS, el, $, t, state, typeName, getTopics, parseGameKey, gameStatus, removeGame, restoreGame, moveGame, saveGameLists, createCode, CONFIG, showNote, hideNote, refreshGameAddButton, openModal, closeModal, modalState */
'use strict';
/* =========================================================================
 * PLAYLIST POPUP  (owner's mock-ups 2 and 9, 2026-12-09: docs/ROADMAP_TEACHER_MODE.md)
 * One button in the top bar, "My playlist" (the same name in both modes), opens a pop-up with the list in state.lists.mine. One row per game:
 * a bold topic title, under it "level · question type · difficulty" (the level in its color), a flat round "-" and a six-dot handle to drag the
 * row. Only the X closes the pop-up (and the browser's Back button, as for every pop-up). Teacher mode adds "Create code" above the rows: the
 * service gives a six-digit code for exactly this ordered list; the code box shows it with "Copy the link" and "Copy the code". A list changed after
 * the code was made turns the code gray with a note. The student's "Teacher's games" side, opening a code and playing from the list come in later steps.
 * ========================================================================= */
const GAMES_LIST_COPIED_MS = 1500;
const GAMES_LIST_DONE_MS = 500;    // after the pop-up opens on the results page: how long until the tick appears
const GAMES_LIST_GLIDE_MS = 650;   // how long a finished row glides to the end of the list
// What the pop-up remembers while the page is open: the last code made (and the exact list it opens), a waiting call, an error text key.
const listPop = { code: null, keys: [], timer: null, busy: false, error: null, copyFallback: false, dragging: false, upNext: false, after: null, replay: false,
  tab: 'mine', view: 'list', found: null, entry: '', entryError: null, entryBusy: false, loading: false };   // tab: 'mine' | 'teacher' (Student mode only); view: 'list' | 'found' (js/games-teacher.js)

// A key -> the three parts of its row.
function gameRowInfo(key) {
  const nav = parseGameKey(key);
  if (!nav) return null;
  return { title: getTopics(nav)[nav.topic], level: nav.level, detail: `${typeName(nav.type, nav.category)} · ${t(`difficulty.${nav.difficulty}`)}` };
}

// The address the teacher shares: this page and #code. Not for a folder copy (file:), which has no address to share.
function shareLinkFor(code) {
  return /^https?:$/.test(location.protocol) ? `${location.origin}${location.pathname}#${code}` : null;
}

// Copies text; when the browser refuses, the caller shows the text selected so the teacher can copy it by hand. Gives a promise of true/false.
function copyText(text) {
  const fallback = () => {
    const box = el('textarea', { 'aria-hidden': 'true', readonly: '', style: 'position:fixed;left:-9999px;top:0' });
    box.value = text;
    document.body.append(box);
    box.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    box.remove();
    return ok;
  };
  if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true, () => fallback());
  }
  return Promise.resolve(fallback());
}

// Which list the pop-up shows now: the student's "Teacher's games" tab shows the teacher's list; everything else the own list.
function listSource() {
  return state.mode === 'student' && listPop.tab === 'teacher' ? 'teacher' : 'mine';
}

// opts.tab: 'teacher' opens the Teacher's games tab; opts.found: a code already looked up (a link): the "Open this list?" screen comes first.
// opts.finishing: the key of the game just played (the pop-up opens on the results page and shows its tick); opts.upNext: highlight the next row;
// opts.replay: "Play all again" is running (no ticks change; the next row is the one after the game just played).
function openGamesList(opts) {
  const o = opts && (opts.finishing || opts.tab || opts.found || opts.loading) ? opts : {};   // (a click passes its event: not an option set)
  listPop.error = null;
  listPop.tab = state.mode === 'student' && o.tab === 'teacher' ? 'teacher' : 'mine';
  listPop.found = o.found || null;
  listPop.view = o.found ? 'found' : 'list';
  listPop.entry = o.entry || '';
  listPop.entryError = o.entryError || null;
  listPop.entryBusy = false;
  listPop.loading = !!o.loading;
  listPop.upNext = !!o.upNext;
  listPop.replay = !!o.replay;
  listPop.after = o.replay ? o.finishing : null;
  openModal({ title: t('gamesTitle'), body: el('div', { class: 'games-pop' }), buttons: [], dismissible: true, kind: 'playlist' });
  renderGamesList();
  $('#modal-body .games-x').focus({ preventScroll: true });
  if (o.finishing) finishAnimation(o.finishing, o.source || 'mine');
}

function closeGamesList() {
  clearTimeout(listPop.timer);
  listPop.upNext = false;
  listPop.after = null;
  listPop.replay = false;
  hideNote();
  closeModal();
}

// The list may be changed under the cards of a difficulty screen: their buttons follow.
function saveListChange() {
  saveGameLists(state.lists);
  document.querySelectorAll('.add-game').forEach(refreshGameAddButton);
  refreshResultsAdd();   // the pop-up opens over the results screen: its add line follows
}

// Ticks: on the teacher's list always; on the student's own list only in Student mode (the teacher's own list is only for trying games).
function gameIsDone(key, source = listSource()) {
  if (source === 'teacher') return !!state.lists.teacher && (state.lists.teacher.finished || []).includes(key);
  return state.mode === 'student' && (state.lists.mine.finished || []).includes(key);
}

// The game "Play all in order" starts next: the first one not finished that can be played now (in a replay: the one after the game just played).
function listNextKey(source = listSource()) {
  const keys = (state.lists[source] || { keys: [] }).keys;
  const playable = (k) => gameStatus(k) === 'ok';
  if (listPop.replay) return keys.slice(keys.indexOf(listPop.after) + 1).find(playable) || null;
  return keys.find((k) => !gameIsDone(k, source) && playable(k)) || null;
}

// A game from the list: the pop-up closes, "Words in this game" opens, then the quiz. all: it is part of "Play all in order".
// source: 'mine' or 'teacher' (a play from the teacher's list is tagged "Teacher" in the History).
function startFromList(key, all, replay, source = listSource()) {
  const nav = parseGameKey(key);
  if (!nav || gameStatus(key) !== 'ok') return;
  Object.assign(state.nav, nav);
  state.nextHint = null;
  state.pendingList = { key, all: !!all, replay: !!replay, source };
  closeGamesList();
  startQuiz();
}

// The results screen of a game that began in the list: the pop-up opens over it. Called by showResults.
function afterListGame() {
  const f = state.fromList;
  state.fromList = null;
  if (!f || modalState.kind === 'playlist') return;
  openGamesList({ finishing: f.key, upNext: f.all, replay: f.replay, source: f.source, tab: f.source === 'teacher' ? 'teacher' : 'mine' });
}

// The tick (spec: the play button and handle fade, a tick takes their place), then the row glides to the end of the list. "Reduce motion": the
// tick only fades in and the row jumps. Ends with the list in its real new state, saved.
function finishAnimation(key, source) {
  const list = state.lists[source];
  if (!list || (source === 'mine' && state.mode !== 'student') || !list.keys.includes(key) || gameIsDone(key, source) || listPop.replay) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  listPop.timer = setTimeout(() => {
    const row = [...document.querySelectorAll('.games-row')].find((r) => r.dataset.gameKey === key);
    if (!row) return;
    row.classList.add('is-finishing');
    const mark = el('span', { class: 'games-tick', 'aria-label': t('gameRowDone'), text: '✓' });
    row.querySelector('.games-play')?.replaceWith(mark);
    listPop.timer = setTimeout(() => {
      const before = new Map([...document.querySelectorAll('.games-row')].map((r) => [r.dataset.gameKey, r.getBoundingClientRect().top]));
      state.lists[source] = finishGame(state.lists[source], key);
      saveListChange();
      renderGamesList();
      if (reduce) return;
      document.querySelectorAll('.games-row').forEach((r) => {
        const dy = before.get(r.dataset.gameKey) - r.getBoundingClientRect().top;
        if (!dy) return;
        r.style.transition = 'none';
        r.style.transform = `translateY(${dy}px)`;
        r.getBoundingClientRect();
        r.style.transition = `transform ${GAMES_LIST_GLIDE_MS}ms ease-in-out`;
        r.style.transform = '';
      });
    }, reduce ? 0 : 450);
  }, GAMES_LIST_DONE_MS);
}

function renderGamesList() {
  const body = $('#modal-body');
  if (modalState.kind !== 'playlist' || !body) return;
  const closeBtn = el('button', { type: 'button', class: 'icon-btn games-x', 'aria-label': t('close'), title: t('close'), text: '✕' });   // the only way out besides Back
  closeBtn.addEventListener('click', closeGamesList);
  $('#modal-title').textContent = t(listPop.view === 'check' ? 'checkTitle' : listPop.view === 'found' ? (state.lists.teacher ? 'replaceTitle' : 'foundTitle') : 'gamesTitle');
  if (listPop.loading) {   // a code is being looked up: a spinner and one line, nothing to press but the X
    body.replaceChildren(el('div', { class: 'games-pop' }, [closeBtn, el('div', { class: 'games-loading', role: 'status' }, [el('span', { class: 'games-spinner', 'aria-hidden': 'true' }), el('p', { text: t('gamesLoading') })])]));
    return;
  }
  if (listPop.view === 'check') {   // a teacher who opened a code link: the games in it to look at, nothing to play or keep (js/games-teacher.js)
    body.replaceChildren(el('div', { class: 'games-pop' }, [closeBtn, ...gamesCheckView()]));
    return;
  }
  if (listPop.view === 'found') {   // "Open this list?" / "Open the new list from your teacher?" (js/games-teacher.js)
    body.replaceChildren(el('div', { class: 'games-pop' }, [closeBtn, ...gamesFoundView()]));
    return;
  }
  const source = listSource();
  const list = state.lists[source] || { keys: [], finished: [] };
  const keys = list.keys;
  const done = keys.filter((k) => gameIsDone(k, source)).length;
  const root = el('div', { class: 'games-pop' }, [closeBtn]);
  if (state.mode === 'student') root.append(gamesTabs());
  if (keys.length) root.append(el('p', { class: 'games-count', text: t(done ? 'gamesCountDone' : 'gamesCount', { n: keys.length, max: CONFIG.GAMES_LIST_MAX, f: done }) }));
  if (source === 'mine' && state.mode === 'teacher' && keys.length) root.append(...gamesCodeBox());
  if (source === 'mine' && state.mode === 'teacher') root.append(makerEntryButton());   // the test maker (js/test-maker.js)
  if (!keys.length && source === 'mine') root.append(el('p', { class: 'games-empty', text: t('gamesEmpty') }));
  if (keys.length) {
    const next = listNextKey(source);
    const playable = keys.filter((k) => gameStatus(k) === 'ok');
    if (playable.length) {
      const allDone = playable.every((k) => gameIsDone(k, source)) && !listPop.replay;
      const label = listPop.replay ? (next ? 'gamesPlayNext' : 'gamesPlayAgain') : allDone ? 'gamesPlayAgain' : done ? 'gamesPlayNext' : 'gamesPlayAll';
      const top = el('button', { type: 'button', class: 'primary games-playall' }, [el('span', { class: 'games-tri' }), t(label)]);
      top.addEventListener('click', () => (allDone || !next ? startFromList(playable[0], true, true, source) : startFromList(next, true, false, source)));
      root.append(top);
    }
    const upKey = listPop.upNext || done ? listNextKey(source) : null;   // always shown once a game has a tick, so a returning student sees where they stopped
    root.append(el('div', { class: 'games-rows', id: 'games-rows' }, keys.map((k) => gameRow(k, k === upKey, source))));
  }
  if (source === 'teacher') root.append(...gamesTeacherNodes());
  body.replaceChildren(root);
}

// The two tabs of the Student side: "My games | Teacher's games".
function gamesTabs() {
  const bar = el('div', { class: 'segmented games-tabs', role: 'group' });
  [['mine', 'gamesTabMine'], ['teacher', 'gamesTabTeacher']].forEach(([id, key]) => {
    const b = el('button', { type: 'button', 'aria-pressed': String(listPop.tab === id), text: t(key) });
    b.addEventListener('click', () => { listPop.tab = id; listPop.entryError = null; renderGamesList(); });
    bar.append(b);
  });
  return bar;
}

function gameRow(key, isNext, source = 'mine') {
  const info = gameRowInfo(key);
  const looking = source === 'check';   // a teacher only looks at the list: no tick, no play button
  const done = !looking && gameIsDone(key, source);
  const own = source === 'mine';   // the teacher's list is read-only: no "-" and no handle
  const playable = gameStatus(key) === 'ok';
  const row = el('div', { class: `games-row${playable ? '' : ' is-away'}${done ? ' is-done' : ''}${isNext ? ' is-next' : ''}`, 'data-game-key': key, style: `--c: var(--lvl-${info.level})` }, [
    el('div', { class: 'games-text' }, [
      el('b', {}, [info.title, ...(isNext ? [el('span', { class: 'games-uptag', text: t('gamesUpNext') })] : [])]),
      el('small', {}, [el('span', { class: 'games-level', text: info.level }), ` · ${info.detail}`]),
    ]),
  ]);
  const minus = el('button', { type: 'button', class: 'icon-btn games-ib', 'aria-label': t('gameRowRemove'), title: t('gameRowRemove') });
  minus.innerHTML = ICONS.minus;
  minus.addEventListener('click', () => removeListGame(key));
  const grip = el('button', { type: 'button', class: 'games-grip', 'aria-label': t('gameRowMove'), title: t('gameRowMove') });
  grip.innerHTML = '<i></i><i></i><i></i><i></i><i></i><i></i>';
  grip.addEventListener('pointerdown', (e) => startRowDrag(e, row));
  grip.addEventListener('keydown', (e) => moveRowWithKey(e, row, grip));
  if (done) row.append(el('span', { class: 'games-tick', 'aria-label': t('gameRowDone'), text: '✓' }));
  else if (playable && !looking) {
    const play = el('button', { type: 'button', class: `icon-btn games-ib games-play${isNext ? ' is-filled' : ''}`, 'aria-label': t('gameRowPlay'), title: t('gameRowPlay') });
    play.innerHTML = ICONS.play;
    play.addEventListener('click', () => startFromList(key, false, false, source));
    row.append(play);
  }
  if (!own) return row;
  row.append(minus);
  if (done) row.append(el('span', { class: 'games-grip-gap' }));
  else row.append(grip);
  return row;
}

// The teacher's part above the rows: the button, or the code box. Gives an array of nodes.
function gamesCodeBox() {
  const nodes = [];
  const keys = state.lists.mine.keys;
  const made = listPop.code;
  if (listPop.busy) {
    const wait = el('button', { type: 'button', class: 'primary games-wide', text: t('codeCreating') });
    wait.disabled = true;
    nodes.push(wait);
  } else if (!made) {
    const make = el('button', { type: 'button', class: 'primary games-wide', text: t('codeCreate') });
    make.addEventListener('click', makeCode);
    nodes.push(make, el('p', { class: 'games-note', text: t('codeCreateNote') }));
  } else {
    const stale = listPop.keys.join(',') !== keys.join(',');
    const again = el('button', { type: 'button', class: 'games-linkbtn', text: t('codeNew') });
    again.addEventListener('click', makeCode);
    const code = el('output', { class: 'games-code', text: `${made.slice(0, 3)} ${made.slice(3)}` });
    const buttons = el('div', { class: 'games-copy-row' });
    const link = shareLinkFor(made);
    const copier = (label, text) => {
      const b = el('button', { type: 'button', class: label === 'codeCopyLink' ? 'primary' : '', text: t(label) });
      b.addEventListener('click', () => copyText(text).then((ok) => {
        if (!ok) { listPop.copyFallback = true; renderGamesList(); return; }
        b.textContent = t('codeCopied');
        setTimeout(() => { if (b.isConnected) b.textContent = t(label); }, GAMES_LIST_COPIED_MS);
      }));
      return b;
    };
    if (link) buttons.append(copier('codeCopyLink', link));
    buttons.append(copier('codeCopyCode', made));
    nodes.push(el('div', { class: `games-codebox${stale ? ' is-old' : ''}` }, [code, again, buttons]));
    nodes.push(el('p', { class: 'games-note', text: t(stale ? 'codeStale' : 'codeKeep') }));
    if (listPop.copyFallback) nodes.push(el('p', { class: 'games-note', text: t('codeSelect') }));
  }
  if (listPop.error) nodes.push(el('p', { class: 'games-err', role: 'alert', text: t(listPop.error) }));
  return nodes;
}

function makeCode() {
  const keys = [...state.lists.mine.keys];
  listPop.error = null;
  listPop.copyFallback = false;
  listPop.busy = true;
  renderGamesList();
  createCode(keys).then((answer) => {
    listPop.busy = false;
    if (answer.ok) {
      listPop.code = answer.code;
      listPop.keys = keys;
    } else {
      listPop.error = answer.error === 'busy' || answer.error === 'try_again' || answer.error === 'full' ? 'codeErrorBusy' : 'codeErrorNetwork';
    }
    renderGamesList();
  });
}

// "-" on a row: takes the game off, saves, and offers Undo (which puts the row back in its place).
function removeListGame(key) {
  const r = removeGame(state.lists.mine, key);
  if (r.result !== 'removed') return;
  state.lists.mine = r.list;
  saveListChange();
  renderGamesList();
  showNote(t('noteRemoved'), () => {
    const back = restoreGame(state.lists.mine, key, r.index);
    if (back.result !== 'added') return;
    state.lists.mine = back.list;
    saveListChange();
    renderGamesList();
  });
}

// ---- moving a row -----------------------------------------------------------
// With a finger or the mouse: hold the handle. The row follows the finger (a transform; the DOM does not change while it moves, so nothing
// can lose the pointer), the rows it passes slide one place to make room, and on release it glides into its place. "Reduce motion": no gliding.
function startRowDrag(e, row) {
  if ((e.button !== undefined && e.button !== 0) || listPop.dragging) return;
  e.preventDefault();
  listPop.dragging = true;
  const list = row.parentElement;
  const rows = [...list.children];
  const from = rows.indexOf(row);
  const tops = rows.map((r) => r.offsetTop);
  const mids = rows.map((r) => r.offsetTop + r.offsetHeight / 2);
  const startY = e.clientY;
  const startScroll = list.scrollTop;
  const glide = matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : 'transform 0.18s ease-out';
  let to = from;
  row.classList.add('is-dragged');
  list.classList.add('is-dragging');
  const move = (ev) => {
    const rect = list.getBoundingClientRect();
    if (ev.clientY < rect.top + 28) list.scrollTop -= 10;
    else if (ev.clientY > rect.bottom - 28) list.scrollTop += 10;
    const raw = ev.clientY - startY + list.scrollTop - startScroll;
    const lo = tops[0] - tops[from];
    const hi = tops[rows.length - 1] - tops[from];
    const dy = Math.max(lo, Math.min(hi, raw));
    row.style.transition = 'none';
    row.style.transform = `translateY(${dy}px)`;
    const centre = tops[from] + dy + row.offsetHeight / 2;
    // the first and the last place are reached by pulling the row to the edge (a row of another height would never pass the middle of the last one)
    to = raw >= hi ? rows.length - 1 : raw <= lo ? 0 : rows.reduce((n, r, i) => (i !== from && mids[i] < centre ? n + 1 : n), 0);
    rows.forEach((r, i) => {
      if (i === from) return;
      const shift = from < to && i > from && i <= to ? tops[i - 1] - tops[i] : from > to && i < from && i >= to ? tops[i + 1] - tops[i] : 0;
      r.style.transition = glide;
      r.style.transform = shift ? `translateY(${shift}px)` : '';
    });
  };
  const end = () => {
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', end);
    window.removeEventListener('pointercancel', end);
    row.style.transition = glide;
    row.style.transform = `translateY(${tops[to] - tops[from]}px)`;
    setTimeout(() => {
      listPop.dragging = false;
      const r = moveGame(state.lists.mine, from, to);
      if (r.result === 'moved') {
        state.lists.mine = r.list;
        saveListChange();
      }
      renderAfterMove();   // clean rows in their new order (also undoes every transform)
    }, glide ? 190 : 0);
  };
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
}

// Draws the list after a move. When "Up next" changes hands the new row gains it with a soft glow and the old one fades back
// (the rows are drawn fresh, so the classes start the animations; "reduce motion" turns them off in the CSS).
function renderAfterMove() {
  const before = document.querySelector('.games-row.is-next');
  const oldKey = before ? before.dataset.gameKey : null;
  renderGamesList();
  const now = document.querySelector('.games-row.is-next');
  if (!now || now.dataset.gameKey === oldKey) return;
  now.classList.add('is-gaining');
  const old = [...document.querySelectorAll('.games-row')].find((r) => r.dataset.gameKey === oldKey);
  if (old) old.classList.add('is-losing');
}

// The same with the keyboard: Arrow up / down on the handle moves the row one place.
function moveRowWithKey(e, row, grip) {
  const step = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
  if (!step) return;
  e.preventDefault();
  const from = state.lists.mine.keys.indexOf(row.dataset.gameKey);
  const r = moveGame(state.lists.mine, from, from + step);
  if (r.result !== 'moved') return;
  state.lists.mine = r.list;
  saveListChange();
  renderAfterMove();
  const again = [...document.querySelectorAll('.games-row')][from + step];
  if (again) again.querySelector('.games-grip').focus();
}

function initGamesList() {
  $('#games-btn-icon').innerHTML = ICONS.playlist;
  $('#games-btn').addEventListener('click', openGamesList);
  initResultsAdd();
}
