import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración web de Firebase. Los valores pueden sobreescribirse con variables VITE_*.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAvaDj9k3uxG2SnjdFfp3cQhLHmrbQYZHQ",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "melvitap-s.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "melvitap-s",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    "melvitap-s.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "546200640974",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    "1:546200640974:web:6d4a2524a5587dd06e9f9f",
};

// Reutiliza la app si ya existe para evitar inicializaciones duplicadas en HMR.
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
