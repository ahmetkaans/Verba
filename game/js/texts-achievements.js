/* js/texts-achievements.js - the English and Turkish texts of the achievements; added to the texts of js/texts.js
   Provides: ACH_TEXTS
   Needs: I18N */
'use strict';
/* =========================================================================
 * ACHIEVEMENT TEXTS  (English / Turkish). Same rules as js/texts.js: t(key, params) reads them. Each achievement has a name and a tagline
 * (ach.<id>.name / ach.<id>.tag; the ids are in js/achievements-data.js). Every Turkish text is a first draft: the owner reads every Turkish word
 * before it is final (docs/ROADMAP.md item 16). A hidden achievement shows "?????" (achHidden) until it is earned.
 * ========================================================================= */
const ACH_TEXTS = {
  en: {
    achTitle: 'Achievements', achEarned: 'earned', achHidden: '?????', achUnlocked: 'Achievement unlocked', achUnlockedSecret: 'Secret achievement unlocked', achMore: 'and {n} more',
    'achGroup.g1': 'Getting started', 'achGroup.g2': 'Playing', 'achGroup.g3': 'Scores', 'achGroup.g4': 'Variety', 'achGroup.g5': 'Habits', 'achGroup.g6': 'Words',
    'achGroup.g7': 'Teacher mode', 'achGroup.g8': 'Hidden',
    'ach.firstSteps.name': 'First Steps', 'ach.firstSteps.tag': 'Finish your first quiz.',
    'ach.helloVerba.name': 'Hello, Verba', 'ach.helloVerba.tag': 'Open the Word list.',
    'ach.wordDetective.name': 'Word Detective', 'ach.wordDetective.tag': 'Look a word up in the Dictionary.',
    'ach.warmingUp.name': 'Warming Up', 'ach.warmingUp.tag': 'Finish 10 quizzes.',
    'ach.regular.name': 'Regular', 'ach.regular.tag': 'Finish 25 quizzes.',
    'ach.dedicated.name': 'Dedicated', 'ach.dedicated.tag': 'Finish 50 quizzes.',
    'ach.centurion.name': 'Centurion', 'ach.centurion.tag': 'Finish 100 quizzes.',
    'ach.flawless.name': 'Flawless', 'ach.flawless.tag': 'Score 100 in a quiz.',
    'ach.noMercy.name': 'No Mercy', 'ach.noMercy.tag': 'Score 100 on Very Hard.',
    'ach.comeback.name': 'Comeback', 'ach.comeback.tag': 'Finish a quiz after getting the first three answers wrong.',
    'ach.fourOfAKind.name': 'Four of a Kind', 'ach.fourOfAKind.tag': 'Play every question type.',
    'ach.allGears.name': 'All Gears', 'ach.allGears.tag': 'Play every difficulty.',
    'ach.topicMaster.name': 'Topic Master', 'ach.topicMaster.tag': 'Finish every quiz of one topic.',
    'ach.levelUp.name': 'Level Up', 'ach.levelUp.tag': 'Play a quiz in two different levels.',
    'ach.threeInARow.name': 'Three in a Row', 'ach.threeInARow.tag': 'Play on three days in a row.',
    'ach.weekWarrior.name': 'Week Warrior', 'ach.weekWarrior.tag': 'Play on seven days in a row.',
    'ach.cleanSlate.name': 'Clean Slate', 'ach.cleanSlate.tag': 'Empty your list of missed words after it had 10 words.',
    'ach.secondChance.name': 'Second Chance', 'ach.secondChance.tag': 'Answer a word right that was on your list of missed words.',
    'ach.testPilot.name': 'Test Pilot', 'ach.testPilot.tag': 'Try out a test you made.',
    'ach.classIsOpen.name': 'Class Is Open', 'ach.classIsOpen.tag': 'Share a test code.',
    'ach.lastSecond.name': 'Last Second', 'ach.lastSecond.tag': 'Answer right with less than 3 seconds left.',
    'ach.skipDay.name': 'Skip Day', 'ach.skipDay.tag': 'Skip five questions in one quiz.',
    'ach.nightOwl.name': 'Night Owl', 'ach.nightOwl.tag': 'Finish a quiz after midnight.',
    'ach.speedReader.name': 'Speed Reader', 'ach.speedReader.tag': 'Finish a quiz in under a minute.',
    'ach.spookySeason.name': 'Spooky Season', 'ach.spookySeason.tag': 'Turn on the Halloween theme.',
    'ach.behindTheScenes.name': 'Behind the Scenes', 'ach.behindTheScenes.tag': 'Open the credits.',
    'ach.heisenberg.name': 'Heisenberg', 'ach.heisenberg.tag': 'Be the best cook ever.',
  },
  tr: {
    achTitle: 'Başarımlar', achEarned: 'kazanıldı', achHidden: '?????', achUnlocked: 'Başarım kazanıldı', achUnlockedSecret: 'Gizli başarım kazanıldı', achMore: 've {n} tane daha',
    'achGroup.g1': 'Başlangıç', 'achGroup.g2': 'Oynama', 'achGroup.g3': 'Puanlar', 'achGroup.g4': 'Çeşitlilik', 'achGroup.g5': 'Alışkanlıklar', 'achGroup.g6': 'Kelimeler',
    'achGroup.g7': 'Öğretmen modu', 'achGroup.g8': 'Gizli',
    'ach.firstSteps.name': 'İlk Adımlar', 'ach.firstSteps.tag': 'İlk alıştırmanı bitir.',
    'ach.helloVerba.name': 'Merhaba Verba', 'ach.helloVerba.tag': 'Kelime Listesi\'ni aç.',
    'ach.wordDetective.name': 'Kelime Dedektifi', 'ach.wordDetective.tag': 'Sözlük\'te bir kelime ara.',
    'ach.warmingUp.name': 'Isınma Turu', 'ach.warmingUp.tag': '10 alıştırma bitir.',
    'ach.regular.name': 'Müdavim', 'ach.regular.tag': '25 alıştırma bitir.',
    'ach.dedicated.name': 'Azimli', 'ach.dedicated.tag': '50 alıştırma bitir.',
    'ach.centurion.name': 'Yüzbaşı', 'ach.centurion.tag': '100 alıştırma bitir.',
    'ach.flawless.name': 'Kusursuz', 'ach.flawless.tag': 'Bir alıştırmadan 100 puan al.',
    'ach.noMercy.name': 'Acıma Yok', 'ach.noMercy.tag': 'Çok Zor seviyede 100 puan al.',
    'ach.comeback.name': 'Müthiş Dönüş', 'ach.comeback.tag': 'İlk üç soruyu yanlış yapıp alıştırmayı yine de bitir.',
    'ach.fourOfAKind.name': 'Dörtlü Takım', 'ach.fourOfAKind.tag': 'Dört soru türünü de oyna.',
    'ach.allGears.name': 'Tüm Vitesler', 'ach.allGears.tag': 'Dört zorluk seviyesini de oyna.',
    'ach.topicMaster.name': 'Konu Ustası', 'ach.topicMaster.tag': 'Bir konunun bütün alıştırmalarını bitir.',
    'ach.levelUp.name': 'Seviye Atla', 'ach.levelUp.tag': 'İki farklı seviyede alıştırma oyna.',
    'ach.threeInARow.name': 'Üç Gün Üst Üste', 'ach.threeInARow.tag': 'Üst üste üç gün oyna.',
    'ach.weekWarrior.name': 'Hafta Kahramanı', 'ach.weekWarrior.tag': 'Üst üste yedi gün oyna.',
    'ach.cleanSlate.name': 'Tertemiz', 'ach.cleanSlate.tag': 'Kaçırdığın kelimeler listen 10 kelimeyken listeyi boşalt.',
    'ach.secondChance.name': 'İkinci Şans', 'ach.secondChance.tag': 'Kaçırdığın kelimeler listendeki bir kelimeyi doğru cevapla.',
    'ach.testPilot.name': 'Deneme Sürüşü', 'ach.testPilot.tag': 'Hazırladığın bir testi dene.',
    'ach.classIsOpen.name': 'Sınıf Açık', 'ach.classIsOpen.tag': 'Bir test kodunu paylaş.',
    'ach.lastSecond.name': 'Son Saniye', 'ach.lastSecond.tag': 'Süre bitmeden 3 saniyeden az kala doğru cevap ver.',
    'ach.skipDay.name': 'Okul Tatili', 'ach.skipDay.tag': 'Tek bir alıştırmada beş soruyu atla.',
    'ach.nightOwl.name': 'Gece Kuşu', 'ach.nightOwl.tag': 'Gece yarısından sonra bir alıştırma bitir.',
    'ach.speedReader.name': 'Şimşek', 'ach.speedReader.tag': 'Bir alıştırmayı bir dakikadan kısa sürede bitir.',
    'ach.spookySeason.name': 'Cadılar Bayramı', 'ach.spookySeason.tag': 'Cadılar Bayramı temasını aç.',
    'ach.behindTheScenes.name': 'Emektar', 'ach.behindTheScenes.tag': 'Emeği geçenleri aç.',
    'ach.heisenberg.name': 'Heisenberg', 'ach.heisenberg.tag': 'Gelmiş geçmiş en iyi aşçı ol.',
  },
};
Object.assign(I18N.en, ACH_TEXTS.en);
Object.assign(I18N.tr, ACH_TEXTS.tr);
