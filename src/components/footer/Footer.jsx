import { PROFILE, SOCIALS } from "../../data/site";

const footerNav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Habilidades & Tecnologías", href: "#habilidades" },
  { label: "Proyectos Destacados", href: "#proyectos" },
  { label: "Contacto Directo", href: "#contacto" },
];

/** Pie de página con marca, navegación rápida y disponibilidad profesional. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full bg-surface-deep/95 shadow-[0_-1px_12px_rgba(0,0,0,0.35)]">
      <div className="section-shell py-space-2xl">
        <div className="grid grid-cols-1 gap-space-xl pb-space-2xl md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#inicio"
              className="group inline-flex items-center gap-space-sm"
              aria-label="Melvitap_s.dev — Ir al inicio"
            >
              <img
                src="icon-6.svg"
                alt=""
                width="36"
                height="36"
                loading="lazy"
                className="h-9 w-9 rounded-lg transition-transform duration-300 group-hover:scale-105"
                aria-hidden="true"
              />
              <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-cyan-neon">
                {PROFILE.brand}
                <span className="gradient-text">{PROFILE.brandSuffix}</span>
              </span>
            </a>

            <p className="mt-space-md max-w-md font-body-sm text-body-sm leading-relaxed text-text-secondary">
              Ingeniería de software frontend y arquitectura digital
              especializada en crear interfaces web inmersivas, componentes
              ultrarrápidos y experiencias cibernéticas contemporáneas.
            </p>

            <div className="mt-space-lg flex items-center gap-space-sm">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} de Melva Suárez`}
                  title={label}
                  className="social-btn"
                >
                  <Icon aria-hidden="true" className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label="Navegación del pie de página"
            className="lg:col-span-3"
          >
            <h3 className="font-label-md text-label-md uppercase tracking-wider text-cyan-neon">
              Navegación rápida
            </h3>
            <ul className="mt-space-md flex flex-col gap-space-sm">
              {footerNav.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="font-body-sm text-body-sm text-text-secondary transition-colors duration-200 hover:text-text-primary"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h3 className="font-label-md text-label-md uppercase tracking-wider text-purple-vibrant">
              Disponibilidad profesional
            </h3>
            <p className="mt-space-md max-w-sm font-body-sm text-body-sm leading-relaxed text-text-secondary">
              Abierta a nuevos retos de arquitectura web, consultoría de
              frontend reactivo y proyectos de alto calibre técnico.
            </p>
            <p className="mt-space-md inline-flex items-center gap-space-sm rounded-xl bg-surface-card px-space-md py-2.5 shadow-sm">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-emerald opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success-emerald" />
              </span>
              <span className="font-label-sm text-label-sm text-text-primary">
                Disponible para proyectos inmediatos
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-space-sm border-t border-outline-variant/30 pt-space-lg font-body-sm text-body-sm text-text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {PROFILE.name}. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-space-md">
            <span aria-disabled="true" title="Próximamente">
              Privacidad
            </span>
            <span aria-disabled="true" title="Próximamente">
              Términos
            </span>
            <span aria-disabled="true" title="Próximamente">
              Colofón
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
