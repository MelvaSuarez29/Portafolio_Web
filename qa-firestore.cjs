const { initializeApp } = require("firebase/app");
const {
  addDoc,
  collection,
  getFirestore,
  serverTimestamp,
} = require("firebase/firestore");

process.env.FIRESTORE_EMULATOR_HOST = "127.0.0.1:8080";

const app = initializeApp({ projectId: "melvitap-s" });
const db = getFirestore(app);

addDoc(collection(db, "contactMessages"), {
  name: "Diagnóstico Web",
  email: "diagnostico@example.com",
  subject: "Prueba técnica del formulario",
  message: "Mensaje de prueba para diagnosticar el envío desde Netlify. Ignorar.",
  createdAt: serverTimestamp(),
  status: "nuevo",
  source: "portafolio-web",
  page: "/",
})
  .then((ref) => console.log("SUCCESS", ref.id))
  .catch((error) => {
    console.error("ERROR", error.code, error.message);
    process.exitCode = 1;
  });
