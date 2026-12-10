# Verba roadmap

What is planned, built or still open. Item numbers never change: other files point to "Roadmap item N".
History and old wording: `docs/archive/ROADMAP_HISTORY.md`. Built items as first written: `docs/archive/ROADMAP_DONE.md`.

## Roadmap

Planned work. Items 10, 16, 19, 22, 23 to 26 and 31 are ideas. Nothing marked as an idea or as not built is started without asking: ask the owner about every open question first (AGENTS.md rules 1 and 4).

### All items
| Item | What | State |
|---|---|---|
| 1 | Menu items and content | filled over time |
| 2 | AWL (Academic Word List) section | not built |
| 3 | History | built; export / import open |
| 4 | Overall performance | built |
| 5 | Reset button for history | built |
| 6 | Reset button for calculation | built |
| 7 | "Next exercise" button | built |
| 8 | Credits | built |
| 9 | Settings button | built |
| 10 | Teacher mode and test maker | mode switch, My playlist, teacher codes and Teacher's games built (2026-12-09; the Sheet is not deployed yet); test maker is an idea |
| 11 | Website | published; some points open |
| 12 | Menu tree | built |
| 13 | Turkish language switch | built |
| 14 | Helper agents and a file map | file map and tools built; helper agents dropped |
| 15 | Browser Back and Forward buttons | built |
| 16 | Achievements | idea |
| 17 | Word lists, like the pages at the back of a textbook (`docs/GAME_SCREENS.md`, "Screen flow", Vocabulary screen) | built |
| 18 | Random question order, alphabetical pop-up, played order in History, the view pill | built |
| 19 | A "not reviewed yet" switch for the History list | idea |
| 20 | Quit plays also when a tab or the browser is closed | built |
| 21 | The check script understands a whole theme number | not built |
| 22 | A "words I don't know" list in the Word list | idea |
| 23 | Share a game or a list of games with a link or a code | idea, needs asking |
| 24 | Results go to the teacher automatically | idea, needs asking |
| 25 | The History kept on a server | idea, needs asking |
| 26 | A scoreboard | idea, needs asking |
| 27 | Word audio: what is left | open points |
| 28 | A welcome pop-up on the first visit | built |
| 29 | "What's new?" and the version list | built |
| 30 | Dictionary: search every word of the game while typing (`docs/GAME_SCREENS.md`, "Screen flow", Dictionary) | built |
| 31 | Clean-up of leftover files: unused ones and ones that will not be used | idea |

The full first text of the built items 3 to 9, 12, 13, 15, 17, 18, 20, 28 and 29 is in `docs/archive/ROADMAP_DONE.md`, under the same item number.

### Item 1: menu items and content
- The menu items are decided and filled with real content one by one, over time.
- Menus come from `TOPICS_BY_SECTION`, questions from `QUESTION_BANK` (`docs/QUESTION_BANK.md`, "Content (questions)").
- The A1 Vocabulary and A1 Grammar menus are decided.
- The design is done: [docs/DESIGN.md](DESIGN.md), "Open design work".

### Item 2: AWL section
AWL (Academic Word List) will be a whole separate section of the game, apart from the levels A1 to C1. The levels' Vocabulary is not split: it keeps leading straight to its vocabulary themes.

### Item 10: the two modes
**Item 10 is an idea only: nothing is decided in detail or built, ask before building** (owner's idea).
The maker is part of the game itself, not a separate file.
- **Two modes in the same game: Student and Teacher** (owner).
- **No password** (owner): nothing in the game is secret, so a lock is not needed.
- Student mode is the game as it is, plus the code page and links that carry a code (item 23).
- Teacher mode shows everything a student sees, plus the share button on every game, the playlist (item 23), **Make a test** and later the class results (item 24).
- **The mode switch (owner, 2026-12-09; replaces the first idea of a two-button pop-up):** a switch with Student and Teacher sides, **Student is the default**. It is on the welcome pop-up (new visitors only) and in Settings (everyone). The choice is remembered, like the theme choice. See `docs/ROADMAP_TEACHER_MODE.md`.
- A student who opens a link with a code stays a student. A device already set to Teacher stays Teacher.
- **Switching mode never deletes anything** (owner): the mode only shows or hides the teacher parts. My tests, saved playlists and the History stay and are shared. No scary "Are you sure?", only a short note such as "Your tests stay saved".
- Teacher mode shows a clear label "Teacher mode" and one short line telling the teacher to keep the codes of important tests: the game has no server and the browser may lose its storage.

### Item 10 and 23: the games list and the mode switch (agreed)
**The full design moved to `docs/ROADMAP_TEACHER_MODE.md` (2026-12-09)**, because this file passed its size limit. Status: the design, all seven mock-ups and all 33 English and Turkish texts are approved by the owner; the Google Sheets code is chosen as the first way to share; **built 2026-12-09 (steps 1 to 7): the switch, My playlist, teacher codes, the Teacher's games tab, play from the list, the History tag**; the Sheet service is written but not deployed, and the test maker is not built.
Planned in steps in `.gitignore/plans/PLAN_teacher_mode.md`; ask before every change of what students see or what is saved (AGENTS.md rules 1 and 17).

### Item 10: the test maker
- The maker covers all four question types (owner).
- The teacher chooses the level (color and label), a test name, the question types, the number of questions and of options, whether to write explanations, the time per question and a **difficulty label**.
- Why the label: the overall result counts plays by difficulty, so a very easy or very hard teacher test would distort it.
- Two ways to make a test: a form, and a paste box with a simple text format (a teacher can ask an LLM to write the test in that format).
- **Decisions (owner, 2026-12-10):**
  - **Storage:** a teacher test is saved on our share service (the Google Sheet of My playlist) and gets the same **six-digit code**, so no long code is needed. It needs the internet to open the first time.
  - **First stage:** the text format and the player that plays it, tested with hand-written tests. The form and the paste box come after and only have to produce the same format.
  - **History, Play again:** the History row keeps the whole test, so Play again works even when the code is gone.
  - **Text format, limits, difficulty label (owner said "okay", 2026-12-10):** the format of the plan file (headers `TEST:`, `TEACHER:`, `LEVEL:`, `DIFFICULTY:`, `TIME:`, then `MC:`, `TF:`, `FILL:`, `MATCH:` blocks with `EXPLAIN:`), its limits (3 to 20 questions, 3 or 4 options, Match 4 pairs, plain text only); the **teacher chooses the difficulty label** freely.
  - **Built (2026-12-10), stages 1 and 2:** the parser (`js/test-format.js`, with a `TEACHER:` header), the player and its start pop-up (`js/test-play.js`; counts in the overall result: owner said yes) and the share service kind `test` (the Google script is deployed, version 2). No menu path yet.
  - **The form (owner, 2026-12-10; her first mock-up was a paste box, which she did not want):** a button in the My playlist pop-up (Teacher mode only) opens a pop-up "let's create a game for your students" that asks the name, her name and the level.
  - Then she picks the game type (Multiple Choice, True or False, Matching, Fill in the Blanks), the difficulty shown to students, the seconds per question (a number box) and how many questions (3 to 20, chosen first).
  - Then one page per question (question, each option, explanation "not necessary"; an empty one is hidden from students). Next is at the bottom, dimmed until the page is full; the last page has Finish. One game has one type; the form writes the stored text format.
  - **Cut-off:** the half-written game is kept in the browser; at the next start a pop-up says she was creating a game and offers **Continue** or **Remove that game**.
  - Form details (owner, 2026-12-10): the four type buttons have no extra lines; a Fill page shows a live "Students will read" line; a question has at most 4 options.
  - Approved: "Try it myself first" plays the game as a student, not saved in the History; results say "Back to my game".
  - Mock-up `.gitignore/drafts/mockups/test_maker/maker_demo.html` APPROVED 2026-12-10; the form is built (stage 3, `GAME_RESULTS.md`). A paste box may come later.
  - Plan and the draft of the text format: `.gitignore/plans/PLAN_test_maker.md`.
- The code starts with a version number so old tests keep opening. It is read strictly and every text in it is shown as plain text (never HTML), so a code can run nothing.

### Item 10: teacher tests in the game
- They **appear in the History and the overall result with a "Teacher-made" line** (owner).
- No "Words in this game" pop-up (owner): too much work for the teacher.
- A small start pop-up instead (built): test name, number of questions, "Teacher-made", teacher, time, Start.
- Honest notes: the answers are inside the code, so a student can look. It is for practice, not exams.
- AGENTS.md rules 2, 3 and 11 may need an extra line (ask first).

**Still to ask:** the Turkish texts (owner first), a live preview, a Play again button in the History.

**Stages (suggested):**
1. The share code for built-in games and the code page (item 23).
2. The player that opens a test from a long code, tested with hand-written codes.
3. The form.
4. The paste box.
5. Later: class results (item 24).
6. Later: the History on a server (item 25).

### Item 11: website
The site is live on GitHub Pages at `https://ahmetkaans.github.io/Verba/`. An own domain stays possible later.
How publishing works, and what to test before handing over: README "Testing", Website check.

Decisions (owner):
- **Web-first.** A link is easier for students than remembering where a downloaded file is saved, an update reaches everyone at once, and few people lack internet.
- **No single-file download.** The game is several files in `game/` (README "How to play").
- **The test buttons** (`js/demo-data.js`) stay in the published game but are hidden (README "Testing", Hidden test buttons).
- **Version numbers on the file links** are built. Run `set_versions.py` after changing any file in `game/` and before every commit (AGENTS.md rule 6).

Facts to remember:
- Saved settings and the History are stored per web address, so a new address starts them fresh. Choose the address to keep before sharing it widely.
- Everything pushed to the repository becomes public, including README.md, the docs, AGENTS.md and CHANGELOG.md. The private `.gitignore/` folder is never pushed.
- The free GitHub Pages plan needs a public repository (not checked for this one).
- The repository was renamed from my-game-project to Verba; the folder on the owner's PC may still be called my-game-project.
- The assistant never needs a password or token for publishing and must not hold one. The owner does account and connection setup.
- The assistant can open the public site in the built-in browser to test it. It cannot see the host's dashboard or anything behind a login.
- A custom domain such as a `.com` costs about 10 to 15 dollars a year.
- GitHub Pages allows about 1 GB per site (written from memory: check the current limits). The estimate for all five levels of text is 10 to 15 MB.
- **Keep names clean for adblockers:** no class or file names with `ad(s)`, `banner`, `sponsor`, `tracker` or `popup`. Words inside question text are never blocked. The only outside request is the Inter font; if a privacy tool blocks it, the game uses a normal font.

#### Website checklist
| No. | Point | State |
|---|---|---|
| 1 | Test buttons hidden in the published game | done |
| 2 | Version numbers on the file links | done |
| 3 | Choose the final web address early, or add export and import of the History | open |
| 4 | Host the Google font ourselves, so visitors' addresses are not sent to Google; needs a change of AGENTS.md rule 2 (owner: "we will see") | open |
| 5 | Website basics: a description, an icon and a preview for shared links | open |
| 6 | Optional, last: a service worker, so the website also opens offline | open |

- Point 3: people who sign in with Google and have a History on the server (item 25) get it back by signing in on the new address. The new address must be added to the Google project, and the same project kept.
- Point 6: a service worker saves the game on the visitor's device after the first visit. It needs care with updates and version numbers.
- Offline use has limits (owner): an offline play reaches the History on the device but not the scoreboard, and may reach the teacher late (items 24 and 26). This does not come from the service worker, which only lets the page open offline; we will see.

Also open:
- Put the link in the GitHub "About" section ("Website").
- Before server scoring (item 26): collect the scoring now spread over `choice.js`, `fill.js`, `match.js` and `timer.js` into one pure function, protected by the play-through test.

#### Installable web app (not built, not planned)
- For offline use of the website: an installable web app (PWA). It is possible on GitHub Pages, which gives https.
- It needs a manifest, a service worker that saves the game, and app icons.
- A new version must refresh the saved copy (version number), or students keep an old one.
- On iPhone it is installed with Share > Add to Home Screen and has had more limits than on Android: test on a real device.
- A browser's "Save page" can save a broken copy of a multi-file game: another reason to offer the install button instead.
- A multi-file game cannot be opened from phone storage (reports, not tested: Android gives files `content://` addresses, so relative links fail; iOS restricts local files).

### Item 14: helper agents and a file map
- **a) File map. Built:** `docs/FILE_MAP.md`, "File map". `.gitignore/tools/check_filemap.ps1` checks it both ways (AGENTS.md rule 12).
- **b) Helper agents for bulk, read-only jobs. Dropped (owner):** they were very heavy on the context window. The rule and its one exception: AGENTS.md rule 20.
  - A helper is not for small edits, writing or translating text, or anything that depends on the owner's decisions or exact wording: those stay in the main conversation.
  - A helper never commits or changes files unless the owner says so.
- **c) Question tooling. Built:** `docs/CHECK_SCRIPT.md`, "Check script" (AGENTS.md rules 9 and 13).
- **d) Short AGENTS.md, a questions recipe and two read-only tools. Built:** `docs/RULES_FULL.md`, `docs/ADDING_QUESTIONS.md`, `show_section.py`, `bank_index.py` and the read-deny lines in `.claude/settings.json`.

Why d): the recipe lists the few sections a question task needs, the two tools replace reading whole files (`bank_index.py` is generated, so it cannot go stale), and the deny rules keep large files out of the context.

Pitfalls found:
- `## Food and Drink` in `docs/QUESTION_METHOD.md`, "Question content method", is an example inside a code fence, not a section. `show_section.py` skips code fences.
- `glossary/a1.js` must **not** be split: `Object.assign` is shallow, so a second file with the key `"A1"` would replace the first.
- A read-deny line also stops the Edit tool for that file: lift it for a moment if `playthrough.js` must change.

Ideas for question tooling, not built: a `-Brief` working set for one theme, `-Find` (exact lines of a quiz), `-Content` (live status per topic), a question map with the topic numbers, a file of known warnings, and a safe add-quiz tool.

Other savings (no rule change needed): start a fresh session at natural breaks; test with console scripts that read every text instead of screenshots; show only what changed when asking for approval.

### Item 16: achievements
**An idea only: nothing is built, ask before building.** Like Steam: a menu listing every achievement, and a pop-up when one is earned.
- Menu: earned ones in a good color with the date; others grayish with a line saying how to earn them. Maybe a few hidden ones shown as "???" (undecided).

Decisions so far (owner):
- The pop-up sits in the bottom right corner and shows on the **results screen**, never during a quiz.
- Its style stands out but keeps the clean look; a mock-up must be approved.
- It does not block taps, fades after a few seconds, shows at most 2 at a time (then "and n more").
- It is announced politely without taking the keyboard focus, and follows "reduce motion" and the Halloween theme.
- Achievements are **one-time events**. Confirmed examples: the first finished quiz; the 10th, 25th, 50th and 100th play; a perfect score; a perfect score on Very Hard; all four question types tried; all difficulties tried; three days in a row; finishing a whole topic.
- Things that can repeat (a new personal best, the trend, welcome back) are **tips**, not achievements ("Tips").
- "Clear history" and "Reset calculation" never touch achievements: they get a store of their own (maybe their own reset button later).
- The menu starts as a **link on the History screen**.
- Plays that already exist earn achievements **silently** the first time (no wall of pop-ups).
- They come after the tips (done). Publishing does not wait for them.
- No image or audio files: inline icons, at most the game's own synthesized sound.

Still to do, in this order:
1. The list, with a name and a "how to earn it" line each, in English and Turkish, drafted in `.gitignore/drafts/` for the owner's review (about 15 to 20 to start; the rules decided with it).
2. The data design of the store: counters such as quizzes ever played, days played and perfect plays. "Finished a whole topic" = every real quiz of the topic played once. A topic is saved with its position **and** its name, the same guard as Play again.
3. The rules and tests.
4. Mock-ups of the menu and the pop-up.
5. The screens.

### Item 19: "not reviewed yet" switch for the History list
**An idea only: nothing is built, ask before building** (owner's idea). A switch on the History page that shows **only the plays with mistakes that the student has never reviewed**; off, the list goes back to normal.
- Needs a "reviewed" mark on each saved play, set when the student opens that play's detail page. The review tip could use the same mark and count only plays not yet reviewed.
- Small once the mark exists: one optional yes/no field per record (old records stay valid and count as not reviewed), written when a detail page opens, and a filter on the list.

Ask before building:
- whether opening a play counts as reviewing it, or something stronger (such as scrolling to the end);
- whether the choice is remembered like the other settings;
- where the switch goes and how it looks (the owner liked the pill style of item 18);
- how it behaves with "More" and with the play count line;
- what it says when nothing is left to review (a short congratulation, not an empty page);
- whether the review tip uses the same mark (its count and which play it points to).

### Item 21: the check script and whole theme numbers
**Not built: do not build without asking** (owner: a probable future update).
- Why: `--only 'A1|vocabulary|1'` matches the start of theme 1's keys and also theme 10's. The report mixes both, and checks 12, 22 and 25 mix two themes without any error. The same happens to themes 2 and 20 when a level has 20 themes.
- Today: end a theme number in `--only` with `|` (`'A1|vocabulary|1|'`). `docs/CHECK_SCRIPT.md`, "Check script", the script header, `make_readable.py` and the self-test say so.
- Later option: the script treats an `--only` text of three parts (level, category, theme) as a whole theme, so the old form keeps working, and warns when a text matches keys of more than one theme.
- Then (AGENTS.md rule 13): a self-test, a before and after comparison of the whole report, and updates of the script header, that guide and this item.

### Item 22: "words I don't know" list
**An idea only: nothing is built, ask before building** (owner's idea). A button next to every word of the Word list sends it to a personal list of unknown words, with a page to see the list.
- Why: it turns the Word list from a page to read into a study tool.
- Possible with no new data file: the marked words (level and word) are saved in the browser like the History, and the page uses the Word list's notebook look.

Ask before building:
- where the button goes on a row (a small icon at the right, at least 44px to tap, without crowding the page);
- where the list opens (a button on the Word list's first step, or on the main menu);
- what the student can do with it (at least: see the words with meanings and remove a word; a practice or quiz from the list is a separate, bigger step);
- one mark for the whole word or one per word type (the whole word is simpler);
- whether the list is kept per level;
- the limits: lost when browser data is cleared, a size limit, a "clear the list" button that asks first, like the History;
- the names in English and Turkish (Turkish shown to the owner first).

### Item 23: the idea
**An idea only: nothing is decided or built, ask before building** (owner's idea).
Every game (a quiz: a topic, a question type and a difficulty) gets a button that copies a link; the link opens that very game. A second button adds games to a pop-up (a "playlist"), which makes one link for all of them; that link opens the same pop-up with the same games.
- **Owner's wishes:** it works offline and online, and new themes and questions need nothing extra.
- **Possible** with no server and no new data file.
- **Changed by the owner on 2026-12-09:** the "+" / "−" button and a games list exist in **both** modes ("My playlist" for a student). Only the **share link** is for teacher mode. A student who opens a teacher's link gets a separate "Games from the Teacher" list. Full plan: `docs/ROADMAP_TEACHER_MODE.md`.
- One code that works both online and offline (owner: a very good idea).
- There is **a page where a code is entered** (owner). Suggestion: its button on the main menu, next to the Word list button.
- **A link that carries the code** opens the game or playlist by itself; the teacher chooses whether to send the link or only the code.
- Why it matters: a teacher can send a game or a set of games to students.

### Item 23: how the code could work
- A plain web address cannot work offline (a game opened from a folder has a different path on every computer). So what is shared is a **share code**: a short text that names the game, which the game reads and checks.
- On the website the code can ride at the end of the address (after a #). The button copies the full link on the website and only the code from a folder. Offline the code is pasted into a box ("Open a shared game").

Ideas for staying safe in the future (to be decided):
- The code starts with a version number, so the format can change without breaking old codes.
- It names level, category, topic number, question type and difficulty. Nothing is stored per question, so new questions need nothing.
- A short check of the topic's name, the same guard as History's Play again: a code made before topics moved says "This shared game has changed" instead of opening a wrong game.
- It is checked strictly (known levels, types and difficulties, numbers in range), never runs anything and holds no personal data.

Ideas for typing a code (not decided):
- Codes may be written on the board or read out, so they should be short and forgiving: capitals and small letters count the same, spaces are ignored, look-alike characters (0 and O, 1 and I) are not used.
- A small check at the end catches a typing mistake ("Check the code") instead of opening a wrong game.
- A playlist code is longer, so a link is the better way to send a playlist.

### Item 23: to ask before building
- where the button sits (each difficulty button, the "Words in this game" pop-up, or the results screen);
- what the link opens (suggestion: the "Words in this game" pop-up with Start, so no timer runs by surprise);
- whether unfinished (gray) games can be shared;
- the playlist pop-up: add button, removing a game, a limit such as 20 games, the order, whether it is remembered, whether the receiver can start the next game from the list;
- where Back goes after a link opens a game;
- the clipboard: a browser may block copying, so there must be a fallback (the code in a box to copy by hand);
- the texts in English and Turkish (Turkish shown to the owner first);
- whether the owner will write codes on the board (it decides how short a one-game code must be).

Honest notes: the shared game is the same quiz, but its questions come in a new random order each time. With no server a teacher cannot see the results of students who open a link (a result code is a possible later idea).

### Item 24: decisions and what is possible
**An idea only: nothing is decided or built, ask before building**. **It comes after items 23 and 10.**
Owner's wish: teachers track their students' performance.
Decisions so far (owner):
- Results **arrive automatically**.
- The teacher needs **both the scores and the missed questions**.
- It is for **practice and homework only**, not grading.

GitHub Pages only hands out files; it cannot receive or store anything. The game there can send a result to a service somewhere else.

Ways (not chosen):
| Way | What | Notes |
|---|---|---|
| a) The owner's own hosting (natro.com, a 10 GB plan) | a small PHP script between the game and one MySQL database (a few small tables) | the owner would carry the responsibility for the data |
| b) Each teacher's own Google Sheet | a script written and explained to the teacher | free; the test code carries the address; the data stays in the teacher's account |
| c) A real database service (Firebase or Supabase) | | more setup |

For way a), check in the owner's plan: PHP version (8.x wanted), HTTPS, backups, the database limit.
- Natro terms found (from 2018, not verified for the owner's plan): 25 simultaneous MySQL connections, 5 GB for one database.
- Data kept on servers in Turkey may help with KVKK (not verified).

### Item 24: how it could work
- **Backup result code** (about 80 characters: test, nickname, score, missed questions, time) that the student can send by hand.
- The game keeps a result in the browser when offline or the service is busy and sends it again later (this softens the connection limit). It cannot always confirm arrival.
- **What is sent (suggested):** a nickname or student number (**no real names, no email, no birthday**), the test, the score, the missed questions (number and a short text, so the row stays clear if the bank changes), the time.
- A clear line before the first send ("Your result and nickname will be sent to your teacher"); the student says OK. The teacher can delete rows.
- **Teacher's view:** a class results page in teacher mode: each student's scores and tries, the most missed questions, a "Copy as table" button for Excel or Sheets.
- **Honest limits:** a code can be forged because all logic runs in the browser (fine for practice, not grades). Typed names can differ (a class name or class list helps).
- A play made offline can wait and be sent later, so it can arrive late, and is lost if browser data is cleared first. It cannot count for the scoreboard (item 26), whose ticket must come from the server when the quiz starts.

### Item 24: minors and rules
- Names and scores sent to a service are personal data. For children and teenagers the rules are stricter in most countries (KVKK in Turkey, GDPR in the EU, COPPA in the US).
- Usually someone must tell the student or parent what is collected and why, and sometimes ask consent. A school may have its own rules.
- This is not legal advice: the owner checks with the school.
- **AGENTS.md rule 2** (no external resource except the font) would have to be changed first, by the owner's decision.

**Still to ask:** the owner's Natro plan details; whether the school allows it; nicknames or numbers; Google Sheet or own hosting.

### Item 25: the idea
**An idea only: nothing is decided or built, ask before building**. **It comes after item 24.**
Owner's idea: the History kept on a server, tied to each person.
- Harder than item 24, but possible. The code is the easy part; the hard parts are **identity, security and the law**.
- Starting point: every play already has its own id (`playId`, item 20), so syncing is a union of records by id, with no clash.
- The local History stays the main copy (the game works offline); the server is a backup and a way to use another device.

How a person is recognized:
| Way | What | State |
|---|---|---|
| a) Personal secret code | made on first use, kept in the browser, can be copied to another device; no password or email; losing it loses the History | suggested |
| b) Own accounts with email and password | needs reset emails, password storage, verification, more legal duties; the hardest | **dropped for now** (owner) |
| c) Student ID or class code from the teacher | ties the History to the class results of item 24 | suggested |
| "Sign in with Google" | see below | **accepted** (owner) |

**To decide:** what is uploaded (a record holds the questions for review, so it is large: the 500-play limit, or only the summary); a "delete all my data" button; HTTPS, prepared database queries and a request rate limit; the rules for minors (item 24); backups.

### Item 25: Sign in with Google
Accepted (owner) for the History sync and a teacher's sign-in for class results.
It is easier and safer than accounts of our own: no passwords are stored and no reset emails are needed.
- The owner accepts that it works only on the website (not from a folder), needs internet and may be blocked by a school's Google account. The game still works offline.
- It needs a Google project with a client ID and Google's script on the page; the server checks Google's signed ID token.
- Google sends a stable user id and, by default, email, name and picture. The plan is to keep only the id.
- **The owner agrees to change AGENTS.md rule 2** to name Google's sign-in script and the owner's server as the other external resources. The rule changes only when this work starts and the owner asks.
- A teacher's results on a server must be readable only by that teacher, so item 24 also needs a teacher sign-in (Google or a long secret key).
- **Still to decide:** a "Share to Google Classroom" link that posts a game link as an assignment, needing no sign-in (to be verified).

### Item 25: the Google project (the owner: these points are crucial)
**Why:** the History on the server belongs to a person through the Google user id (the `sub` in the ID token).
The sign-in is set up in one Google Cloud project, which holds the client ID and the list of web addresses that may use it. If the project is lost or replaced, or an address is missing, people cannot sign in and their server History cannot be reached. It is not certain that a user id stays the same in a new project, so **never make a second project** (check Google's documentation before building).

**How:**
1. Make the project once, under a Google account the owner will always keep (not a school account), and add a second owner as backup.
2. Note the project name, project number and client ID, with the date and the owning account.
3. In the project, list every address that serves the game under "Authorized JavaScript origins" (GitHub Pages, Natro, a local test address).
4. When the game moves, **add** the new address to the same project; never create a new project.
5. Never delete the project, keep its consent screen settings, and back up the server's database (it holds the user ids).
6. The server keeps only the user id and checks Google's signed token on every request.

### Item 26: decisions (owner)
**An idea only: nothing is built, ask before building. It needs the server of items 24 and 25 first.** The decisions below are the only ones made.
- The board is **public**.
- It is **per theme** (this encourages finishing themes).
- A theme is **finished** when the student has solved every quiz of the theme (played each to the end).
- The student's **best points on each game** count until the end of the theme, so progress feels worthwhile.
- **Showing on the board is the student's choice**: on finishing a theme they are asked.
- **Ranking:** by the **average of the best scores**. Many students will reach 100, so a tie goes to **fewer plays**, then to who **finished earlier**. A second board for "this month" gives new students a chance.
- **The ranking method is also explained in the rank menu itself** (short and clear, English and Turkish; important for fairness).

The owner does not yet know how the board looks or all of its logic.
**Open:** whether Very Hard counts more in the average (the History's overall result does).
**To ask:** what it looks like (mock-ups, in the Word list's notebook look); nicknames.

Suggestions (not decided):
- The student can leave the board and delete the entry at any time.
- Joining is opt-in, with nicknames and no real names. The teacher decides whether a class board is shown.
- The choice is off by default, with a short consent line (a school may need a parent's consent: check).
- A **generated name** (such as a colour, an animal and a number) instead of free-text nicknames: no filter needed and no real name can appear. (With free-text nicknames, a public board needs a nickname filter.)
- When a theme later gets more quizzes, a finisher stays on the board (the entry keeps its date and quizzes).

### Item 26: points to think about
- Other places for a board, not chosen by the owner: per game (many boards, each almost empty, and replays can learn the answers), per level or overall (may reward the most plays), or per class from item 24 (easier to keep fair and safe, can be shown in class).
- A board only reads results already stored by item 24, so it needs no new data once those exist.
- Browser scores can be forged: fine for a class or practice board; a **public board needs the server to re-check answers** (a big job; leave it for later).
- Ranking can discourage weaker students, and for children it is a privacy matter. Gentler: show the top 10 and the person's own place, or rank by **improvement**, or set a **class goal**.

### Item 26: server-side scoring
A code made by the game cannot be trusted: everything in the game is readable. Only a secret on the server can prove something.
- When an online quiz starts, the server gives a one-time **ticket** and notes the start time.
- At the end the game sends the ticket and the **answers**, not the score.
- The server counts the score with the same rules, checks that the time is possible and that the ticket is used once.
- It needs a copy of the question bank on the server and the scoring rules in PHP (Fill spelling, Matching points, time and extra time), kept in step with the game (AGENTS.md rule 11 would need a line). This is a big job.
- Only **online** plays could count. An offline play still counts in the History. Whether a late, unchecked play may count for a class board: later.
- Google sign-in (item 25) lets one account have one entry.

**Honest limit:** questions and answers are readable in the page's files. This can only be made hard, not impossible, unless the server sends questions one by one and never sends answers (a much bigger change that ends offline play). For a children's practice board the limit is acceptable, and the board should say it is for practice.

**Load:** not heavy. Counting one quiz takes milliseconds, even with a whole class finishing together. Watch the database connection limit of shared hosting (short requests, try again later), read only the one quiz's questions (one small file per quiz), and keep top lists ready. The real cost is upkeep. Tickets could go only to signed-in students who chose to be on the board, so most plays never reach the server.

### Item 27: word audio, what is left
The pronunciation buttons, the A1 recordings and the audio workflow are built: `docs/GAME_LANGUAGE_AND_LOOK.md`, "Word audio" and `.gitignore/plans/audio/AUDIO_GUIDE.md`.
- **Recordings.** Current counts and missing words: "Word audio". The A2 grammar-only and "goes well with" words are not made. B1 to C1 have none. A word without a recording shows the muted button and "No audio yet".
- New level words are made with the new Piper (`.gitignore/audio/piper15/make_audio.py`). The guide and `PLAN_audio_words.md` hold the workflow and open decisions.
- The Amy licence question is not settled (`PLAN_audio_words.md`, decision 7).
- **A word with more than one pronunciation is not supported:** the game plays one file per word (`wordAudioFile(word)`) and the Word list shows every meaning.
  - Owner's rule: the theme uses the pronunciation of its own meaning.
  - It needs a file naming rule, a link from each glossary meaning to its file, tool support and a game change.
  - To decide: one button per pronunciation in the Word list? Ask the owner when the first such word appears; no A1 word needs it.
- **The audio folder will move** (the owner will say when and where): change `CONFIG.AUDIO_FOLDER` only ("Word audio" has the steps).
- **Tested by the owner (2026-12-10):** a double-clicked `index.html` works offline, and the game works on a real phone. **Still to test:** Firefox and Safari.
- The browser console shows a 404 for each word with no recording; that is expected. If it ever matters, a generated list of existing files could avoid the 404s.

### Welcome pop-up (item 28)
Built: `docs/GAME_SCREENS.md`, "Screen flow". First text: `docs/archive/ROADMAP_DONE.md`, item 28.

### Item 31: clean-up of leftover files (idea, owner)
- Remove the files that are unused, and the ones that will not be used any more, in the project folders (`game/`, `docs/`, the private `.gitignore/`).
- Not started. Nothing is deleted without the owner's yes: a list comes first, and finished or retired files go to the archive, not to the bin (AGENTS.md rules 16 a and 14).
- Open to ask when it starts: which folders are included, how "will not be used" is decided, and whether a script should find the candidates.

### Open questions (ask the owner before building)
| About | State |
|---|---|
| History (3), Performance (4), Resets (5, 6) | decided and built ("History", "Overall result", "Tips") |
| Next exercise (7) | decided and built: the order, the end-of-category choice, placeholder quizzes included, the Difficulty screen opens with the next quiz marked, the button hidden after the last quiz |
| Credits (8) | done; the order is the one in `CREDITS` (Ahmet, Claude, Enes) |
| Settings (9) | built; texts in docs/DESIGN_STATUS.md. **Open:** whether the results note that SmartBoard mode was on |
| Teacher mode and test maker (10) | **Open:** the "Still to ask" list at the end of item 10 |
| Storage (3 to 6) | **Open:** see below |
| Design (all) | new screens or pop-ups and their texts need the owner's approved names (docs/DESIGN_STATUS.md) |

**Storage question.** Everything is saved in the browser (`localStorage`), like the Settings choices, so it belongs to one device and one browser, and clearing browser data deletes it. Ask whether that is enough, or whether students need it on several devices (that needs accounts and a server, against AGENTS.md rule 2: the game works from the folder, offline).

### Draft design: history, overall calculation, resets, recommendations (owner's ideas)
The history, the overall result, the two reset buttons and the tips are **built** (see their sections). Achievements (item 16) and export / import (item 3) are **not** decided or built.
The first draft of this design: `docs/archive/ROADMAP_DONE.md`, the section of the same name.

### Later, not planned yet: splitting the file
The split into files is done: `game/index.html`, `game/css/`, `game/js/` and `game/data/` (`docs/FILE_MAP.md`, "File map"). Each code file has a Provides / Needs header that the map check verifies.

**Idea, not decided or built: load less data at start.** Today every data file loads when the page opens. The idea: load a theme file only when its quiz starts, with a small manifest listing the real quizzes and a loader that adds a script tag on demand (this also works from a double-clicked folder).
- **Not done now (owner).**
- **When to bring it up:** the data passes about 1 MB, A2 starts, or the game feels slow to open.
- **Cautions:** ask the owner first (AGENTS.md rule 1; AGENTS.md changes only when the owner asks). The gray "Not finished" menu buttons depend on knowing which quizzes exist (`hasRealQuizzes()` reads the loaded keys), so the manifest must stay true. Test as a website and by double-click.
- The teacher mode and test maker (item 10) would live in the game and reuse its question types.
