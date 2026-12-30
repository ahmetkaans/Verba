/* js/texts-account.js - the English and Turkish texts of Google sign-in; added to the texts of js/texts.js
   Provides: ACCOUNT_TEXTS
   Needs: I18N */
'use strict';
/* =========================================================================
 * ACCOUNT TEXTS  (English / Turkish). Same rules as js/texts.js. The owner reads every Turkish word before it is final.
 * accountChild is the owner's own wording (2026-12-30).
 * ========================================================================= */
const ACCOUNT_TEXTS = {
  en: {
    accountName: 'Your account',
    accountAdult: 'I am 18 or older.', accountSignIn: 'Sign in with Google',
    accountAcceptStart: 'By signing in you accept the ', accountAcceptAnd: ' and ', accountAcceptEnd: '.',
    accountHead: 'Take Verba with you', accountFree: 'Optional. The game works without it.', accountPerkDevice: 'Any device', accountPerkTrophy: 'Achievements', accountPerkLock: 'No password for us',
    accountGames: 'games played', accountTrophies: 'achievements', accountAverage: 'average score',
    accountSynced: 'Synced', accountSyncing: 'Syncing…', accountToSync: 'To be synced',
    accountWelcomeBack: 'Welcome back,',
    accountChild: 'Your progress in child mode is saved on your account because you confirmed that you are 18 or over 18 when you signed in.',
    accountSkip: 'Continue without signing in', accountWait: 'Please wait…', accountSavedNote: 'Saved to your account.',
    accountSignOut: 'Sign out', accountDeleteData: 'Delete my data', accountDeleted: 'Your account data was deleted.',
    accountCombineTitle: 'Combine your games?', accountCombineBody: 'This browser already has games. Add them to your account? "Not now" leaves you signed out and changes nothing.',
    accountCombineYes: 'Add them', accountCombineNo: 'Not now',
    accountOutBody: 'Remove your games from this browser too? They stay in your account. On a shared computer, remove them.', accountRemove: 'Remove', accountKeep: 'Keep',
    accountDeleteTitle: 'Delete my data?', accountDeleteBody: 'This permanently deletes everything Verba saved for your Google account and your Verba sign-in.\nYour Google account itself is not touched, and the games in this browser stay. This cannot be undone.', accountDeleteYes: 'Delete',
    accountErrPopup: 'Your browser blocked the Google window. Allow pop-ups for this page and try again.', accountErrSignIn: 'Signing in did not work. Please try again.',
    accountErrNetwork: 'No connection. It will be saved when you are online.', accountErrSave: 'Your data could not be saved to your account. It stays in this browser.',
    accountErrNewer: 'Your account was saved by a newer version of Verba. Reload the page.', accountErrRead: 'The saved copy in your account could not be read. Nothing was changed.',
    accountErrFull: 'This browser has no space left to save.', accountErrKeep: 'Your newest games are not saved to your account yet, so nothing was removed. Try again when you are online.',
    accountErrDelete: 'Your data could not be deleted. Please try again.',
    accountInApp: 'To sign in, open this page in Chrome or Safari.', accountCopy: 'Copy link', accountCopied: 'Link copied.',
    accountSheetTerms: 'Terms', accountSheetPrivacy: 'Privacy', accountSheetOther: 'TR', accountSheetOtherLabel: 'Türkçe oku',
  },
  tr: {
    accountName: 'Hesabın',
    accountAdult: '18 yaşında ya da daha büyüğüm.', accountSignIn: 'Google ile oturum açın',
    accountAcceptStart: 'Giriş yaparak ', accountAcceptAnd: '\'nı ve ', accountAcceptEnd: '\'ni kabul edersin.',
    accountHead: 'Verba her yerde seninle', accountFree: 'İsteğe bağlı. Oyun onsuz da çalışır.', accountPerkDevice: 'Her cihazda', accountPerkTrophy: 'Başarımlar', accountPerkLock: 'Şifre bizde yok',
    accountGames: 'oynanan oyun', accountTrophies: 'başarım', accountAverage: 'ortalama puan',
    accountSynced: 'Eşitlendi', accountSyncing: 'Eşitleniyor…', accountToSync: 'Eşitlenecek',
    accountWelcomeBack: 'Tekrar hoş geldin,',
    accountChild: 'Çocuk modundaki ilerlemen hesabına kaydedilir çünkü giriş yaptığında 18 yaşından büyük olduğunu onayladın.',
    accountSkip: 'Giriş yapmadan devam et', accountWait: 'Lütfen bekle…', accountSavedNote: 'Hesabına kaydedildi.',
    accountSignOut: 'Çıkış yap', accountDeleteData: 'Verilerimi sil', accountDeleted: 'Hesap verilerin silindi.',
    accountCombineTitle: 'Oyunların birleştirilsin mi?', accountCombineBody: 'Bu tarayıcıda oyunlar var. Hesabına eklensin mi? "Şimdi değil" dersen giriş yapılmaz ve hiçbir şey değişmez.',
    accountCombineYes: 'Ekle', accountCombineNo: 'Şimdi değil',
    accountOutBody: 'Oyunların bu tarayıcıdan da silinsin mi? Hesabında kalır. Ortak bir bilgisayarda sil.', accountRemove: 'Sil', accountKeep: 'Kalsın',
    accountDeleteTitle: 'Verilerin silinsin mi?', accountDeleteBody: 'Verba\'nın Google hesabın için kaydettiği her şey ve Verba girişin kalıcı olarak silinir.\nGoogle hesabına dokunulmaz, bu tarayıcıdaki oyunlar da kalır. Bu geri alınamaz.', accountDeleteYes: 'Sil',
    accountErrPopup: 'Tarayıcın Google penceresini engelledi. Bu sayfa için açılır pencerelere izin verip tekrar dene.', accountErrSignIn: 'Giriş yapılamadı. Lütfen tekrar dene.',
    accountErrNetwork: 'Bağlantı yok. Çevrim içi olduğunda kaydedilecek.', accountErrSave: 'Verilerin hesabına kaydedilemedi. Bu tarayıcıda duruyor.',
    accountErrNewer: 'Hesabın daha yeni bir Verba sürümüyle kaydedilmiş. Sayfayı yenile.', accountErrRead: 'Hesabındaki kayıtlı kopya okunamadı. Hiçbir şey değiştirilmedi.',
    accountErrFull: 'Bu tarayıcıda kaydedecek yer kalmadı.', accountErrKeep: 'Son oyunların henüz hesabına kaydedilmedi, bu yüzden hiçbir şey silinmedi. Çevrim içi olunca tekrar dene.',
    accountErrDelete: 'Verilerin silinemedi. Lütfen tekrar dene.',
    accountInApp: 'Giriş yapmak için bu sayfayı Chrome veya Safari\'de aç.', accountCopy: 'Bağlantıyı kopyala', accountCopied: 'Bağlantı kopyalandı.',
    accountSheetTerms: 'Koşullar', accountSheetPrivacy: 'Gizlilik', accountSheetOther: 'EN', accountSheetOtherLabel: 'Read in English',
  },
};
Object.assign(I18N.en, ACCOUNT_TEXTS.en);
Object.assign(I18N.tr, ACCOUNT_TEXTS.tr);
