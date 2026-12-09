import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheckCircle,
  FiSend,
  FiX,
} from "react-icons/fi";
import Reveal from "../ui/Reveal";
import { CONTACT_INFO, SOCIALS } from "../../data/site";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 120, email: 160, subject: 160, message: 5000 };

function getSubmitErrorMessage(error) {
  const code = error?.code ?? "";
  const message = error?.message ?? "";

  if (code === "permission-denied" || code === "firestore/permission-denied") {
    return "El servidor rechazó el mensaje. Inténtalo más tarde.";
  }

  if (
    code === "firebase/incomplete-config" ||
    message.includes("Configuración de Firebase incompleta")
  ) {
    return "El formulario no está disponible temporalmente. Inténtalo más tarde.";
  }

  return "No se pudo guardar el mensaje. Revisa tu conexión e inténtalo otra vez.";
}

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Escribe tu nombre o el de tu empresa.";
  } else if (values.name.trim().length < 2) {
    errors.name = "El nombre debe tener al menos 2 caracteres.";
  } else if (values.name.trim().length > LIMITS.name) {
    errors.name = `El nombre no puede superar ${LIMITS.name} caracteres.`;
  }

  if (!values.email.trim()) {
    errors.email = "Escribe tu correo electrónico.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Usa un correo válido, por ejemplo tu.correo@ejemplo.com.";
  } else if (values.email.trim().length > LIMITS.email) {
    errors.email = `El correo no puede superar ${LIMITS.email} caracteres.`;
  }

  if (!values.subject.trim()) {
    errors.subject = "Indica el asunto del mensaje.";
  } else if (values.subject.trim().length > LIMITS.subject) {
    errors.subject = `El asunto no puede superar ${LIMITS.subject} caracteres.`;
  }

  if (!values.message.trim()) {
    errors.message = "Cuéntame brevemente sobre tu proyecto.";
  } else if (values.message.trim().length < 10) {
    errors.message = "El mensaje debe tener al menos 10 caracteres.";
  } else if (values.message.trim().length > LIMITS.message) {
    errors.message = `El mensaje no puede superar ${LIMITS.message} caracteres.`;
  }

  return errors;
}

/** Formulario con validación inline, estados de envío y aviso tipo toast. */
export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 5200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (type, message) => {
    setToast({ id: Date.now(), type, message });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (status === "sending") return;

    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      showToast("error", "Revisa los campos marcados para continuar.");
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("sending");
    setSubmitError("");

    try {
      // Firestore se carga bajo demanda para no aumentar el bundle inicial.
      const { guardarMensajeContacto } = await import("../../js/contact-service");
      await guardarMensajeContacto(form);

      setStatus("success");
      setForm(EMPTY_FORM);
      setErrors({});
      showToast(
        "success",
        "¡Gracias por contactarme! Responderé a tu correo en menos de 24 horas."
      );
    } catch (error) {
      const errorCode = error?.code || "sin-codigo";
      const errorMessage = error?.message || String(error);
      console.error("Error al enviar el formulario:", errorCode, errorMessage);

      if (
        errorCode === "firebase/incomplete-config" ||
        errorMessage.includes("Configuración de Firebase incompleta")
      ) {
        console.error(
          "Diagnóstico para desarrollador: verifica que las 6 variables VITE_FIREBASE_* estén definidas en .env.local o en Netlify."
        );
      }

      const userMessage = getSubmitErrorMessage(error);
      setStatus("error");
      setSubmitError(userMessage);
      showToast("error", userMessage);
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setSubmitError("");
    setForm(EMPTY_FORM);
    setErrors({});
  };

  return (
    <section id="contacto" className="relative section-pad">
      <div className="section-shell">
        <Reveal className="section-header">
          <span className="section-badge">Contacto directo</span>
          <h2 className="section-title">
            Construyamos algo <span className="gradient-text">extraordinario</span>
          </h2>
          <p className="max-w-2xl font-body-md text-body-md leading-relaxed text-text-secondary">
            Estoy abierta a oportunidades de trabajo, proyectos colaborativos,
            pasantías y conversaciones técnicas. Escríbeme y responderé a la
            brevedad.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-space-xl lg:grid-cols-12">
          <Reveal className="card-glass p-space-xl lg:col-span-7">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center gap-space-md py-space-xl text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-success-emerald/10 text-success-emerald ring-2 ring-success-emerald/40">
                  <FiCheckCircle aria-hidden="true" className="text-3xl" />
                </span>
                <h3 className="font-headline-md text-headline-md font-bold">
                  ¡Mensaje enviado!
                </h3>
                <p className="max-w-md font-body-md text-body-md leading-relaxed text-text-secondary">
                  Gracias por contactarme. Revisaré tu mensaje y te responderé
                  dentro de las próximas 24 horas.
                </p>
                <button type="button" onClick={resetForm} className="btn-secondary mt-space-sm">
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-space-sm">
                  <h3 className="font-headline-sm text-headline-sm font-bold">
                    Envía un mensaje
                  </h3>
                  <FiSend aria-hidden="true" className="text-xl text-cyan-neon" />
                </div>
                <p className="mt-1 font-body-sm text-body-sm text-text-secondary">
                  También puedes escribirme directamente desde este formulario.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-space-lg space-y-space-md">
                  <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block font-label-md text-label-md font-medium text-text-secondary">
                        Nombre completo
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={LIMITS.name}
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Tu nombre o empresa"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className="input-field"
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1.5 font-badge-code text-badge-code text-error">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block font-label-md text-label-md font-medium text-text-secondary">
                        Correo electrónico
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        maxLength={LIMITS.email}
                        value={form.email}
                        onChange={handleChange}
                        placeholder="tu.correo@ejemplo.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className="input-field"
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 font-badge-code text-badge-code text-error">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-1.5 block font-label-md text-label-md font-medium text-text-secondary">
                      Asunto
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      maxLength={LIMITS.subject}
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Oportunidad laboral, proyecto web, etc."
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className="input-field"
                    />
                    {errors.subject && (
                      <p id="subject-error" className="mt-1.5 font-badge-code text-badge-code text-error">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block font-label-md text-label-md font-medium text-text-secondary">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={LIMITS.message}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Cuéntame sobre tu proyecto, fechas estimadas, tecnologías..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className="input-field resize-none"
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 font-badge-code text-badge-code text-error">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === "error" && submitError && (
                    <p role="alert" className="font-body-sm text-body-sm text-error">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-space-sm rounded-xl bg-brand-gradient py-3.5 font-label-md text-label-md font-bold text-text-primary shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(56,189,248,0.45)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {status === "sending" ? "Enviando..." : "Enviar Mensaje"}
                    <FiSend aria-hidden="true" className="text-lg" />
                  </button>

                  <p className="font-badge-code text-badge-code text-text-muted">
                    Tus datos solo se usan para responder a tu mensaje.
                  </p>
                </form>
              </>
            )}
          </Reveal>

          <Reveal delay={140} className="flex flex-col gap-space-lg lg:col-span-5">
            <div className="card-glass p-space-lg">
              <h3 className="font-headline-sm text-headline-sm font-bold">
                Información rápida
              </h3>
              <div className="mt-space-md flex flex-col gap-space-md">
                {CONTACT_INFO.map(({ label, value, icon: Icon, tone }) => (
                  <div key={label} className="flex items-center gap-space-md">
                    <span className={`icon-box ${tone}`}>
                      <Icon aria-hidden="true" className="text-lg" />
                    </span>
                    <div>
                      <p className="font-label-sm text-label-sm uppercase tracking-wider text-text-muted">
                        {label}
                      </p>
                      <p className="mt-0.5 font-body-md text-body-md font-semibold text-text-primary">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-glass p-space-lg">
              <h3 className="font-headline-sm text-headline-sm font-bold">
                Encuéntrame en línea
              </h3>
              <div className="mt-space-md flex flex-col gap-space-sm">
                {SOCIALS.map(({ label, handle, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-space-sm rounded-xl bg-surface-container-high/60 p-space-sm transition-colors duration-200 hover:bg-surface-bright"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface-container-highest text-purple-vibrant transition-colors duration-200 group-hover:text-cyan-neon">
                      <Icon aria-hidden="true" className="text-base" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-label-md text-label-md font-semibold text-text-primary">
                        {label}
                      </span>
                      <span className="block truncate font-badge-code text-badge-code text-text-muted">
                        {handle}
                      </span>
                    </span>
                    <FiArrowUpRight
                      aria-hidden="true"
                      className="text-lg text-text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-neon"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-24 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-space-sm rounded-2xl bg-surface-card p-space-md shadow-card backdrop-blur-xl ${
            toast.type === "success" ? "ring-1 ring-success-emerald/40" : "ring-1 ring-error/40"
          }`}
        >
          <span
            className={`mt-0.5 shrink-0 ${
              toast.type === "success" ? "text-success-emerald" : "text-error"
            }`}
          >
            {toast.type === "success" ? (
              <FiCheckCircle aria-hidden="true" className="text-lg" />
            ) : (
              <FiAlertCircle aria-hidden="true" className="text-lg" />
            )}
          </span>
          <p className="flex-1 font-body-sm text-body-sm text-text-primary">
            {toast.message}
          </p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Cerrar aviso"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-text-muted transition-colors hover:bg-surface-container-high hover:text-text-primary"
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
