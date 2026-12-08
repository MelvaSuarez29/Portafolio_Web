import { FiArrowRight, FiBookOpen, FiCheckCircle, FiDownload } from "react-icons/fi";
import Counter from "../ui/Counter";
import Reveal from "../ui/Reveal";
import profileImg from "../../assets/1-Perfil.jpg";
import { HERO_METRICS, PROFILE, SOCIALS } from "../../data/site";

const heroSocials = SOCIALS.slice(0, 4);

/** Sección Hero: presentación principal, CTAs, redes y métricas. */
export default function Main() {
  return (
    <section
      id="inicio"
      tabIndex={-1}
      className="relative overflow-hidden pb-space-2xl pt-space-2xl md:pb-space-3xl md:pt-space-3xl"
    >
      <div className="section-shell">
        <div className="grid grid-cols-1 items-center gap-space-2xl lg:grid-cols-12">
          <Reveal className="flex flex-col items-start gap-space-lg lg:col-span-7">
            <p className="pill-status">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-emerald opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success-emerald" />
              </span>
              Disponible para trabajar / Open to Work
            </p>

            <h1 className="font-display-hero-mobile text-display-hero-mobile text-text-primary md:font-display-hero md:text-display-hero">
              <span className="block tracking-tight">{PROFILE.name}</span>
              <span className="gradient-text mt-space-sm block font-headline-md text-headline-md md:font-headline-lg md:text-headline-lg">
                Estudiante de Desarrollo de Software &amp; Desarrolladora Frontend Creativa
              </span>
            </h1>

            <p className="max-w-2xl font-body-lg text-body-lg leading-relaxed text-text-secondary">
              Apasionada por crear aplicaciones web de alto rendimiento con interfaces elegantes.
              Me encanta transformar problemas complejos en soluciones limpias y escalables.
              Estudiante en la{" "}
              <strong className="font-semibold text-text-primary">
                Escuela Politécnica Nacional
              </strong>
              .
            </p>

            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <a href="#proyectos" className="btn-primary">
                Explorar Proyectos
                <FiArrowRight aria-hidden="true" className="text-lg" />
              </a>
              <a
                href={PROFILE.cvUrl}
                download="cv-melva-suarez.pdf"
                className="btn-secondary"
              >
                <FiDownload aria-hidden="true" className="text-lg text-cyan-neon" />
                Descargar CV
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-text-muted">
                Conectar:
              </span>
              <div className="flex items-center gap-space-sm">
                {heroSocials.map(({ label, href, icon: Icon }) => (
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
          </Reveal>

          <Reveal delay={140} className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-[21rem] sm:w-[21rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0 animate-pulse-soft rounded-full bg-gradient-to-tr from-cyan-neon/30 via-primary/30 to-purple-vibrant/30 blur-2xl"
              />
              <div className="relative h-64 w-64 rounded-full bg-gradient-to-tr from-cyan-neon via-primary-container to-purple-vibrant p-1.5 shadow-2xl sm:h-72 sm:w-72">
                <img
                  src={profileImg}
                  alt="Retrato de Melva Suárez"
                  width="288"
                  height="288"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              <div className="absolute -right-2 -top-3 flex items-center gap-space-sm rounded-xl bg-surface-container-highest/90 px-3 py-2 shadow-lg backdrop-blur-xl">
                <FiCheckCircle aria-hidden="true" className="text-lg text-cyan-neon" />
                <div className="leading-tight">
                  <p className="font-label-sm text-[0.625rem] uppercase tracking-wider text-text-muted">
                    Trayectoria
                  </p>
                  <p className="font-label-md text-label-md font-bold text-cyan-neon">
                    1+ Años
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 flex items-center gap-space-sm rounded-xl bg-surface-container-highest/90 px-3 py-2 shadow-lg backdrop-blur-xl">
                <FiBookOpen aria-hidden="true" className="text-lg text-purple-vibrant" />
                <div className="leading-tight">
                  <p className="font-label-sm text-[0.625rem] uppercase tracking-wider text-text-muted">
                    Formación
                  </p>
                  <p className="font-label-md text-label-md font-bold text-purple-vibrant">
                    EPN Quito
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-space-xl grid w-full max-w-sm grid-cols-3 gap-space-sm">
              {HERO_METRICS.map(({ value, suffix, label, tone }) => (
                <div key={label} className="metric-card">
                  <Counter
                    value={value}
                    suffix={suffix}
                    className={`font-headline-md text-headline-md font-bold ${tone}`}
                  />
                  <p className="mt-1 font-label-sm text-label-sm text-text-secondary">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
