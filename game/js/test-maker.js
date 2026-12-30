/* js/test-maker.js - the test maker: the pop-ups a teacher fills in to make a game of her own (Teacher mode; roadmap item 10, stage 3)
   Provides: MK, mkSave, mkLabel, mkField, mkHint, mkShow, mkGo, mkRender, makerEntryButton, openMaker, openMakerResume, mkStepA, mkStepB, mkStepC, mkStepQ, mkSummary, mkTest, mkStepReady, mkMakeCode, mkStepCode, makerAfterTry, makerShowReady
   Needs: achEvent, CONFIG, MAKER_TYPES, makerNew, makerLoad, makerSave, makerClear, makerHasDraft, makerBlankQuestion, makerFull, makerProblem, makerToText, makerOneLine, parseTestText, createTestCode, startTest, shareLinkFor, copyText, typeName, el, $, t, state, openModal, closeModal, modalState, GAMES_LIST_COPIED_MS, codeNotice */
'use strict';
/* =========================================================================
 * TEST MAKER  (owner's flow, approved on the working mock-up, 2026-12-10: docs/ROADMAP.md item 10)
 * The button "Create your own game" is in the My playlist pop-up, Teacher mode only. The pages, one pop-up each:
 *   a  name of the game, her name, level        b  the type (all questions of a game have one type)
 *   c  difficulty, seconds for each question (a number box), how many questions
 *   q  one page per question (its boxes depend on the type); Next at the bottom stays dimmed until the page is full, the last page says Finish
 *   ready  "Create code" / "Try it myself first" / go back      code  the code, "Copy the link", "Copy the code"
 * Every change is saved in the browser (js/test-maker-data.js). If the tab closes, the next visit in Teacher mode opens "Continue / Remove that game".
 * "Try it myself first" plays the game like a student (js/test-play.js, state.testTry): nothing is saved in the History; Back returns to "ready".
 * ========================================================================= */
const MK = { d: null, busy: false, error: null };   // the draft on screen; a code is being made; an error text key

function mkSave() {
  makerSave(MK.d);
}

// ---- small pieces ------------------------------------------------------------
function mkLabel(text, note, right) {
  return el('label', { class: `mk-label${right ? ' is-right' : ''}` }, [text, ...(note ? [' ', el('small', { text: `(${note})` })] : [])]);
}

// A text box that writes into the draft at every key. opts: max (the limit), area, ph, num, right (the right answer's green), after (run after each change).
function mkField(value, onInput, opts = {}) {
  const box = el(opts.area ? 'textarea' : 'input', { class: `mk-field${opts.right ? ' is-right' : ''}`, placeholder: opts.ph || '', autocomplete: 'off' });
  if (!opts.area) box.type = 'text';
  if (opts.num) box.inputMode = 'numeric';
  if (opts.max) box.maxLength = opts.max;
  box.value = value || '';
  box.addEventListener('input', () => { onInput(box.value); mkSave(); if (opts.after) opts.after(); });
  return box;
}

function mkHint(text, bad) {
  return el('p', { class: `mk-hint${bad ? ' is-bad' : ''}`, text });
}

// One pop-up of the form. rows: the nodes of the body; back/next: { label, onClick } or null; the X only closes (the draft stays).
function mkShow(title, rows, back, next) {
  const x = el('button', { type: 'button', class: 'icon-btn games-x', 'aria-label': t('close'), title: t('close'), text: '✕' });
  x.addEventListener('click', closeModal);
  const buttons = [];
  if (back) buttons.push({ label: back.label, onClick: back.onClick });
  if (next) buttons.push({ label: next.label, primary: true, onClick: next.onClick });
  openModal({ title, body: el('div', { class: 'games-pop maker-pop' }, [x, ...rows]), buttons, dismissible: false, onDismiss: closeModal, kind: 'maker' });
  const mine = $('#modal-actions').querySelectorAll('button');
  return { back: back ? mine[0] : null, next: next ? mine[mine.length - 1] : null };
}

function mkGo(step) {
  MK.d.step = step;
  MK.error = null;
  mkSave();
  mkRender();
}

function mkRender() {
  ({ a: mkStepA, b: mkStepB, c: mkStepC, q: mkStepQ, ready: mkStepReady, code: mkStepCode })[MK.d.step]();
}

// ---- entry -------------------------------------------------------------------
// The playlist's button. With a draft that was not finished, the Continue / Remove question comes first.
function makerEntryButton() {
  const b = el('button', { type: 'button', class: 'games-add', text: t('mkEntry') });
  b.addEventListener('click', openMaker);
  return b;
}

function openMaker() {
  const saved = makerLoad();
  if (makerHasDraft(saved)) { openMakerResume(); return; }
  MK.d = makerNew();
  mkSave();
  mkRender();
}

// "Hey, you were creating a game but the process somehow cut off": Continue opens the page she was on; Remove deletes the draft.
function openMakerResume() {
  const d = makerLoad();
  if (!makerHasDraft(d)) return;
  const name = d.name || t('mkUntitled');
  const where = d.step === 'q' ? t('mkResumeAt', { name, i: d.i + 1, n: d.n }) : t(d.step === 'ready' ? 'mkResumeReady' : 'mkResumeAt0', { name });
  openModal({
    title: t('mkWelcome'),
    body: el('div', {}, [el('p', { text: t('mkResume') }), el('p', { class: 'mk-sum', text: where })]),
    buttons: [
      { label: t('mkContinue'), primary: true, onClick: () => { MK.d = d; mkRender(); } },
      { label: t('mkRemove'), onClick: () => { makerClear(); closeModal(); } },
    ],
    dismissible: false, onDismiss: closeModal, kind: 'maker',
  });
}

// ---- a: the first pop-up ---------------------------------------------------------
function mkStepA() {
  const d = MK.d;
  const L = CONFIG.TEST_LIMITS;
  let ui;
  const update = () => { ui.next.disabled = !(makerOneLine(d.name) && makerOneLine(d.teacher) && d.level); };
  const chips = el('div', { class: 'mk-chips' }, CONFIG.LEVELS.map((lv) => {
    const b = el('button', { type: 'button', class: 'mk-chip', style: `--c: var(--lvl-${lv})`, 'aria-pressed': String(d.level === lv), text: lv });
    b.addEventListener('click', () => {
      d.level = lv;
      mkSave();
      chips.querySelectorAll('button').forEach((c) => c.setAttribute('aria-pressed', String(c.textContent === lv)));
      update();
    });
    return b;
  }));
  ui = mkShow(t('mkStartTitle'), [
    el('p', { class: 'mk-lead', text: t('mkStartLead') }),
    mkLabel(t('mkGameName')), mkField(d.name, (v) => { d.name = v; }, { max: L.maxName, ph: t('mkGameNameHint'), after: update }),
    mkLabel(t('mkYourName'), t('mkYourNameNote')), mkField(d.teacher, (v) => { d.teacher = v; }, { max: L.maxName, after: update }),
    mkLabel(t('mkLevel')), chips,
  ], { label: t('mkCancel'), onClick: closeModal }, { label: t('mkNext'), onClick: () => mkGo('b') });
  update();
}

// ---- b: the type ---------------------------------------------------------------
function mkStepB() {
  const d = MK.d;
  const pick = (type) => {
    if (d.type !== type) d.qs = [];   // another type: the questions written for the old one do not fit
    d.type = type;
    mkGo('c');
  };
  const list = el('div', { class: 'mk-big' }, MAKER_TYPES.map((type) => {
    const b = el('button', { type: 'button', text: typeName(type, 'vocabulary') });
    b.addEventListener('click', () => pick(type));
    return b;
  }));
  mkShow(t('mkKindTitle'), [el('p', { class: 'mk-lead', text: t('mkKindLead') }), list], { label: t('mkBack'), onClick: () => mkGo('a') }, null);
}

// ---- c: difficulty, seconds, number of questions ---------------------------------------
function mkStepC() {
  const d = MK.d;
  const L = CONFIG.TEST_LIMITS;
  let ui;
  const secondsOk = () => /^\d+$/.test(d.secs) && Number(d.secs) >= L.minSeconds && Number(d.secs) <= L.maxSeconds;
  const range = mkHint(t('mkSecondsRange'));
  const seconds = mkField(d.secs, (v) => { d.secs = v.trim(); d.secsTouched = true; }, { num: true, max: 3, after: () => update() });
  seconds.classList.add('mk-seconds');
  const count = el('output', { class: 'mk-count', text: String(d.n) });
  function update() {
    const bad = Boolean(d.secs) && !secondsOk();
    seconds.classList.toggle('is-bad', bad);
    range.classList.toggle('is-bad', bad);
    ui.next.disabled = !(d.diff && secondsOk());
  }
  const seg = el('div', { class: 'mk-seg' }, CONFIG.DIFFICULTIES.map((df) => {
    const b = el('button', { type: 'button', 'aria-pressed': String(d.diff === df.id), text: t(`difficulty.${df.id}`) });
    b.addEventListener('click', () => {
      d.diff = df.id;
      if (!d.secsTouched) { d.secs = String(df.seconds); seconds.value = d.secs; }   // the usual time of that difficulty, until she types her own
      mkSave();
      seg.querySelectorAll('button').forEach((o, i) => o.setAttribute('aria-pressed', String(CONFIG.DIFFICULTIES[i].id === df.id)));
      update();
    });
    return b;
  }));
  const step = (by) => {
    d.n = Math.min(L.maxQuestions, Math.max(L.minQuestions, d.n + by));
    count.textContent = String(d.n);
    mkSave();
  };
  const round = (label, text, by) => {
    const b = el('button', { type: 'button', class: 'mk-round', 'aria-label': label, text });
    b.addEventListener('click', () => step(by));
    return b;
  };
  ui = mkShow(t('mkDiffTitle'), [
    mkLabel(t('mkDiffLabel')), seg,
    mkLabel(t('mkSeconds')), el('div', { class: 'mk-inline' }, [seconds, range]),
    mkLabel(t('mkHowMany')), el('div', { class: 'mk-inline' }, [round(t('mkMinus'), '−', -1), count, round(t('mkPlus'), '+', 1), mkHint(t('mkHowManyRange'))]),
  ], { label: t('mkBack'), onClick: () => mkGo('b') }, { label: t('mkStartWriting'), onClick: () => { d.i = 0; mkGo('q'); } });
  update();
}

// ---- q: one page per question -----------------------------------------------------------
function mkStepQ() {
  const d = MK.d;
  const L = CONFIG.TEST_LIMITS;
  const type = d.type;
  if (!d.qs[d.i]) d.qs[d.i] = makerBlankQuestion(type, t('mkInstructionDefault'));
  const q = d.qs[d.i];
  const last = d.i === d.n - 1;
  const hint = mkHint('');
  let ui;
  const update = () => {
    const full = makerFull(q, type);
    const problem = full ? makerProblem(q, type) : null;
    ui.next.disabled = !full || Boolean(problem);
    hint.hidden = full && !problem;
    hint.classList.toggle('is-bad', Boolean(problem));
    hint.textContent = problem ? t(`mkErr.${problem}`) === `mkErr.${problem}` ? t('mkErrOther') : t(`mkErr.${problem}`) : t('mkFillAll');
  };
  const rows = [
    el('p', { class: 'mk-progress', text: t('mkProgress', { i: d.i + 1, n: d.n }) }),
    el('div', { class: 'mk-bar' }, [el('i', { style: `width:${((d.i + 1) / d.n) * 100}%` })]),
  ];
  if (type === 'mc') {
    rows.push(mkLabel(t('mkQuestion')), mkField(q.q, (v) => { q.q = v; }, { area: true, max: L.maxPrompt, after: update }),
      mkLabel(t('mkRight'), null, true), mkField(q.right, (v) => { q.right = v; }, { max: L.maxOption, right: true, after: update }));
    const wrongBox = el('div');
    const drawWrong = () => {
      wrongBox.replaceChildren();
      q.wrong.forEach((w, k) => wrongBox.append(mkLabel(t('mkWrong', { n: k + 1 })), mkField(w, (v) => { q.wrong[k] = v; }, { max: L.maxOption, after: update })));
      if (q.wrong.length < L.mcMax - 1) {   // a question has 4 options at most: the link goes after the third wrong one
        const add = el('button', { type: 'button', class: 'mk-link', text: `+ ${t('mkAddWrong')}` });
        add.addEventListener('click', () => { q.wrong.push(''); mkSave(); drawWrong(); update(); });
        wrongBox.append(add);
      } else wrongBox.append(mkHint(t('mkMaxOptions')));
    };
    drawWrong();
    rows.push(wrongBox);
  } else if (type === 'tf') {
    const seg = el('div', { class: 'mk-seg' }, [true, false].map((v) => el('button', { type: 'button', 'aria-pressed': String(q.ans === v), text: t(v ? 'mkTrue' : 'mkFalse') })));
    seg.querySelectorAll('button').forEach((b, k) => b.addEventListener('click', () => {
      q.ans = k === 0;
      mkSave();
      seg.querySelectorAll('button').forEach((o, i) => o.setAttribute('aria-pressed', String(q.ans === (i === 0))));
      update();
    }));
    rows.push(mkLabel(t('mkStatement')), mkField(q.q, (v) => { q.q = v; }, { area: true, max: L.maxPrompt, after: update }), mkLabel(t('mkIsTrue')), seg);
  } else if (type === 'match') {
    rows.push(mkLabel(t('mkInstruction')), mkField(q.inst, (v) => { q.inst = v; }, { max: L.maxPrompt, after: update }), mkLabel(t('mkPairs')));
    q.pairs.forEach((p) => rows.push(el('div', { class: 'mk-pair' }, [
      mkField(p[0], (v) => { p[0] = v; }, { max: L.maxPair, ph: t('mkLeft'), after: update }),
      mkField(p[1], (v) => { p[1] = v; }, { max: L.maxPair, ph: t('mkRightSide'), after: update }),
    ])));
  } else {
    const half = Math.floor((L.maxPrompt - 4) / 2);
    const preview = el('b');
    const show = () => { preview.textContent = [makerOneLine(q.before), '___', makerOneLine(q.after)].filter(Boolean).join(' '); };   // what students read, live
    rows.push(mkLabel(t('mkBefore')), mkField(q.before, (v) => { q.before = v; }, { max: half, after: () => { show(); update(); } }),
      mkLabel(t('mkMissing'), null, true), mkField(q.ans, (v) => { q.ans = v; }, { max: L.maxBankWord, right: true, after: update }),
      mkLabel(t('mkAfter')), mkField(q.after, (v) => { q.after = v; }, { max: half, after: () => { show(); update(); } }),
      el('p', { class: 'mk-hint' }, [`${t('mkRead')} `, preview]),
      mkLabel(t('mkBankWords'), t('mkBankCount')));
    q.bank.forEach((w, k) => rows.push(mkField(w, (v) => { q.bank[k] = v; }, { max: L.maxBankWord, ph: k === 2 ? t('mkBankMore') : '', after: update })));
    show();
  }
  rows.push(mkLabel(t('mkExplain'), t('mkNotNecessary')), mkField(q.ex, (v) => { q.ex = v; }, { area: true, max: L.maxExplain, ph: t('mkExplainHint'), after: update }), hint);
  ui = mkShow(t(`type.${type}`), rows,
    { label: t('mkBack'), onClick: () => { if (d.i === 0) mkGo('c'); else { d.i -= 1; mkGo('q'); } } },
    { label: t(last ? 'mkFinish' : 'mkNext'), onClick: () => { if (last) mkGo('ready'); else { d.i += 1; mkGo('q'); } } });
  update();
}

// ---- ready and code ---------------------------------------------------------------
function mkSummary() {
  const d = MK.d;
  const seconds = d.secs;
  return el('div', { class: 'mk-sum' }, [
    el('b', { text: makerOneLine(d.name) }),
    el('small', {}, [el('span', { class: 'mk-tag', text: t('testTag') }), ` · ${t('testByLine', { name: makerOneLine(d.teacher) })}`, el('br'),
      t('mkSummary', { level: d.level, type: typeName(d.type, 'vocabulary'), diff: t(`difficulty.${d.diff}`), n: d.n, s: seconds })]),
  ]);
}

// The draft as a test object, by the one parser. null if it does not pass (it should: every page was checked).
function mkTest() {
  const r = parseTestText(makerToText(MK.d));
  return r.ok ? r.test : null;
}

function mkStepReady() {
  const make = el('button', { type: 'button', class: 'primary games-wide', text: MK.busy ? t('codeCreating') : t('codeCreate') });
  make.disabled = MK.busy;
  make.addEventListener('click', mkMakeCode);
  const tryIt = el('button', { type: 'button', class: 'games-wide', text: t('mkTryIt') });
  tryIt.addEventListener('click', () => {
    const test = mkTest();
    if (!test) { MK.error = 'mkErrOther'; mkRender(); return; }
    closeModal();
    startTest(test, true);
  });
  const change = el('button', { type: 'button', class: 'mk-link', text: t('mkChangeQ') });
  change.addEventListener('click', () => { MK.d.i = 0; mkGo('q'); });
  mkShow(t('mkReadyTitle'), [mkSummary(), make, codeNotice(), tryIt, ...(MK.error ? [el('p', { class: 'games-err', role: 'alert', text: t(MK.error) })] : []), change], null, null);
}

function mkMakeCode() {
  const test = mkTest();
  if (!test) { MK.error = 'mkErrOther'; mkRender(); return; }
  MK.busy = true;
  MK.error = null;
  mkRender();
  createTestCode(makerToText(MK.d)).then((answer) => {
    MK.busy = false;
    if (answer.ok) { MK.d.code = answer.code; MK.d.step = 'code'; mkSave(); achEvent('classIsOpen'); }
    else MK.error = ['busy', 'try_again', 'full'].includes(answer.error) ? 'codeErrorBusy' : 'codeErrorNetwork';
    if (modalState.kind === 'maker') mkRender();
  });
}

function mkStepCode() {
  const d = MK.d;
  const link = shareLinkFor(d.code);
  const copier = (label, text, primary) => {
    const b = el('button', { type: 'button', class: primary ? 'primary' : '', text: t(label) });
    b.addEventListener('click', () => copyText(text).then((ok) => {
      if (!ok) return;
      b.textContent = t('codeCopied');
      setTimeout(() => { if (b.isConnected) b.textContent = t(label); }, GAMES_LIST_COPIED_MS);
    }));
    return b;
  };
  const row = el('div', { class: 'games-copy-row' }, [...(link ? [copier('codeCopyLink', link, true)] : []), copier('codeCopyCode', d.code, !link)]);
  const again = el('button', { type: 'button', class: 'mk-link', text: t('mkAnother') });
  again.addEventListener('click', () => { MK.d = makerNew(); mkGo('a'); });
  mkShow(t('mkCodeTitle'), [mkSummary(), el('div', { class: 'games-codebox' }, [el('output', { class: 'games-code', text: `${d.code.slice(0, 3)} ${d.code.slice(3)}` }), row]), el('p', { class: 'games-note', text: t('mkCodeNote') }), again], null, null);
}

// ---- coming back from "Try it myself first" ----------------------------------------------------
// Called when a try-out is left (a quit, the arrow, the results button): the draft opens on "ready" again.
// The try-out's results page is on screen: the ready pop-up opens over it at once (owner, 2026-12-10). The try-out is not left yet.
function makerShowReady() {
  const d = makerLoad();
  if (!d) return;
  MK.d = d;
  mkGo(d.step === 'code' ? 'code' : 'ready');
}

function makerAfterTry() {
  state.testTry = false;
  const d = makerLoad();
  if (!d) return;
  MK.d = d;
  mkGo('ready');
}
