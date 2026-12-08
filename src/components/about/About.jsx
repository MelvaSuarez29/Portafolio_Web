import { FiArrowRight, FiTerminal } from "react-icons/fi";
import Counter from "../ui/Counter";
import Reveal from "../ui/Reveal";
import {
  ABOUT_METRICS,
  SECONDARY_CHIPS,
  SKILLS,
  SKILL_LEVELS,
} from "../../data/site";

/** Sección "Sobre mí" con perfil editorial y catálogo de habilidades. */
export default function About() {
  return (
    <section id="sobre-mi" className="relative section-pad">
      <div className="section-shell">
        <Reveal className="section-header">
          <span className="section-badge">Sobre mí</span>
          <h2 className="section-title">
            Creando experiencias digitales{" "}
            <span className="gradient-text">con propósito y precisión</span>
          </h2>
          <p className="max-w-2xl font-body-md text-body-md leading-relaxed text-text-secondary">
            Una mezcla de ingeniería, curiosidad y diseño centrado en las
            personas. Cada proyecto es una oportunidad para aprender, iterar y
            entregar software que se sienta bien al usarlo.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-space-xl lg:grid-cols-12">
          <Reveal className="card-glass flex flex-col gap-space-lg p-space-xl lg:col-span-6">
            <div className="flex items-start gap-space-md">
              <span className="icon-box">
                <FiTerminal aria-hidden="true" className="text-xl" />
              </span>
              <div>
                <h3 className="font-headline-sm text-headline-sm font-bold">
                  Perfil &amp; Filosofía de Trabajo
                </h3>
                <p className="mt-1 font-label-sm text-label-sm text-text-muted">
                  Desarrollo iterativo centrado en la persona usuaria
                </p>
              </div>
            </div>

            <p className="font-body-md text-body-md leading-relaxed text-text-secondary">
              ¡Hola! Soy <strong className="font-semibold text-text-primary">Melva Suárez</strong>,
              estudiante de la carrera de Desarrollo de Software en la{" "}
              <strong className="font-semibold text-text-primary">
                Escuela Politécnica Nacional
              </strong>
              . Me apasiona construir productos que se encuentren en la
              intersección de la ingeniería creativa y el diseño funcional.
            </p>

            <p className="font-body-md text-body-md leading-relaxed text-text-secondary">
              Mi enfoque consiste en entender el problema profundamente, diseñar
              un sistema flexible que responda a las necesidades de las personas
              usuarias y escribir código limpio, accesible y escalable. Disfruto
              la creatividad, la innovación y el detalle bien cuidado.
            </p>

            <div className="grid grid-cols-2 gap-space-md">
              {ABOUT_METRICS.map(({ value, suffix, text, label, tone }) => (
                <div key={label} className="metric-card text-left">
                  {text ? (
                    <span className={`block font-headline-md text-headline-md font-bold ${tone}`}>
                      {text}
                    </span>
                  ) : (
                    <Counter
                      value={value}
                      suffix={suffix}
                      className={`font-headline-md text-headline-md font-bold ${tone}`}
                    />
                  )}
                  <p className="mt-1 font-label-sm text-label-sm leading-snug text-text-secondary">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#contacto"
              className="group inline-flex items-center gap-space-sm self-start font-label-md text-label-md text-cyan-neon transition-colors duration-200 hover:text-text-primary"
            >
              Conoce más sobre mí y charlemos
              <FiArrowRight
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </Reveal>

          <Reveal
            id="habilidades"
            delay={140}
            className="card-glass scroll-mt-28 p-space-lg lg:col-span-6"
          >
            <div className="flex items-start justify-between gap-space-md">
              <div className="flex items-start gap-space-sm">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-neon shadow-glow" aria-hidden="true" />
                <div>
                  <h3 className="font-headline-sm text-headline-sm font-bold">
                    Tecnologías que Domino
                  </h3>
                  <p className="mt-0.5 font-badge-code text-badge-code text-text-muted">
                    Frontend / Backend / Tools
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-space-md font-body-sm text-body-sm leading-relaxed text-text-secondary">
              Herramientas y lenguajes aplicados en proyectos académicos y
              despliegues de arquitectura real.
            </p>

            <div className="mt-space-lg grid grid-cols-2 gap-space-sm sm:grid-cols-4">
              {SKILLS.map(({ abbr, name, level, color }) => (
                <div key={name} className="tech-badge group/badge">
                  <span
                    className="font-headline-sm text-headline-sm font-extrabold transition-transform duration-200 group-hover/badge:scale-110"
                    style={{ color }}
                  >
                    {abbr}
                  </span>
                  <span className="font-label-sm text-label-sm font-semibold text-text-primary">
                    {name}
                  </span>
                  <span className="font-badge-code text-badge-code text-text-muted">
                    {level}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-space-lg space-y-space-sm">
              <div className="flex items-center justify-between gap-space-sm">
                <h4 className="font-label-sm text-label-sm uppercase tracking-wider text-text-muted">
                  Nivel técnico
                </h4>
                <span className="font-badge-code text-badge-code text-text-muted">
                  Autoevaluación
                </span>
              </div>
              {SKILL_LEVELS.map(({ name, value }) => (
                <div key={name}>
                  <div className="mb-1 flex items-center justify-between gap-space-sm font-label-sm text-label-sm text-text-secondary">
                    <span>{name}</span>
                    <span className="text-cyan-neon">{value}%</span>
                  </div>
                  <div
                    className="skill-bar"
                    role="progressbar"
                    aria-label={`Nivel de ${name}`}
                    aria-valuenow={value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span style={{ "--skill-value": `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-space-lg flex flex-wrap gap-space-sm border-t border-outline-variant/30 pt-space-md">
              {SECONDARY_CHIPS.map((chip) => (
                <span key={chip} className="chip">
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
