# Changelog

What changed in Verba, in plain language. The newest change is at the top. Every commit adds one entry here: its date, a short title and two or three sentences about what was added or changed. The code in brackets is the commit's ID on GitHub, so you can open that exact version.

## 2026-12-30

### Google sign-in switched on
Players aged 18 or older can now sign in with Google on verbagame.org and keep their games on all their devices. What's new shows v2.0.

### Publication date on the Terms and Privacy pages
The Terms of Use and Privacy Notice pages are dated 30 December 2026.

### Version 2.0 notes and offline messages for accounts (`34d0182`)
What's new shows v2.0 where sign-in is offered. A signed-in player is told when the connection drops and when saving resumes. The Theme switch now fits a 320 px phone in Turkish.

### New account card and welcome back (`e213030`)
The account card shows the Google photo, three numbers and a sync sign, and deleting data now waits 30 seconds. A signed-in player is welcomed back when the game opens, and the account stays on screen without a connection.

### Google sign-in, visit counting and notices in Credits (`1467b20`)
Adds optional Google sign-in with saving across devices, shown only on localhost for now, and publishes the database rules. The website will count visits with GoatCounter once published. Credits now links the Privacy Notice, Terms of Use and GitHub.

### Sign-in groundwork, share code notice and local font (`8a4b221`)
Adds the sync data code and draft database rules for Google sign-in, which is not switched on. A privacy notice now appears where a share code is made, the Inter font is hosted with the game, and draft Terms of Use and Privacy Notice pages are in game/legal (not linked yet).

### Gentler offline messages and difficulty names in Child Mode (`37b307e`)
Losing the connection in a game now shows only a small notification, and the offline page has a new design. Child Mode shows Easy to Very Hard instead of stars, with five stars for a finished theme.

### Add Verba to the Home Screen, and no new exercise offline (`b050a49`)
On a phone, Settings can add the website to the Home Screen, with its own icon. Without internet the website asks you to connect and starts no new exercise, but a running one can be finished.

### Home screen app idea written into the roadmap (documentation only) (`2d4ee8b`)
The roadmap records the plan for adding Verba to a phone's home screen, with no new exercise while offline. Nothing is built yet.

### Private tools moved from PowerShell to Python (documentation only) (`0bad15f`)
The private tools are now Python, and the docs and rules name the new commands. The full test run takes under a minute instead of about two. Nothing in the game changed.

### Easier to use on a phone (`b66aaa6`)
Two quick taps no longer zoom the page, and word types show in Turkish when the game is in Turkish. On the word cards the word sits in the middle with a bigger speaker button beside it; a word without a recording shows no button.

### Verba moved to verbagame.org (`d107a1e`)
The game is at its own address, verbagame.org, and the old address forwards to it. On a first visit the game fetches what was saved at the old address (history, achievements, settings and progress), and a card in Settings can try again.

### Turkish meanings for A1, spoken answers, no Halloween walker (`a88ab86`)
With the game in Turkish, A1 word meanings now show in Turkish on the word cards, in the Word list, the Dictionary and Words you missed. After a Multiple Choice or Fill in the Blanks answer the correct word is said, with a new Say the answer switch in Settings. The Trick or Treat walker was removed; the Halloween colours stay.

## 2026-12-29

### Version 1.6: Child Mode (`b1180d0`)
A second, simpler face of the game for children, chosen on the first screen or in Settings. The welcome pop-up is up to date, and What's new shows v1.6.

### Version 1.5: C1 and the Academic Word List are open (`b571da0`)
The Academic Word List section is in the game with 57 rounds, and its words are in the Dictionary and in Words you missed. C1 and AWL are unlocked; most of their recordings are still waiting to be heard. What's new shows v1.5, and a new check covers the AWL questions.

### C1 vocabulary questions, still locked (`b113a81`)
All 24 C1 vocabulary themes are now in the game, with 384 quizzes and the meanings of their words. C1 stays locked, and most C1 words have no recording yet.

### Recordings for most B2 words (`74f300e`)
1,075 B2 words now have a recording of how they are said. 35 B2 words still have none. The list of recordings also gains three older words it was missing.

## 2026-12-28

### Rules for new windows and tidy notes (documentation only) (`6f32782`)
The working rules now ask for details to be saved after each finished step and for notes not to pile up. The file map points to the new place of old archive files.

## 2026-12-25

### The score stops at 0, and the design audit's open points (`87a5824`)
The score no longer drops below 0 during a quiz. The design audit file is added with the 22 findings that are still open, and the decisions for the finished ones are recorded.

### Smoother quiz screen, letter keys and clearer Matching (`571999f`)
Answering now moves smoothly on computers and phones, the keys A to D answer questions, and Matching fits small phones. Halloween cards stay black, True or False words no longer move, and 42 Matching explanations in B1 and B2 read naturally.

### Matching pill switches and a shorter setting name (`44fa13e`)
Theme, Mode, Language and History switches now look alike, and the welcome theme previews sit inside the same pill. The long setting about question time is now called Fixed question time.

### Version 1.4: new menus, pages and quiz screens (`0e510a9`)
Menus, the Dictionary, My playlist, History, achievements and the word cards have a new look, the quiz is bigger on computers, and finished topics get a tick. What's new shows v1.4, and there is one more secret achievement to find.

### Page animation, locked Academic Word List button, Main menu without a question (`c3a885b`)
Pages now change with a short leave-and-pop animation, except in quizzes. The main menu has a locked AWL button under an Academic English heading, and Credits names the list's author. The Main menu button goes home without asking first.

## 2026-12-22

### Publish B1 and B2, release v1.3
B1 and B2 Vocabulary are added and unlocked (their Grammar stays locked), with most B1 recordings; most B2 recordings are still missing. Also v1.3 in What's new, the Words you missed sticky note, the Coming soon note, the title on more screens and two-blank grammar Fill.

## 2026-12-17

### A1 and A2 themes frozen, and clearer question rules (documentation only) (`a6294cf`)
The thirty A1 and A2 vocabulary themes are marked as finished and are reopened only for a real fault. The guides also describe the hidden test questions in review packets, a better kind of hard false statement, and new rules of the private question check.

### Three fairer A2 questions and a localhost testing rule (`d82c1a8`)
Three A2 Shopping and Money questions get wrong options that can no longer be ruled out just by "a" before the blank. The guides now say that the browser pane is tested on localhost only, and describe two additions to the private question checks.

### A wrong option may be used 6 times in a theme (documentation only) (`228a38f`)
The limit for using the same wrong option inside one theme is raised from 4 to 6, so wrong options can stay inside the word lists without being forced into poor ones. The guides now say 6, and the private check tools were changed to match.

## 2026-12-16

### Small code leftovers removed (`705ccbb`)
Stray and duplicate icon entries are removed from the topics file and an outdated comment about locked levels is corrected. Nothing changes on screen.

### C1 theme names, command and grammar notes, outdated lines (`f75c8d7`)
The 24 C1 vocabulary theme names are now in the game's topic list; C1 stays locked. The guides use py for the tool commands, note that B2 has no grammar limit list, and no longer state counts and statuses that had gone out of date. A private backup script is listed in the file map.

### Past perfect allowed at B2 (documentation only) (`b96f466`)
The check script guide now says that the grammar check runs for A1 to B2 and allows past perfect at B2, since it is a B2 grammar topic. The check itself is a private tool.

### Grammar balance for B1 to C1 sentences (documentation only) (`a1c7119`)
The question method now says that sentences at B1 to C1 should use grammar naturally and without piling up one structure in a quiz. A short table of past A1 mistakes moved to the workflow guide to make room.

### C1 words sorted into themes, and C1 question settings (documentation only) (`f4986fe`)
The C1 words are now sorted into 24 themes, kept in the private word files. The question method and the check guide record the C1 settings, including sentences of about 22 words.

### A1 missing-word recordings and four better A2 wrong options (`cdf8ae3`)
The recordings of 107 A1 words that were still missing are added to the game, including the second pronunciation of "use"; students hear them once the words get a pop-up meaning. Four A2 questions get wrong options that are harder to rule out, two of them with a clearer sentence.

### Reread fixes for A1 and A2, and a new question check (`c634f02`)
A reread of all A1 and A2 vocabulary themes fixed second right answers, unclear sentences, the copied matching explanations of A2 Work and Careers, and words above the level. A1 Jobs and Technology now teaches "mail" instead of "post". The question check gained check 45, and golden outputs were rebaselined for it and for the new wording (review sheet A1 theme 6, the frozen A1 theme 13 draft check and the A1 multi-meaning report).

## 2026-12-15

### Shared helpers for the question tools (documentation only) (`32a9166`)
Two small helpers that were copied into several private question tools now live once in the shared tool file. The file map lists them, and it also names the new options of the bulk drafting tool. No game file changed.

## 2026-12-10

### Hidden achievements get their own pop-up (`4fa38a6`)
A hidden achievement now slides in as ????? with a question mark, then the icon turns into a trophy and the real name appears, in a gold card that says Secret achievement unlocked. With reduce motion the real words show at once.

### Achievements: 26 trophies, a Steam-style pop-up and a page (`24148d6`)
The game now gives 26 achievements (six hidden) for plays, scores, variety, habits, words, teacher tools and a few surprises. A card slides in on the results screen with the owner's sound, and "and n more" adds the next ones under it. The page opens from the first row of the History screen; each trophy wears the colour of the level it was earned in.

### One achievement sound allowed; practice quiz dropped (documentation only) (`f8b2795`)
Rule 2 now allows one copyright-free achievement sound next to the word recordings. The roadmap and results notes say the Words to Focus practice quiz was dropped.

### Words to Focus: the game keeps the words a student missed (`e357c89`)
In vocabulary quizzes the game now lists each word answered wrong, skipped or timed out, with the reason. A word leaves the list when the student removes it or answers it right in Multiple Choice, Fill or Matching. The list opens from the first row of the Word list, and teachers and students see different explanations.

### Teacher games show their real type (documentation and a tool fix) (`30710ad`)
A game made with the test maker now shows its own type, for example True or False, instead of Mixed. The roadmap table is up to date, and the question check script now treats level, category and theme number as one whole theme.

### Commit IDs for the test maker entries (documentation only)
The changelog entries for the teacher check pop-ups, the test codes and the test maker now name their commit IDs.

### Test maker: the ready pop-up opens over the try-out results (`7c09b46`)
After a teacher plays her own game with Try it myself first, the Your game is ready pop-up now opens right over the results page. Closing it leaves the results page with Back to my game.

### The test maker form (third stage) (`c4b2d2c`)
In Teacher mode, My playlist has a new button, Create your own game. A teacher fills in pop-ups for the name, type, difficulty, time and questions, then makes a code or tries the game herself first (a try-out is not saved in the History). An unfinished game is remembered and offered again with Continue or Remove. A question with no explanation shows no Explanation line to students.

### Codes for teacher-made tests (second stage) (`b1d7e7d`)
A teacher-made test can get a six-digit code on the share service, and typing that code or opening its link starts the test. The service saves the test as plain text and the game checks it with the same strict reader. The Google script must be deployed again for it to work on the real service.

### Teacher check pop-ups and the test player (first stage) (`bb92079`)
A teacher who opens a game list link now sees the list to check it, and a first-time player sees a two-language note before the welcome page. A teacher-made test can be parsed from a plain text format and played as a game: start pop-up, points of 100 divided by the questions, History and overall result. There is no menu path to it yet.

### Commit IDs added to the changelog (documentation only) (`f715946`)
The entries since version 1.1 now name their commit IDs, so each one opens its exact version on GitHub.

### New level buttons and release version 1.2 (`f6efec8`)
The level buttons on the home screen are now wide rows with the level colour glowing in from the left: white in light mode and charcoal in dark mode, with a springy hover. Version 1.2, Make your own playlist, is added to the What's new list with six lines in English and Turkish.

### Home top bar, History filter, loading state and a new share note (`53138ed`)
The home screen shows Verba next to the Main menu button, and Word list, Dictionary and My playlist are one rounded bar of three cells. The History has an All plays or Teacher switch when a teacher play exists. Looking up a teacher code shows a spinner, and the Create code note has new English and Turkish wording.

## 2026-12-09

### Turkish wording for the playlist texts (`7893106`)
The playlist name is now lowercase (Alıştırma listem), the teacher tab is Öğretmen listesi, the matching hint is Şimdi eşleştir. and the replace text is shorter. The English replace text is shorter too.

### Share service address set and codes opened by POST (`2891df5`)
The Google Apps Script share service is deployed and its address is in CONFIG.GAMES_SERVICE_URL. Opening a code is now a POST like creating one, because Google refused the GET with a longer code.

### Teacher mode: My playlist, teacher codes and Teacher's games (`b642fe4`)
Adds the Student/Teacher mode switch, the My playlist pop-up (add, remove, reorder, play in order, ticks, Up next), teacher codes and links, the Teacher's games tab, and a Teacher tag in the History. Matching now accepts a tap on either side first with a solid selected look and a hint line. The share service is not set up yet, so codes need CONFIG.GAMES_SERVICE_URL.

### Leftover clean-up of the private folder (documentation only) (`5901f34`)
The retired old Piper folder and two old tools backups were deleted, and a fresh tools backup was made. The file map, the audio guide and the language doc no longer name the deleted files.

### Dictionary examples, a recording per meaning, mock-up rules and teacher-mode plan (`ef41b8c`)
The Dictionary and Word list now show an example sentence for a meaning, and a meaning that is said another way can have its own sound button. New rules for making mock-ups (a starter frame, the real game styles and a checklist) are added to the docs, and the whole teacher-mode design, its mock-ups and its Turkish texts are written into the roadmap. B2 theme names are added to the topic list; B2 stays locked. The teacher-mode design moves into its own doc (`docs/ROADMAP_TEACHER_MODE.md`) to keep the roadmap small. Five golden outputs of the option check (A1 themes 3, 8, 9 and 12) are rebaselined with the owner's yes, because the wider B2 word groups changed the average closeness of those themes by 0.1 to 0.3.

## 2026-11-30

### Add a dictionary and release version 1.1 (`5cbb48b`)
A new Dictionary button opens a search panel that shows every glossary word with all its meanings, levels and sound while you type. The developer password pop-up now stays above a phone keyboard. Version 1.1 is added to What's new.

### Open A2 Vocabulary and write fresh Hard Matching clues (`389fffa`)
A2 Vocabulary is now open to players, A2 Grammar stays locked, and the welcome pop-up says that A1 and A2 Vocabulary are finished. 88 Hard and Very Hard Matching clues in A1 and A2 that copied the pop-up meaning are rewritten, and a new check (44) warns about such copies; the saved reference outputs of 14 test cases were updated for it. A Matching explanation may now be two short unrelated sentences when the four words share no scene.

## 2026-11-29

### Argue every wrong option again after a change (`2cbb53c`)
The rules now say that after any change to an option or sentence, every wrong option is argued against again. Three A1 and A2 questions where a second answer could not be ruled out are fixed.

### Review follow-up fixes, a review tool and a repetition gate (`0055365`)
More A1 and A2 questions and pop-up meanings are fixed after the outside review, and the word pop-up now finds words written with capitals, such as IT. The commit gate also fails when a changed theme repeats an overused wrong option more than before. Two saved word-meaning reports were rebaselined with the owner's yes for the new pop-up wordings.

### External review fixes for A1 and A2 questions and pop-up meanings (`e16cbf9`)
Findings from an outside review of every theme led to several hundred fixes in A1 and A2 questions and pop-up meanings, such as sentences with two right answers, unnatural English and Matching clues that repeated the pop-up. The question guides now allow the pop-up wording in Easy and Medium Matching and unrelated wrong options at Easy, ask for a clue before a weaker word, add a repetition check after option edits and make the blind review round optional. Saved golden outputs were rebaselined with the owner's yes for the changed texts, counts and rule wording, and some difficulty, repetition and wrong-option findings are still open.

### Natural writing rule and four rewritten Matching explanations (`befa941`)
A new rule asks that every written text read like something a person would say, and four forced A1 and A2 Matching explanations were rewritten. The docs also describe unattended bulk drafting and the review packet's new explanation pass.

### Check that Matching explanations use all four words (`877b450`)
A new question check (43, an error) requires a Matching explanation to use all four words of its question; six A1 and A2 explanations that did not were rewritten. Two golden outputs were rebaselined for it, with the owner's yes, and two docs now name the word lists only as the 3000 and 5000 word lists.

### Reword the word list sources in the README (documentation only) (`cbcdce7`)
Four README rows that describe the private word files now name the lists only as the 3000 and 5000 word lists. The game itself did not change.

## 2026-11-28

### A2 themes 0 and 1 (Personality and Relationships, Daily Life and Habits) (`936e23e`)
Both themes are in the game with 16 quizzes each, so all 15 A2 vocabulary themes are written; A2 stays locked. The pop-up meanings of fight, organize, character and washing now cover the new uses, and the recording index lists the new words (no recording was made or changed). The private saved report of shared words was updated for these glossary changes, with the owner's approval.

### B1 theme names and level settings (`1d15299`)
The 18 B1 vocabulary theme names are in the game; B1 stays locked and has no questions yet. The docs record the B1 sentence length, grammar and closeness numbers, and two check rules: a list note in brackets is not part of the word, and a question never asks for more close words than it has wrong options.

### B1 word file listed and IT told apart from it (documentation only) (`0a7f283`)
The file map lists the private B1 word file, with its 18 themes, and the script that builds it. The check guide says that only IT in capitals counts as the B1 word, not the pronoun it.

### External review packets for bulk runs (documentation only)
The question recipe now says that a bulk run makes review packets for another AI instead of starting a helper agent. The file list names the new packet option of the review sheet tool.

### More natural A2 wording: washing, fun and stage (`5d8703b`)
Reworded the washing lines of the A2 Home and Household theme in American English, and made the pop-up meanings of fun and stage and two stage lines of Free Time more natural. The saved A2 multiple-meanings test output was frozen again with the owner's approval because the meaning of washing changed.

### A2 themes 11 to 14: Weather, Free Time, Media, Opinions (`a0832bf`)
Added 437 A2 questions in 64 quizzes with their word meanings, and listed the recordings in the audio index; A2 stays locked and the new quizzes have not been played in a browser. The unused pop-up entry for expect was removed, the multiple-meanings test snapshot was frozen again with the owner's approval because the glossary grew, and the docs name the new tool that picks wrong options.

### A2 themes 9 and 10: Travel and Transport, Places and Directions (`eb6a761`)
Added 212 A2 questions in 32 quizzes and the word meanings for both themes; A2 stays locked and the new quizzes have not been played in a browser. The question check now allows flat when it is the tested adjective, and two saved test outputs were frozen again with the owner's approval (the readable-file header and the A2 multiple-meanings report, which grew with the glossary).

### Changelog commit ID (documentation only)
Added the commit ID of the A2 recordings entry.

### 27 A2 word recordings and a tidier audio workflow (`ce429c6`)
Added 26 missing A2 word recordings and replaced the recording of downstairs, so every A2 word in the game now has audio. New recordings are cut from a short carrier sentence for better intonation, and finished audio files now go to the private archive. Also recorded that three small secondary buttons are 40px on purpose.

### Hygiene and textbook quality rules (documentation only) (`da2c8cb`)
Added a rule to check each changed part for size, duplicates and token cost, and a textbook quality bar for English content, plus grammar clue variety. The opener and Matching rules now live in the question method, with pointers elsewhere; a few repeated command lines left AGENTS.md.

### Two question writing checks (documentation only) (`f0bd552`)
The private question check now warns about repeated sentence openers (check 41) and copied Matching explanations (check 42). Its 26 frozen expected outputs were saved again for the new warnings, and the two rules in the lessons were shortened without changing their meaning.

### Two question writing rules (documentation only) (`359f0d2`)
Added varied sentence openers per quiz, with statement-style openers for True or False, and synthesized Matching explanations. The rules are in the question lessons, method and workflow docs; no script checks them.

### Rename two repeated doc headings (documentation only) (`2348db7`)
Two heading names were used in two documents each, so a section could not be printed by name. The history list in the decisions doc is now called History decisions, and the grammar method's list is now Grammar question types. The commit ID of the previous entry was also added.

### Tidy code comments, search noise and tool notes (`eb55a1f`)
Code comments now point to the docs that hold each topic and name the current tools, an unused text was removed and one old fallback sentence in the page was updated; the questions, meanings and the way the game behaves are unchanged. A new .ignore file keeps old history out of searches, and the README and file map describe the faster tests and repaired tools.

## 2026-11-27

### Rewrite the game and design docs (documentation only)
The game screens, results, language and look, design, components and design status docs now use short sections, lists and tables, with history moved to docs/archive/. A few statements that no longer matched the game were corrected. This finishes the documentation rewrite.

### Rewrite the file map of other files (documentation only)
The table of docs, tools and private files is now grouped by topic, with short cells and the details under each table. The old text is kept in the history file, and three facts were corrected.

### Rewrite the check script, roadmap, decisions, README and file map docs
These docs now have shorter lines and smaller sections, and their dates and old wording moved to docs/archive/. A broken row in the file map and two rows with a bare pipe character were fixed. A code comment in game/data/start.js now says there are three lists; the game behaves as before.

### Rewrite the question bank doc (documentation only)
docs/QUESTION_BANK.md now has a table of written themes and short lines; the history moved to docs/archive/QUESTION_BANK_HISTORY.md. The digit rule now counts for every level and for grammar questions too, never forced.

### Rewrite the question types doc (documentation only)
docs/QUESTION_TYPES.md has shorter lines, a table for the extra question fields and a result table for typed Fill in the Blanks; dates and old wording moved to docs/archive/QUESTION_TYPES_HISTORY.md. It now says the stored shapes shown are the vocabulary ones.

### Rewrite the question workflow doc (documentation only)
docs/QUESTION_WORKFLOW.md has shorter lines and a heading for each step and checklist group; dates and finished work moved to docs/archive/QUESTION_WORKFLOW_HISTORY.md. Four checklist lines now state their level or quiz kind, to match the question method and the grammar method.

### Rewrite the grammar method for reading (documentation only)
docs/QUESTION_GRAMMAR.md now has headings, short lines and a difficulty table; its dates and old wording are in docs/archive/QUESTION_GRAMMAR_HISTORY.md. The A1-words-only line now names the exception words of ORG_A1_WORDS.md as an exception, and the file maps are updated.

### Rewrite the question method for reading (documentation only)
docs/QUESTION_METHOD.md follows the writing standard, with sub-headings under Writing the questions and a few disagreements settled. Dates and finished work moved to docs/archive/QUESTION_METHOD_HISTORY.md, and the file map rows were updated.

### New order for wrong options from A2 up (documentation only)
Wrong options now come from the tested theme first, then lower-level words, then this level's other themes; the answer and Matching words always come from the theme. Check 37 is unchanged, and B1 explanations may use more grammar words.

### Move the old content method into the question method (documentation only)
The rules of docs/QUESTION_CONTENT.md now live in docs/QUESTION_METHOD.md, grammar topics in docs/QUESTION_GRAMMAR.md and lessons in docs/QUESTION_LESSONS.md. The old doc is kept in docs/archive/, and pointers and the file map are updated. No rule changed.

### Rewrite the question guide for reading (documentation only)
docs/ADDING_QUESTIONS.md now has shorter lines and clearer sections, and its stale pointers are corrected. Its dates and measurements moved to docs/archive/ADDING_QUESTIONS_HISTORY.md, which has a new file map row.

### Rule files rewritten for reading; new asking rule (documentation only)
AGENTS.md and docs/RULES_FULL.md are split into short headed sections, and their history moved to docs/archive/AGENTS_HISTORY.md. Small, needed fixes are now made and then reported; important decisions are still asked first. Nothing in the game changed.

### File map moved out of README (documentation only)
The File map is now three documents in the docs folder, with the same text; pointers lead there and the file map check reads them. Step 5.8, the last move of the documentation split. The game itself did not change.

### Decisions and roadmap have their own documents (documentation only)
The confirmed decisions and the roadmap moved from the README into docs/DECISIONS.md and docs/ROADMAP.md, word for word. Pointers to them were updated, including two code comments; the game itself looks and plays the same.

### Move the game docs out of README into docs/GAME_*.md (documentation only)
The screen, scoring, history, results, tips, language and theme sections move word for word into three docs; only pointers change. The file map check reads the new docs. Step 5.6 of the documentation split.

### Move the question docs out of README (documentation only)
The question types, question bank, content method and review workflow sections now live in four docs/QUESTION_*.md files. Pointers are updated and the README has a new Where things are table. No file in game/ changed.

### Move the check script guide to its own doc (documentation only)
The README section Check script is now docs/CHECK_SCRIPT.md, with the same text. Pointers lead to the new file, and the file map check also reads it for stale names.

### Split the design document into three files
docs/DESIGN.md keeps the design language; Components moved to docs/DESIGN_COMPONENTS.md and Status (fixed names and approved texts) to docs/DESIGN_STATUS.md, word for word. Pointers, the file map and the private check tools follow; one code comment in game/css/dialogs.css was updated, so its version number changed, and the game behaves the same.

### Move two history documents to docs/archive (documentation only)
The 2026-11-25 audit and the finished Roadmap items now live in docs/archive, and the README points to them there. One broken pointer in the finished items was corrected. The README file map also lists the new private document check. The game itself did not change.

### Documentation facts fixed and the Reset calculation warning mentions tips
The rules, guides, README and design notes now match how the project works today, and a check now catches paths and script names that no longer exist. A grammar question from A2 up may test vocabulary words. The Reset calculation warning says the tips start again too, and the old voice program is no longer used.

### Regroup the grammar question method (documentation only)
The grammar method in docs/QUESTION_METHOD.md is now grouped into planning, writing, testing and fixing faults, with repeated rules merged. The README notes how the question tools treat grammar drafts and adds the grammar tools self-test.

## 2026-11-26

### Add grammar quiz support and the grammar question method
The game now supports A1 Grammar quizzes: a topic pop-up, Correct or Incorrect questions, no half points in Fill, 2 to 4 options and two equal Matching columns. The question method has new rules for writing and checking grammar questions. No grammar questions or pop-up texts are in the game yet.

### Two-tier check gate and rule layout (documentation only)
AGENTS.md and the full rules now separate the rules that need judgment from those a script enforces, with a reader-only checklist. A fast gate runs before a theme commit and a full gate must pass before any merge to main.

## 2026-11-25

### Lock the A1 Grammar part behind the developer password
A new CONFIG.LOCKED_PARTS list locks single parts of an open level; A1 Grammar is the first. Its category button and Next exercise into it ask for the same developer password as A2 to C1. Empty the list to open it again.

### Wording fixes in six A2 vocabulary questions (themes 2 and 3)
Six sentences from the naturalness audit were reworded: oil, chip, fork, sheet, knife and electrical. No answers, word lists or test counts changed.

### Add A2 Work and Careers (theme 8)
16 quizzes, 108 questions and 52 glossary entries (department and clerk now have two tagged meanings: store and company). Audio index refreshed; recordings for employer, engineer, officer and secretary wait for the owner.

### Add A2 School and Learning (theme 7)
16 quizzes, 111 questions and 63 new glossary entries for A2 theme 7; audio index refreshed for the published A2 words (recordings for essay, fail, predict and survey still wait for the owner). Collocation-first sentences, the ancient exception (up to 3 A1 adjectives as wrong options) and a helper review that caught all 3 planted questions.

### Add A2 Health and Body (theme 6)
A2 Vocabulary theme 6 (Health and Body) is in the game: 16 quizzes, 104 questions and 43 new glossary entries, with a refreshed audio index. The helper review caught all planted questions and its 12 real findings were fixed. QUESTION_METHOD.md now asks for a natural-collocation check in the self-audit.

### Memory hygiene in rules 16(b) and 19 (documentation only)
Rule 16(b) now says memory keeps the owner's preferences plus one rolling state note, and rule 19 adds the upkeep rules: overwrite the state note, retire finished notes in the same flush, and keep MEMORY.md at or below about 30 lines and 4 KB. Changed in AGENTS.md and docs/RULES_FULL.md.

### Add A2 Food and Cooking and Shopping and Money
Two A2 vocabulary themes are now in the game, with 16 quizzes and 104 questions each; the A2 glossary already had their words. The Very Hard Fill rows for quality and quantity keep a bank of 3 (owner accepted, 2026-11-25). Known: sync_check still fails for the five A2 words that wait for a recording choice.

### Rule 19 (clean-desk flush) and the teacher export tool (documentation and private tools only)
Added rule 19 to AGENTS.md and docs/RULES_FULL.md: before the final reply of a finished task, save lessons and state to their permanent file and end with a 3-line status block. Added the private tool .gitignore/tools/export_for_teacher.py (Markdown, print-ready HTML and PDF of a theme for teachers, in key, worksheet and audit modes) with a self-test, and its README file map rows. The game itself is unchanged.

### Question method lesson 15 (sentence variety); variety pass on A2 Home and Household and Clothes and Appearance
docs/QUESTION_METHOD.md has lesson 15: mix sentence moods inside a quiz, use the colon shortcut at most once or twice per quiz, and keep at least half of the Easy True or False items about everyday situations. Under rule 17, 44 sentences of the two A2 themes were reworded (questions, polite commands, I, we and you subjects, because and so instead of colons); the answers, wrong options, bank words and word meanings did not change, and both themes still pass the draft check. The three golden baselines refreshed in the previous entry still pass, so they were not refreshed again. The sync check still fails for the five A2 words that wait for the owner's recording choice.

### A2 Home and Household and Clothes and Appearance added; working rules 17 and 18; question method lesson 14
Two new A2 vocabulary themes are in the game: Home and Household (theme 2) and Clothes and Appearance (theme 5), 16 quizzes each, 104 questions each, with 67 new glossary words (the A2 glossary now has 134; comfortable has two meanings tagged by theme) and the audio index rebuilt. New working rules in AGENTS.md and docs/RULES_FULL.md: rule 17 (the assistant fixes small things quietly and reports them, and always asks before big changes) and rule 18 (circuit breaker: stop when something drags, loops or repeats an error). docs/QUESTION_METHOD.md has lesson 14 (check each question type the moment it is written). Three golden test baselines were refreshed on purpose after review: the frozen old Food and Cooking draft now correctly reports the oven and stove pair, and the multi-meaning report lists the new themes. The sync check still fails for five A2 words that wait for the owner's recording choice (beef, jam, oil, owner, sale).

### Finished Roadmap items moved out of the README (documentation only)
The README Roadmap now keeps only open items, ideas and the item that other documents cite; the 14 finished items and the finished design draft are in docs/ROADMAP_DONE.md word for word, with a one-line pointer left in the README for each, so every Roadmap item number still works. This makes the README about 5,000 tokens shorter. The game itself did not change.

### Two more private tools moved to Python and one shared helper file (documentation only)
The section reader and the version-number script now run in Python with output byte for byte the same as the old PowerShell versions, and the section reader can also find which sections use a word. Nine private tools now share one small helper file instead of each keeping its own copy. The documents name the new commands. The game itself did not change.

### A changelog tool, a doc-path check and wider read protection (documentation only)
A private tool now adds a changelog entry in the right place without anyone reading the long file, and the sync check now fails when AGENTS.md or a docs file names a path that does not exist. The project settings also keep finished drafts, old drafts, voice model files and compiled Python files out of the context (a missing comma in that file was fixed so the rules load). The game itself did not change.

### Two stale tool notes removed (documentation only)
The README no longer mentions the unused `CHECK_BRIEF_ENGINE=ps` switch of the short check view, because the script it pointed to is archived. The game itself did not change.

### Working rules: root cause first, "Spotted while working", true paths (documentation only)
Rule 10 now says that a failure is traced to its root cause and answered with a guard for the whole class of error, and that a short "Spotted while working" note is given at handoff. The docs now name the real place of the frozen PowerShell originals, point to the short check view `check_brief.py` (the old `check_brief.ps1` name was stale), and tell sessions to read a README section with `offset`/`limit` instead of the whole file. The audit that led to this is saved as `docs/AUDIT_2026-11-25.md`. The game itself did not change.

### One more lesson in the question method (documentation only)
The question method now records how a theme with too few words of one type was fixed (a pool check at plan time, a few allowed A1 fillers, a repair search and a reader's check of every changed sentence). The project settings keep the same read-protection rules; only the order of two lines changed. The game itself did not change.

### The play-through test is up to date again (documentation only)
The private test that plays the whole game in the browser had three stale parts: the old "not ready yet" question for A2 to C1, the removed Word list question type buttons, and the first-visit welcome pop-up. It now checks the locked-level pop-up (wrong and right password, Go back, the Turkish texts, and the end-of-category choice that leads into a locked level) and passes: 1163 checks, 0 failed. The README records the new number. The game itself did not change.

## 2026-11-24

### New working rules and a regression suite (documentation only)
Two new project rules are written down: work as a software engineer and an English teacher at once, and four habits (keep every folder tidy, save every lesson in the right permanent file, keep data and audio wiring in step by a script, change things in small safe steps and run the whole test suite). The README, the question method and the question recipe now describe the new private question tools (one-command draft check, pool check, risk table, sync check, one-command test run) and their lessons. The game itself did not change.

### A2 themes 3 and 4 taken out of the game for now
The question files of A2 Food and Cooking (theme 3) and A2 Shopping and Money (theme 4) were moved out of the game into the private folder `.gitignore/drafts/a2_themes_taken_out_2026-11-24/`, so they are kept but not shipped. Those two themes show placeholder text again like the other A2 themes. The A2 word meanings (`data/glossary/a2.js`) stayed in place.

### Speech after a narration sentence goes on its own line
A question like "Ken sees Anna at school in the morning. He says "___, Anna! How are you?"" now shows the narration on one line and the speech on the next, like our dialogues. A name before "says," is bold ("Ben says,"); "He" and "She" are not. It is done when the question is shown, so no question text changed. Speech that comes first, or a single speaker with no narration, stays on one line.

### The phone keyboard no longer covers the blank
In Fill in the Blanks (typed), the on-screen keyboard on a phone used to hide the sentence. Now, when the keyboard opens, the page makes room at the bottom and scrolls the sentence up so it stays visible above the keyboard. It was checked with a simulated keyboard in the browser pane; a real phone still needs a test.

### A fuller licence, in English and Turkish
The LICENSE file now names Verba, says what it covers (code, questions, word lists, texts, design), allows playing on the official website for study or in a classroom, tells people to open a GitHub issue to ask for any other permission, keeps the voice recordings under their own licences, and says the game is provided "as is". The same text is written in Turkish below the English, and both say that the English version prevails if the two ever differ. The game itself did not change.

### A "What's new?" button with the version list
A new button next to Credits opens a pop-up with the game's versions, newest first, each with its number, date, tagline and a list in very plain words. Today's version is called v1.0 and lists everything the game offers. It is in English and Turkish and follows the language setting, and older versions will fold into short rows. The README has the plan and the rule that a new version is added only when the owner says "release". The Turkish and the defaults (sparkle icon, folded rows, date style) are for the owner's review.

### A2, B1, B2 and C1 are locked behind a developer password
The four level buttons, their Word list tabs and "Next exercise" into them now show a lock tag and open a "Not ready yet" pop-up: players can go back, and a developer can type the password to open the levels until the tab is closed. It replaces the old "Not finished yet / Go there" question for these levels. This keeps casual players out but is not real security, because the game is plain files that anyone can read; the README says so. The Turkish texts are for the owner's review.

### A welcome pop-up for the first visit
When someone opens the game for the first time (and when a player of an earlier version opens it once), a five-page welcome pop-up appears: a greeting with the language choice, the theme (three preview tiles), SmartBoard mode with a small working demo, a short tour of what the game offers, and a last page that says only A1 Vocabulary is finished and that the History is kept in this browser. The language, theme and SmartBoard choices are saved at once, like in Settings. The pop-up has no Skip button and cannot be closed from outside; the only way out is "Let's go" on the last page, and it remembers which page a player reached. The buttons use new firm colours so they can be seen without hovering. The Turkish texts are for the owner's review.

### "Separate words by question type" removed from the Word list
The button at the end of the Word list and the four question type buttons it showed are gone, with their texts and styles. The list shows all of a topic's words under the difficulty tabs, as before. The "Words in this game" pop-up before a quiz is unchanged.

### Question docs updated for the Python tools and grammar topics
The question method now has a table of the tools with their Python commands, and a short list of steps for writing a grammar topic (a variety plan before the sentences, a hand-made table of wrong options, and how to treat repeated forms). The recipe for adding questions uses the Python commands too, and one wrong step number was fixed. The game itself did not change.

### Grammar rules for A2 and higher
Grammar questions at A2 and above may now test forms of easier words (for example *went* and *gone*), so the level rule that only applies to vocabulary quizzes (checks 36 and 37) no longer applies to them. A new warning, check 40, asks for at least one word of the level in a grammar sentence so the vocabulary still gets practice. The new rules are written in the question method, the README and the A2 word list; the whole bank gives the same report as before, and the self-tests passed. The game itself did not change.

### More question tools moved to Python
Four more private tools now run in Python: the blueprint check (with its 31 self-tests), the multi-meaning report, the repetition overview and the repetition proposal tool. On the real themes and on made-up broken files they give the same results as the PowerShell originals, which stay untouched; only the order of some lists differs. The tools that change files were not moved. The game itself did not change.

### Question check tools moved to Python
The private question check, its 77 self-tests, the option closeness check and the repetition report now run in Python (`check_questions.py`, `test_check_questions.py`, `option_check.py`, `repetition_report.py`): the whole bank is checked in about a second instead of about a minute. The old PowerShell versions are kept untouched as the reference; on the whole bank, the real drafts and made-up broken drafts the reports are the same, apart from the order of some lists and one line the old script wrongly left out. README, the question docs and AGENTS.md show the new commands. The game itself did not change.

### Second A2 theme: Shopping and Money
Level A2 has a second real theme. Shopping and Money has 16 quizzes (Multiple Choice, Fill in the Blanks, True or False and Matching, four difficulties each) with 104 questions and 31 new word meanings; the five words it shares with Food and Cooking (*cash, grocery, sale, service, tip*) keep their Food meanings. It is the first theme made with the new blueprint step, and `docs/QUESTION_METHOD.md` has two new rules: a word is tested only in the word types that the level's list gives it, and the same word never uses the same sentence frame in Multiple Choice and Fill in the Blanks. One new word (*owner*) has no recording yet and shows "No audio yet".

## 2026-11-23

### First A2 theme: Food and Cooking
Level A2 now has its first real theme. Food and Cooking has 16 quizzes (Multiple Choice, Fill in the Blanks, True or False and Matching, four difficulties each) with 104 questions and 36 word meanings; the other 14 A2 themes show their names and say "Not finished". It was written with a new question method for A2 and higher, described in `docs/QUESTION_METHOD.md`: A2 words come first, lower-level words may be used around them, and most wrong options come from the theme. Four of the 36 words (*beef, jam, oil, sale*) have no recording yet and show "No audio yet".

### README tidied
Nothing in the game changed. The README's file map now lists the word lists of levels A2 to C1, and the new idea for a welcome pop-up on the first visit (Roadmap item 28) is in its proper place at the end of the Roadmap list.

### A2 word recordings added
668 recordings of A2 vocabulary words were added to the game's audio folder (for example *argue*, *behave*, *kitchen* and *weather*). No A2 word is in the game yet, so nobody will hear them until the A2 words arrive; the pronunciation button of those words will then work at once. 27 words that still need a better take are not in yet.

### Audio work folder tidied
Nothing in the game changed. The private folder for making the word recordings now has a clear layout: the old-Piper tools, the recordings, one shared copy of the voice, the new Piper with its scripts, and the programs and docs that are not ours in one place. About 165 MB of unused downloads and duplicates were deleted, and the README map, the rules and the guide point to the new places; the settings that keep large files from being read were updated too.

### The voice credit now says only what we know
The "About voice" pop-up (Credits), the licence file in the audio folder and the README no longer say that the voice is "CC BY-SA 4.0" or that Cori Samuel is its speaker. They now say what is documented: the voice was fine-tuned from the Hi-Fi TTS voice of reader 92 (Cori Samuel, CC BY 4.0), the voice's model card points to a repository that lists no Amy voice, and the licence of Amy's own recordings is not documented, so the audio is shared under CC BY-SA 4.0 as a precaution. The Turkish text is new and still to be reviewed.

### Every A1 word can be heard
All 653 words of level A1 now have a recording: before, only the words of the first five themes could be played, and now the speaker button after a word in the Word list and in the "Words in this game" pop-up plays for every theme. The "About voice" pop-up (Credits) has more links: the voice's model card on Hugging Face, a copy of that model card that is hosted with the game, and both versions of Piper, the program that made the recordings. The licence of the voice is not fully settled yet; the credit says what we know.

### Learning and Ideas written (theme 14)
The last A1 vocabulary theme now has real questions: 16 quizzes (Multiple Choice, Fill in the Blanks, True or False and Matching at all four difficulties), 107 questions in all, and 51 new meanings in the "Words in this game" pop-up. The words *form*, *match* and *right* now show the meaning of the theme that is being played, and the adverb meanings of *right* and *left* are shorter ("to the hand that most people write with") and no longer use the word "toward".

### Play-through test brought up to date
Nothing in the game changed. The private play-through test had drifted (1100 passed, 15 failed) because it still expected the old Settings pop-up, the old Word list level step, buttons that vanish on some screens, the visible test box and two unwritten themes. Its stale sections were rewritten for the screens as they are now, and it passes again: 1175 passed, 0 failed. The README's expected result says so.

### Private tools grouped
Nothing in the game changed. In the private tools folder, the question-writing helpers (draft makers, review and blind sheets, the repetition and option tools, the batch helpers) now live in `tools/questions/`, and the small script library used by the file-map check in `tools/lib/`; the daily tools (question check, file map check, versions, test servers, play-through test) stay at the top. AGENTS.md, the rules, the README file map and the guides name the new places.

### Audio tools in one private folder
The game itself plays and looks the same. The private audio work (the tools that make and publish the word recordings, the Piper voice program and the workspace with the recordings being listened to) now lives together in `.gitignore/audio/`. The read-deny rules for the audio files and Piper follow it, AGENTS.md and the rules now list the new drawer, and the one comment in `word-audio.js` that named the old tool path was updated (so that file's version number changed).

### Design and question-writing guides moved to docs/
Nothing in the game changed. `DESIGN.md` and `ADDING_QUESTIONS.md` moved from the main folder into `docs/`, next to `RULES_FULL.md`; only `AGENTS.md`, `README.md` and `CHANGELOG.md` stay at the top. Every link and mention in README, AGENTS.md, the rules and the private tools now names the new place.

### Tidier private folders (steps 1 to 4 of the folder revision)
Nothing in the game changed. The private working folder `.gitignore/` was sorted: the one-off scripts that split the game into folders and the old handoff note are now in `archive/`, the plans are split into `plans/audio/` and `plans/questions/`, and the 199 loose draft files are sorted into `drafts/themes/`, `proposals/`, `mockups/` and `old/`. Every tool, the README file map, AGENTS.md and ADDING_QUESTIONS.md now name the new places. Claude is also told not to read the audio files and the Piper program (new read-deny rules in `.claude/settings.json`; the joined `_ALL.json` rule now covers the new `themes/` folder). Still to come: moving DESIGN.md and ADDING_QUESTIONS.md into `docs/`, then grouping the tools.

## 2026-11-22

### Pronunciation buttons
Every word in the Word list and in the "Words in this game" pop-up before a game now has a small round speaker button after it. It plays the recording of the word, takes the colour of your level, and keeps its filled colour for exactly as long as the sound lasts; a second tap stops it. It plays even when the sound switch in Settings is off. A word that has no recording yet shows the button muted, with "No audio yet" ("Henüz ses yok") next to it. The recordings of A1 themes 0 to 4 were added. The folder of the recordings is set in one place (`AUDIO_FOLDER` in the settings file), so it can be moved later without touching the code.

### Word recordings and "About voice" in Credits
The game folder now holds short recordings of the words of A1 themes 0 to 4 (222 files made with the free "Amy" voice); the pronunciation buttons (next entry) play them. The Credits window has a new button, "About voice" (in Turkish "Ses hakkında"), that names the voice, the dataset it comes from, their licences and the changes made to the audio, as the licences ask. The folder rule in AGENTS.md now allows these audio files.

### Dialogues: one speaker per line
When two people talk in a question, each person now speaks on a line of their own and the name is bold ("Anna:" or the name before "says"), in Multiple Choice, Fill in the Blanks and True or False, and again on the Results screen and in History. The 28 dialogue questions of the first three A1 themes were changed this way (the words did not change). The question check now gives an error when a new dialogue is written on one line, so later questions will follow the same rule.

### Closer wrong answers in Greetings and Feelings
Six questions in the first A1 theme had wrong options that were too far from the answer, too close to it, or two words that mean almost the same thing together. They now have wrong options that make you think a little, and none of them can also be right.

### Better wrong answers in the A1 vocabulary quizzes
In many Multiple Choice and Fill in the Blank questions, the wrong options were from a different topic and were too easy to cross out. They are now closer to the answer, more at Hard and Very Hard, and none of them can also be a right answer. Wrong options and names that came back too often in one theme were swapped, so the quizzes feel less repeated. No question text, answer or explanation was rewritten.

### Bigger names in the menu tree
On the Word list, Settings and History, "Main menu" and the page name in the menu tree are now the larger main line instead of the small gray caption, in the same style as the game menus' tree.

### The menu tree works the same on every page
The Word list, Settings and History now have the same menu tree as the game menus: "Main menu" (click it to go there) and then the page you are on, marked "You are here". It replaces the different trees of the commit before, so nobody has to learn a new layout for each page.

### The top bar keeps its buttons
The Main menu button (the house) is now the first button of the top bar, in the upper left corner of every screen that has the top bar; the Halloween ghost sits next to it. No button disappears on its own page any more: the button of the page you are on looks pressed and does nothing, and the menu tree is shown dimmed on the History screens. The Settings page and the Word list have a short bar with only Main menu and their own button; on phones the Word list button then stays on the first row.

## 2026-11-21

### Three new themes, and word meanings that follow the quiz
Nature and Animals, Travel and the World, and Jobs and Technology now have all their quizzes (48 new quizzes, 318 new questions, and 122 new words in the word pop-up). When a word means different things in different themes (for example chicken as food or as an animal, or mouse as an animal or a computer mouse), the "Words in this game" pop-up now shows the meaning of that quiz first, marked with a star, with a short note at the bottom in English or Turkish; the Word list shows every meaning. The old underline on the word type is gone.

### The /game/ redirect page is removed
The tiny page `game/game/index.html`, which sent the old `/game/` web address to the main address, is deleted again at the owner's request. The game's only address is `https://ahmetkaans.github.io/Verba/`.

### Buttons lift and ripple on a computer
With a mouse, buttons (menu cards, quiz answers, matching items, pop-up and main buttons, the round top-bar buttons, the Word list pill, History rows) now rise a little with a deeper shadow when the pointer is over them, sink when pressed, and show a soft level-coloured ripple from the click point. Answered or disabled buttons stay still. Phones and tablets are unchanged, and "reduce motion" turns it all off. New file `game/js/ui-effects.js`.

### The old /game/ web address sends visitors to the game
The game is published at `https://ahmetkaans.github.io/Verba/`. The older address with `/game/` at the end stopped working (it showed "not found") after the site started publishing the game folder directly. A tiny page (`game/game/index.html`) now sends anyone who opens the old address, for example from a bookmark, to the main address.

### The touch scroll bar is a plain 10 px bar
The stripes did not show on the owner's phone, so the scroll bar on touch screens is now a plain rounded bar in the level color, 10 px wide: between the 16 px striped bar and the thin standard bar. It stays visible so a new player can see that a page or a pop-up goes on. iPhones still show their own thin bar.

### Settings is a page of its own, with the stripes in the scroll bar
The Settings pop-up, which was long and boxed on a phone, is now a page of its own with three cards under small headings: Language, Look (theme and Trick or Treat) and Play (sound, same duration and SmartBoard mode). Back returns to the screen you came from, the browser's Back and Forward buttons work on it, and every setting is remembered as before. The Trick or Treat figure starts a few seconds after you leave the Settings page. On Android phones the scroll bar now has still diagonal stripes in the level color, wide and always visible (iPhones keep their own thin bar). The new headings are Language / Dil, Look / Görünüm and Play / Oyun.

### Smaller pop-ups and a visible scroll bar on phones
On phones the pop-ups (Settings, Credits, the questions and the menu tree) have about 10% smaller text and tighter spacing, so they match the smaller menus; the buttons keep their size. On touch screens the scroll bar is now wider, darker and always visible, so a new player can see that a page or a pop-up goes on. This works on Android browsers such as Chrome and Brave; iPhone browsers always hide the bar and ignore it. Computers are not changed.

### On a phone the game starts a bit smaller
The menus looked a little zoomed in on a real phone, so the page now starts at 90% on phones, which gives the layout more room. Computers are not changed, and players can still pinch-zoom. It is one number in the page header (`initial-scale`), so it can be changed to 95% or 85% in one place.

### The browser's Back and Forward buttons work
Every screen, pop-up and the menu tree is now a step in the browser's history, so Back goes to the previous screen instead of leaving the game, and Forward goes on again. Back closes an open pop-up first; during a quiz it asks "Quit quiz?" and Cancel keeps the timer going; the Time out and Game over pop-ups stay until the player chooses. The History's list and plays and the Word list's topics and word list are steps too. The web address does not change, and a reload still returns to the main menu. Back on the main menu leaves the game, as on any website.

## 2026-11-19

### A workflow to publish the game on GitHub Pages
A small GitHub Actions file (`.github/workflows/pages.yml`) publishes the `game/` folder as a website after every push, at `https://ahmetkaans.github.io/Verba/`. It uses only GitHub's own actions and needs no build or secret. Nothing goes online until the owner switches Pages on once in the repository settings (Source: GitHub Actions).

### The Credits have a tagline for each person
The Credits pop-up now lists Ahmet Kaan Sarılarlı ("The creator of Verba"), Claude ("Coding and design") and Enes Miraç Ateş ("A friend of mine who shared many ideas for the game"), each name with its tagline underneath, in English and Turkish. The names are not translated.

### The Word list button moved to the top bar
The Word list is now a long pill with the book icon and its name in the top bar, next to the round buttons. On computers it sits left of them, and on phones it is alone on a second row under them. It shows on every screen with the top bar except the quiz and the Word list itself, and the old card at the bottom of the main menu is gone.

### The test buttons are hidden, not deleted
The small "TEST ONLY" box is no longer shown. Its code stays in the game on purpose, because the owner will open it from a hidden place later and wants to use it after publishing. The README says so, so nobody deletes it before publishing. The README also now uses the new repository name, Verba.

### The Word list uses level tabs instead of a level step
The Word list no longer starts with the same level cards as the main menu. It opens on the topics of A1, and five tabs on the right edge of the notebook page (A1 to C1) switch the level. The chosen tab is solid in its level color, and levels without questions yet are softly grayed and show "There are no words here yet." with the "Not finished" tag. A tab does not ask "Go back / Go there", because it only changes what you look at. The word list and everything after the topic step stay as they were.

### The level now shows as a colored stripe, and difficulty has dots
Each level card and each History row has a colored stripe on its left edge, in the color of its level, so the level is easy to see at a glance. The History rows needed one small code change to know their level. The category, topic and question type cards are plain, because a marker should only ever mean the level, and the difficulty cards show one to four small dots from Easy to Very Hard. Only the look changed, no texts or rules.

### Fill in the Blanks and Matching got their own pass
After Check, the typed blank shows a check, a cross or a dot at its right end (right, wrong, partly right), also in SmartBoard mode. In Matching, a right pair has a solid border and a green number badge, and a wrong pair has a dashed border and a red badge, so color is never the only sign. The word bank is quieter, and a disabled main button such as Check before an answer is now a flat gray instead of a faded green. Only the look changed, no texts, questions or rules.

### History and the Word list match the new look
On the History screen the overall result number is bigger and bolder, its card has a thin colored line on top like the results page, and each play's score is bolder. In a play's row and in the results summary, the "Correct" pill is lightly green and the "Incorrect" pill lightly red, with the words kept. On a play's detail page the cross was removed because each card already has its "Incorrect" or "Correct" tag. In the Word list each word is bolder. Only the look changed, no texts or behavior.

### Pop-ups, Settings and the menu tree got the Warm paper look
The Settings pop-up is now one clean list with thin lines instead of six boxes, pop-ups have rounder corners and bolder titles, and the menu tree title matches. On screens where no level is chosen, the heavy blue-gray accent was replaced by a warm dark brown in light mode and a warm cream in dark mode, so selected buttons and switches fit the paper colors. Only the look changed, no texts or behavior.

### A new "Warm paper" look for the menus, the quiz and the results
The game now has a calm cream look in light mode and a graphite look in dark mode, with softer shadows, rounder cards and a bolder title type (weight 600). The level, category, topic, type and difficulty screens show the level color as a short bar (longer for harder difficulties), Multiple Choice options have the letters A to D, and right and wrong answers carry a check or a cross so color is never the only cue. The results page has a bigger score and a mark on each question card. Only the look changed, no texts, questions or rules. The C1 gold was darkened a little so its text stays easy to read.

### The weak wrong options of themes 6, 7, 8 and 10 were replaced
In the Hard and Very Hard multiple-choice and fill-in quizzes of Food and Drink, Clothes and Colors, Town and Shopping, and Body and Health, 75 questions had wrong options that were easy to rule out (desk, door, key). They now use words from the same theme or other clearly wrong words, and every change was checked so that no wrong option can also be right. About 25 questions stayed as they were because every close word could also be correct. One explanation in Town and Shopping was rewritten, and "play ball" became "play football".

### The game is now called Verba
The owner chose the name Verba (always written with a capital V, no tagline). It replaces "My Game Project" in the browser tab and the title on the level screen, and in DESIGN.md (the list of names the owner has fixed) and the README. The name is not translated, so the Turkish texts did not change.

### Every written theme was read again, and the weak wrong options of one theme were replaced
A helper read all 11 written themes once, and about 50 small fixes were made in nine of them: wrong or too narrow meanings, unclear explanations, a few sentences that had a second possible answer, and some grammar above beginner level. In Free Time and Sports, the weak wrong options (like shoe and door) in the Hard and Very Hard quizzes now use words from the same theme. The notes also gained a helper-review step for new themes, new warning checks and some wording rules; nothing in how the game works changed.

### The notes for writing questions now point to the new questions guide
The two places in the README where a helper reads how to write questions now say to start with ADDING_QUESTIONS.md, so an old, longer reading list cannot be followed by mistake. Only notes changed; nothing in the game changed.

### The working rules are shorter, so a helper uses less of its memory
The helper's working rules are now a short index in AGENTS.md, and the full text of all 13 rules moved, unchanged, to docs/RULES_FULL.md. A new ADDING_QUESTIONS.md lists the few parts of the notes needed to write questions, and the notes explain why each of these changes was made. Nothing in the game changed: the question check gives the same report as before and the play-through test passes as before.

### Every file link of the game now has a version number
After an update, a browser could keep an old copy of one game file and use a new copy of another, and that can cause odd bugs. Each file link in the page now carries a short number that changes only when that file changes, so visitors always get matching files. Nothing looks different when you play.

### The notes hold a website checklist and a new rule for questions
The README now has a checklist of what to do before the game goes online (removing the test buttons, choosing the final web address, the font, a description and an icon for shared links, and more). It also holds the notes on signing in with Google, results for teachers, a scoreboard and a History kept on a server, all still ideas. A new rule for writing questions says that no sentence, option or meaning may be read as rude or sexual, and every sentence is read twice for it.

## 2026-11-17

### A Word list button shows every word the game tests (`8226218`)
The main menu has a new button, Word list (Kelime Listesi in Turkish). Pick a level and a topic, and the list opens at once with every word of that topic, in four tabs: Easy, Medium, Hard and Very Hard. Each word shows its type in italics, a dot and its meaning (the meanings stay in English). A button at the end of the list, "Separate words by question type", shows four type buttons above the tabs, so you can see only the words of Multiple Choice, Fill in the Blanks, True or False or Matching. The page looks like a spiral-bound notebook, with a ribbon that shows your level, so it never looks like the main menu.

### The notes hold new ideas for later (`8226218`)
The README now lists ideas that are not built yet: a "words I don't know" list, sharing a game or a list of games with a code or a link, a teacher mode with a test maker, results that go to the teacher, and a History kept on a server. Each one has its open questions, so we decide them before building.

## 2026-11-16

### Three more themes to play: Town and Shopping, Free Time and Sports, and Body and Health (`8226218`)
A1 Vocabulary has three new themes with all their quizzes (16 quizzes each, four question types at four difficulties).

## 2026-11-15

### Three more themes to play: Home and Daily Routine, Food and Drink, and Clothes and Colors (`8226218`)
A1 Vocabulary has three new themes with all their quizzes (16 quizzes each, four question types at four difficulties). A1 Vocabulary now has eleven themes to play.

## 2026-11-13

### A new theme to play: Time and Dates (`d0b7130`)
A1 Vocabulary has a new theme with all its quizzes: Time and Dates (the parts of the day, the days of the week, the seasons, the months and the words about time). It has 16 quizzes (four question types at four difficulties) and 108 questions, and the "Words in this game" pop-up now tells the meaning of 52 more words. The months and days use one-step clues, and the holiday names (Halloween, April Fools' Day, New Year's Day) appear only where they help. The word "weekend" is explained without naming a country or its days.

### A typed "o'clock" works without the apostrophe (`d0b7130`)
In Fill in the Blanks, "oclock" and "o’clock" now count as fully correct for "o'clock". Only this word has the rule, so "dont" is still not "don't".

### A quiz you leave by closing the tab or the browser is saved as Quit (`d0b7130`)
If you close the tab or the browser in the middle of a quiz, the game now notices the next time you open it and saves that game in History as Quit. Reloading the page does the same. Each game is remembered on its own, so two open tabs never mix up their games, and a game is never saved twice. The History panel says this in one sentence, in English and in Turkish.

### The notes know the holiday names (`d0b7130`)
The private question checker now allows Halloween, Valentine's Day and April Fools' Day as known words, like the language names (never forced, no religious holidays). The notes explain it.

## 2026-11-12

### See the questions you got right, with one button (`456cd33`)
On the results page and on each game in History, a button now switches between "Show all questions" and "Show only my mistakes". At first you see only the questions you missed, in the order you played them. Tap the button and the ones you got right appear between them. The button remembers your choice on both pages, even after you close the game. A game with no right answers shows the line "No right answers yet." Games with everything right can now be opened in History too.

### History keeps the questions you got right (`456cd33`)
Every finished game now saves its right answers as well as its mistakes, so History can show the whole game later. Games saved before today only have their mistakes, and the page says so.

### Tidier notes (`456cd33`)
The README is a little shorter. Its finished plans were trimmed and some out-of-date lines were fixed. It also has a short warning on how to edit files safely.

### Every play asks its questions in a new random order (`65bae8d`)
Each time you start a quiz, the questions come in a new order, so the answers can never follow a pattern like one, two, three, and Retry gives the same quiz in a different order. The true and false answers are mixed too, with never three of the same answer in a row, and the pairs in Matching are shuffled. The "Words in this game" list before a quiz is now in alphabetical order, so it no longer shows the order of the questions.

### The review tip no longer has a "See the list" link (`65bae8d`)
The History tip that says looking again at the questions to review is the quickest way to improve is now only a sentence. Its link used to scroll down the same page, which did not help. The notes also hold the plan for showing the questions you got right, with a button on the results and History pages, and the ideas of word lists and a "not reviewed yet" switch.

### Two more themes to play: People and Family, and School and Classroom (`5d1e19a`)
A1 Vocabulary has two new themes with all their quizzes: People and Family, and School and Classroom. Each has 16 quizzes (four question types at four difficulties) and 104 questions, and the "Words in this game" pop-up now tells the meaning of 95 more words. The typed question for "dialogue" also accepts "dialog", with the "Also correct" note.

### The Numbers and Amounts questions come in a mixed order (`5d1e19a`)
The answers of the Numbers and Amounts quizzes used to come in counting order (one, two, three ...), so a student could guess the next one without reading. The questions are the same, only their order changed, and the pairs in Matching are mixed too. The notes now say to write questions in a mixed order.

## 2026-11-11

### Fill in the Blanks can accept a second spelling, like "blond" and "blonde" (`939aee1`)
A typed Fill in the Blanks question can now list another spelling that counts as fully correct. If a student types "blonde" for "blond", they get full points, and the feedback says "Also correct: "blond"." (in Turkish: "Şu da doğru: "blond"."), without repeating the answer on another line. A small typo of either spelling still gets the "Almost!" half points, and questions without a second spelling work exactly as before. No question uses it yet. The notes also gained a short how-to for adding this kind of optional part to a question, a self-audit step for writing questions, and fixes to the file counts in the docs.

## 2026-11-08

### The Roadmap now holds the achievements idea (notes only) (`74c6d18`)
The README's Roadmap has a new item for the achievements you described: a menu with earned and not-yet-earned achievements, and a pop-up on the results screen when one is earned. It records every decision so far (one-time events, separate from the reset buttons, a link on the History screen, old plays earn them silently) and the order of work, and says to ask before building anything. The game itself is the same.

### No more "try harder quizzes" after a single play (`74c6d18`)
The comment under the overall result (for example "Very good. Try the harder quizzes.") now appears only from the third play on. With one or two plays the number, the difficulty pills and the line "Play a few more quizzes for a fairer picture" still show, but no advice, because one play can't say whether a student is ready for harder quizzes. It works the same in "All plays" and "Recent plays".

### The tips now show on screen: a "Tips for you" card and a tip on the results screen (`d3cf43c`)
The History screen has a new card, "Tips for you", under the overall result, with at most two tips. Each has a round icon (green for praise, blue for a suggestion, gray for the review pointer, never red) and one sentence in English or Turkish. The review tip has a link that moves to the list, and the retry tip has a button that starts the same quiz again. The results screen shows one tip about the play you just finished: a new best, or a retry sentence. After "Reset calculation" the review tip now stays, because your History still has plays to review. A retry tip for a quiz that no longer exists is never shown. Six new small icons were added.

### More test buttons, to try out the tips (temporary) (`d3cf43c`)
The "TEST ONLY" box has a new "More" button. It opens a scenario list (one for each tip and one with everything at once) that builds a clean set of plays so that tip applies, a way to add one play with the difficulty, question type and score you choose, a way to make the newest play a few days old, and a text panel that shows the saved numbers, which tips apply and the exact sentence of each in English or Turkish. A scenario saves your real History first, and "Remove all test data" puts it back. The game also gained a small helper, `currentTips()`, that the card will use. Like the other test buttons, all of this is deleted before the game is published.

### The sentences of the tips are in the game (nothing new on screen yet) (`d3cf43c`)
All the tip sentences you reviewed are now in the game in English and Turkish, three versions for each kind of tip. The game picks the version from the number of plays, so the tip changes after each new play and stays the same when you open the History again. A new test checks that every tip has all its versions in both languages, that both languages use the same blanks, and that no sentence is ever left with a hole. The card that shows them comes next.

### The rules for the tips are in (nothing new on screen yet) (`ebfffcf`)
The game now knows which tips would fit a student, using the numbers you approved: a new personal best, welcome back after 3 days, trying the same quiz again after a weak play, reviewing mistakes, moving up a difficulty, trying another question type, and a good-news trend that never says "worse". It picks at most two, the most useful first, and the same plays always give the same tips. There are no sentences and no card yet: the texts (for your review in English and Turkish) and the card on the History screen come next. The notes have a new "Tips" section with all of this.

### The saved totals now keep the numbers the tips will need (nothing new on screen) (`ebfffcf`)
The overall result's saved totals moved to a second version. They now also remember the best score of each difficulty, how many plays were of each question type, and the most recent finished play (where it was played, its score, and whether it was a new best). The game builds them again from your History the first time, oldest to newest. "Clear history" leaves these numbers alone, and "Reset calculation" empties them. Nothing changes on screen; the tips that use these numbers come next.

### Two buttons to clear the History and to reset the overall result (`90c7003`)
At the very bottom of the History screen there are now two quiet red text buttons. "Clear history" removes all saved plays (quit plays too) and keeps the overall result. "Reset calculation" starts the overall result again from zero and keeps the plays. Each one asks first in a pop-up that says what goes, what stays and that it can't be undone; Cancel is the main button, and Escape or a click outside also cancels. A button shows only when there is something to remove. English and Turkish texts as approved.

## 2026-11-07

### The website will be on GitHub Pages, not Cloudflare Pages (`90c7003`)
Cloudflare Pages is blocked in Turkey, so the notes now say the game will be published with GitHub Pages instead, using a small automatic upload (a GitHub Actions workflow) that publishes the `game/` folder on every push, with no build step. The workflow will be added only after the temporary test buttons are deleted. This is a change to the notes only; the game is the same.

### The History now shows your overall result, with an All plays / Recent plays switch (`5186b64`)
At the top of the History screen, a new block shows one number out of 100 for all your finished plays, a short comment that fits the score (five comments, English and Turkish), and a small pill for each difficulty (Easy, Medium, Hard, Very Hard). Harder quizzes count more (Easy 1, Medium 2, Hard 3, Very Hard 4) and the block says so. A switch changes between all plays and your recent plays (the last 10, or fewer if you have played less) and the game remembers your choice. With only a few plays it adds "Play a few more quizzes for a fairer picture." A brand-new History shows no block. A new note says quit plays are not counted. The two reset buttons (Clear history, Reset calculation) are still to come. The notes also had some broken Turkish letters repaired.

### Temporary test buttons for the History (to be deleted before publishing) (`38ab2d5`)
A small box marked "TEST ONLY" in the bottom right corner has two buttons: "Add 15 random plays" fills the History with fake plays (real quizzes, random scores, questions to review, some quit plays, dates in the last 30 days), and "Remove all test data" takes out only the fake ones. It is one file (`js/demo-data.js`) and is listed in the notes with the steps to delete it before the game is published.

### The game now keeps the totals for an overall result (not shown yet) (`38ab2d5`)
The first step of the overall result: every finished real quiz now also adds its score to a small set of totals, one per difficulty (Easy, Medium, Hard, Very Hard). A harder quiz counts more: weights 1, 2, 3 and 4, set in `CONFIG` (for example Easy 100, Medium 70 and Hard 40 give 60, not 70). The totals are saved on their own, so clearing the history later will not change them. They also keep the last 10 plays, ready for a "Recent plays" view next to "All plays". The first time, they are built once from the plays already in the History. Quit plays never count. Nothing is shown on screen yet: the overall result block, its comment and the two buttons (Clear history, Reset calculation) come in the next steps. The Roadmap point about antialiasing was removed, because the 2px outlines fixed the only case.

### A quiz cut short by a reload now shows up in the History as a quit (`5ac3c63`)
When a quiz has started (Start pressed) and the page is reloaded, the History gets a new entry: a "Quit" tag, "Quit in question 3 of 8", and a Play again button that starts the same quiz again. Under the subtitle a small "Quit: n" counts them. Quit entries are never counted in any calculation. Play again starts the quiz from the beginning, not where it was left. Only reloads are tracked: a closed tab, a closed browser or a crash leave nothing, which is an accepted limit. The History screen says both things plainly in a new block at the bottom, "How your history works", always visible, with three short notes (together with the 500-play note, which moved in there). English and Turkish, light, dark and Trick or Treat.

### A History screen with every finished play (`5d85bba`)
A new History button (a clock with a back arrow) in the top bar, and a quiet "See your history" link on the results screen, open the History: a list of finished plays, newest first, each with its date, path, score out of 100 and the same counts as the results page. It shows 10 plays and a More button adds 10 more each time. Pressing a play opens its details: the summary and every question to review, each with a small tag (Incorrect, Partly correct, Skipped, Not answered, Time ran out), your answer, the correct answer and the explanation. A perfect play says "All answers correct". Back returns to the same list at the same place on the page. English and Turkish, light, dark and Trick or Treat. Quit plays and the overall calculation come later.

### The game now remembers finished plays (not shown yet) (`7d451a6`)
Every time a real quiz finishes, the game saves one record in the browser: where it was played, the score and the counts from the results page, and every question that was not fully correct with its answers and explanation. It keeps the last 500 plays, drops the oldest first, copes with a full or blocked storage, and never stops the results screen. Quit quizzes and placeholder quizzes are not recorded. There is no History screen yet: that is the next step. A new small function, `quizIsReal`, tells exactly which quizzes have real questions. README has a new History section with the decisions for the next steps.

## 2026-11-03

### Smoother orange outlines in the Halloween theme (`bf1b1c1`)
The thin 1px orange rings looked rough around the round Tree and Settings buttons. All the orange outlines in Trick or Treat (cards, menu and level buttons, pop-ups, the menu tree panel, the round buttons and the dashed "not finished" ones) are now 2px, set in one place (`--line` in `halloween.css`), so everything stays consistent. Only the Halloween theme changes. The notes say so. This was the only antialiasing case the owner saw, so the Roadmap point for it was removed.

### A small notice after the page is reloaded (`e579d40`)
When the page is reloaded, the game starts again on the main menu, as before, but now a small pop-up says so: "Oops, you reloaded the page. When you reload the page, you go back to the main menu." (Turkish too, with an OK / Tamam button). It has no title, and Escape or a click outside closes it. With Trick or Treat on, the walker waits until it is closed. The pop-up engine can now show a pop-up without a title. The notes say that the browser's back and forward buttons are still not used, and the Roadmap has the idea for later.

### A black and orange Halloween theme, "Trick or Treat", with a walking scene (`25df911`)
Settings has a new switch, Trick or Treat (Şeker mi şaka mı in Turkish), that turns the whole game into a Halloween look: pure black, one pumpkin orange, thin orange lines and a small ghost in the top corner. While it is on, Auto, Light and Dark are grayed out with a note, and the choice is remembered. A few seconds after the game opens (after Settings closes, when the switch was turned on there), a hooded figure with a lantern walks across the bottom once, dragging a skeleton on a rope, stops to look back, tugs the rope now and then and leaves. It lives behind everything, so changing menus never cuts it, and if a quiz starts while it is still on screen it sinks into a glowing hole in the ground and the quiz starts after it. It only runs once per visit and not with "reduce motion". Everything is drawn in code, so the game still opens by double-click from the folder and works the same on a website.

### The notes now cover the walking scene fully (`bcef30a`)
The README and DESIGN notes now say that the Halloween walker is the one long animation (everything else is short), that it does not run with "reduce motion", and that a quiz waits a little while the walker sinks into the ground. This is only a change to the notes; the game itself is the same.
### Clearer working notes
The README now explains the private tools and the git leftovers (the `split` branch and the `before-split` tag), has a Website check list so every change works both from the folder and on a website, and describes the idea of a compact single-file lesson maker. The rules for the helper assistant now say that a question or a "yes" to one item is never a go-ahead for the other items, and that every change must work both on a website and from the folder.

## 2026-11-02

### Menu buttons that lead to unfinished parts are grayed out and ask first (`0eb20f1`)
A button whose part has no real questions yet (A2 to C1, A1 Grammar and the A1 vocabulary themes that are still placeholders) is now softer and carries a small "Not finished" tag, but keeps its level color and still works. Clicking it asks "The part you want to go to is not finished yet. Do you still want to go there?" with Go back or Go there, in English and Turkish. Only the first such button on a path is gray, Next exercise asks too when it leads from a finished theme into an unfinished one, and the gray disappears by itself as soon as a part gets real questions.

### The game is now split into several tidy files, and a folder for what players need (`e8121f8`)
The split is finished and joined into the main version. A player opens `game/index.html`: the page only holds the screens, the look is in 5 files, the code in 22 small files that each start with a note of what they give and need, and the questions and word meanings in files of their own (one per theme). The old single-file game is kept safely in a private archive folder. The notes were tidied too (a plain "what is in this folder" paragraph, the new rules for the private folder), and the final tests passed: the whole-game test, phone width in light, dark and Turkish, and saved settings.

### All the game code now lives in its own files (`796723f`)
The last cutting step of the split, made on the separate working copy. The rest of the code (questions, menus, pop-ups, settings, the quiz, the timer, the question screens, the results and the start-up) moved into fourteen more small files in `game/js/`, so the page itself only holds the screens and a list of the files to load. Nothing changed for a player: the joined files are exactly the old code text, the whole-game test still passes, and the screens look the same in light, dark and Turkish.

### The first part of the game code moves into its own files (`4cddfd1`)
The third step of the split, made on the separate working copy. The numbers, the English and Turkish texts, the topic names, the helper tools, the language switch, the theme, the sounds and the confetti now live in eight small files in `game/js/`, each starting with a short note that says what it provides and what it needs from the other files. Nothing changed for a player: the joined files are exactly the old code text, the whole-game test still passes, and the screens look the same in light, dark and Turkish.

### The questions and word meanings move out of the page into their own files (`4c8d9b5`)
The second step of the split, made on the separate working copy. The real questions now live in one small file per theme (`game/data/questions/`), and the word meanings in one file per level (`game/data/glossary/`), instead of two huge blocks inside the page, which is now about 500 lines shorter. Nothing changed for a player: the files read back give exactly the old questions and meanings, the whole-game test still passes, and the question checker gives the same report as before.

### The game page moves into a game folder and its look gets its own files (`c69e036`)
This is the first real step of the split, made on a separate working copy. The page now lives in `game/index.html`, and all of its look is in five small files in `game/css/` (colors, layout, quiz, results, dialogs). Nothing changed for a player: the page looks and plays exactly the same, which was checked by comparing the text of the style files, the computed look of the screens in light and dark, and a test that plays the whole game by itself. The working rule about "one single file" was reworded, and "How to play" now says to download the ZIP and open `game/index.html`.

### First safe steps toward splitting the game into several files (`aa371ca`)
Nothing in the game itself changed. A test that plays the whole game by itself was added (about 300 checks, covering every question type, the timer, pop-ups, language and settings), and a practice run of the split showed that cutting the page into 27 smaller files loses nothing: the joined files are exactly the old text. The private notes folder was also tidied into four drawers (tools, drafts, word lists, plans).

### Helper agents dropped from the plan, and a small saving in the notes (`3b03dc8`)
The notes no longer suggest using helper agents or a second AI reviewer, because they used too much of the owner's working space. Questions are reviewed in the main conversation by reading, with a quote for every hard item. The file map also now says to read only the first 12 lines of this changelog when adding an entry.

### New tools to write and review questions more safely (`9536b30`)
The question checker can now check a draft together with the questions that already exist, so repeated sentences and names are caught before you see the draft. Its report is much shorter, and it always ends by saying that a person must still read and review the questions. It can also print "review pages" for a reader (every option in the sentence, every Matching meaning against all four words) and has its own set of 26 self-tests. The working rules and the guide in the README were updated to match, and drafts now live in a private folder.

### Added a file map so the notes are quicker and cheaper to use (`6dc0b7a`)
The README now starts with a map that says where everything is and what to read for each kind of task, so a helper no longer has to read the whole file first. A new working rule keeps the map up to date, and a private checker also looks for out-of-date names in the notes. In a test with six helpers, the answers were just as correct and used about 40% fewer tokens. A few old lines in the notes were corrected, and the testing rule now lists all five saved settings.

## 2026-11-01

### Turkish now covers the quiz, the feedback and the results (`ea4d67c`)
With the Turkish switch on, the quiz screen (question number, score, timer, buttons), the answer feedback and the whole results screen are in Turkish too. Scores use a comma in Turkish (12,5 instead of 12.5). If you change the language while looking at the results, the page switches at once. Questions, answer options and the True / False buttons stay in English.

### Added a Turkish language switch for the menus (first half) (`8f4af6c`)
Settings now has a Language switch, English by default, with a sliding English / Türkçe pill. In Turkish, the menus, buttons, level names, the menu tree, Settings and the pop-ups (like Quit and Time out) are shown in Turkish, and the choice is remembered. Questions and their answer options always stay in English, and the quiz screen and results will follow in the next step.

### Finished "Numbers and Amounts": True or False and Matching (`12b7eb1`)
The second theme is now complete: all 16 quizzes have real questions (104 in total). The True or False and Matching questions mix real-life situations, number order, word endings (like "-teen" and "-ty") and a few sums for the biggest numbers. Matching meanings use new situations, such as letters of the alphabet, half a day and the days in April.

### Wrote the Multiple Choice and Fill in the Blanks questions for "Numbers and Amounts" (`5783251`)
The second theme now has real questions: all four difficulties of Multiple Choice and Fill in the Blanks (64 questions), with short meanings in the word pop-up for all 41 words. Many questions use real-life numbers, such as bus numbers, prices, times and ages, and some are written as small dialogues. The notes now also hold two new rules for writing questions: every word should be tested about equally often, and no wrong answer should appear too often in one quiz.

### Made very short answers stricter in Fill in the Blanks (`5783251`)
Answers of one to three letters, like "hi", "one" or "six", must now be typed exactly. Before, one wrong letter earned half points, which could reward a different real word, like "he" for "hey". Longer answers keep the old, forgiving rule.

### Made SmartBoard Fill in the Blanks one tap (`5783251`)
In SmartBoard mode, tapping a word now puts it straight into the blank. Tapping the word in the blank takes it out. Before, you had to tap the word first and then tap the only blank.

### Fixed keyboard focus behind pop-ups (`d43415c`)
While a pop-up or the menu tree is open, the keyboard can no longer reach the page behind it. Before, someone using the Tab key could answer a question behind the "Time out" pop-up and be charged the extra-time penalty for it. Focus now also returns to the button that opened the pop-up.

### Made SmartBoard mode work (`c5db62d`)
The SmartBoard switch in Settings now does something and is remembered: with it on, Fill in the Blanks lets you tap a word and then tap the blank instead of typing. Scoring is the same as typed Fill, and the switch is locked while a quiz is on screen.

### Added a main menu button (`13eebdf`)
A house button next to the menu tree takes you back to the level screen after a "Go to the main menu?" question with Yes and No buttons. It is hidden on the level screen itself.

### Grouped the levels and added their names (`13eebdf`)
The main menu now splits the levels into three groups with headings (A - Basic user, B - Independent user, C - Proficient user), and each level button shows its name under the code: Beginner, Elementary, Intermediate, Upper Intermediate and Advanced.

### Filled gaps in the project notes (`a45a14d`)
Wrote down details that were only in our conversation: how to test saved settings on a real web address, how the Settings pop-up keeps its controls in sync, two internal fields of the menu, and the idea of splitting the game file later. Also added a small private test-server tool and the color of the dim background behind pop-ups, and updated the testing rule in the working rules to list all three remembered settings (theme, sound and same duration).

### Added a SmartBoard mode switch (preview only) (`9935304`)
The Settings menu now has a "SmartBoard mode" switch with an explanation: it is meant to let students tap a word instead of typing it on a smart board. For now it is only there to show how it will look, and its explanation ends with "Its code hasn't been written yet", because the feature itself is not built.

### Added the changelog rule to the working rules (`d70fbd8`)
The working rules for the helper assistant now say that every commit must add an entry to the changelog. This way the list stays complete even when someone only edits the documents and never opens the README./

### Added this changelog (`d144895`)
A list of every change, written in simple language, so friends and visitors can follow what was built and when. From now on, each commit adds a new entry to it.

### Fixed the word list pop-up and added a back arrow (`002e159`)
The "Words in this game" pop-up used to open already scrolled to the bottom, so the first words were hidden. It now always opens at the top. A round arrow button next to its title also lets players go back to the difficulty screen before the quiz starts.

### Added a menu tree and made pop-ups smoother (`8f8bf35`)
A small pine-tree button next to Settings opens a panel that shows where you are in the menu: level, category, topic, question type and difficulty. Every step you have already chosen is clickable, so you can jump back and change it. The panel slides in from the right on computers and up from the bottom on phones, and the blur behind pop-ups was removed so their animations run more smoothly.

### Added a "Next exercise" button (`1a57cc1`)
Every results page now has a "Next exercise" button. It opens the difficulty screen of the next quiz and marks it with a small "Next" tag: first the next difficulty, then the next question type, then the next topic. At the end of a category, a pop-up lets you choose where to go next.

### Added Claude to the Credits page (`db450c4`)
Claude is now listed on the Credits page, in first place, together with the two creators of the game.

### Added a Settings menu (`322f7e4`)
One gear button at the top now opens a Settings pop-up that replaces the old theme and sound buttons. It has the light/dark/auto theme choice, a sound switch and the "same duration" switch, each with a short explanation. The "same duration" switch is remembered, and it always matches the one on the difficulty screen.

### Moved two question checks to the written review (`b47c84f`)
Two checks (a Matching meaning that contains one of its own words, and repeated sentence patterns) are now done by the reviewer with the review checklist, instead of by the automatic checking tool. The tool's other checks stay as they were, because counting and word-list lookups are better done by a program.

### Wrote the rules for numbers and for new levels (`cdb6cb3`)
Added the rules for using numbers such as 12, 3rd or 10:30 in questions: they may appear in sentences, but the answer itself is always a word. Added notes for the future "Numbers and Amounts" theme, new items in the review checklist, and step-by-step instructions for preparing the word lists of other levels.

### Rewrote the list of planned features (`7dba5b0`)
The Roadmap now lists the plans: a history of plays, overall performance with comments, two separate reset buttons, a "Next exercise" button, a Settings menu, a maker for small lesson files, and a website. Each item has its open questions, so we decide them before building.

### Added two working rules and a "How to play" section (`aa7e6c3`)
Two new rules for the helper assistant: check that nothing contradicts before starting a task, and change every place at once when a rule changes. A new "How to play" section tells people to download only the `index.html` file and open it in a browser.

### Added a review checklist (`4dc2b37`)
A long checklist for reviewing questions the way an experienced teacher would, built from real mistakes found while writing the first theme. Also added the rule "draft first, review, then write" and a step-by-step guide for writing the next theme. The Roadmap gained a history, an overall performance score and a "Next exercise" button.

## 2026-10-31

### Finished the first theme and gave the game its name (`78e5424`)
All 16 quizzes of the first theme, "Greetings and Feelings", now have real questions, after adding True or False and Matching. Matching looks better on phones, with the pair number on the corner of each box. The game also got its name, "My Game Project", its credits, and final English texts for the menus and pop-ups.

### Added the first real questions (`e2f6e31`)
The first real questions (Multiple Choice and Fill in the Blanks) for "Greetings and Feelings", each with an explanation, and short meanings for the 34 words of the theme. The blank in Fill in the Blanks now has natural spacing around it, and the word pop-up has a single Start button.

### Prepared the game for real English vocabulary (`af6e5ee`)
Added the 15 A1 vocabulary themes, one separate quiz for each difficulty, and a "Words in this game" pop-up that shows the meanings before every quiz. Fill in the Blanks now needs typing and forgives small spelling mistakes (half points), Matching gives points for each correct pair, and the right answers are spread fairly across the positions. A long set of notes explains how questions should be planned and written.

### Added a rule to keep private files off GitHub (`d6b6424`)
A rule that the private folder with working files (word lists and plans) must never be uploaded to GitHub.

### Added 21 named grammar topics (`4b6ead0`)
A1 Grammar now shows 21 named topics, such as "To be", "Present simple" and "Comparatives and superlatives", instead of placeholder names. Other levels still use placeholders. The topic buttons now update whenever you choose a category.

### Added the first working rules (`41a1be8`)
Rules for the helper assistant: ask before building, keep everything in one file, keep placeholder text until it is named, keep all numbers in one settings block, test before handing over, and commit only when asked.

### Gave the game its look (`42c202e`)
Each level has its own color, there is a light and a dark mode, and the text uses the Inter font. Small effects were added: a gentle pop for correct answers, confetti for high scores, simple generated sounds and a mute button. All motion turns off for people who ask their device to reduce motion.

### Added the Roadmap (`d60c899`)
A list of planned work in the README: the design, deciding the menu items, filling the menus with real content, and a separate Academic Word List section.

### The first working version (`ec29752`)
A complete game in a single file: five levels, two categories, topics, four question types, four difficulties with timers, a results screen and a Credits pop-up. The questions were still placeholder text. The first documents describing how the game works and how it looks were added too.

### Project started (`ebaf01d`)
The repository was created.
