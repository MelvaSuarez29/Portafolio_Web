import { useMemo, useState } from "react";
import { FiCode, FiExternalLink, FiGithub } from "react-icons/fi";
import Reveal from "../ui/Reveal";
import { PROFILE, PROJECT_FILTERS, PROJECTS } from "../../data/site";

const tagTones = {
  cyan: "bg-primary-container/20 text-cyan-neon",
  violet: "bg-purple-vibrant/20 text-purple-vibrant",
};

/** Sección de proyectos con filtros por categoría y tarjetas reutilizables. */
export default function Projects() {
  const [filter, setFilter] = useState("todos");

  const visibleProjects = useMemo(
    () =>
      filter === "todos"
        ? PROJECTS
        : PROJECTS.filter((project) => project.categories.includes(filter)),
    [filter]
  );

  return (
    <section id="proyectos" className="relative section-pad">
      <div className="section-shell">
        <Reveal className="section-header">
          <span className="section-badge text-cyan-neon">Portafolio seleccionado</span>
          <h2 className="section-title">
            Proyectos desarrollados durante mi formación y práctica profesional
          </h2>
          <p className="max-w-2xl font-body-md text-body-md leading-relaxed text-text-secondary">
            Una selección de soluciones de software que abarcan desde
            aplicaciones web reactivas hasta motores de escritorio en C++ y
            arquitecturas de base de datos.
          </p>
        </Reveal>

        <Reveal className="mb-space-xl flex justify-center">
          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="flex flex-wrap items-center justify-center gap-1 rounded-2xl bg-surface-container-low/70 p-1.5 shadow-card backdrop-blur-md sm:rounded-full"
          >
            {PROJECT_FILTERS.map(({ id, label }) => {
              const isActive = filter === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  aria-pressed={isActive}
                  className={`min-h-[44px] rounded-full px-space-md py-2 font-label-md text-label-md transition-all duration-200 ${
                    isActive
                      ? "bg-primary-container text-on-primary-container shadow-[0_0_16px_rgba(56,189,248,0.25)]"
                      : "text-text-secondary hover:bg-surface-container-high/70 hover:text-cyan-neon"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <p className="sr-only" role="status" aria-live="polite">
          Mostrando {visibleProjects.length} proyectos.
        </p>

        <div className="grid grid-cols-1 gap-space-xl md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <Reveal
              as="article"
              key={project.id}
              delay={(index % 3) * 90}
              className="project-card group"
            >
              <div className="relative h-48 overflow-hidden bg-surface-container-highest">
                <img
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                  className="project-media h-full w-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/20 to-transparent"
                />
                <span className="absolute left-4 top-4 rounded-full bg-surface-deep/75 px-space-sm py-1 font-badge-code text-badge-code text-cyan-neon backdrop-blur-md">
                  {PROJECT_FILTERS.find((item) => project.categories.includes(item.id))?.label ??
                    "Proyecto"}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-space-md p-space-lg">
                <div>
                  <h3 className="font-headline-sm text-headline-sm font-bold transition-colors duration-200 group-hover:text-cyan-neon">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-body-sm text-body-sm leading-relaxed text-text-secondary">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(({ label, tone }) => (
                      <span
                        key={label}
                        className={`rounded-full px-2.5 py-0.5 font-badge-code text-badge-code ${tagTones[tone]}`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>

                  <div className="mt-space-md flex items-center justify-between gap-space-sm border-t border-outline-variant/30 pt-space-sm">
                    {project.demoLink ? (
                      <a
                        href={project.demoLink}
                        className="project-link"
                        {...(project.demoLink.startsWith("#")
                          ? {}
                          : { target: "_blank", rel: "noopener noreferrer" })}
                      >
                        {project.demoLabel}
                        <FiExternalLink aria-hidden="true" className="text-sm" />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        title={`${project.demoLabel}: próximamente`}
                        className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-text-muted"
                      >
                        {project.demoLabel} · Próximamente
                      </span>
                    )}

                    {project.codeLink && (
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-text-muted transition-colors duration-200 hover:text-cyan-neon"
                      >
                        {project.codeLabel}
                        <FiCode aria-hidden="true" className="text-sm" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-space-2xl flex justify-center">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <FiGithub aria-hidden="true" className="text-lg" />
            Ver Más Repositorios en GitHub
            <FiExternalLink aria-hidden="true" className="text-sm text-text-muted" />
          </a>
        </div>
      </div>
    </section>
  );
}
