import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';

interface ProjectDetailPageProps {
  project: Project;
  onNavigateHome: (sectionId?: string) => void;
  onSelectProject: (slug: string) => void;
}

const SECTION_ANCHORS = [
  { id: 'problem', label: 'Problem' },
  { id: 'role', label: 'My role' },
  { id: 'architecture', label: 'Architecture and trade-offs' },
  { id: 'evaluation', label: 'Evaluation' },
  { id: 'limitations', label: 'Limitations' },
  { id: 'stack-links', label: 'Stack and links' },
];

export function ProjectDetailPage({
  project,
  onNavigateHome,
  onSelectProject,
}: ProjectDetailPageProps) {
  const visibleProjects = PROJECTS.filter((p) => p.featured);
  const currentIndex = visibleProjects.findIndex((p) => p.slug === project.slug);
  const previousProject = currentIndex > 0 ? visibleProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < visibleProjects.length - 1
      ? visibleProjects[currentIndex + 1]
      : null;

  return (
    <article className="enter-subtle py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <a
          href="/#projects"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome('projects');
          }}
          className="inline-flex items-center gap-2 text-sm text-[#8A96AC] transition-colors duration-150 hover:text-[#F8FAFC]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>Back to projects</span>
        </a>

        <header className="mt-8 border-b border-white/[0.08] pb-10">
          <div className="flex items-center gap-3 font-mono text-xs text-[#8A96AC]">
            <span className="text-[#60A5FA]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h1
            className="mt-3 text-5xl leading-[0.95] tracking-[0.02em] text-[#F8FAFC] sm:text-6xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {project.title}
          </h1>
          <p className="mt-3 max-w-[60ch] text-base leading-7 text-[#C8D1E0] sm:text-lg">
            {project.tagline}
          </p>

          {project.imagePath && (
            <div className="mt-8 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0F1626]">
              <img
                src={project.imagePath}
                alt={project.imageAlt ?? `${project.title} preview`}
                width={1200}
                height={675}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0F1626] px-6 py-4">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono tabular-nums">
              <span className="inline-flex items-center gap-2 text-xl font-medium text-[#60A5FA] sm:text-2xl">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                  aria-hidden="true"
                />
                {project.metricValue}
              </span>
              <span className="text-xs text-[#8A96AC] sm:text-sm">
                {project.metricContext}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith('#')) {
                      e.preventDefault();
                      onNavigateHome(link.href.slice(1));
                    }
                  }}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#151F35] px-4 text-xs font-medium text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[border-color,transform] duration-150 hover:border-[#60A5FA]/50 active:scale-[0.98]"
                >
                  <span>{link.label}</span>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-[#60A5FA]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav
              aria-label="Case study sections"
              className="sticky top-24 space-y-1 border-l border-white/[0.08] pl-4"
            >
              {SECTION_ANCHORS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex h-8 items-center text-sm text-[#8A96AC] transition-colors duration-150 hover:text-[#F8FAFC]"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className="max-w-[66ch] space-y-12 lg:col-span-9">
            <section id="problem">
              <h2 className="text-xl font-medium text-[#F8FAFC]">Problem</h2>
              <p className="mt-3 text-base leading-7 text-[#C8D1E0]">
                {project.caseStudy.problem}
              </p>
            </section>

            <section id="role">
              <h2 className="text-xl font-medium text-[#F8FAFC]">My role</h2>
              <p className="mt-3 text-base leading-7 text-[#C8D1E0]">
                {project.caseStudy.role}
              </p>
            </section>

            <section id="architecture">
              <h2 className="text-xl font-medium text-[#F8FAFC]">
                Architecture and trade-offs
              </h2>
              <ul className="mt-4 space-y-4 text-base leading-7 text-[#C8D1E0]">
                {project.caseStudy.architectureAndTradeoffs.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-3 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="evaluation">
              <h2 className="text-xl font-medium text-[#F8FAFC]">Evaluation</h2>
              <dl className="mt-4 divide-y divide-white/[0.08] overflow-hidden rounded-xl border border-white/[0.08] bg-[#0F1626]">
                <div className="grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-mono text-xs text-[#8A96AC]">Metric</dt>
                  <dd className="font-mono text-sm font-medium tabular-nums text-[#60A5FA] sm:col-span-2">
                    {project.caseStudy.evaluation.metric}
                  </dd>
                </div>
                <div className="grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-mono text-xs text-[#8A96AC]">Dataset</dt>
                  <dd className="text-sm leading-6 text-[#C8D1E0] sm:col-span-2">
                    {project.caseStudy.evaluation.dataset}
                  </dd>
                </div>
                <div className="grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-mono text-xs text-[#8A96AC]">Split</dt>
                  <dd className="text-sm leading-6 text-[#C8D1E0] sm:col-span-2">
                    {project.caseStudy.evaluation.split}
                  </dd>
                </div>
                <div className="grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-mono text-xs text-[#8A96AC]">Baseline</dt>
                  <dd className="text-sm leading-6 text-[#C8D1E0] sm:col-span-2">
                    {project.caseStudy.evaluation.baseline}
                  </dd>
                </div>
              </dl>
            </section>

            <section id="limitations">
              <h2 className="text-xl font-medium text-[#F8FAFC]">Limitations</h2>
              <ul className="mt-4 space-y-3 text-base leading-7 text-[#8A96AC]">
                {project.caseStudy.limitations.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-3 h-1 w-1 shrink-0 rounded-full bg-[#8A96AC]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="stack-links">
              <h2 className="text-xl font-medium text-[#F8FAFC]">Stack and links</h2>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-white/[0.08] bg-[#0F1626] px-3 py-2 font-mono text-xs text-[#C8D1E0]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        onNavigateHome(link.href.slice(1));
                      }
                    }}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#151F35] px-4 text-sm font-medium text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[border-color,transform] duration-150 hover:border-[#60A5FA]/50 active:scale-[0.98]"
                  >
                    <span>{link.label}</span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-[#60A5FA]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>

        <nav
          aria-label="Adjacent case studies"
          className="mt-16 grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          {previousProject ? (
            <a
              href={`/projects/${previousProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(previousProject.slug);
              }}
              className="group rounded-xl border border-white/[0.08] bg-[#0F1626] p-6 transition-colors duration-150 hover:border-[#60A5FA]/50"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8A96AC]">
                <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>Previous project</span>
              </span>
              <div className="mt-2 text-base font-medium text-[#F8FAFC]">
                {previousProject.title}
              </div>
            </a>
          ) : (
            <div />
          )}

          {nextProject ? (
            <a
              href={`/projects/${nextProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(nextProject.slug);
              }}
              className="group rounded-xl border border-white/[0.08] bg-[#0F1626] p-6 text-left transition-colors duration-150 hover:border-[#60A5FA]/50 sm:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8A96AC]">
                <span>Next project</span>
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div className="mt-2 text-base font-medium text-[#F8FAFC]">
                {nextProject.title}
              </div>
            </a>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </article>
  );
}
