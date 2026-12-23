import { Code2, Cpu, Database, Server } from 'lucide-react';
import {
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PORTFOLIO_SITE,
  STACK_GROUPS,
} from '../data/portfolio';

const EXPERIENCE_ICONS = [Cpu, Database, Server, Code2] as const;

export function EditorialBentoBand() {
  return (
    <section
      aria-label="Education, Technical Stack, Experience and Quote"
      className="border-b border-white/[0.08] bg-[#080B14]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Top 2-Column Band: Education & Stack (Left) + Experience & Honors (Right) */}
        <div className="grid divide-y divide-white/[0.08] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Column 1: Education & Technical Stack */}
          <div id="stack" className="py-12 lg:col-span-6 lg:py-16 lg:pr-10">
            <h2
              className="text-3xl leading-none tracking-[0.04em] text-[#F8FAFC] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              EDUCATION &amp; STACK
            </h2>

            {/* Education subsection */}
            <div className="mt-8">
              <h3 className="font-mono text-xs font-medium text-[#60A5FA]">EDUCATION</h3>
              <ul className="mt-4 divide-y divide-white/[0.08]">
                {EDUCATION_ITEMS.map((edu) => (
                  <li
                    key={edu.degree}
                    className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <div>
                      <div className="text-sm font-medium text-[#F8FAFC]">
                        {edu.degree}
                      </div>
                      <div className="mt-1 text-xs text-[#8A96AC]">
                        {edu.institution}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-[#60A5FA]">
                      {edu.period}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Workflow-grouped Technical Stack */}
            <div className="mt-10 border-t border-white/[0.08] pt-8">
              <h3 className="font-mono text-xs font-medium text-[#60A5FA]">
                TECHNICAL STACK
              </h3>

              <div className="mt-5 space-y-6">
                {STACK_GROUPS.map((group) => (
                  <div key={group.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-[#F8FAFC]">
                        {group.label}
                      </span>
                      <span className="text-xs text-[#8A96AC]">{group.workflow}</span>
                    </div>
                    <ul
                      className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
                      aria-label={`${group.label} stack`}
                    >
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex h-9 items-center justify-center rounded-md border border-white/[0.10] bg-[#0F1626] px-2 text-center font-mono text-xs text-[#C8D1E0] transition-colors duration-150 hover:border-[#60A5FA]/50 hover:text-[#F8FAFC]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Vertical Numbered Experience & Recognition Timeline */}
          <div id="experience" className="py-12 lg:col-span-6 lg:py-16 lg:pl-10">
            <h2
              className="text-3xl leading-none tracking-[0.04em] text-[#F8FAFC] sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              EXPERIENCE
            </h2>

            <ol className="relative mt-8 space-y-7">
              {EXPERIENCE_ITEMS.map((item, idx) => {
                const Icon = EXPERIENCE_ICONS[idx % EXPERIENCE_ICONS.length];
                const isLast = idx === EXPERIENCE_ITEMS.length - 1;

                return (
                  <li key={item.id} className="relative flex items-start gap-4">
                    <span
                      className="w-6 shrink-0 pt-1 text-2xl leading-none tabular-nums text-[#60A5FA]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.index}
                    </span>

                    <div className="relative flex flex-col items-center">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] bg-[#0F1626] text-[#C8D1E0]">
                        <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="mt-2 h-14 w-px bg-white/[0.10]"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <h3 className="text-sm font-medium text-[#F8FAFC]">
                        {item.title}
                      </h3>
                      <div className="mt-1 font-mono text-xs text-[#60A5FA]">
                        {item.organization}
                      </div>
                      <div className="mt-0.5 font-mono text-xs tabular-nums text-[#8A96AC]">
                        {item.period}
                      </div>
                      <p className="mt-2 max-w-[52ch] text-xs leading-5 text-[#8A96AC]">
                        {item.summary}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Bottom Full-Width Real Quote Band */}
        <div className="border-t border-white/[0.08] py-12">
          <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#172554]/85 via-[#0F1B3D]/75 to-[#0B101D] px-8 py-10 text-center sm:px-12 sm:py-12">
            <span
              aria-hidden="true"
              className="block text-6xl leading-[0.7] text-[#60A5FA]/80 sm:text-7xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              &ldquo;
            </span>
            <blockquote className="mx-auto mt-3 max-w-[42ch] text-xl leading-snug font-medium text-[#F8FAFC] sm:text-2xl lg:text-3xl">
              {PORTFOLIO_SITE.manifestoQuote}
            </blockquote>
            <p className="mt-4 font-mono text-xs text-[#C8D1E0]">
              — {PORTFOLIO_SITE.manifestoAuthor}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
