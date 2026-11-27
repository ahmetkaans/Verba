/* The three lists that the data files fill (loaded first). GAME_DATA.questions holds the real quizzes (data/questions/),
   GAME_DATA.glossary the word meanings (data/glossary/), GAME_DATA.grammar the grammar pop-ups (data/grammar/).
   The code files in js/ read them. */
window.GAME_DATA = { questions: {}, glossary: {}, grammar: {} };
