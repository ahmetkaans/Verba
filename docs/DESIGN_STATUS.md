# docs/DESIGN_STATUS.md

## Status

What is decided about the design, the names fixed by the owner and the approved texts.

- The visual design is **decided** and applied in [game/index.html](../game/index.html). All CSS lives in the files of [game/css/](../game/css/).
- Text the owner has not named explicitly is still lorem ipsum.
- Every text of the game has an English and a Turkish version in `I18N` in `game/js/texts.js` (see `docs/GAME_LANGUAGE_AND_LOOK.md`, "Language (English / Turkish)").
- This page records the approved wording. A text marked "for the owner's review" has not been reviewed yet.

### Fixed names

Fixed by the owner, with their Turkish names (owner):

| English | Turkish |
|---|---|
| A1, A2, B1, B2, C1 | the same |
| Vocabulary | Kelime Bilgisi |
| Grammar | Dil Bilgisi |
| Multiple Choice | Çoktan Seçmeli |
| Fill in the Blanks | Boşluk Doldurma |
| True or False | Doğru veya Yanlış |
| Matching | Eşleştirme |
| Easy / Medium / Hard / Very Hard | Kolay / Orta / Zor / Çok Zor |
| "Same duration per question across all difficulty settings" | Tüm zorluk seviyelerinde soru başına aynı süre |
| Credits | Emeği Geçenler |
| Back | Geri |
| Time out | Süre doldu |
| Game over | Oyun bitti |
| Skip question | Soruyu atla |
| Retry | Tekrar dene |
| Next exercise | Sonraki alıştırma |
| Correct or Incorrect | Doğru veya Yanlış |

Also fixed in Turkish: Main menu = Ana menü; Menu tree = Menü ağacı; Settings = Ayarlar; the "Next" mark = Sıradaki.

Level names, under the codes: A1 Beginner (Başlangıç), A2 Elementary (Temel), B1 Intermediate (Orta), B2 Upper Intermediate (Orta Üstü), C1 Advanced (İleri).

Level groups: "A - Basic user", "B - Independent user", "C - Proficient user" (Turkish: A – Temel kullanıcı, B – Bağımsız kullanıcı, C – Yetkin kullanıcı). They are shown with an en dash, in small capitals.

### Turkish wording rules

- Informal "sen" everywhere (owner).
- "seviye" = level; "alıştırma" = quiz; a play is "oyun".
- Numbers use a comma (12,5).
- The quiz header label is the short "Puan".
- Never translated: topic names, questions and their options, the True / False answer buttons, "Verba", level codes, people's names.
- All the other approved Turkish texts (menus, pop-ups, Settings, quiz screen, feedback, results) are in `I18N.tr` in `game/js/texts.js`.

### Game name and credits

**Verba** (owner): the title of the level screen and of the browser tab. Always written "Verba" with a capital V; no tagline.

Credits, in this order, each with a tagline under the name (owner's wording):

| Name | Tagline | Turkish (my translation, for the owner to review) |
|---|---|---|
| **Ahmet Kaan Sarılarlı** | The creator of Verba | Verba'nın yaratıcısı |
| **Claude** | Coding and design | Kodlama ve tasarım |
| **Enes Miraç Ateş** | A friend of mine who shared many ideas for the game | Oyun için pek çok fikir paylaşan bir arkadaşım |

### Menu and screen texts

Approved short real English (owner): "Words in this game" and "Start" (the words pop-up), "Back" (its arrow).

- Level screen subtitle: "Choose your level."
- Screen titles: "What do you want to practice?" (category), "Choose a topic", "Choose a question type", "Choose a difficulty", "Your results".
- Main menu pop-up: title "Go to the main menu?"; text "You will go back to the level selection screen."; buttons "No" and "Yes" (Yes is primary).

Menu tree:

- Button name (tooltip and screen readers): "Menu tree"; panel title: "Where you are"; button: "Close".
- Step captions: "Level", "Category", "Topic", "Question type", "Difficulty".
- A step not chosen yet: "Not chosen yet"; the current step: "You are here".

Next exercise:

- Results button: "Next exercise"; mark on the Difficulty screen: "Next".
- End-of-category pop-up, title: "End of {level} {category}" (for example "End of A1 Vocabulary").
- Its text: "You have reached the end of {level} {category}. Where do you want to go next?"
- Its buttons: "{level} {category}" (for example "A1 Grammar", "A2 Vocabulary") and "Main menu".

### Quiz and result texts

Approved short real English (owner): "Almost!", "Check your spelling: …", "Partly correct.", "… of 4 pairs are correct.".

- Fill in the Blanks instruction: "Type the missing word."
- Also-correct note: `Also correct: "blond".` / `Şu da doğru: "blond".`
  - It shows with a correct Fill answer typed in an accepted spelling that is not the main one (for example *blonde* for *blond*), and names the other form.
  - It uses the same "Note" line as the spelling warning.
- Quit pop-up: "Your answers in this quiz will be lost."
- Time out pop-up: "Time is up! Take 10 more seconds (−10 points) or skip this question." (the numbers come from `CONFIG`).
- Game over pop-up: "Time is up again, so the quiz ends here. Try again or see your results."

### Language row texts

The first card of the Settings page (owner approved the wording).

| | English | Turkish |
|---|---|---|
| Name | "Language" | "Dil" |
| Explanation | "Choose the language of menus and buttons. Questions and answer options always stay in English." | "Menülerin ve düğmelerin dilini seç. Sorular ve cevap seçenekleri her zaman İngilizce kalır." |

The two sides are always "English" and "Türkçe".

### Settings page texts

Approved (owner); "Work in Progress" is the owner's own text.

- Title: "Settings".
- Theme (Auto / Light / Dark): "Choose light or dark colors. Auto follows your device."
- While Trick or Treat is on, the three Theme buttons are grayed out and that text becomes: "Halloween mode is on. Turn off Trick or Treat to choose Auto, Light or Dark."
  - Turkish: "Cadılar Bayramı modu açık. Otomatik, Açık veya Koyu seçmek için Şeker mi şaka mı’yı kapat."
- Trick or Treat, a switch after Theme: "Gives the whole game a black and orange Halloween look."
  - Turkish: name "Şeker mi şaka mı", "Bütün oyuna siyah turuncu bir Cadılar Bayramı görünümü verir."
  - The name is the owner's; the explanation and the note above were drafted with the owner's go-ahead.
- Sound: "Play sounds for correct and wrong answers and for the timer."
- Same duration per question across all difficulty settings (the fixed name, as on the Difficulty screen): "Every question gets 60 seconds, whatever the difficulty." (the number comes from `CONFIG.SAME_DURATION_SECONDS`).
- SmartBoard mode: "Typing is hard on a smart board. When this is on, activities that ask you to type, like Fill in the Blanks, let you tap a word to put it in the blank instead."
  - While a quiz is on screen the switch is locked and shows "You can change this between quizzes."
  - Instruction text on a tap Fill question: "Tap a word to put it in the blank."
- Note at the bottom: "Work in Progress".

### Not-finished pop-up texts

For a part without real questions (owner approved the wording).

| | English | Turkish |
|---|---|---|
| Title | "Not finished yet" | "Henüz bitmedi" |
| Text | "The part you want to go to is not finished yet. Do you still want to go there?" | "Gitmek istediğin bölüm henüz tamamlanmadı. Yine de oraya gitmek istiyor musun?" |
| Main button | "Go back" | "Geri dön" |
| Other button | "Go there" | "Oraya git" |
| Tag on the grayed buttons | "Not finished" | "Henüz bitmedi" |

### Locked-level pop-up texts

(owner; the Turkish is for the owner's review)

| | English | Turkish |
|---|---|---|
| Title | "Not ready yet" | "Henüz hazır değil" |
| Text, under the level's coloured tag | "This part is not ready yet. If you are a developer, enter the password to continue. Everyone else can go back and play the other levels." | "Bu bölüm henüz hazır değil. Geliştiriciysen devam etmek için şifreyi gir. Diğer herkes geri dönüp diğer seviyeleri oynayabilir." |
| Field label | "Developer password" | "Geliştirici şifresi" |
| Error | "That password is not right. Try again." | "Şifre doğru değil. Tekrar dene." |
| Eye button | "Show password" / "Hide password" | "Şifreyi göster" / "Şifreyi gizle" |
| Main button | "Go back" | "Geri dön" |
| Other button | "Continue" | "Devam et" |
| Tag on a locked level button or tab | "Locked" | "Kilitli" |

### Reload notice texts

No title, one button; Escape and clicking outside close it (owner).

| | English | Turkish |
|---|---|---|
| Text | "Oops, you reloaded the page. When you reload the page, you go back to the main menu." | "Hay aksi, sayfayı yeniden yükledin. Sayfayı yeniden yüklediğinde ana menüye dönersin." |
| Button | "OK" | "Tamam" |

### Welcome pop-up texts

Six pages (owner; the Turkish is for the owner's review). Page 6, "Who is playing?" (Student / Teacher, owner 2026-12-09), uses the `welcomeMode*` texts; the Settings Mode row uses `modeName`, `modeStudent`, `modeTeacher`, `modeTeacherNote`. No Skip button and no contact line.

Names fixed by the owner for the games lists (2026-12-09): **My playlist** (the button and pop-up), **Teacher's games** (the Student tab, next to **My games**), the History tag **Teacher** / **Öğretmen**; the texts are the `games*`, `code*`, `entry*`, `found*`, `replace*` keys in `js/texts.js` (Turkish still to be reviewed by the owner).

- Step line: "Step {n} of {total}" / "Adım {n} / {total}".
- Buttons: "Next" / "Sonraki", and on the last page "Let's go" / "Hadi başlayalım". The Back button is an arrow with the screen-reader label "Back" / "Geri".

**Page 1**

- Title: "Welcome to Verba" / "Verba'ya hoş geldin".
- "Let's set up the game. You can change all of this later in Settings." / "Önce oyunu ayarlayalım. Bunların hepsini sonra Ayarlar'dan değiştirebilirsin."
- Two speech bubbles, "Hello!" and "Merhaba!" (always these two words, never translated), then the Language row (the Settings texts).

**Page 2:** the Theme row (the Settings texts and the Halloween note).

**Page 3**

- The SmartBoard row with a shorter help: "Typing is hard on a smart board. When this is on, you tap a word instead of typing it." / "Akıllı tahtada yazmak zordur. Bu açıkken kelimeyi yazmak yerine dokunarak seçersin."
- A demo: "Type the missing word." / "Tap a word to put it in the blank." and the sentence "The ___ sits on the mat."

**Page 4**

- Title: "What you can do" / "Neler yapabilirsin?"
- "Choose your level, from A1 to C1." / "Seviyeni seç, A1'den C1'e kadar."
- "Try four kinds of questions." / "Dört farklı soru türünü dene."
- "Pick a difficulty, from Easy to Very Hard." / "Bir zorluk seç, Kolay'dan Çok Zor'a kadar."
- "Use the Word list to read meanings and hear each word." / "Anlamları okumak ve her kelimeyi dinlemek için Kelime Listesi'ni kullan."

**Page 5**

- Title: "Before you start" / "Başlamadan önce".
- "A1 and A2 Vocabulary are finished. All their words have audio. More is coming soon." / "Şimdilik yalnızca A1 ve A2 Kelime Bilgisi hazır. Tüm kelimelerin sesi var. Yenileri yakında geliyor." This changes as levels are finished.
- "Your History is saved in this browser only. If you clear your browser data, it is gone." / "Geçmişin yalnızca bu tarayıcıda saklanır. Tarayıcı verilerini silersen geçmişin de silinir."

### Dictionary texts

Approved by the owner (2026-11-30), except the last row (screen reader names, for the owner's review).

| Where | English | Turkish |
|---|---|---|
| Button and title | "Dictionary" | "Sözlük" |
| Search box | "Type a word" | "Bir kelime yaz" |
| Before typing | "Start typing to search {n} words." | "{n} kelimede arama yapmak için yazmaya başla." |
| First group | "Starts with "{q}"" | "Başında "{q}" olanlar" |
| Second group | "Has "{q}" inside" | "İçinde "{q}" olanlar" |
| Nothing found | "No word found for "{q}"." | ""{q}" için kelime bulunamadı." |
| Long lists, close | "More", "Close" | "Daha fazla", "Kapat" |
| Clear and search buttons (not seen) | "Clear", "Search" | "Temizle", "Ara" |

### History screen texts

(owner)

| English | Turkish |
|---|---|
| "History" (screen title and button name) | "Geçmiş" |
| "See your history" (results link) | "Geçmişini gör" |
| "Your previous plays, newest first." | "Önceki oyunların, en yenisi en üstte." |
| "Showing {shown} of {total}" | "{total} oyundan {shown} tanesi gösteriliyor" |
| "More" | "Daha fazla" |
| "Only your last {n} plays are kept." | "Yalnızca son {n} oyunun saklanır." |
| "No plays yet. Finish a quiz and it will show up here." | "Henüz oyun yok. Bir alıştırmayı bitirince burada görünür." |
| "All answers correct" | "Tüm cevaplar doğru" |
| "Questions to review" (heading) | "Gözden geçirilecek sorular" |
| "Time ran out" (tag) | "Süre doldu" |
| "Skipped" (tag) | "Atlandı" |

- The two tags are the existing result texts without "(0)".
- "The history can't be shown in this browser." / "Geçmiş bu tarayıcıda gösterilemiyor."

### History panel texts

(owner)

- Title: "How your history works" / "Geçmişin nasıl çalışır".
- "If you leave a quiz without finishing it (you close the tab or the browser, or you reload the page), it is saved as Quit when you open the game again."
  - Turkish: "Bir alıştırmayı bitirmeden bırakırsan (sekmeyi ya da tarayıcıyı kapatırsan veya sayfayı yeniden yüklersen), oyunu tekrar açtığında "Yarıda bırakıldı" olarak kaydedilir."
- "Play again starts the quiz from the beginning." / "Yeniden oyna, alıştırmayı baştan başlatır."
- The note about the 500 plays kept (History screen texts).
- "Quit plays are not counted in your overall result." / "Yarıda bırakılan oyunlar genel sonucuna sayılmaz."

Quit plays:

- "Quit" / "Yarıda bırakıldı"
- "Quit in question {n} of {total}" / "{n}. soruda bırakıldı"
- "Play again" / "Yeniden oyna"
- "Quit: {n}" / "Yarıda bırakılan: {n}"

### Overall result texts

(owner)

- "Your overall result" / "Genel sonucun".
- The switch: "All plays" / "Tüm oyunlar" and "Recent plays" / "Son oyunlar".
- "Your last {n} plays." / "Son {n} oyunun."; for one play, "Your last play." / "Son oyunun."
- "Harder quizzes count more: Easy ×1, Medium ×2, Hard ×3, Very Hard ×4." / "Zor alıştırmalar daha çok sayılır: Kolay ×1, Orta ×2, Zor ×3, Çok Zor ×4." (the list is built from `CONFIG`).
- "Play a few more quizzes for a fairer picture." / "Daha adil bir sonuç için birkaç alıştırma daha oyna."
- "Finish a quiz and your overall result will show up here." / "Bir alıştırmayı bitirince genel sonucun burada görünür."

The five comments by score:

| Score | English | Turkish |
|---|---|---|
| below 40 | "This is just the beginning. Keep practicing, it gets easier." | "Bu daha bir başlangıç. Çalışmaya devam et, giderek kolaylaşır." |
| 40 to 59 | "You are getting there. Look at the questions to review again." | "İyi gidiyorsun. Gözden geçirilecek sorulara bir daha bak." |
| 60 to 79 | "Good work. Keep going." | "Güzel iş. Böyle devam et." |
| 80 to 94 | "Very good. Try the harder quizzes." | "Çok iyi. Daha zor alıştırmaları dene." |
| 95 and up | "Excellent. You know this level well." | "Harika. Bu seviyeyi çok iyi biliyorsun." |

The two buttons at the bottom and their pop-ups:

| | English | Turkish |
|---|---|---|
| Button | "Clear history" | "Geçmişi temizle" |
| Pop-up title | "Clear your history?" | "Geçmişin temizlensin mi?" |
| Pop-up text | "All your saved plays will be removed. Your overall result stays as it is. This can't be undone." | "Kayıtlı tüm oyunların silinir. Genel sonucun olduğu gibi kalır. Bu geri alınamaz." |
| Button | "Reset calculation" | "Hesaplamayı sıfırla" |
| Pop-up title | "Reset your overall result?" | "Genel sonucun sıfırlansın mı?" |
| Pop-up text | "Your overall result and your tips start again from zero. Your saved plays stay in the history. This can't be undone." | "Genel sonucun ve sana özel ipuçların sıfırdan başlar. Kayıtlı oyunların geçmişte kalır. Bu geri alınamaz." |

The pop-up buttons are the action again ("Clear history", "Reset calculation") and "Cancel" / "Vazgeç".

### View pill texts and look

The button above the cards of the results page and of one History play (owner; the owner corrected the Turkish).

| | English | Turkish |
|---|---|---|
| First view: only the questions that were not fully correct | "Show all questions" | "Tüm soruları göster" |
| Other view: all questions | "Show only my mistakes" | "Sadece yanlışlarımı göster" |
| History heading, first view | "Questions to review" | "Gözden geçirilecek sorular" |
| History heading, other view | "All questions" | "Tüm sorular" |
| Note for an older play | "The questions you got right weren't saved for this play." | "Doğru yaptığın sorular bu oyun için kaydedilmedi." |
| Tag on a correct card | "Correct" | "Doğru" |
| No question fully correct, all questions chosen | "No right answers yet." | "Henüz doğru cevap yok." |

- The round chip shows the total in the first view and the number of missed questions in the other.
- The "No right answers yet." line is quiet and sits under the pill. The pill itself is always shown, so these pages look the same.
- Labels such as "Show correct answers" are not used: they sound like an answer key (owner). Passive wordings are not known at A1.

Look:

- An eye icon (an eye with a slash when all questions are shown), 40 px high, a full round border.
- First view: quiet (the surface color, a thin border, a muted chip).
- Other view: accent-tinted (`--accent-soft`, `--accent-line`, accent text and chip border).
- A plain button with the normal focus ring, left-aligned, never full width.

### Tips for you texts

(owner; the owner corrected the Turkish)

- Title: "Tips for you" / "Sana özel ipuçları".
- The retry button: "Try this quiz again" / "Bu alıştırmayı tekrar dene".
- The review tip has no link.
- Each tip has three versions, chosen by the number of plays.

| Tip | English | Turkish |
|---|---|---|
| new best | "A new best on {d}: {p}!" | "{d} seviyede yeni rekor: {p}!" |
| new best | "New personal best! {p} on {d}." | "Yeni kişisel rekor! {d} seviyede {p} puan." |
| new best | "Your best {d} score so far: {p}. Well done!" | "{d} seviyedeki en yüksek puanın: {p}. Tebrikler!" |
| welcome back | "Welcome back! Try a quiz you've played before." | "Tekrar hoş geldin! Daha önce oynadığın bir alıştırmayı deneyebilirsin." |
| welcome back | "Good to see you again. A quiz you know is a great way to warm up." | "Seni tekrar görmek güzel. Bildiğin bir alıştırma ısınmak için harika olabilir." |
| welcome back | "Welcome back! A short quiz today keeps the words fresh." | "Hoş geldin! Bugün kısa bir alıştırma kelimeleri taze tutacaktır." |
| retry | "Your last play was lower than usual. Trying the same quiz again is a good way to learn." | "Son oyunun her zamankinden düşüktü. Aynı alıştırmayı tekrar denemek öğrenmenin iyi bir yoludur." |
| retry | "Your last score was below your usual. A second try often goes better." | "Son puanın her zamankinin altındaydı. İkinci deneme genellikle daha iyi geçer." |
| retry | "Everyone has an off day. Try that quiz again and see how much you remember." | "Herkesin kötü bir günü olur. O alıştırmayı tekrar deneyebilirsin, ne kadar hatırladığına bakabilirsin." |
| review | "You have questions to review in your plays below." | "Aşağıdaki oyunlarında gözden geçirilecek sorular var." |
| review | "Your History has {n} plays with questions to look at again." | "Geçmişinde tekrar bakman gereken sorular olan {n} oyun var." |
| review | "Looking again at the questions to review is the quickest way to improve." | "Gözden geçirilecek sorulara tekrar bakmak gelişmenin en hızlı yoludur." |
| difficulty | "Most of your plays are {from}. Try a {to} quiz next." | "Oynadıklarının çoğu {from} seviyede. Sıradaki için {to} seviyeyi deneyebilirsin." |
| difficulty | "You do well on {from}. Ready for a {to} quiz?" | "{from} seviyede başarılısın. {to} seviyeye hazır mısın?" |
| difficulty | "{from} is going well. A {to} quiz is the next step." | "{from} seviye iyi gidiyor. Sıradaki adım {to} seviye." |
| question type | "Most of your plays are {from}. Why not try {to}?" | "Oynadıklarının çoğu {from} türünde. {to} türünü denemeye ne dersin?" |
| question type | "Variety helps learning: try {to} next." | "Çeşitlilik öğrenmeye yardım eder: sıradaki için {to} türünü deneyebilirsin." |
| question type | "You play {from} a lot. {to} practices the same words in a different way." | "{from} türünü çok oynuyorsun. {to} türü aynı kelimeleri farklı bir şekilde çalıştırır." |
| good-news trend | "Your recent plays are higher than usual. You're improving." | "Son oyunların her zamankinden yüksek. Gelişiyorsun." |
| good-news trend | "Your last few plays are stronger than your average. Keep it up!" | "Son birkaç oyunun ortalamandan daha güçlü. Böyle devam!" |
| good-news trend | "Nice progress! Your recent scores are above your usual." | "Güzel ilerleme! Son puanların her zamankinin üstünde." |

### A1 Vocabulary themes

15, in this order; stored in `TOPICS_BY_SECTION['A1|vocabulary']`:

Greetings and Feelings; Numbers and Amounts; People and Family; School and Classroom; Time and Dates; Home and Daily Routine; Food and Drink; Clothes and Colors; Town and Shopping; Free Time and
Sports; Body and Health; Nature and Animals; Travel and the World; Jobs and Technology; Learning and Ideas.

### A2 Vocabulary themes

15, in this order; stored in `TOPICS_BY_SECTION['A2|vocabulary']`; names approved by the owner:

Personality and Relationships; Daily Life and Habits; Home and Household; Food and Cooking; Shopping and Money; Clothes and Appearance; Health and Body; School and Learning; Work and Careers; Travel
and Transport; Places and Directions; Weather, Nature and Environment; Free Time and Entertainment; Media, Technology and Communication; Opinions, Ideas and Experiences.

### B1 Vocabulary themes

18, in this order; stored in `TOPICS_BY_SECTION['B1|vocabulary']`; names approved by the owner:

Personality and Feelings; Relationships and Life Events; Home and Cooking; Shopping and Money; Clothes and Appearance; Health and Body; School and Learning; Work and Business; Travel and Places;
Nature and Environment; Sport and Free Time; Arts and Entertainment; Media and Technology; Crime, Safety and Conflict; Society, Politics and Beliefs; Opinions and Communication; Describing Things;
Ideas, Facts and Change.

### B2 Vocabulary themes

24, in this order; stored in `TOPICS_BY_SECTION['B2|vocabulary']`; the owner approved 18 names (2026-12-05) and asked to split the six biggest (same day):

Travel, Tourism and Places; Personality and Character; Feelings and Reactions; Relationships and Family Life; Home, Food and Daily Life; Shopping, Money and Finance; Clothes, Appearance and Fashion; Health, Medicine and the Body; Education and Learning; Work and Careers; Business and Organizations; Environment and Nature; Sport, Leisure and Hobbies;
Arts, Media and Entertainment; Science and Research; Technology and Computers; Crime, Law and Conflict; Politics, Government and Society; Communication and Opinion; Describing Things; Quality, Degree and Importance; Change and Development; Cause, Effect and Problems; Ideas, Facts and Evidence.

### C1 Vocabulary themes

24, in this order; stored in `TOPICS_BY_SECTION['C1|vocabulary']`; names approved by the owner (2026-12-16):

Personality and Character; Feelings and Reactions; Relationships and Life Stages; Home, Food and Shopping; Health and Medicine; Education and Learning; Work and Careers; Business and Companies; Money and the Economy; Travel, Places and Transport; Nature and Environment;
Science and Research; Technology and the Internet; Arts, Literature and Design; Media and Entertainment; Sport and Free Time; Government and Politics; Society, Identity and Beliefs; Law and Crime; War and Conflict; Communication and Argument; Change, Growth and Decline; Problems, Risks and Solutions; Describing Things and Degree.

### A1 Grammar topics

21, in this order; stored in `TOPICS_BY_SECTION['A1|grammar']`:

To be (am / is / are); A / an / the; Present simple; Present continuous; Past simple of "to be" (was / were); Past simple; Going to; Imperatives; Can / can't / could / couldn't; Questions (yes/no and
wh-); There is / there are; How much / how many (countable and uncountable); Personal pronouns; Possessives (my, mine, 's); This / that / these / those; Adjectives with very / really; Comparatives and
superlatives; Adverbs of frequency; Prepositions of place; Prepositions of time (in / on / at); Like / love / hate + -ing and I'd like.
