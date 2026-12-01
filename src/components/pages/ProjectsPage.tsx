import { useState } from 'react';
import { Cpu, Layers } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { ProjectItem } from '../../types/portfolio';

type DomainFilter = 'All' | ProjectItem['domain'];

const DOMAINS: DomainFilter[] = [
  'All',
  'Computer Vision',
  'Predictive ML',
  'Reinforcement Learning',
  'Blockchain & Full-Stack',
];

export function ProjectsPage() {
  const [domain, setDomain] = useState<DomainFilter>('All');

  const projects =
    domain === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.domain === domain);

  return (
    <div className="space-y-6 text-cyber-fg">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <div className="font-mono text-xs text-cyber-pink mb-1">SECTOR 04 // DEPLOYED MODELS</div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2.5 uppercase tracking-wide">
            <Cpu className="w-6 h-6 text-cyber-lime" />
            <span>Projects &amp; AI Systems</span>
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DOMAINS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDomain(d)}
              className={`cyber-chamfer-sm px-3 py-1.5 text-xs font-mono border transition-colors ${
                domain === d
                  ? 'bg-cyber-cyan text-slate-950 border-cyber-cyan font-bold shadow-neon-cyan'
                  : 'bg-cyber-panel text-cyber-muted border-cyber-border hover:text-white hover:border-cyber-pink/50'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {projects.map((project, idx) => (
          <article
            key={project.title}
            className="cyber-chamfer border border-cyber-border hover:border-cyber-cyan/60 bg-cyber-surface/90 p-5 md:p-6 space-y-3.5 transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[11px] text-cyber-pink mb-1">
                  MODULE_0{idx + 1} // {project.domain.toUpperCase()}
                </div>
                <h2 className="font-display text-lg md:text-xl font-bold text-white tracking-wide">
                  {project.title}
                </h2>
                <p className="text-xs md:text-sm font-mono text-cyber-cyan mt-1">
                  {project.subtitle}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-mono bg-cyber-lime/10 text-cyber-lime border border-cyber-lime/40 self-start shrink-0">
                <Layers className="w-3.5 h-3.5" />
                {project.status}
              </span>
            </div>

            <p className="text-sm md:text-base text-cyber-fg/90 leading-relaxed">
              {project.description}
            </p>

            <ul className="list-disc list-outside ml-5 space-y-1 text-sm text-cyber-fg/80">
              {project.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded text-xs font-mono bg-cyber-panel text-cyber-cyan border border-cyber-cyan/25"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
