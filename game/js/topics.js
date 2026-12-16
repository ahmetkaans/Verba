/* js/topics.js - topic names, credits, the two lists the data files fill, lorem words, icons
   Provides: getTopics, DEFAULT_TOPICS, TOPICS_BY_SECTION, CREDITS, VOICE_LINKS, QUESTION_BANK, GLOSSARY, LOREM_WORDS, ICONS, GRAMMAR
   Needs: GAME_DATA, CONFIG, state */
'use strict';
/* =========================================================================
 * TOPICS AND DATA (topic names, credits, the JSON blocks, lorem words, icons)
 * ========================================================================= */
// Placeholder topic names, used for every level/category without its own list.
const DEFAULT_TOPICS = [
  'Lorem Ipsum', 'Dolor Sit', 'Amet Consectetur', 'Adipiscing Elit', 'Sed Eiusmod',
  'Tempor Incididunt', 'Labore Dolore', 'Magna Aliqua', 'Enim Minim', 'Veniam Nostrud',
];

// Real topic names per section. Key: `${level}|${category}`. Order = button order.
const TOPICS_BY_SECTION = {
  'A1|vocabulary': [
    'Greetings and Feelings',
    'Numbers and Amounts',
    'People and Family',
    'School and Classroom',
    'Time and Dates',
    'Home and Daily Routine',
    'Food and Drink',
    'Clothes and Colors',
    'Town and Shopping',
    'Free Time and Sports',
    'Body and Health',
    'Nature and Animals',
    'Travel and the World',
    'Jobs and Technology',
    'Learning and Ideas',
  ],
  'A1|grammar': [
    'To be (am / is / are)',
    'A / an / the',
    'Present simple',
    'Present continuous',
    'Past simple of "to be" (was / were)',
    'Past simple',
    'Going to',
    'Imperatives',
    "Can / can't / could / couldn't",
    'Questions (yes/no and wh-)',
    'There is / there are',
    'How much / how many (countable and uncountable)',
    'Personal pronouns',
    "Possessives (my, mine, 's)",
    'This / that / these / those',
    'Adjectives with very / really',
    'Comparatives and superlatives',
    'Adverbs of frequency',
    'Prepositions of place',
    'Prepositions of time (in / on / at)',
    "Like / love / hate + -ing and I'd like",
  ],
  'A2|vocabulary': [
    'Personality and Relationships',
    'Daily Life and Habits',
    'Home and Household',
    'Food and Cooking',
    'Shopping and Money',
    'Clothes and Appearance',
    'Health and Body',
    'School and Learning',
    'Work and Careers',
    'Travel and Transport',
    'Places and Directions',
    'Weather, Nature and Environment',
    'Free Time and Entertainment',
    'Media, Technology and Communication',
    'Opinions, Ideas and Experiences',
  ],
  'B1|vocabulary': [
    'Personality and Feelings',
    'Relationships and Life Events',
    'Home and Cooking',
    'Shopping and Money',
    'Clothes and Appearance',
    'Health and Body',
    'School and Learning',
    'Work and Business',
    'Travel and Places',
    'Nature and Environment',
    'Sport and Free Time',
    'Arts and Entertainment',
    'Media and Technology',
    'Crime, Safety and Conflict',
    'Society, Politics and Beliefs',
    'Opinions and Communication',
    'Describing Things',
    'Ideas, Facts and Change',
  ],
  'B2|vocabulary': [
    'Travel, Tourism and Places',
    'Personality and Character',
    'Feelings and Reactions',
    'Relationships and Family Life',
    'Home, Food and Daily Life',
    'Shopping, Money and Finance',
    'Clothes, Appearance and Fashion',
    'Health, Medicine and the Body',
    'Education and Learning',
    'Work and Careers',
    'Business and Organizations',
    'Environment and Nature',
    'Sport, Leisure and Hobbies',
    'Arts, Media and Entertainment',
    'Science and Research',
    'Technology and Computers',
    'Crime, Law and Conflict',
    'Politics, Government and Society',
    'Communication and Opinion',
    'Describing Things',
    'Quality, Degree and Importance',
    'Change and Development',
    'Cause, Effect and Problems',
    'Ideas, Facts and Evidence',
  ],
  'C1|vocabulary': [
    'Personality and Character',
    'Feelings and Reactions',
    'Relationships and Life Stages',
    'Home, Food and Shopping',
    'Health and Medicine',
    'Education and Learning',
    'Work and Careers',
    'Business and Companies',
    'Money and the Economy',
    'Travel, Places and Transport',
    'Nature and Environment',
    'Science and Research',
    'Technology and the Internet',
    'Arts, Literature and Design',
    'Media and Entertainment',
    'Sport and Free Time',
    'Government and Politics',
    'Society, Identity and Beliefs',
    'Law and Crime',
    'War and Conflict',
    'Communication and Argument',
    'Change, Growth and Decline',
    'Problems, Risks and Solutions',
    'Describing Things and Degree',
  ],
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 5.2A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.1 4.1M6.6 6.7C3.6 8.5 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="M3 3l18 18"/></svg>',
};

function getTopics(nav) {
  if (nav.category === 'test') return [state.testNow ? state.testNow.name : ''];   // a teacher-made test (js/test-play.js): its own name is the only topic
  return TOPICS_BY_SECTION[`${nav.level}|${nav.category}`] || DEFAULT_TOPICS;
}

// The Credits pop-up: each person's name (not translated) and the key of the tagline under it (texts in I18N, both languages; owner's wording, 2026-11-19).
const CREDITS = [
  { name: 'Ahmet Kaan Sarılarlı', role: 'credits.ahmet' },
  { name: 'Claude', role: 'credits.claude' },
  { name: 'Enes Miraç Ateş', role: 'credits.enes' },
];

// The links in the "About voice" pop-up (js/dialogs.js openVoiceCredit): a text key (translated) or a fixed label (a licence name), and the address.
// The licences ask for a link to the material and to the licence (CC BY 4.0 for the Hi-Fi TTS dataset, CC BY-SA 4.0 for the repository the model card names; Amy's own licence is not documented); the text of the pop-up is in I18N 'voice.*'.
const VOICE_LINKS = [
  { key: 'voice.linkData', url: 'https://www.openslr.org/109/' },
  { key: 'voice.linkVoice', url: 'https://github.com/MycroftAI/mimic3-voices' },
  // the model card of the voice: the original on the internet, and our own copy hosted with the game (owner, 2026-11-23); the copy is in the audio folder,
  // so its address is built from CONFIG.AUDIO_FOLDER (the only place that knows the folder, same rule as wordAudioUrl() in js/word-audio.js)
  { key: 'voice.linkCardOnline', url: 'https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/amy/medium/MODEL_CARD' },
  { key: 'voice.linkCardCopy', url: CONFIG.AUDIO_FOLDER.replace(/\/?$/, '/') + 'MODEL_CARD_en_US-amy-medium.txt' },
  { label: 'Piper', url: 'https://github.com/rhasspy/piper' },                    // the program that made the recordings: the first version (archived) ...
  { label: 'Piper (OHF-Voice)', url: 'https://github.com/OHF-Voice/piper1-gpl' }, // ... and its successor (owner, 2026-11-23: both links, while the recordings come from both versions)
  { label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
  { label: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' },
];

// Real questions and the glossary come from the files of data/ (loaded before this script, see index.html).
const QUESTION_BANK = GAME_DATA.questions;
const GLOSSARY = GAME_DATA.glossary;
const GRAMMAR = GAME_DATA.grammar;   // grammar pop-ups, key "level|grammar|topic" (data/grammar/)

const LOREM_WORDS = Array.from(new Set((
  'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et ' +
  'dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea ' +
  'commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur ' +
  'excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'
).split(' ')));

// Inline SVG icons: the tree and Settings buttons in the top bar and the theme buttons in Settings (stroke uses currentColor).
const ICONS = {
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
  questionMark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 9a3 3 0 1 1 4.5 2.6c-.9.6-1.5 1.1-1.5 2.4"/><path d="M12 18h.01"/></svg>',
  auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
  light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>',
  history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
  puzzle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4v5h-5"/></svg>',
  tree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5.5 12H9l-4 6h14l-4-6h3.5z"/><path d="M12 18v3"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 5.2A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.1 4.1M6.6 6.7C3.6 8.5 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="M3 3l18 18"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>',
  volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  playlist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 5.2v1.6l1.6-.8z" fill="currentColor"/><path d="M3 11.2v1.6l1.6-.8z" fill="currentColor"/><path d="M3 17.2v1.6l1.6-.8z" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  modeStudent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>',
  modeTeacher: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H4z"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',
  checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v5h7V3"/><path d="M8 21v-7h8v7"/></svg>',
  volume2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
};

