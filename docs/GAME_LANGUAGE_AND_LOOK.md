# Verba language, theme and sound

## Language (English / Turkish)

Owner. The menus and screens are in English or Turkish. The code is in `game/js/`: `texts.js` holds `I18N`, `language.js` the switching, `core.js` the helpers, `settings.js` the toggle.

### What is translated (owner)

| Translated | Never translated |
|---|---|
| menu elements, buttons, pop-ups, Settings | questions and their options, bank words, Matching words |
| the quiz screen, answer feedback, the results screen | the True / False **answer buttons** (the type *name* "True or False" is translated) |
| the fixed names (Multiple Choice, Easy, level names, …) | topic names, the game name "Verba", level codes (A1 … C1), people's names |

Still English in Turkish mode, as later, separate steps (not started): first the meanings in the "Game words" pop-up, then the answer explanations.

### How it works
- `I18N = { en: {…}, tr: {…} }` holds every text, one key per text (`'type.mc'`, `'timeOutBodyPts'`, …).
- **Both languages must have every key.** English is the fallback; a key missing everywhere logs `Missing text: key` to the console and shows the key.
- `t(key, params)` returns the text in `state.lang`. `{name}` in a text is filled from the params: `t('endTitle', { here })`.
- Keep key names free of `'A1|vocabulary':`-style strings: `check_questions.py` finds topic names by searching the file for them.
- **Only the label texts are in `I18N`; numbers stay in `CONFIG`** (AGENTS.md rule 5):
  - `CONFIG.CATEGORIES`, `TYPES` and `DIFFICULTIES` hold ids (difficulties also `seconds` and `weight`). Their names are `t('category.vocabulary')`, `t('type.mc')`, `t('difficulty.easy')`.
  - `LEVEL_GROUPS` holds `id` and `levels`. The headings and level names are `t('levelGroup.A')`, `t('levelName.A1')`.
- `state.lang` is `'en'` (default) or `'tr'`, saved in `localStorage["lg-lang"]`. `initLanguage()` reads it.

**`setLanguage(lang)`** saves the choice and refreshes everything on screen:

| Call | Refreshes |
|---|---|
| `applyStaticTexts()` | HTML elements: `data-i18n="key"` sets the text, `data-i18n-label="key"` the tooltip and screen reader name |
| `renderMenus()`, `renderDifficultyButtons()` | level, category, type and difficulty buttons |
| `renderTopicButtons()` | on the topic screen (the "Not finished" tags are texts) |
| `refreshBreadcrumb()` | the path line |
| `translateSettings()` | the Settings page |
| `renderResultsContent()` | the results screen, when it is showing |
| `refreshHistoryScreen()`, `refreshVocab()` | the History screens and the Word list |
| (none) | the Dictionary sets its texts each time it opens (`openDictionary()`); the language can't change while it is open |

- **`<html lang>` follows the language**, so Turkish capital letters work (`İ`, `ı` in the uppercase group headings).
- English content carries its own `lang="en"`: the question area (`#quiz-question`), the topic buttons (`renderButtons` item `lang`) and the word list. Add `lang="en"` to any new place that shows English content on a Turkish page.

### Adding a text
1. Add its key to **both** languages in `I18N`.
2. Use `t('key')` in code, or `data-i18n="key"` on the HTML element.
3. A pop-up text is built when the pop-up opens, so it needs no refresh. The language can change on the Settings page and in the welcome pop-up, which are refreshed.

- **Never join sentences from pieces in code** (Turkish word order differs): use one text with `{placeholders}`.
- Do not use a local variable called `t` in a function that also calls `t()`: the local one hides the function. `getNextExercise` and several timer functions have a local `t` but never call `t()`; rename it if they ever need a text. `renderTimer()` uses `timer` for this reason.

### The Language toggle
`languageToggle()`; look: `docs/DESIGN_COMPONENTS.md`, "Language toggle".
- `role="switch"` on a `div` (not a button, so the page's button styles never touch it).
- A tap on a half chooses that side; Left / Right choose a side; Space / Enter switch.
- `refreshSettings()` sets `aria-checked` (`true` = Türkçe) and `aria-label` ("Language: English").
- The names "English" and "Türkçe" always show in their own language (`LANG_NAMES`).

### Quiz and results screens in Turkish
- **Numbers get a comma** (12,5; 6,25; 33,33): `fmt()` changes only the display. Stored numbers, `CONFIG` and any future export keep dots.
- **A record's note is a text key, not a sentence:** `rec.note` is `{ key, params }` (`spellingWarning` with `{ answer, typed }`, `pairsCorrect` with `{ n, total }`, `alsoCorrect` with `{ answer }`), shown with `noteText(note)`.
- **The results screen is built by `renderResultsContent()`** from `state.quiz`. `showResults()` calls it, and `setLanguage()` calls it again (no timer, screen change or confetti).
- **English content inside a Turkish line** (question, correct answer, student's answer, explanation) is wrapped by `englishText()` in `<span lang="en">`. A question text uses `questionNodes()` / `questionSpan()` instead: the same `lang="en"`, plus the dialogue lines (`docs/QUESTION_TYPES.md`, "Dialogues").
- The True / False answer text stays "True" / "False" ("Doğru cevap: True"), like the buttons (owner).
- The quiz header label is the short "Puan"; the results score card shows only the number.

### Testing the language
Check every screen and pop-up in both languages, including:
- every question type in Turkish (also a "Almost!" answer, a wrong one, SmartBoard Fill, partly correct Matching), Time out with extra time, Game over, and results with every status;
- switching the language on the results screen, and the saved choice after a reload;
- the toggle with the keyboard (Left, Right, Space, Enter), phone width (375px, no sideways scroll), light and dark, no console errors.

The "not graded" texts are not reachable in the game: set `CONFIG.UNGRADED_TYPES = ['fill']` in the console.

## Theme, sound and confetti

### Theme
`setTheme`, `initTheme`; chosen in Settings with the Auto / Light / Dark buttons.
- `auto` removes `html[data-theme]`, so CSS follows `prefers-color-scheme`.
- Saved in `localStorage["lg-theme"]`. An inline script in `<head>` applies it before the first paint.

### Trick or Treat, the Halloween theme
Owner. `setHalloween` in `js/theme.js`, the walker in `js/halloween-walker.js`, the look in `css/halloween.css`.
- A whole third theme that **replaces Auto / Light / Dark while it is on**.
- Off by default; a switch row in Settings after Theme; kept in `localStorage["lg-halloween"]` (`'1'` = on).
- `halloweenOn` holds it, and `html[data-halloween]` is `on` or `off`. The `<head>` script sets the attribute before the first paint (no flash).
- In `halloween.css` the tokens are redefined under `html[data-halloween="on"]:root` (the `:root` at the end makes it stronger than the dark theme selectors), and a few outlines are added (2px orange, the token `--line`). Nothing in the other CSS files changes.
- While it is on, the three Theme buttons are disabled (grayed) and the Theme help text becomes "Halloween mode is on. Turn off Trick or Treat to choose Auto, Light or Dark." (`refreshSettings` swaps its text key, so `translateSettings` keeps working).
- The saved Auto / Light / Dark choice is kept and applies again when Halloween is turned off.

### The walker
`startWalker`, `stopWalker`, `sinkWalker`. A hooded figure with a lantern drags a skeleton along the bottom of the page.

**Once per page visit:**
- It starts `CONFIG.HALLOWEEN_WALKER_DELAY_SECONDS` after the page opens.
- On the Settings page, or with a pop-up open, `startWalker` sets `walker.waiting`. `showScreenRaw` (leaving Settings) or `closeModal` then calls `walkerModalClosed`.
- If its time comes during a quiz, it does not appear.
- It crosses once, stops in the middle to look back, tugs the rope now and then, and leaves.
- `walker.done` stays true afterwards, so switching the theme off and on does not repeat it.

**How it is drawn:**
- Inline SVG built in `walkerMarkup()` (no image files), put into the empty `#walker` strip: `position: fixed`, `z-index: -1`. It is behind every screen, so cards cover it and nothing can be tapped.
- The strip is outside all screens: **changing menus never touches it**.
- Everything is computed from one clock (`walker.t`, which adds the time since the last frame, at most 0.05 s, so a hidden tab never makes it jump).
- The speed is always `HALLOWEEN_WALKER_SPEED`, so a wider screen means a longer pass. A faster walk looked like a frantic shuffle: the feet and rope are made for a calm one.
- The feet, bumps and dust follow the distance walked, so nothing slides.

**When a quiz starts while it is on screen** (`startQuiz` asks `sinkWalker(startQuiz)`):
- A 2.2 s script, stretched to the `CONFIG` time: everything eases to a stop; a hole opens in the ground (a gap in the ground line with glowing ends, a beam of light, light on the ground); the lantern flares.
- The figure sinks into the hole (clipped at the ground line) with sparks and dirt flying up, and the lantern light goes out. The rope drags the skeleton to the hole and down, and the hole closes. It never comes back.
- The quiz waits `HALLOWEEN_WALKER_SINK_SECONDS` and then starts, unless the player left the screen meanwhile. A timer is the fallback if the browser pauses animation frames.

**Off and settings:**
- With "reduce motion" on it does not run. Switched off mid-pass, it goes at once.
- All its numbers are in `CONFIG` (`HALLOWEEN_WALKER_*`). To change the look, edit `halloween.css` (tokens, outlines) or the drawing in `walkerMarkup()`.
- **Testing note:** a preview pane may not run animation frames, so the play-through test advances the walker by calling `tickWalker(fakeTime)` itself.

### Sound effects
`initSound`, `getAudio`, `playNote`, `playSound(name)`.
- Web Audio API; notes defined in `SOUNDS` (`correct`, `partial`, `wrong`, `tick`).
- The `AudioContext` is created or resumed on the first `pointerdown` / `keydown` (browser autoplay rules).
- On by default. The Sound switch in Settings (`setMuted`) saves the choice in `localStorage["lg-muted"]` (`'1'` = muted).
- `submitAnswer()` plays `correct` / `partial` / `wrong`.

### Same duration
`setSameDuration`.
- The switch is on the Difficulty screen and in Settings; both always show `state.nav.sameDuration`.
- `setSameDuration(value)` updates the state, `localStorage["lg-same-duration"]` (`'1'` = on), both switches and the seconds on the difficulty buttons.
- `initMenus()` loads the saved value before the first render.
- Settings is not available during a quiz, so the time of a running quiz never changes.

### Settings page internals
`initSettings()`, `openSettings()`, `settingSwitch()`, `settingText()`, `languageToggle()`, `translateSettings()`, `refreshSettings()`, `settingsUi`.
- `initSettings()` builds the page once, at start-up, and keeps references to its controls in `settingsUi`. `openSettings()` only shows the page.
- Every text is made with `settingText()`, which remembers `[node, key, params]` in `settingsUi.texts`. So `translateSettings()` sets them all again in place, and the Language toggle keeps its focus and its slide plays.
- Every setter (`setTheme`, `setHalloween`, `setMuted`, `setSameDuration`, `setSmartBoard`) ends with `refreshSettings()`, which sets the controls from the real values. So a change made anywhere shows everywhere.
- Mode (Student / Teacher): `setMode()` saves `lg-mode` (through `saveGameMode()` in `js/game-lists.js`) and keeps `state.mode`; a browser that cannot save stays in Student mode (the Teacher button is grayed out). The Settings row sits at the top of the Play card; the teacher note shows only in Teacher mode. Nothing else reacts to the mode yet (teacher mode, build plan step 2).
- SmartBoard: `setSmartBoard()` saves `lg-smartboard`. While `state.screen === 'quiz'` its switch is disabled and the note "You can change this between quizzes." shows (a safety guard: the top bar is hidden there anyway).

**To add a setting:**
1. Add its name and help texts to **both** languages of `I18N`.
2. In `initSettings()`, make a row with `settingSwitch(texts, id, nameKey, helpKey, helpParams, onChange)`, put its input into `settingsUi` and its row into one of the three groups.
3. Write a setter like `setSmartBoard()`: set `state`, save to `localStorage` under a new `lg-` key when `save` is true, end with `refreshSettings()`.
4. Add one line to `refreshSettings()`.
5. Load the saved value at start-up (same duration and SmartBoard: `initMenus()`; theme: `initTheme()`; language: `initLanguage()`; sound: where the `sound` object is made).
6. Update every list of settings (`docs/FILE_MAP.md`, "Change together").

### Storage, confetti and motion
- **Storage:** `loadPref` / `savePref` wrap `localStorage` in try/catch. If storage is blocked (private mode, `data:` previews) the game works and simply doesn't remember.
- **Correct animation:** on a correct answer, `submitAnswer()` adds `.pop` to every `.is-correct` element of the question.
- **Confetti** (`launchConfetti`, `stopConfetti`): a `<canvas>` overlay drawn with `requestAnimationFrame` in the five level colors (read from CSS `--lvl-*`). Triggered at the end of `showResults()` for a graded quiz with a final score ≥ `CONFETTI_MIN_SCORE` (80), or ≥ `CONFETTI_MIN_MATCH_SCORE` (75) for Matching. Removed after `CONFETTI_MS`, or by `showScreen()`.
- **Reduced motion:** `prefersReducedMotion()` skips confetti and the walker (`startWalker()` marks it done and never draws it). CSS disables all animations and transitions under `prefers-reduced-motion: reduce`.

### Word audio
One `.mp3` per word in `game/audio/` (owner). The pronunciation buttons are built. The game never needs the private tools; it only plays the files.

| Level | Recordings |
|---|---|
| A1 | all 653 words have one |
| A2 | all 733 words have one |
| B1 | 660 of 675 (2026-12-25) |
| B2 | 71 of 1181 (2026-12-25) |
| C1 | none |

#### Pronunciation button
`js/word-audio.js` (section `WORD AUDIO`; owner's design from mock-ups).
- A small round speaker button right after the word (24px circle, 44px touch area), in every row of the Word list and every card of the "Game words" pop-up.
- Its color is the level accent: a tint and thin outline at rest, a solid fill while the sound plays. The fill lasts exactly as long as the sound (the audio's own `ended` event).
- One word plays at a time. A second tap stops it; so does another word, a new screen (`showScreenRaw`), a closed pop-up (`closeModal`) or a rebuilt list (`renderVocabList`).
- It plays even when the Settings sound switch is off (owner: "of course").
- **Every word has the button.** A word with no recording gets a muted, inactive button and the note ***Coming soon / Yakında*** in italics (`audioMissing`).
- The page cannot read a folder (double-click, offline), so it asks the browser to load the start of each file (`probeWordAudio`): an error means no recording yet. The console shows a 404 for each such word, which is normal. A phone that loads nothing before a tap finds out at the first tap.
- A new recording works with no code change.
- Label: `audioListen` (*Listen to {word}* / *{word} kelimesini dinle*).

#### File names and the audio folder
- **File names** (every tool and the game must use the same rule): the word in lower case, apostrophes removed (*o'clock* → `oclock.mp3`), every other character that is not a letter or digit becomes `-` (*t-shirt* → `t-shirt.mp3`). Only `a-z`, `0-9`, `-`.
- In the game the name comes from ONE function, `wordAudioFile(word)`.
- **A word with two pronunciations** (owner, 2026-12-05: *close*, *use*, *live*): the word's own file keeps the first (`close.mp3`); a meaning said another way has a second file (`close-2.mp3`) and the optional glossary field `"audio": "close-2"` on that meaning.
  - The word's button plays its own file; that meaning gets its own small button after its line in the Dictionary, the Word list and the pop-up (`wordAudioButton(word, file)`).
  - `sync_check.py` fails when an `audio` name has no file. `index.json` lists only the word's own file.
- `game/audio/index.json` maps each glossary word that has a recording to its file. The game does not read it.
- **The folder is set in ONE place,** `CONFIG.AUDIO_FOLDER` (relative to `index.html`, or a full web address). `CONFIG.AUDIO_EXTENSION` is the file ending.
- **To move the recordings** (the owner will announce it): move the folder with its licence and model card files, change `AUDIO_FOLDER`, and update the table in README "Configuration". Nothing else in the game knows the folder. For a web address, test from the website and from a double-clicked `index.html` before relying on it.

#### Voice
- "Amy" (Piper, `en_US-amy-medium`). The licence of Amy's own recordings is not documented (see "Licence and credit").
- Settings chosen by the owner after listening: 48 kbit/s mono 22050 Hz MP3 (about 7 KB per word), speed 1.08 (8 % slower), only the extra silence cut (120 ms before, 300 ms after, fades inside the silence), loudness levelled, no lift.
- The recordings come from two versions of Piper: most A1 files from the older one (retired and deleted), the rest from the new one (`.gitignore/audio/piper15/`; the voice's model card says "Requires Piper 1.5 or higher").

#### Licence and credit
No statement may overclaim (owner).
- Amy was fine-tuned from the NVIDIA Hi-Fi TTS voice of reader 92 (Cori Samuel; CC BY 4.0).
- The voice's model card names `MycroftAI/mimic3-voices` (CC BY-SA 4.0) as its dataset, but that repository does not list an Amy voice, and the Piper project lists the voice among those **without a documented licence**.
- So the licence of Amy's own recordings is NOT settled (not legal advice; `.gitignore/plans/audio/PLAN_audio_words.md`, decision 7). As a precaution the recordings are shared under CC BY-SA 4.0.
- The credit gives the creators' names, the licences with links, a note that the audio was changed, "no warranty" and no claim of endorsement.
- It is in the **About voice** pop-up (button in Credits) and in `game/audio/LICENSE`. **Keep both texts the same** when one changes.
- A copy of the voice's model card (what the credit rests on) is `game/audio/MODEL_CARD_en_US-amy-medium.txt`, hosted with the game. The pop-up links to that copy and to the original card on Hugging Face (`VOICE_LINKS` in `js/topics.js`; the copy's address is built from `CONFIG.AUDIO_FOLDER`).
- Ask someone if the game is ever sold.

#### Making and publishing (private tools)
The guide is `.gitignore/plans/audio/AUDIO_GUIDE.md` (AGENTS.md rule 14). Only the new Piper is used (owner).
1. `piper15/make_audio.py` makes the words of a level into the theme folders of `.gitignore/audio/recordings/<LEVEL>_VOICES/`. It copies an existing file instead of making a word again, and never writes into `game/audio/`.
2. The owner listens. For a wrong word, `piper15/make_fixes.py` makes takes to choose from, and the word gets a row in `audio_pronunciation_log.md`.
3. `publish_audio.ps1` copies the approved files to `game/audio/` and rebuilds `index.json`. It never overwrites a different file silently: it says it already exists, and the owner decides. It also moves the published copies and their takes to `.gitignore/archive/audio/` by itself.

- Since 2026-11-28 a new recording is cut from the end of "Next word: <word>." (owner: better intonation). Older ones are the word alone with a dot (a falling tone).
- An approved recording is never regenerated (Piper is random).
- A word with two pronunciations uses the one of the theme's meaning. A meaning with an `audio` name in the glossary gets its own button; none has one yet.
