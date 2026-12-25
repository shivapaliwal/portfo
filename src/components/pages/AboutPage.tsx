import { ArrowRight, BrainCircuit, Cpu, FileBadge2, Gamepad2, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { SectionId } from '../../types/portfolio';

interface AboutPageProps {
  onOpenTab: (id: SectionId) => void;
}

export function AboutPage({ onOpenTab }: AboutPageProps) {
  return (
    <div className="space-y-7 text-slate-900">
      {/* Mario World Hero Banner */}
      <section className="pixel-card p-6 md:p-9 relative overflow-hidden">
        <div className="mario-brick-pattern h-4 -mx-6 md:-mx-9 -mt-6 md:-mt-9 mb-6 border-b-4 border-slate-950" />

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-mario-yellow border-2 border-slate-950 shadow-pixel-sm font-pixel text-[10px] text-slate-950">
            <BrainCircuit className="w-4 h-4 text-mario-red" />
            <span>WORLD 1-1 // AI &amp; ML SPECIALIZATION</span>
          </div>

          <div>
            <h1 className="font-pixel text-xl sm:text-2xl md:text-3xl text-slate-950 leading-snug">
              {portfolioData.name}
            </h1>
            <p className="mt-2 font-mono text-base md:text-xl font-bold text-mario-red">
              ★ {portfolioData.profession}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs md:text-sm font-mono text-slate-700">
              <MapPin className="w-4 h-4 text-mario-green" />
              <span>{portfolioData.contact.location}</span>
            </p>
          </div>

          <p className="text-sm md:text-base text-slate-800 leading-relaxed max-w-3xl">
            {portfolioData.about.summary}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenTab('game')}
              className="pixel-btn inline-flex items-center gap-2 px-5 py-3 bg-mario-red hover:bg-mario-red-dark text-white font-pixel text-[10px] md:text-xs"
            >
              <Gamepad2 className="w-4 h-4 text-mario-yellow" />
              <span>PLAY MARIO GAME</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenTab('projects')}
              className="pixel-btn inline-flex items-center gap-2 px-4 py-3 bg-mario-green hover:bg-mario-green-dark text-white font-pixel text-[10px]"
            >
              <Cpu className="w-4 h-4" />
              <span>PROJECTS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onOpenTab('certifications')}
              className="pixel-btn inline-flex items-center gap-2 px-4 py-3 bg-mario-yellow hover:bg-amber-300 text-slate-950 font-pixel text-[10px]"
            >
              <FileBadge2 className="w-4 h-4 text-mario-red" />
              <span>CERTS ({portfolioData.certifications.length})</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenTab('contact')}
              className="pixel-btn inline-flex items-center gap-2 px-4 py-3 bg-white hover:bg-slate-100 text-slate-950 font-mono font-bold text-xs"
            >
              <span>CONTACT PIPE</span>
            </button>
          </div>
        </div>
      </section>

      {/* Question-Block Stats Row */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        {portfolioData.about.metrics.map((metric) => (
          <div
            key={metric.label}
            className="bg-mario-yellow border-4 border-slate-950 shadow-pixel p-4 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase text-slate-800">
                {metric.label}
              </span>
              <span className="font-pixel text-xs text-mario-brick">?</span>
            </div>
            <div className="mt-2 font-mono text-sm md:text-base font-extrabold text-slate-950">
              {metric.value}
            </div>
          </div>
        ))}
      </section>

      {/* Story Card */}
      <section className="pixel-card p-6 md:p-7 space-y-4">
        <div className="font-pixel text-xs text-mario-brick border-b-2 border-slate-950 pb-2.5">
          QUEST LOG // ENGINEERING &amp; VENTURES
        </div>
        {portfolioData.about.paragraphs.map((paragraph, idx) => (
          <p key={idx} className="text-sm md:text-base text-slate-800 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      {/* Research Power-Ups */}
      <section className="pixel-card p-6 space-y-3.5">
        <div className="flex items-center gap-2 font-pixel text-xs text-slate-950">
          <Sparkles className="w-4 h-4 text-mario-red" />
          <span>RESEARCH POWER-UPS</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {portfolioData.researchInterests.map((interest) => (
            <span
              key={interest}
              className="px-3.5 py-1.5 text-xs font-mono font-bold bg-white text-slate-950 border-2 border-slate-950 shadow-pixel-sm hover:bg-mario-yellow transition-colors"
            >
              ★ {interest}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
