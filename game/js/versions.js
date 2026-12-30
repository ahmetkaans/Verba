/* js/versions.js - the version list ("What's new?") and its pop-up, opened by the button next to Credits
   Provides: VERSIONS, WHATS_NEW_MONTHS, versionDate, versionNode, openWhatsNew, initWhatsNew
   Needs: ICONS, el, t, state, $, openModal, closeModal, accountEnabled */
'use strict';
/* =========================================================================
 * VERSIONS  (docs/ROADMAP.md, Roadmap item 29; owner's request and mock-up, 2026-11-24)
 * A hand-written list of versions in very plain words for players, newest first: a version number, a date, a tagline and the list of what
 * the game offers or what changed. It is NOT the developer's CHANGELOG.md. A new entry is written only when the owner says "release vX.Y":
 * add it at the TOP of VERSIONS, in both languages (the owner reviews every Turkish word). Say only what a player can see: no unfinished
 * parts, no developer features (Grammar, the locked levels, the welcome pop-up).
 * ========================================================================= */
const VERSIONS = [
  {
    id: 'v2.0',
    date: '2026-12-30',
    signIn: true,   // shown only where sign-in is offered (accountEnabled): never promise the public what it cannot use
    tagline: { en: 'Verba on every device', tr: 'Verba her cihazda' },
    features: {
      en: [
        'Sign in with Google (in Standard Mode) to keep your games, achievements and settings on all your devices. The game works without it.',
        'Your account card shows your photo, games played, achievements, average score and whether everything is synced.',
        'When you open Verba, it welcomes you back by name.',
        'Verba has a new address: verbagame.org.',
        'On a phone, you can add Verba to your Home Screen from Settings.',
        'Without internet, Verba tells you, and lets you finish the game you are playing.',
        'After you answer in Multiple Choice or Fill in the Blanks, you hear the word.',
        'With the game in Turkish, A1 word meanings are in Turkish.',
        'Child Mode shows Easy to Very Hard for each theme, and five stars when you finish one.',
        'Easier on a phone: no accidental zoom, and clearer word cards.',
        'Share codes are deleted two years after their last use. The Privacy Notice and Terms of Use are in Credits.',
      ],
      tr: [
        'Google ile giriş yap (Standart Mod\'da): oyunların, başarımların ve ayarların tüm cihazlarında olsun. Oyun giriş yapmadan da çalışır.',
        'Hesap kartında fotoğrafın, oynadığın oyun sayısı, başarımların, ortalama puanın ve her şeyin eşitlenip eşitlenmediği görünür.',
        'Verba\'yı açtığında seni adınla karşılar.',
        'Verba\'nın yeni adresi: verbagame.org.',
        'Telefonda Ayarlar\'dan Verba\'yı Ana Ekran\'a ekleyebilirsin.',
        'İnternet yokken Verba bunu söyler ve oynadığın oyunu bitirmene izin verir.',
        'Çoktan Seçmeli veya Boşluk Doldurma sorusunu cevapladıktan sonra kelimeyi duyarsın.',
        'Oyun Türkçeyken A1 kelimelerinin anlamları Türkçe görünür.',
        'Çocuk Modu\'nda her temada Kolay\'dan Çok Zor\'a kadar yazar; tema bitince beş yıldız olur.',
        'Telefonda daha rahat: yanlışlıkla yakınlaşma yok, kelime kartları daha net.',
        'Paylaşım kodları son kullanımından iki yıl sonra silinir. Gizlilik Bildirimi ve Kullanım Koşulları Emeği Geçenler\'de.',
      ],
    },
  },
  {
    id: 'v1.6',
    date: '2026-12-29',
    tagline: { en: 'Child Mode', tr: 'Çocuk Modu' },
    features: {
      en: [
        'New Child Mode: a simpler screen with bigger buttons, made for children.',
        'Children tap a theme and play; stars show how far they have got.',
        'Choose it on the first screen or in Settings.',
      ],
      tr: [
        'Yeni Çocuk Modu: çocuklar için daha sade ekran ve daha büyük düğmeler.',
        'Temaya dokun ve oyna; yıldızlar ne kadar ilerlediğini gösterir.',
        'İlk ekrandan ya da Ayarlar\'dan seçebilirsin.',
      ],
    },
  },
  {
    id: 'v1.5',
    date: '2026-12-29',
    tagline: { en: 'C1 and academic words', tr: 'C1 ve akademik kelimeler' },
    features: {
      en: [
        'C1 Vocabulary is ready: learn words in 24 new themes.',
        'The Academic Word List is here: 570 words for university English, in 10 stages.',
        'Academic words are also in the Dictionary, and the ones you miss are saved in your Word list.',
        'Audio for most C1 words and some academic words is coming soon.',
        'You can now hear most B2 words.',
        'Answering moves more smoothly, and on a keyboard you can answer with the keys A to D.',
        'Matching now fits small phones.',
        'Your score no longer drops below 0.',
      ],
      tr: [
        'C1 Kelime Bilgisi hazır: 24 yeni temayla kelime öğren.',
        'Akademik Kelime Listesi geldi: üniversite İngilizcesi için 570 kelime, 10 aşamada.',
        'Akademik kelimeler artık sözlükte de var, kaçırdıkların da kelime listende saklanıyor.',
        'C1 kelimelerinin çoğunun ve bazı akademik kelimelerin sesi yakında geliyor.',
        'Artık B2 kelimelerinin çoğunu dinleyebilirsin.',
        'Cevap verirken geçişler daha akıcı, klavyede A, B, C, D tuşlarıyla da cevap verebilirsin.',
        'Eşleştirme artık küçük telefonlara da sığıyor.',
        'Puanın artık 0\'ın altına düşmüyor.',
      ],
    },
  },
  {
    id: 'v1.4',
    date: '2026-12-25',
    tagline: { en: 'A fresh new look', tr: 'Yepyeni bir görünüm' },
    features: {
      en: [
        'A trophy button at the top opens your achievements, now with drawings and progress bars.',
        'A finished theme now gets a tick: play all four question types in it.',
        'On computers the quiz is bigger, and the explanation sits beside the question.',
        'Fill in the Blanks is easier to read on phones, and your answer now moves into the sentence.',
        'The words of a game are now cards that you can flip through.',
        'The Dictionary and My playlist are now full pages, and the Dictionary remembers your recent words.',
        'Your History is shorter and easier to scan.',
        'Harder quizzes still count more in your overall result, but the difference is smaller.',
        'New menus, page animations and an opening animation.',
      ],
      tr: [
        'Üstteki kupa düğmesi başarımlarını açıyor. Artık çizimler ve ilerleme çubukları da var.',
        'Bitirdiğin temaya artık bir tik geliyor: o temada dört soru türünü de oyna.',
        'Bilgisayarda sorular artık daha büyük, açıklama da sorunun yanında duruyor.',
        'Boşluk doldurma telefonda daha rahat okunuyor, cevabın da artık cümlenin içine yerleşiyor.',
        'Bir alıştırmanın kelimeleri artık tek tek çevirebileceğin kartlar halinde.',
        'Sözlük ve alıştırma listem artık ayrı birer sayfa. Sözlük son aradığın kelimeleri de hatırlıyor.',
        'Geçmişin artık daha kısa ve bir bakışta anlaşılıyor.',
        'Zor alıştırmalar genel sonucunda yine daha çok sayılıyor, ama aradaki fark artık daha küçük.',
        'Yeni menüler, sayfa geçiş animasyonları ve bir açılış animasyonu.',
      ],
    },
  },
  {
    id: 'v1.3',
    date: '2026-12-22',
    tagline: { en: 'B1 and B2 are here', tr: 'B1 ve B2 geldi' },
    features: {
      en: [
        'B1 and B2 Vocabulary are ready: learn words in 42 new themes.',
        'Audio for most B2 words is coming soon.',
        'Earn achievements as you play.',
        'The game now remembers the words you miss and keeps them in your Word list.',
        'Teachers can make their own tests and share them with a code.',
        'Many A1 and A2 questions are now clearer and fairer.',
        'You can now hear more A1 words.',
      ],
      tr: [
        'B1 ve B2 Kelime Bilgisi hazır: 42 yeni temayla kelime öğren.',
        'B2 kelimelerinin çoğunun sesi yakında geliyor.',
        'Oynadıkça başarımlar kazan.',
        'Oyun artık kaçırdığın kelimeleri aklında tutuyor. Onları kelime listesinde bulabilirsin.',
        'Öğretmenler kendi testlerini hazırlayıp bir kodla paylaşabilir.',
        'Birçok A1 ve A2 sorusu artık daha açık ve adil.',
        'Artık daha fazla A1 kelimesinin nasıl okunduğunu dinleyebilirsin.',
      ],
    },
  },
  {
    id: 'v1.2',
    date: '2026-12-10',
    tagline: { en: 'Make your own playlist', tr: 'Kendi alıştırma listeni yap' },
    features: {
      en: [
        'Build your own playlist: add games, put them in order and play them one after another.',
        'Teachers can share a list with a six-digit code. Students type the code and play the games the teacher chose.',
        'In your History, switch between all your plays and the ones from your teacher.',
        'Matching is easier: tap either side first.',
        'A new home screen: the title and the Word list, Dictionary and My playlist buttons sit together at the top.',
        'New level buttons that glow in the colour of each level.',
      ],
      tr: [
        'Kendi alıştırma listeni oluştur: alıştırma ekle, sırala ve birbiri ardına oyna.',
        'Öğretmenler listeyi altı haneli bir kodla paylaşabilir. Öğrenciler kodu yazıp öğretmenin seçtiği alıştırmaları oynar.',
        'Geçmişinde tüm oyunların ile öğretmeninden gelenler arasında geçiş yap.',
        'Eşleştirme daha kolay: istediğin taraftan başlayıp dokunabilirsin.',
        'Yeni ana ekran: başlık ile Kelime Listesi, Sözlük ve Alıştırma listem düğmeleri üstte bir arada.',
        'Her seviyenin renginde parlayan yeni seviye düğmeleri.',
      ],
    },
  },
  {
    id: 'v1.1',
    date: '2026-11-30',
    tagline: { en: 'A2 is here', tr: 'A2 geldi' },
    features: {
      en: [
        'A2 Vocabulary is ready: learn words in 15 new themes, like Food and Cooking or Health and Body.',
        'Press the pronunciation button to hear how the A2 words sound.',
        'Try the new Dictionary: start typing a word to see its meanings and level, and hear it.',
        'Many questions, explanations and word meanings are now clearer and more natural.',
        'In Hard and Very Hard Matching, many clues are new and make you think about the meaning.',
        'On phones, the blank now stays above the keyboard.',
        'In a conversation, each speaker now has a separate line.',
      ],
      tr: [
        'A2 Kelime Bilgisi hazır: 15 yeni temayla kelime öğren. Örneğin Food and Cooking ya da Health and Body.',
        'Telaffuz düğmesine basıp A2 kelimelerinin nasıl okunduğunu dinle.',
        'Yeni sözlük özelliğini dene: bir kelime yazmaya başla, anlamlarını ve seviyesini gör, nasıl okunduğunu dinle.',
        'Birçok soru, açıklama ve kelime anlamı artık daha açık ve doğal.',
        'Zor ve Çok Zor eşleştirmede birçok ipucu yenilendi ve artık anlamı düşünmeni istiyor.',
        'Telefonda boşluk artık klavyenin üstünde kalıyor.',
        'Konuşmalarda her konuşmacının sözü artık ayrı bir satırda.',
      ],
    },
  },
  {
    id: 'v1.0',
    date: '2026-11-24',
    tagline: { en: 'The first version of Verba', tr: 'Verba\'nın ilk sürümü' },
    features: {
      en: [
        'Choose your level, from A1 to C1. Only A1 is ready now. More is coming.',
        'Learn words in 15 themes, like Greetings and Feelings or Food and Drink.',
        'Try four kinds of questions: Multiple Choice, Fill in the Blanks, True or False and Matching.',
        'Pick how hard it is: Easy, Medium, Hard or Very Hard. Harder quizzes give you less time.',
        'Watch the timer. Time is up? Take 10 more seconds or skip the question.',
        'See your score after every quiz, with all your mistakes and a short explanation.',
        'Press "Next exercise" to go straight to the next quiz.',
        'Open the Word list to read the meaning of every word.',
        'Press the pronunciation button to hear how a word sounds.',
        'See the words of a quiz before you start it.',
        'Look at your History, your overall result and tips made for you.',
        'Choose light, dark or automatic colors. There is also a Halloween look.',
        'Use the menus in English or in Turkish. Questions always stay in English.',
        'Turn on SmartBoard mode to tap a word instead of typing it.',
        'Turn the sounds on or off, and give every question the same time if you like.',
      ],
      tr: [
        'Seviyeni seç, A1\'den C1\'e kadar. Şimdilik yalnızca A1 hazır, diğer seviyeler yolda.',
        '15 farklı temayla kelime öğren. Örneğin Greetings and Feelings ya da Food and Drink.',
        'Dört tür soruyu dene: Çoktan Seçmeli, Boşluk Doldurma, Doğru veya Yanlış ve Eşleştirme.',
        'Zorluğu seç: Kolay, Orta, Zor ya da Çok Zor. Zorluk arttıkça süre kısalır.',
        'Süreyi izle. Süre doldu mu? 10 saniye daha al ya da soruyu atla.',
        'Her alıştırmadan sonra puanını, hatalarını ve kısa açıklamaları gör.',
        '"Sonraki alıştırma" düğmesine basıp hemen devam et.',
        'Kelime Listesi\'nde her kelimenin anlamını oku.',
        'Telaffuz düğmesine basıp kelimenin nasıl okunduğunu dinle.',
        'Bir alıştırmaya başlamadan önce o alıştırmanın kelimelerini gör.',
        'Geçmişine, genel sonucuna ve sana özel ipuçlarına göz at.',
        'Açık, koyu ya da otomatik renkleri seç. Bir de Cadılar Bayramı görünümü var.',
        'Menüleri İngilizce ya da Türkçe kullan. Sorular her zaman İngilizce kalır.',
        'İstersen akıllı tahta modunu aç: yazmak yerine bir kelimeye dokunursun.',
        'Sesleri aç ya da kapat; istersen her soruya aynı süreyi ver.',
      ],
    },
  },
];

const WHATS_NEW_MONTHS = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
};

// "2026-11-24" -> "24 November 2026" / "24 Kasım 2026".
function versionDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${WHATS_NEW_MONTHS[state.lang][m - 1]} ${y}`;
}

// One version: the number, the date, the tagline and the list. The newest is an open card with the "Latest" tag; older ones are
// folded rows (<details>) that open when pressed.
function versionNode(v, isLatest) {
  const lang = state.lang;
  const list = el('ul', { class: 'wn-list' }, v.features[lang].map((text) => {
    const mark = el('span', { class: 'wn-mark', 'aria-hidden': 'true' });
    mark.innerHTML = ICONS.check;
    return el('li', {}, [mark, el('span', { text })]);
  }));
  if (isLatest) {
    return el('section', { class: 'wn-ver is-latest' }, [
      el('div', { class: 'wn-head' }, [
        el('span', { class: 'wn-badge', text: v.id }),
        el('span', { class: 'wn-new', text: t('whatsNewLatest') }),
        el('span', { class: 'wn-date', text: versionDate(v.date) }),
      ]),
      el('h3', { class: 'wn-tagline', text: v.tagline[lang] }),
      list,
    ]);
  }
  return el('details', { class: 'wn-ver' }, [
    el('summary', {}, [
      el('span', { class: 'wn-badge', text: v.id }),
      el('span', { class: 'wn-sum', text: v.tagline[lang] }),
      el('span', { class: 'wn-date', text: versionDate(v.date) }),
    ]),
    list,
  ]);
}

function openWhatsNew() {
  openModal({
    title: t('whatsNew'),
    body: el('div', { class: 'wn' }, VERSIONS.filter((v) => !v.signIn || accountEnabled()).map((v, i) => versionNode(v, i === 0))),
    dismissible: true,
    buttons: [{ label: t('close'), primary: true, class: 'pill', onClick: closeModal }],
  });
}

// The "What's new?" button in the footer, next to Credits (its text is a static text: data-i18n="whatsNew").
function initWhatsNew() {
  $('#whatsnew-icon').innerHTML = ICONS.sparkles;
  $('#whatsnew-btn').addEventListener('click', openWhatsNew);
}
