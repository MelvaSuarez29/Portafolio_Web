import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// La configuración se inyecta mediante variables de entorno de Vite.
// No escribas claves directamente en este archivo ni las subas al repositorio.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const variablesFaltantes = Object.entries(firebaseConfig)
  .filter(([, valor]) => !valor)
  .map(([nombre]) => nombre);

if (variablesFaltantes.length) {
  const error = new Error(
    `Configuración de Firebase incompleta. Faltan: ${variablesFaltantes.join(", ")}. ` +
      "Define las variables VITE_FIREBASE_* en .env.local o en Netlify."
  );
  error.code = "firebase/incomplete-config";
  throw error;
}

// Reutiliza la app si ya existe para evitar inicializaciones duplicadas en HMR.
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
