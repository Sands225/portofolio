import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO_SITE } from '../data/portfolio';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
}

const NAV_LINKS = [
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Stack', sectionId: 'stack' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Navbar({ onNavigateHome }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleSectionClick = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080B14]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Top-left editorial two-line role mark matching poster reference */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleSectionClick();
          }}
          className="group flex flex-col leading-tight transition-opacity duration-150 hover:opacity-85"
        >
          <span className="font-mono text-xs font-medium text-[#60A5FA]">
            {PORTFOLIO_SITE.roleTopLines[0]}
          </span>
          <span className="font-mono text-xs text-[#C8D1E0]">
            {PORTFOLIO_SITE.roleTopLines[1]}
          </span>
        </a>

        <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={`/#${item.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick(item.sectionId);
              }}
              className="flex h-9 items-center rounded-lg px-3 text-sm text-[#C8D1E0] transition-colors duration-150 hover:bg-[#151F35] hover:text-[#F8FAFC]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={PORTFOLIO_SITE.resumeUrl}
            onClick={(e) => {
              if (PORTFOLIO_SITE.resumeUrl.startsWith('#')) {
                e.preventDefault();
                handleSectionClick(PORTFOLIO_SITE.resumeUrl.slice(1));
              }
            }}
            target={PORTFOLIO_SITE.resumeUrl.startsWith('http') ? '_blank' : undefined}
            rel={PORTFOLIO_SITE.resumeUrl.startsWith('http') ? 'noreferrer' : undefined}
            className="ml-2 inline-flex h-9 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#0F1626] px-4 text-sm font-medium text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[border-color,background-color,transform] duration-150 hover:border-[#60A5FA]/50 active:scale-[0.98]"
          >
            <span>Resume</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[#60A5FA]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.10] bg-[#0F1626] text-[#F8FAFC] transition-colors duration-150 hover:border-white/[0.20] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="panel-swap border-t border-white/[0.08] bg-[#080B14] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.sectionId}
                href={`/#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick(item.sectionId);
                }}
                className="flex h-10 items-center rounded-lg px-3 text-sm text-[#C8D1E0] transition-colors duration-150 hover:bg-[#0F1626] hover:text-[#F8FAFC]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PORTFOLIO_SITE.resumeUrl}
              onClick={(e) => {
                if (PORTFOLIO_SITE.resumeUrl.startsWith('#')) {
                  e.preventDefault();
                  handleSectionClick(PORTFOLIO_SITE.resumeUrl.slice(1));
                } else {
                  setMobileOpen(false);
                }
              }}
              target={PORTFOLIO_SITE.resumeUrl.startsWith('http') ? '_blank' : undefined}
              rel={PORTFOLIO_SITE.resumeUrl.startsWith('http') ? 'noreferrer' : undefined}
              className="mt-2 inline-flex h-10 items-center justify-between rounded-lg border border-white/[0.12] bg-[#0F1626] px-3 text-sm font-medium text-[#F8FAFC]"
            >
              <span>Resume</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#60A5FA]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
