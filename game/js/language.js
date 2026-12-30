/* js/language.js - the saved language, the static texts of the page, switching the language
   Provides: initLanguage, meaningNode, WORD_TYPES_TR, wordType, wordTypeNode, applyStaticTexts, setLanguage
   Needs: t, el, LANGS, loadPref, savePref, state, refreshBreadcrumb, renderDifficultyButtons, renderMenus,
          renderTopicButtons, translateSettings, renderResultsContent, refreshHistoryScreen, refreshVocab, childTopbar */
'use strict';
/* =========================================================================
 * LANGUAGE  (English / Turkish, chosen in Settings, remembered in localStorage "lg-lang")
 * ========================================================================= */
function initLanguage() {
  const saved = loadPref('lg-lang', 'en');
  state.lang = LANGS.includes(saved) ? saved : 'en';
}

// A word's meaning in the language of the menus ("tr" in the glossary; only some levels have it), else in English. The word and its type
// stay English. A separate choice of the meaning language (planned) would change only this function.
function meaningNode(sense) {
  const turkish = state.lang === 'tr' ? sense.tr : '';
  return el('span', { lang: turkish ? 'tr' : 'en', text: turkish || sense.meaning });
}

// The word type of a meaning (noun, verb ...) in the language of the menus; the word itself stays English.
const WORD_TYPES_TR = { noun: 'isim', verb: 'fiil', adjective: 'sıfat', adverb: 'zarf', pronoun: 'zamir', determiner: 'belirteç',
  exclamation: 'ünlem', number: 'sayı', 'linking word': 'bağlaç' };

function wordType(type) {
  return (state.lang === 'tr' && WORD_TYPES_TR[type]) || type;
}

function wordTypeNode(tag, cls, type) {
  return el(tag, { class: cls, lang: state.lang, text: wordType(type) });
}

// Static texts carry data-i18n="key" (their text) or data-i18n-label="key" (tooltip and screen reader name).
// <html lang> follows the language; English content (questions, topic names, the word list) carries lang="en" itself.
function applyStaticTexts() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-label]').forEach((node) => {
    const label = t(node.dataset.i18nLabel);
    node.title = label;
    node.setAttribute('aria-label', label);
  });
}

function setLanguage(lang, save = true) {
  if (!LANGS.includes(lang) || lang === state.lang) return;
  state.lang = lang;
  if (save) savePref('lg-lang', lang);
  applyStaticTexts();
  renderMenus();
  childTopbar();
  if (state.screen === 'topic') renderTopicButtons();   // the "Not finished" tags are texts too
  renderDifficultyButtons();
  refreshBreadcrumb();
  // The Settings page's texts change in place, so the toggle keeps its slide and its focus. Always (the welcome pop-up changes the language too).
  translateSettings();
  // The results screen is built from the quiz record: build it again in the new language.
  if (state.screen === 'results' && state.quiz) renderResultsContent();
  refreshHistoryScreen();   // the History screens too (only when one is showing)
  if (state.screen === 'vocab') refreshVocab();   // the Vocabulary screen too
}

