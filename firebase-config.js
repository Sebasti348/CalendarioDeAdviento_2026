// =========================================================
// CONFIGURACIÓN DE FIREBASE
// Firebase Console > Configuración del proyecto > Tus apps > SDK snippet
// =========================================================
const firebaseConfig = {
  apiKey: "AIzaSyAVl0RaPx7YYgYxJx2YoHrtTaq35Gr9Ybo",
  authDomain: "calendario-dbf78.firebaseapp.com",
  projectId: "calendario-dbf78",
  storageBucket: "calendario-dbf78.appspot.com",
  messagingSenderId: "471072213923",
  appId: "1:471072213923:web:76e81c4d73e3cd68ca6816"
};

// Credenciales del usuario (cámbialas por las tuyas)
const FIREBASE_TEST_EMAIL = "prueba@checkup.com";
const FIREBASE_TEST_PASSWORD = "123456";

// =========================================================
// CLOUDINARY (completa los datos de tu cuenta)
// Cloudinary Dashboard > Settings > Upload > Upload presets
// =========================================================
const CLOUDINARY_CLOUD_NAME = "hfwfg6gu";
const CLOUDINARY_UPLOAD_PRESET = "intento2";

// =========================================================
// Inicialización (no tocar)
// =========================================================
const firebaseConfigured = firebaseConfig.apiKey !== "TU_API_KEY";

if (firebaseConfigured && window.firebase) {
  firebase.initializeApp(firebaseConfig);
  window.firebaseAuth = firebase.auth();
  window.firebaseDb = firebase.firestore();
  window.firebaseFns = {
    signInWithEmailAndPassword: (auth, email, pass) => auth.signInWithEmailAndPassword(email, pass),
    doc: (db, ...path) => db.doc(path.join('/')),
    setDoc: async (docRef, data, opts) => {
      if (opts && opts.merge) await docRef.set(data, { merge: true });
      else await docRef.set(data);
    },
    getDoc: async (docRef) => {
      const snap = await docRef.get();
      return { exists: () => snap.exists, data: () => snap.data() };
    }
  };
}
