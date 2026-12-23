import { useCallback, useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { EditorialBentoBand } from './components/EditorialBentoBand';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { getProjectBySlug, PORTFOLIO_SITE } from './data/portfolio';

function parseSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

function updateMetaTag(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.setAttribute('content', content);
  }
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  const activeSlug = parseSlugFromPath(pathname);
  const activeProject = activeSlug ? getProjectBySlug(activeSlug) : undefined;

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activeProject) {
      const title = `${activeProject.title} — ${PORTFOLIO_SITE.fullName}`;
      const description = `${activeProject.tagline} (${activeProject.metricValue} — ${activeProject.metricContext}). ${activeProject.summary}`;
      document.title = title;
      updateMetaTag('meta[name="description"]', description);
      updateMetaTag('meta[property="og:title"]', title);
      updateMetaTag('meta[property="og:description"]', description);
    } else {
      document.title = PORTFOLIO_SITE.seo.defaultTitle;
      updateMetaTag('meta[name="description"]', PORTFOLIO_SITE.seo.defaultDescription);
      updateMetaTag('meta[property="og:title"]', PORTFOLIO_SITE.seo.defaultTitle);
      updateMetaTag('meta[property="og:description"]', PORTFOLIO_SITE.seo.defaultDescription);
    }
  }, [activeProject]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string) => {
      const isAlreadyHome = window.location.pathname === '/';
      if (!isAlreadyHome) {
        const nextUrl = sectionId ? `/#${sectionId}` : '/';
        window.history.pushState({}, '', nextUrl);
        setPathname('/');
        if (sectionId) {
          window.setTimeout(() => scrollToSection(sectionId), 50);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else if (sectionId) {
        window.history.replaceState({}, '', `/#${sectionId}`);
        scrollToSection(sectionId);
      } else {
        window.history.replaceState({}, '', '/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [scrollToSection],
  );

  const navigateToProject = useCallback((slug: string) => {
    window.history.pushState({}, '', `/projects/${encodeURIComponent(slug)}`);
    setPathname(`/projects/${encodeURIComponent(slug)}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#080B14] text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#F8FAFC] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#080B14]"
      >
        Skip to content
      </a>

      <Navbar onNavigateHome={navigateHome} />

      <main id="main-content">
        {activeProject ? (
          <ProjectDetailPage
            project={activeProject}
            onNavigateHome={navigateHome}
            onSelectProject={navigateToProject}
          />
        ) : (
          <>
            <Hero onScrollToSection={scrollToSection} />
            <FeaturedProjects onSelectProject={navigateToProject} />
            <EditorialBentoBand />
          </>
        )}
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;
