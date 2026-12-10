/* js/games-teacher.js - the student's side of "My playlist": the code field, the "Open this list?" screens, clearing the teacher's list, a #code link at start-up (teacher mode, build plan step 7)
   Provides: fmtCode, gamesTeacherNodes, gamesFoundView, gamesCheckView, gamesEntryError, openEntryCode, acceptFound, declineFound, clearTeacherList, takeLinkCode, openLinkCode, openPendingLinkCode
   Needs: startTest, el, t, state, openCode, parseCode, codeFromHash, makeTeacherList, saveGameLists, showNote, listPop, renderGamesList, openGamesList, closeGamesList, gameRow, modalState */
'use strict';
/* =========================================================================
 * TEACHER LISTS  (owner's mock-up 9, 2026-12-09: docs/ROADMAP_TEACHER_MODE.md)
 * Student mode only (a teacher opens no codes). A teacher's list is opened with a six-digit code, typed in the field of the "Teacher's games" tab or
 * carried by a link (page address + #482913, read once at start-up and removed from the address). What the service holds is looked up first and
 * shown ("Open this list?"); nothing is replaced before the student says yes. A second, different code replaces the old teacher list (and its
 * ticks) only after a clear warning; the student's own list is never touched. The same code again changes nothing.
 * ========================================================================= */

// "482913" -> "482 913" (how a code is shown and typed)
function fmtCode(code) {
  return code.length > 3 ? `${code.slice(0, 3)} ${code.slice(3)}` : code;
}

// The text key for a failed lookup.
function gamesEntryError(error) {
  if (error === 'not_found' || error === 'bad_code') return 'entryErrNotFound';
  if (error === 'busy' || error === 'try_again') return 'codeErrorBusy';
  if (error === 'unsupported') return 'entryErrUnsupported';
  return 'codeErrorNetwork';
}

// What the Teacher's games tab shows under the rows (or instead of them): the field to open a code, an error, "Clear the teacher's list".
function gamesTeacherNodes() {
  const old = state.lists.teacher;
  const nodes = [el('p', { class: 'games-empty', text: t(old ? 'entryDifferent' : 'entryEmpty') })];
  const input = el('input', { id: 'games-code', type: 'text', inputmode: 'numeric', maxlength: '7', placeholder: '000 000', autocomplete: 'off', 'aria-label': t('entryLabel') });
  input.value = listPop.entry;
  const open = el('button', { type: 'button', class: 'primary', text: t('entryOpen') });
  open.disabled = !parseCode(listPop.entry) || listPop.entryBusy;
  input.addEventListener('input', () => {
    const digits = input.value.replace(/\D/g, '').slice(0, 6);
    listPop.entry = fmtCode(digits);
    input.value = listPop.entry;
    listPop.entryError = null;
    open.disabled = digits.length !== 6;
    const err = input.closest('.games-pop').querySelector('.games-err');
    if (err) err.remove();
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !open.disabled) openEntryCode(); });
  open.addEventListener('click', openEntryCode);
  nodes.push(el('div', { class: 'games-entry' }, [input, open]));
  if (listPop.entryError) nodes.push(el('p', { class: 'games-err', role: 'alert', text: t(listPop.entryError) }));
  if (old) {
    const clear = el('button', { type: 'button', class: 'games-linkbtn', text: t('teacherClear') });
    clear.addEventListener('click', clearTeacherList);
    nodes.push(clear);
  }
  return nodes;
}

// Looks the typed code up. A found list comes to the "Open this list?" screen; the list already open (same code) changes nothing.
function openEntryCode() {
  const code = parseCode(listPop.entry);
  if (!code || listPop.entryBusy) return;
  listPop.entryError = null;
  listPop.entryBusy = true;
  listPop.loading = true;
  renderGamesList();
  openCode(code).then((r) => {
    listPop.entryBusy = false;
    listPop.loading = false;
    if (modalState.kind !== 'playlist') return;   // the pop-up was closed while waiting
    if (r.ok && r.kind === 'test') { closeGamesList(); startTest(r.test); return; }   // the code of a teacher-made test: it starts at once (js/test-play.js)
    if (!r.ok) listPop.entryError = gamesEntryError(r.error);
    else if (!r.keys.length) listPop.entryError = 'entryErrNone';
    else if (state.lists.teacher && state.lists.teacher.code === r.code) listPop.entry = '';
    else { listPop.found = r; listPop.view = 'found'; }
    renderGamesList();
  });
}

// The screen after a successful lookup. With an old teacher list it is the replace pop-up (owner's mock-up 5), without one a plain question.
function gamesFoundView() {
  const f = listPop.found;
  const old = state.lists.teacher;
  const skipped = f.total - f.keys.length;
  const sub = `${t('foundCode', { code: fmtCode(f.code) })}${skipped ? ` · ${t('foundSkipped', { n: skipped })}` : ''}`;
  const box = (title, small) => el('div', { class: 'games-found' }, [el('b', { text: title }), ...(small ? [el('small', { text: small })] : [])]);
  const accept = el('button', { type: 'button', class: 'primary', text: t(old ? 'replaceOpen' : 'foundOpen') });
  accept.addEventListener('click', acceptFound);
  const decline = el('button', { type: 'button', text: t(old ? 'foundKeep' : 'cancel') });
  decline.addEventListener('click', declineFound);
  const buttons = el('div', { class: 'games-found-btns' }, [accept, decline]);
  if (!old) return [el('div', { class: 'games-boxes' }, [box(t('foundGames', { n: f.keys.length }), sub)]), buttons];
  const done = (old.finished || []).length;
  return [
    el('p', { class: 'games-note games-note-big', text: t('replaceText') }),
    el('div', { class: 'games-boxes' }, [box(t('replaceOld', { n: old.keys.length, f: done })), box(t('replaceNew', { n: f.keys.length }), sub)]),
    buttons,
    el('p', { class: 'games-note', text: t('replaceNote') }),
  ];
}

// The Teacher-mode check view: the sentence, the code and the games as read-only rows, or the error, and Close. Gives an array of nodes.
function gamesCheckView() {
  const f = listPop.found;
  const close = el('button', { type: 'button', class: 'primary', text: t('close') });
  close.addEventListener('click', closeGamesList);
  if (!f) return [el('p', { class: 'games-note games-note-big', text: t(listPop.entryError) }), el('div', { class: 'games-found-btns' }, [close])];
  const skipped = f.total - f.keys.length;
  const sub = `${t('foundCode', { code: fmtCode(f.code) })}${skipped ? ` · ${t('foundSkipped', { n: skipped })}` : ''}`;
  return [
    el('p', { class: 'games-note games-note-big', text: t('checkText') }),
    el('p', { class: 'games-count', text: `${t('foundGames', { n: f.keys.length })} · ${sub}` }),
    el('div', { class: 'games-rows' }, f.keys.map((k) => gameRow(k, false, 'check'))),
    el('div', { class: 'games-found-btns' }, [close]),
  ];
}

function acceptFound() {
  const f = listPop.found;
  state.lists.teacher = makeTeacherList(f.code, f.keys);
  saveGameLists(state.lists);
  listPop.found = null;
  listPop.view = 'list';
  listPop.tab = 'teacher';
  listPop.entry = '';
  renderGamesList();
}

function declineFound() {
  listPop.found = null;
  listPop.view = 'list';
  listPop.tab = state.lists.teacher ? 'teacher' : 'mine';
  renderGamesList();
}

// "Clear the teacher's list": gone at once, with Undo in the notification bar.
function clearTeacherList() {
  const old = state.lists.teacher;
  state.lists.teacher = null;
  saveGameLists(state.lists);
  listPop.tab = 'mine';
  renderGamesList();
  showNote(t('noteTeacherCleared'), () => {
    if (state.lists.teacher) return;
    state.lists.teacher = old;
    saveGameLists(state.lists);
    listPop.tab = 'teacher';
    renderGamesList();
  });
}

// ---- a link: page address + #482913 --------------------------------------------------------------------------------------------------
// Read once at start-up; the address is cleaned at once so a reload does not open it again. Gives the code or null.
function takeLinkCode() {
  const code = codeFromHash(location.hash);
  if (code) history.replaceState(history.state, '', location.pathname + location.search);
  return code;
}

// Looks the code up and opens the pop-up on the Teacher's games tab: at "Open this list?", or with the error and the code typed in the field.
// In Teacher mode the link only lets the teacher look at the games (a read-only check view); nothing is opened or kept.
function openLinkCode(code) {
  if (!code) return;
  const looking = state.mode !== 'student';
  openGamesList({ tab: 'teacher', loading: true });   // the pop-up opens at once with a spinner while the service answers
  openCode(code).then((r) => {
    if (modalState.kind !== 'playlist' || !listPop.loading) return;   // closed while waiting
    if (r.ok && r.kind === 'test') { closeGamesList(); startTest(r.test); return; }   // a link to a teacher-made test starts it, in either mode
    if (looking) {
      listPop.loading = false;
      listPop.view = 'check';
      listPop.found = r.ok && r.keys.length ? r : null;
      listPop.entryError = listPop.found ? null : (r.ok ? 'entryErrNone' : gamesEntryError(r.error));
      renderGamesList();
      return;
    }
    const again = r.ok && state.lists.teacher && state.lists.teacher.code === r.code;
    listPop.loading = false;
    if (r.ok && r.keys.length && !again) { listPop.found = r; listPop.view = 'found'; }
    else { listPop.entry = fmtCode(code); listPop.entryError = r.ok ? (again ? null : 'entryErrNone') : gamesEntryError(r.error); }
    renderGamesList();
  });
}

// A link that came while the welcome pop-up was open waits for its end (called by finishWelcome).
function openPendingLinkCode() {
  const code = state.pendingLinkCode;
  state.pendingLinkCode = null;
  openLinkCode(code);
}
