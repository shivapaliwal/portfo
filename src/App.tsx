import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CopilotDrawer } from './components/CopilotDrawer';
import { CustomCursor } from './components/CustomCursor';
import { MarioNav } from './components/MarioNav';
import { MonsterPopGame } from './components/MonsterPopGame';
import { Scene3DBackground } from './components/Scene3DBackground';
import { AboutPage } from './components/pages/AboutPage';
import { AwardsPage } from './components/pages/AwardsPage';
import { CertificationsPage } from './components/pages/CertificationsPage';
import { ContactPage } from './components/pages/ContactPage';
import { EducationPage } from './components/pages/EducationPage';
import { ExperiencePage } from './components/pages/ExperiencePage';
import { GamePage } from './components/pages/GamePage';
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
  const [coins, setCoins] = useState(13);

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
        return (
          <AboutPage
            onOpenTab={handleSelectSection}
            onCoinPop={() => setCoins((c) => c + 1)}
          />
        );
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
      case 'game':
        return <GamePage onCollectCoin={() => setCoins((c) => c + 1)} />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col mario-sky-bg text-slate-900 font-sans overflow-x-hidden">
      <CustomCursor />
      <Scene3DBackground />

      {/* Decorative Floating Pixel Clouds */}
      <div className="pointer-events-none fixed inset-x-0 top-24 z-0 overflow-hidden opacity-85">
        <div className="max-w-7xl mx-auto relative h-32">
          <div className="absolute left-6 top-2 w-24 h-8 bg-white border-2 border-slate-900 shadow-pixel-sm animate-float" />
          <div className="absolute left-12 -top-2 w-12 h-6 bg-white border-t-2 border-x-2 border-slate-900 animate-float" />
          <div className="hidden md:block absolute right-16 top-6 w-28 h-9 bg-white border-2 border-slate-900 shadow-pixel-sm animate-float" />
          <div className="hidden md:block absolute right-24 top-2 w-14 h-6 bg-white border-t-2 border-x-2 border-slate-900 animate-float" />
        </div>
      </div>

      <MarioNav
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        coins={coins}
      />

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-10">
        <div key={activeSection} className="animate-fade-in">
          {renderSection(activeSection)}
        </div>

        {/* World Stage Prev/Next Warp Buttons */}
        <div className="mt-10 pt-6 border-t-4 border-slate-950/20 flex items-center justify-between gap-4">
          {prevSection ? (
            <button
              type="button"
              onClick={() => handleSelectSection(prevSection.id)}
              className="pixel-btn inline-flex items-center gap-2 px-4 py-2.5 bg-mario-cream hover:bg-white text-slate-950 font-pixel text-[10px]"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>PREV: {prevSection.id.toUpperCase()}</span>
            </button>
          ) : (
            <div />
          )}

          {nextSection ? (
            <button
              type="button"
              onClick={() => handleSelectSection(nextSection.id)}
              className="pixel-btn inline-flex items-center gap-2 px-4 py-2.5 bg-mario-yellow hover:bg-white text-slate-950 font-pixel text-[10px]"
            >
              <span>NEXT: {nextSection.id.toUpperCase()}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </main>

      {/* Classic Mario Grass & Ground Footer */}
      <footer className="relative z-10 mario-ground-strip border-t-4 border-slate-950 pt-6 pb-4 px-6 text-white">
        <div className="max-w-6xl mx-auto bg-mario-night/90 border-3 border-slate-950 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono shadow-pixel-sm">
          <div className="flex items-center gap-2 font-bold text-mario-yellow">
            <span>★ SHIVANG PALIWAL — AI &amp; ML SUPER WORLD</span>
          </div>
          <div className="text-slate-200">
            TENSORFLOW · OPENCV · DEEP LEARNING · COMPUTER VISION
          </div>
        </div>
      </footer>

      <CopilotDrawer onSelectSection={handleSelectSection} />
      <MonsterPopGame onMonsterPop={() => setCoins((c) => c + 1)} />
    </div>
  );
}

export default App;
