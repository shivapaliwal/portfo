import { ArrowRight, BrainCircuit, Cpu, FileBadge2, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { SectionId } from '../../types/portfolio';

interface AboutPageProps {
  onOpenTab: (id: SectionId) => void;
}

export function AboutPage({ onOpenTab }: AboutPageProps) {
  return (
    <div className="space-y-8 text-cyber-fg">
      {/* Cyberpunk Hero Banner */}
      <section className="relative cyber-chamfer border border-cyber-cyan/40 bg-cyber-surface/90 p-6 md:p-10 shadow-neon-cyan overflow-hidden">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyber-cyan/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/4 h-56 w-56 rounded-full bg-cyber-pink/15 blur-3xl" />

        {/* Corner HUD brackets */}
        <div className="relative space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-cyber-pink/50 bg-cyber-pink/10 text-cyber-pink text-xs font-mono tracking-wider">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>SECTOR 01 // NEURAL PROFILE &amp; AI/ML CORE</span>
          </div>

          <div>
            <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-wide text-white uppercase">
              {portfolioData.name}
            </h1>
            <p className="mt-2 font-mono text-base md:text-xl font-semibold text-cyber-cyan">
              &gt; {portfolioData.profession}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs md:text-sm text-cyber-muted font-mono">
              <MapPin className="w-3.5 h-3.5 text-cyber-pink" />
              <span>{portfolioData.contact.location}</span>
            </p>
          </div>

          <p className="text-sm md:text-base text-cyber-fg/90 leading-relaxed max-w-3xl">
            {portfolioData.about.summary}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenTab('projects')}
              className="cyber-chamfer-sm inline-flex items-center gap-2 px-5 py-2.5 bg-cyber-cyan text-slate-950 font-display font-bold text-xs tracking-wider hover:bg-cyber-yellow transition-colors shadow-neon-cyan"
            >
              <Cpu className="w-4 h-4" />
              <span>DEPLOY PROJECTS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenTab('certifications')}
              className="cyber-chamfer-sm inline-flex items-center gap-2 px-5 py-2.5 bg-cyber-panel hover:bg-cyber-pink/15 text-cyber-pink border border-cyber-pink/60 font-display font-semibold text-xs tracking-wider transition-colors shadow-neon-pink"
            >
              <FileBadge2 className="w-4 h-4" />
              <span>CERTIFICATIONS ({portfolioData.certifications.length})</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenTab('contact')}
              className="cyber-chamfer-sm inline-flex items-center gap-2 px-5 py-2.5 bg-cyber-panel hover:border-cyber-cyan text-cyber-fg border border-cyber-border font-mono text-xs tracking-wider transition-colors"
            >
              <span>ESTABLISH LINK // CONTACT</span>
            </button>
          </div>
        </div>
      </section>

      {/* Telemetry Metrics Strip */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        {portfolioData.about.metrics.map((metric, idx) => (
          <div
            key={metric.label}
            className="cyber-chamfer-sm border border-cyber-border hover:border-cyber-cyan/50 bg-cyber-surface/85 p-4 transition-colors"
          >
            <div className="text-[10px] font-mono uppercase tracking-widest text-cyber-muted">
              0{idx + 1} // {metric.label}
            </div>
            <div className="mt-1.5 font-display text-sm md:text-base font-bold text-cyber-cyan">
              {metric.value}
            </div>
          </div>
        ))}
      </section>

      {/* Bio Overview */}
      <section className="cyber-chamfer border border-cyber-border bg-cyber-surface/75 p-6 md:p-7 space-y-4">
        <div className="font-mono text-xs uppercase tracking-widest text-cyber-pink border-b border-cyber-border pb-2.5">
          // SYSTEM_BRIEFING :: ENGINEERING &amp; VENTURES
        </div>
        {portfolioData.about.paragraphs.map((paragraph, idx) => (
          <p key={idx} className="text-sm md:text-base text-cyber-fg/85 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      {/* Research Interests */}
      <section className="cyber-chamfer border border-cyber-purple/40 bg-cyber-surface/75 p-6 space-y-3.5">
        <div className="flex items-center gap-2 font-display text-xs md:text-sm tracking-wider text-white uppercase">
          <Sparkles className="w-4 h-4 text-cyber-yellow" />
          <span>Active Research Vectors</span>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {portfolioData.researchInterests.map((interest) => (
            <span
              key={interest}
              className="cyber-chamfer-sm px-3.5 py-1.5 text-xs font-mono bg-cyber-panel text-cyber-cyan border border-cyber-cyan/35 hover:border-cyber-pink hover:text-cyber-pink transition-colors"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
