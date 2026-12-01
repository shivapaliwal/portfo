import { useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { ExperienceItem } from '../../types/portfolio';

type FilterType = 'All' | ExperienceItem['category'];

const FILTERS: FilterType[] = ['All', 'Founder & Leadership', 'Freelance AI/ML', 'Internship'];

export function ExperiencePage() {
  const [filter, setFilter] = useState<FilterType>('All');

  const items =
    filter === 'All'
      ? portfolioData.experience
      : portfolioData.experience.filter((item) => item.category === filter);

  return (
    <div className="space-y-6 text-cyber-fg">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <div className="font-mono text-xs text-cyber-pink mb-1">SECTOR 02 // WORK LOGS</div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2.5 uppercase tracking-wide">
            <Briefcase className="w-6 h-6 text-cyber-cyan" />
            <span>Experience &amp; Leadership</span>
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cyber-chamfer-sm px-3 py-1.5 text-xs font-mono border transition-colors ${
                filter === cat
                  ? 'bg-cyber-cyan text-slate-950 border-cyber-cyan font-bold shadow-neon-cyan'
                  : 'bg-cyber-panel text-cyber-muted border-cyber-border hover:text-white hover:border-cyber-pink/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {items.map((exp, idx) => (
          <article
            key={`${exp.company}-${exp.timeframe}-${idx}`}
            className="cyber-chamfer border border-cyber-border hover:border-cyber-cyan/50 bg-cyber-surface/85 p-5 md:p-6 space-y-3.5 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-display text-lg md:text-xl font-bold text-white tracking-wide">
                    {exp.role}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-cyber-pink/15 text-cyber-pink border border-cyber-pink/40">
                    {exp.category}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-cyber-muted">
                  <span className="font-semibold text-cyber-cyan">{exp.company}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono">
                    <MapPin className="w-3.5 h-3.5 text-cyber-pink" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyber-yellow bg-cyber-panel px-3 py-1 rounded border border-cyber-yellow/30 shrink-0">
                <Calendar className="w-3.5 h-3.5" />
                {exp.timeframe}
              </span>
            </div>

            <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm md:text-base text-cyber-fg/85">
              {exp.description.map((bullet, bIdx) => (
                <li key={bIdx} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>

            {exp.technologies && (
              <div className="pt-2 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded text-xs font-mono bg-cyber-panel text-cyber-cyan border border-cyber-cyan/25"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
