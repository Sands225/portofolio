import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

interface FeaturedProjectsProps {
  onSelectProject: (slug: string) => void;
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const featured = PROJECTS.filter((project) => project.featured);

  return (
    <section id="projects" className="border-b border-white/[0.08] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Editorial header row matching reference */}
        <div className="flex items-center gap-4">
          <h2
            className="shrink-0 text-3xl leading-none tracking-[0.04em] text-[#F8FAFC] sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            SELECTED PROJECTS
          </h2>
          <div className="hidden h-px flex-1 bg-white/[0.10] sm:block" aria-hidden="true" />
        </div>

        {/* 3-Column Triptych Showcase (01 / 02 / 03) */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((project, idx) => {
            const numberLabel = project.orderIndex ?? `0${idx + 1}`;
            return (
              <article
                key={project.slug}
                className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0F1626] p-4 transition-colors duration-150 hover:border-[#60A5FA]/45"
              >
                <div>
                  {/* Project cover image */}
                  <a
                    href={`/projects/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProject(project.slug);
                    }}
                    className="block overflow-hidden rounded-lg border border-white/[0.08] bg-[#080B14]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      {project.imagePath ? (
                        <img
                          src={project.imagePath}
                          alt={project.imageAlt ?? `${project.title} preview`}
                          width={640}
                          height={400}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="h-full w-full bg-[#0B101D]" />
                      )}
                    </div>
                  </a>

                  {/* Numbered title + link row */}
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className="text-4xl leading-[0.85] tracking-[0.02em] tabular-nums text-[#60A5FA]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {numberLabel}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-medium text-[#F8FAFC]">
                          <a
                            href={`/projects/${project.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectProject(project.slug);
                            }}
                            className="transition-colors duration-150 group-hover:text-[#60A5FA]"
                          >
                            {project.title}
                          </a>
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-[#8A96AC]">
                          {project.category} · {project.year}
                        </p>
                      </div>
                    </div>

                    <a
                      href={`/projects/${project.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectProject(project.slug);
                      }}
                      aria-label={`Read ${project.title} case study`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#080B14] text-[#8A96AC] transition-[color,border-color,transform] duration-150 group-hover:translate-x-0.5 group-hover:border-[#60A5FA]/50 group-hover:text-[#F8FAFC]"
                    >
                      <ArrowRight
                        className="h-4 w-4 shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </div>

                  {/* Project description */}
                  <p className="mt-4 border-t border-white/[0.08] pt-4 text-sm leading-6 text-[#C8D1E0]">
                    {project.summary}
                  </p>
                </div>

                {/* Tech stack & skills gained */}
                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <ul
                    className="flex flex-wrap gap-2"
                    aria-label={`${project.title} tech stack`}
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#080B14] px-3 py-1 font-mono text-xs text-[#8A96AC] transition-colors duration-150 group-hover:text-[#C8D1E0]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
