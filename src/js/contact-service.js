import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

const CONTACT_COLLECTION = "contactMessages";

/**
 * Guarda un mensaje del formulario de contacto en Firestore.
 * @param {{ name: string, email: string, subject: string, message: string }} formulario
 * @returns {Promise<string>} ID del documento creado.
 */
export async function guardarMensajeContacto(formulario) {
  const mensaje = {
    name: formulario.name.trim(),
    email: formulario.email.trim().toLowerCase(),
    subject: formulario.subject.trim(),
    message: formulario.message.trim(),
    createdAt: serverTimestamp(),
    status: "nuevo",
    source: "portafolio-web",
    page:
      typeof window !== "undefined" ? window.location.pathname : "/",
  };

  const referencia = await addDoc(collection(db, CONTACT_COLLECTION), mensaje);
  return referencia.id;
}
