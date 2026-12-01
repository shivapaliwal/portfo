import { Award, Sparkles, Trophy } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function AwardsPage() {
  return (
    <div className="space-y-6 text-cyber-fg">
      <div className="border-b border-cyber-border pb-4">
        <div className="font-mono text-xs text-cyber-pink mb-1">
          SECTOR 08 // RECOGNITION &amp; VECTORS
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2.5 uppercase tracking-wide">
          <Award className="w-6 h-6 text-cyber-yellow" />
          <span>Awards &amp; Achievements</span>
        </h1>
      </div>

      <div className="space-y-4">
        {portfolioData.awards.map((award) => (
          <article
            key={award.title}
            className="cyber-chamfer border border-cyber-yellow/50 bg-cyber-surface/90 p-6 md:p-7 space-y-3.5 shadow-neon-yellow"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-cyber-yellow font-mono text-xs font-bold">
                <Trophy className="w-4 h-4" />
                <span>[{award.year}] // VICTORY LOG</span>
              </div>
              <span className="px-3 py-0.5 rounded text-xs font-mono bg-cyber-yellow/15 text-cyber-yellow border border-cyber-yellow/40">
                {award.category}
              </span>
            </div>

            <h2 className="font-display text-xl md:text-2xl font-bold text-white tracking-wide">
              {award.title}
            </h2>
            <p className="text-sm md:text-base text-cyber-fg/90">{award.description}</p>
            {award.highlight && (
              <p className="text-xs md:text-sm font-mono text-cyber-cyan bg-cyber-bg border border-cyber-cyan/30 rounded p-3.5">
                &gt;&gt; {award.highlight}
              </p>
            )}
          </article>
        ))}
      </div>

      {/* Research Interests */}
      <section className="cyber-chamfer border border-cyber-border bg-cyber-surface/80 p-6 space-y-3.5">
        <div className="flex items-center gap-2 font-display text-sm font-bold text-white uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-cyber-cyan" />
          <span>Research Interests</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {portfolioData.researchInterests.map((interest, idx) => (
            <div
              key={interest}
              className="cyber-chamfer-sm bg-cyber-panel border border-cyber-cyan/30 px-3.5 py-2.5 font-mono text-xs text-cyber-cyan"
            >
              <span className="text-cyber-pink mr-2">0{idx + 1}</span>
              {interest}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
