/* js/cloud.js - the only file that knows Firebase (another service could replace it). Google's code is loaded only when it is
   needed: after the "18 or older" tick, or at start-up for someone who is signed in here. One record per player: users/{uid}.
   Provides: cloudLink
   Needs: CONFIG */
'use strict';
/* =========================================================================
 * CLOUD  (rules: firestore.rules)
 * load()            gets Google's code; restore() -> the signed-in player or null; signIn() (from a tap: it opens a window)
 * update(uid, fn)   one transaction: fn(record or null) -> the new record, or null to write nothing
 * destroy(uid)      the record and the sign-in itself; signOut()
 * ========================================================================= */
const cloudLink = (() => {
  let loading = null;
  let auth = null;
  let db = null;

  const addScript = (name) => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = CONFIG.FIREBASE_SDK + name;
    script.onload = resolve;
    script.onerror = () => { script.remove(); reject(Object.assign(new Error('network'), { code: 'network' })); };
    document.head.append(script);
  });

  function load() {
    if (!loading) {
      loading = addScript('firebase-app-compat.js')
        .then(() => Promise.all([addScript('firebase-auth-compat.js'), addScript('firebase-firestore-compat.js')]))
        .then(() => {
          if (!firebase.apps.length) firebase.initializeApp(CONFIG.FIREBASE);
          auth = firebase.auth();
          db = firebase.firestore();
        });
      loading.catch(() => { loading = null; });
    }
    return loading;
  }

  // Google's own entry (providerData) is refreshed at each new sign-in; the account's first copy of the photo is not.
  const who = (user) => {
    if (!user) return null;
    const google = (user.providerData || []).find((p) => p && p.providerId === 'google.com') || user;
    return { uid: user.uid, name: google.displayName || user.displayName || '', email: user.email || '', photo: google.photoURL || user.photoURL || '' };
  };
  const record = (uid) => db.collection('users').doc(uid);
  const provider = () => {
    const google = new firebase.auth.GoogleAuthProvider();
    google.setCustomParameters({ prompt: 'select_account' });
    return google;
  };

  return {
    load,
    async restore() {
      await load();
      return new Promise((resolve) => { const stop = auth.onAuthStateChanged((user) => { stop(); resolve(who(user)); }); });
    },
    async signIn() {
      if (!auth) await load(); // normally loaded already (the tick), so the window opens straight from the tap
      auth.useDeviceLanguage();
      return who((await auth.signInWithPopup(provider())).user);
    },
    async signOut() {
      await load();
      await auth.signOut();
    },
    async update(uid, fn) {
      await load();
      const ref = record(uid);
      await db.runTransaction(async (tx) => {
        const found = await tx.get(ref);
        const next = await fn(found.exists ? found.data() : null);
        if (!next) return;
        const now = firebase.firestore.FieldValue.serverTimestamp();
        tx.set(ref, { v: next.v, z: next.z, data: next.data, savedAt: now, adultAt: found.exists ? found.data().adultAt : now });
      });
    },
    async destroy(uid) {
      await load();
      const user = auth.currentUser;
      // Deleting a sign-in needs a fresh one: ask first, so nothing is half deleted.
      if (Date.now() - new Date(user.metadata.lastSignInTime).getTime() > 4 * 60 * 1000) await user.reauthenticateWithPopup(provider());
      await record(uid).delete();
      await user.delete();
    },
  };
})();
