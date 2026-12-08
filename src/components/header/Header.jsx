import { useEffect, useRef, useState } from "react";
import { FiMenu, FiUser, FiX } from "react-icons/fi";
import { NAV_LINKS, PROFILE } from "../../data/site";

/** Cabecera fija con navegación de escritorio, menú móvil accesible y scroll-spy. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("inicio");
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  // Scroll-spy: resalta la sección visible y ajusta la opacidad de la cabecera.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      setScrolled(window.scrollY > 24);

      const offset = 160;
      const marker = window.scrollY + offset;
      let current = NAV_LINKS[0].id;

      NAV_LINKS.forEach((link) => {
        const section = document.getElementById(link.id);
        if (!section) return;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = link.id;
      });

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (nearBottom) current = "contacto";

      setActive(current);
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Bloqueo de scroll, cierre con Escape y foco inicial del panel móvil.
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector("a")?.focus({ preventScroll: true });
    }, 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  // Cierre al tocar fuera del panel.
  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        !toggleRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface-deep/90 shadow-header backdrop-blur-xl"
          : "bg-surface-deep/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-margin-mobile md:px-gutter lg:px-margin">
        <a
          href="#inicio"
          onClick={close}
          className="group flex items-center gap-space-sm"
          aria-label="Melvitap_s.dev — Ir al inicio"
        >
          <img
            src="/icon-5.svg"
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 rounded-lg shadow-glow transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          />
          <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-cyan-neon">
            {PROFILE.brand}
            <span className="gradient-text">{PROFILE.brandSuffix}</span>
          </span>
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <div className="flex items-center gap-space-xs rounded-full bg-surface-card p-1.5 shadow-card backdrop-blur-md">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="flex items-center gap-space-sm">
          <a
            href="#contacto"
            className="hidden items-center justify-center rounded-full bg-brand-gradient px-space-lg py-2.5 font-label-md text-label-md text-text-primary shadow-[0_4px_20px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_28px_rgba(56,189,248,0.55)] active:translate-y-0 sm:inline-flex"
          >
            Contáctame
          </a>

          <span
            aria-hidden="true"
            className="hidden h-8 w-8 place-items-center rounded-full bg-primary text-on-primary shadow-[0_0_12px_rgba(180,197,255,0.35)] lg:grid"
          >
            <FiUser className="text-[18px]" />
          </span>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            className="grid h-11 w-11 place-items-center rounded-xl bg-surface-container-high text-text-primary transition-colors duration-200 hover:bg-surface-bright hover:text-cyan-neon lg:hidden"
          >
            {open ? <FiX className="text-xl" aria-hidden="true" /> : <FiMenu className="text-xl" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <div
            className="fixed inset-0 top-20 z-40 bg-surface-deep/70 backdrop-blur-sm lg:hidden"
            onClick={close}
            aria-hidden="true"
          />
          <div
            id="mobile-menu"
            ref={panelRef}
            className="fixed inset-x-margin-mobile top-24 z-50 rounded-2xl bg-surface-card p-space-md shadow-card backdrop-blur-2xl lg:hidden"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={close}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-xl px-space-md font-label-md text-label-md transition-colors duration-200 ${
                      isActive
                        ? "bg-primary-container text-on-primary-container"
                        : "text-on-surface-variant hover:bg-surface-container-high hover:text-cyan-neon"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#contacto"
                onClick={close}
                className="mt-space-sm inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-brand-gradient px-space-lg py-3 font-label-md text-label-md text-text-primary shadow-[0_4px_20px_rgba(37,99,235,0.45)]"
              >
                Contáctame
              </a>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
