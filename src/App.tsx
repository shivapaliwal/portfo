import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CopilotDrawer } from './components/CopilotDrawer';
import { CyberNav } from './components/CyberNav';
import { AboutPage } from './components/pages/AboutPage';
import { AwardsPage } from './components/pages/AwardsPage';
import { CertificationsPage } from './components/pages/CertificationsPage';
import { ContactPage } from './components/pages/ContactPage';
import { EducationPage } from './components/pages/EducationPage';
import { ExperiencePage } from './components/pages/ExperiencePage';
import { LeadershipPage } from './components/pages/LeadershipPage';
import { ProjectsPage } from './components/pages/ProjectsPage';
import { SkillsPage } from './components/pages/SkillsPage';
import { portfolioData } from './data/portfolio';
import { SectionId } from './types/portfolio';

const VALID_IDS = new Set<SectionId>(portfolioData.sections.map((s) => s.id));

function getInitialSection(): SectionId {
  const hash = window.location.hash.replace('#', '') as SectionId;
  return VALID_IDS.has(hash) ? hash : 'about';
}

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>(getInitialSection);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '') as SectionId;
      if (VALID_IDS.has(next)) {
        setActiveSection(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectSection = (id: SectionId) => {
    setActiveSection(id);
    window.history.replaceState(null, '', `#${id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentIdx = portfolioData.sections.findIndex((s) => s.id === activeSection);
  const prevSection = currentIdx > 0 ? portfolioData.sections[currentIdx - 1] : null;
  const nextSection =
    currentIdx < portfolioData.sections.length - 1
      ? portfolioData.sections[currentIdx + 1]
      : null;

  const renderSection = (id: SectionId) => {
    switch (id) {
      case 'about':
        return <AboutPage onOpenTab={handleSelectSection} />;
      case 'experience':
        return <ExperiencePage />;
      case 'skills':
        return <SkillsPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'education':
        return <EducationPage />;
      case 'certifications':
        return <CertificationsPage />;
      case 'leadership':
        return <LeadershipPage />;
      case 'awards':
        return <AwardsPage />;
      case 'contact':
        return <ContactPage />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-cyber-bg cyber-grid-bg text-cyber-fg font-sans overflow-x-hidden">
      {/* Ambient Neon Glows & Subtle Scanlines */}
      <div className="pointer-events-none fixed inset-0 cyber-scanlines z-0" />
      <div className="pointer-events-none fixed -top-40 -left-40 h-96 w-96 rounded-full bg-cyber-cyan/10 blur-[120px] z-0" />
      <div className="pointer-events-none fixed -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyber-pink/10 blur-[120px] z-0" />

      <CyberNav activeSection={activeSection} onSelectSection={handleSelectSection} />

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-10">
        <div key={activeSection} className="animate-fade-in">
          {renderSection(activeSection)}
        </div>

        {/* Cyberpunk Sector Prev/Next Navigation */}
        <div className="mt-12 pt-6 border-t border-cyber-border flex items-center justify-between gap-4">
          {prevSection ? (
            <button
              type="button"
              onClick={() => handleSelectSection(prevSection.id)}
              className="cyber-chamfer-sm inline-flex items-center gap-2 px-4 py-2 bg-cyber-panel hover:bg-cyber-surface border border-cyber-border hover:border-cyber-cyan/60 text-xs font-mono text-cyber-muted hover:text-cyber-cyan transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>PREV // {prevSection.id.toUpperCase()}</span>
            </button>
          ) : (
            <div />
          )}

          {nextSection ? (
            <button
              type="button"
              onClick={() => handleSelectSection(nextSection.id)}
              className="cyber-chamfer-sm inline-flex items-center gap-2 px-4 py-2 bg-cyber-panel hover:bg-cyber-surface border border-cyber-cyan/40 hover:border-cyber-pink text-xs font-mono text-cyber-cyan hover:text-cyber-pink transition-colors shadow-neon-cyan"
            >
              <span>NEXT // {nextSection.id.toUpperCase()}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </main>

      <footer className="relative z-10 border-t border-cyber-border bg-cyber-bg/90 py-4 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-cyber-muted">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyber-lime animate-pulse" />
            <span>SHIVANG PALIWAL // AI &amp; ML SPECIALIZATION</span>
          </div>
          <div>TENSORFLOW · OPENCV · DEEP LEARNING · COMPUTER VISION</div>
        </div>
      </footer>

      <CopilotDrawer onSelectSection={handleSelectSection} />
    </div>
  );
}

export default App;
