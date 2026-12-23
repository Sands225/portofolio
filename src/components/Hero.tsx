import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_SITE } from '../data/portfolio';
import { SocialIcon } from './Icons';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#080B14] pt-6 pb-12 sm:pt-8 lg:pt-8 lg:pb-0">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Top availability strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 text-xs text-[#C8D1E0]">
          <span className="font-mono text-[#8A96AC]">
            {PORTFOLIO_SITE.fullName}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[#C8D1E0]">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
              aria-hidden="true"
            />
            <span>{PORTFOLIO_SITE.availability.badge}</span>
          </span>
        </div>

        {/* Magazine Poster Stage: Giant PORTFOLIO wordmark behind spacious 2-column composition */}
        <div className="relative">
          {/* Colossal condensed backdrop typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden text-center"
          >
            <div className="poster-wordmark text-[clamp(5.25rem,21vw,17.25rem)] leading-[0.82] tracking-[0.02em]">
              PORTFOLIO
            </div>
          </div>

          {/* Foreground 2-column poster composition: generous left copy + right-shifted portrait */}
          <div className="enter-subtle relative z-10 -mt-8 grid items-end gap-8 sm:-mt-16 lg:-mt-44 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Script greeting, giant stacked name, role, bio, CTAs */}
            <div className="order-2 pb-4 lg:order-1 lg:col-span-6 lg:pb-14">
              <p
                className="text-3xl leading-none text-[#F8FAFC] sm:text-4xl"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                Hello, I&apos;m
              </p>

              <h1
                className="mt-1 text-6xl leading-[0.9] tracking-[0.02em] text-[#F8FAFC] sm:text-7xl lg:text-[5.25rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span className="block">{PORTFOLIO_SITE.displayFirst}</span>
                <span className="block">{PORTFOLIO_SITE.displayLast}</span>
                <span className="sr-only">
                  {' '}
                  ({PORTFOLIO_SITE.fullName}) — {PORTFOLIO_SITE.roleTitle}
                </span>
              </h1>

              <p
                className="mt-3 text-2xl leading-tight tracking-[0.03em] text-[#60A5FA] sm:text-[1.75rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {PORTFOLIO_SITE.roleTitle}
              </p>

              <p className="mt-4 max-w-[46ch] text-sm leading-6 text-[#C8D1E0] sm:text-base sm:leading-7">
                {PORTFOLIO_SITE.subHeadline}
              </p>

              {/* Primary + Secondary actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToSection('projects');
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#F8FAFC] px-5 text-sm font-medium text-[#080B14] transition-[background-color,transform] duration-150 hover:bg-[#E2E8F0] active:scale-[0.98]"
                >
                  <span>View Projects</span>
                  <ArrowDown className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollToSection('contact');
                  }}
                  className="inline-flex h-11 items-center rounded-lg border border-white/[0.12] bg-[#0F1626] px-5 text-sm font-medium text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[border-color,transform] duration-150 hover:border-[#60A5FA]/50 active:scale-[0.98]"
                >
                  Contact Me
                </a>
              </div>

              {/* Social links */}
              <ul
                className="mt-7 flex flex-wrap items-center gap-6 pt-2"
                aria-label="Social profiles"
              >
                {PORTFOLIO_SITE.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs text-[#8A96AC] transition-colors duration-150 hover:text-[#F8FAFC]"
                    >
                      <SocialIcon id={social.id} />
                      <span>{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Cutout portrait positioned optically right-of-center in front of PORTFOLIO */}
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-center lg:pr-8">
              <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[470px]">
                <img
                  src={PORTFOLIO_SITE.portraitPath}
                  alt={`Portrait of ${PORTFOLIO_SITE.fullName}`}
                  width={470}
                  height={626}
                  fetchPriority="high"
                  className="portrait-mask block h-auto w-full object-contain object-bottom brightness-[0.94] contrast-[1.06] drop-shadow-[0_14px_32px_rgba(4,7,16,0.75)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
