import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

/** Botón flotante para volver al inicio, visible tras hacer scroll. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    document.getElementById("inicio")?.focus?.({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Volver arriba"
      title="Volver arriba"
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-surface-card text-text-secondary shadow-card backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:text-cyan-neon hover:shadow-glow ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <FiArrowUp aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
