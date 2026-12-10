/* js/texts-maker.js - the English and Turkish texts of the test maker (the form a teacher makes a game with); added to the texts of js/texts.js
   Provides: MAKER_TEXTS
   Needs: I18N */
'use strict';
/* =========================================================================
 * MAKER TEXTS  (English / Turkish). Same rules as js/texts.js: t(key, params) reads them; {n} and {name} are replaced from params. Every text here is a first
 * draft: the owner reads every Turkish word before it is final (docs/ROADMAP.md item 10). Names of the question types, the difficulties and
 * "Teacher-made" are not here: they are the game's own texts (type.mc, difficulty.easy, testTag).
 * ========================================================================= */
const MAKER_TEXTS = {
  en: {
    mkEntry: 'Create your own game',
    mkStartTitle: 'Create a game', mkStartLead: "Hey, let's create a game for your students. First, tell us about it.",
    mkGameName: 'Name of the game', mkGameNameHint: 'For example: Food at the market', mkYourName: 'Your name', mkYourNameNote: 'students will see it', mkLevel: 'Level',
    mkCancel: 'Cancel', mkBack: 'Back', mkNext: 'Next', mkFinish: 'Finish',
    mkKindTitle: 'What kind of game?', mkKindLead: 'All the questions of one game have the same type.',
    mkDiffTitle: 'Difficulty and time', mkDiffLabel: 'Difficulty students will see', mkSeconds: 'Seconds for each question', mkSecondsRange: '5 to 300 seconds',
    mkHowMany: 'How many questions?', mkHowManyRange: '3 to 20', mkMinus: 'One less', mkPlus: 'One more', mkStartWriting: 'Start writing',
    mkProgress: 'Question {i} of {n}',
    mkQuestion: 'Question', mkRight: 'The right option', mkWrong: 'Wrong option {n}', mkAddWrong: 'Add a third wrong option', mkMaxOptions: 'A question has 4 options at most.',
    mkExplain: 'Explanation', mkNotNecessary: 'not necessary', mkExplainHint: 'Shown to students after they answer. Leave empty to show nothing.',
    mkStatement: 'Statement', mkIsTrue: 'Is it true?', mkTrue: 'True', mkFalse: 'False',
    mkInstruction: 'Instruction', mkInstructionDefault: 'Match each word with its meaning.', mkPairs: 'Four pairs', mkLeft: 'Left', mkRightSide: 'Right',
    mkBefore: 'The sentence before the blank', mkMissing: 'The missing word', mkAfter: 'The sentence after the blank', mkRead: 'Students will read:',
    mkBankWords: 'Other words in the word bank', mkBankCount: '2 or 3', mkBankMore: 'Another word (not necessary)',
    mkFillAll: 'Fill every box above to go on.',
    'mkErr.optionTwice': 'Two options are the same.', 'mkErr.bankTwice': 'Two words in the word bank are the same.', 'mkErr.pairTwice': 'Two pairs repeat a word.',
    'mkErr.oneBlank': 'Please do not type the blank (___) yourself. It is added for you.', 'mkErr.noHtml': 'Please use plain text only: no < or > signs.',
    'mkErr.matchLine': 'Please do not use the = sign in the left word.', 'mkErr.pipe': 'Please do not use the | sign in the word bank.', mkErrOther: 'Something in this question cannot be saved. Please check it.',
    mkReadyTitle: 'Your game is ready', mkTryIt: 'Try it myself first', mkChangeQ: 'Go back and change a question',
    mkSummary: '{level} · {type} · {diff} · {n} questions · {s} seconds each',
    mkCodeTitle: 'Your game has a code', mkCodeNote: 'Give the code to your students: they type it in My playlist, or open the link.', mkAnother: 'Make another game',
    mkWelcome: 'Welcome back', mkResume: 'Hey, you were creating a game but the process somehow cut off. Do you want to continue that game?',
    mkContinue: 'Continue', mkRemove: 'Remove that game', mkResumeAt: '{name} · question {i} of {n}', mkResumeAt0: '{name} · just started', mkResumeReady: '{name} · all questions written', mkUntitled: 'Your game',
    mkTryNote: 'This is a try-out. It is not saved in your History.', mkTryDone: 'This was a try-out. It is not saved in your History.', mkTryBack: 'Back to my game',
  },
  tr: {
    mkEntry: 'Kendi alıştırmanı oluştur',
    mkStartTitle: 'Alıştırma oluştur', mkStartLead: 'Hey, öğrencilerin için bir alıştırma oluşturalım. Önce onu bize anlat.',
    mkGameName: 'Alıştırmanın adı', mkGameNameHint: 'Örneğin: Pazarda yiyecekler', mkYourName: 'Adın', mkYourNameNote: 'öğrenciler görecek', mkLevel: 'Seviye',
    mkCancel: 'Vazgeç', mkBack: 'Geri', mkNext: 'İleri', mkFinish: 'Bitir',
    mkKindTitle: 'Nasıl bir alıştırma?', mkKindLead: 'Bir alıştırmanın tüm soruları aynı türde olur.',
    mkDiffTitle: 'Zorluk ve süre', mkDiffLabel: 'Öğrencilerin göreceği zorluk', mkSeconds: 'Her soru için saniye', mkSecondsRange: '5 ile 300 saniye',
    mkHowMany: 'Kaç soru olacak?', mkHowManyRange: '3 ile 20', mkMinus: 'Bir eksik', mkPlus: 'Bir fazla', mkStartWriting: 'Yazmaya başla',
    mkProgress: 'Soru {i} / {n}',
    mkQuestion: 'Soru', mkRight: 'Doğru seçenek', mkWrong: 'Yanlış seçenek {n}', mkAddWrong: 'Üçüncü bir yanlış seçenek ekle', mkMaxOptions: 'Bir soruda en fazla 4 seçenek olur.',
    mkExplain: 'Açıklama', mkNotNecessary: 'gerekli değil', mkExplainHint: 'Öğrencilere cevap verdikten sonra gösterilir. Boş bırakırsan hiçbir şey gösterilmez.',
    mkStatement: 'İfade', mkIsTrue: 'Doğru mu?', mkTrue: 'Doğru', mkFalse: 'Yanlış',
    mkInstruction: 'Yönerge', mkInstructionDefault: 'Her sözcüğü anlamıyla eşleştir.', mkPairs: 'Dört çift', mkLeft: 'Sol', mkRightSide: 'Sağ',
    mkBefore: 'Boşluktan önceki cümle', mkMissing: 'Eksik sözcük', mkAfter: 'Boşluktan sonraki cümle', mkRead: 'Öğrenciler şunu okur:',
    mkBankWords: 'Sözcük kutusundaki diğer sözcükler', mkBankCount: '2 veya 3', mkBankMore: 'Bir sözcük daha (gerekli değil)',
    mkFillAll: 'Devam etmek için yukarıdaki tüm kutuları doldur.',
    'mkErr.optionTwice': 'İki seçenek aynı.', 'mkErr.bankTwice': 'Sözcük kutusunda iki sözcük aynı.', 'mkErr.pairTwice': 'İki çift aynı sözcüğü kullanıyor.',
    'mkErr.oneBlank': 'Boşluğu (___) kendin yazma. O senin için eklenir.', 'mkErr.noHtml': 'Lütfen yalnızca düz yazı kullan: < veya > işareti olmasın.',
    'mkErr.matchLine': 'Soldaki sözcükte = işaretini kullanma.', 'mkErr.pipe': 'Sözcük kutusunda | işaretini kullanma.', mkErrOther: 'Bu sorudaki bir şey kaydedilemiyor. Lütfen kontrol et.',
    mkReadyTitle: 'Alıştırman hazır', mkTryIt: 'Önce kendim deneyeyim', mkChangeQ: 'Geri dön ve bir soruyu değiştir',
    mkSummary: '{level} · {type} · {diff} · {n} soru · her biri {s} saniye',
    mkCodeTitle: 'Alıştırmanın kodu hazır', mkCodeNote: 'Kodu öğrencilerine ver: Listem’e yazarlar ya da bağlantıyı açarlar.', mkAnother: 'Başka bir alıştırma oluştur',
    mkWelcome: 'Tekrar hoş geldin', mkResume: 'Hey, bir alıştırma oluşturuyordun ama işlem bir şekilde yarıda kesildi. O alıştırmaya devam etmek ister misin?',
    mkContinue: 'Devam et', mkRemove: 'O alıştırmayı sil', mkResumeAt: '{name} · {i} / {n}. soru', mkResumeAt0: '{name} · yeni başladı', mkResumeReady: '{name} · tüm sorular yazıldı', mkUntitled: 'Alıştırman',
    mkTryNote: 'Bu bir deneme. Geçmişine kaydedilmez.', mkTryDone: 'Bu bir denemeydi. Geçmişine kaydedilmedi.', mkTryBack: 'Alıştırmama dön',
  },
};
Object.assign(I18N.en, MAKER_TEXTS.en);
Object.assign(I18N.tr, MAKER_TEXTS.tr);
