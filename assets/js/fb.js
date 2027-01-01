/* ===== Firebase: الحسابات ومتابعة التقدم ===== */
(function () {
  var CFG = {
    apiKey: "AIzaSyCG2xRlbhdKzTSlK2fBA8yUcb_to6oD_DU",
    authDomain: "ntu-batch-tracker.firebaseapp.com",
    projectId: "ntu-batch-tracker",
    storageBucket: "ntu-batch-tracker.firebasestorage.app",
    messagingSenderId: "280873767855",
    appId: "1:280873767855:web:77938981acf481c729155a"
  };
  if (!window.firebase) { console.warn('Firebase SDK مش محمّل'); return; }
  if (!firebase.apps.length) firebase.initializeApp(CFG);

  var ADMIN_CODE = '20260940';
  var auth = firebase.auth();
  var db = firebase.firestore();

  function emailFor(code) { return String(code).trim() + '@students.ntu.local'; }
  function codeOf(user) { return user && user.email ? user.email.split('@')[0] : ''; }
  function isAdminUser(user) { return codeOf(user) === ADMIN_CODE; }

  var NTU = window.NTU = {
    ADMIN_CODE: ADMIN_CODE,
    auth: auth,
    db: db,
    emailFor: emailFor,
    codeOf: codeOf,
    isAdminUser: isAdminUser,
    FieldValue: firebase.firestore.FieldValue,

    signUp: function (code, name, password) {
      return auth.createUserWithEmailAndPassword(emailFor(code), password).then(function (cred) {
        return db.collection('users').doc(cred.user.uid).set({
          code: String(code),
          name: String(name),
          createdAt: NTU.FieldValue.serverTimestamp(),
          lastActive: NTU.FieldValue.serverTimestamp(),
          lessonsOpened: [],
          quizzesDone: {},
          examsDone: {}
        }).then(function () { return cred.user; });
      });
    },

    signIn: function (code, password) {
      return auth.signInWithEmailAndPassword(emailFor(code), password).then(function (cred) {
        NTU.touch();
        return cred.user;
      });
    },

    signOut: function () { return auth.signOut(); },

    touch: function () {
      var u = auth.currentUser;
      if (!u) return Promise.resolve();
      return db.collection('users').doc(u.uid).set({ lastActive: NTU.FieldValue.serverTimestamp() }, { merge: true }).catch(function () {});
    },

    /* يسجّل إن المستخدم فتح محاضرة */
    lessonOpened: function (subject, lesson) {
      var u = auth.currentUser;
      if (!u) return Promise.resolve();
      var key = subject + ':' + lesson;
      return db.collection('users').doc(u.uid).set({
        lessonsOpened: NTU.FieldValue.arrayUnion(key),
        lastActive: NTU.FieldValue.serverTimestamp()
      }, { merge: true }).catch(function () {});
    },

    /* يسجّل نتيجة كويز (آخر نتيجة بتتحفظ) */
    quizDone: function (subject, lesson, score, total) {
      var u = auth.currentUser;
      if (!u) return Promise.resolve();
      var key = (subject + ':' + lesson).replace(/\./g, '_');
      var q = {};
      q[key] = { score: score, total: total, at: Date.now() };
      return db.collection('users').doc(u.uid).set({
        quizzesDone: q,
        lastActive: NTU.FieldValue.serverTimestamp()
      }, { merge: true }).catch(function () {});
    },

    examDone: function (examId, score, total) {
      var u = auth.currentUser;
      if (!u) return Promise.resolve();
      var e = {};
      e[examId] = { score: score, total: total, at: Date.now() };
      return db.collection('users').doc(u.uid).set({
        examsDone: e,
        lastActive: NTU.FieldValue.serverTimestamp()
      }, { merge: true }).catch(function () {});
    },

    allUsers: function () {
      return db.collection('users').get().then(function (snap) {
        var out = [];
        snap.forEach(function (d) { out.push(Object.assign({ uid: d.id }, d.data())); });
        return out;
      });
    },

    deleteStudents: function () {
      return db.collection('users').get().then(function (snap) {
        var batch = db.batch(), n = 0;
        snap.forEach(function (d) {
          if (d.data().code !== ADMIN_CODE) { batch.delete(d.ref); n++; }
        });
        if (!n) return 0;
        return batch.commit().then(function () { return n; });
      });
    }
  };
})();

