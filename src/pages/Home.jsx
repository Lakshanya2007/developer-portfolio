import { useCallback, useEffect, useState } from 'react';
import { Dock } from '../components/layout/Dock';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { DesktopWorkspace } from '../components/sections/DesktopWorkspace';
import { HomeHero } from '../components/sections/HomeHero';
import { JournalSection } from '../components/sections/JournalSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ToolkitSection } from '../components/sections/ToolkitSection';
import { ResumeModal } from '../components/ui/ResumeModal';
import { SECTION_IDS } from '../data/portfolioData';

export function Home() {
  const [activeSection, setActiveSection] = useState('workspace');
  const [resumeOpen, setResumeOpen] = useState(false);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  // Accepts a section id ("projects") or a deeper anchor ("project-smartwheel").
  const navigateToSection = useCallback((targetId) => {
    const sectionId = targetId.startsWith('project-') ? 'projects' : targetId;
    setActiveSection(sectionId);
    const target = document.getElementById(targetId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.05, 0.2, 0.4, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Support deep links such as /#projects on first load.
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && SECTION_IDS.includes(hash)) {
      const t = window.setTimeout(() => navigateToSection(hash), 120);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [navigateToSection]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content" className="container main-canvas">
        <HomeHero />
        <DesktopWorkspace onNavigate={navigateToSection} />
        <AboutSection />
        <ProjectsSection />
        <ToolkitSection />
        <JournalSection />
        <ContactSection />
      </main>

      <Footer onNavigate={navigateToSection} />
      <Dock activeSection={activeSection} onNavigate={navigateToSection} />
      <ResumeModal isOpen={resumeOpen} onClose={closeResume} />
    </div>
  );
}
