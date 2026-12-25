import { useState } from 'react';
import { Cpu, Layers } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { ProjectItem } from '../../types/portfolio';
import { TiltCard3D } from '../TiltCard3D';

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
    <div className="space-y-6 text-slate-900">
      <div className="pixel-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="font-pixel text-[10px] text-mario-red mb-1.5">WORLD 1-4 // BOSS STAGES</div>
          <h1 className="font-pixel text-lg md:text-xl text-slate-950 flex items-center gap-2.5">
            <Cpu className="w-5 h-5 text-mario-green" />
            <span>AI &amp; ML PROJECTS</span>
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {DOMAINS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDomain(d)}
              className={`px-3 py-1.5 text-xs font-mono font-bold border-2 border-slate-950 transition-colors ${
                domain === d
                  ? 'bg-mario-green text-white shadow-pixel-sm'
                  : 'bg-white text-slate-900 hover:bg-mario-yellow'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {projects.map((project, idx) => (
          <TiltCard3D key={project.title} intensity={4}>
            <article className="pixel-card p-5 md:p-6 space-y-3.5">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                <div>
                  <div className="font-pixel text-[10px] text-mario-brick mb-1">
                    STAGE 0{idx + 1} // {project.domain.toUpperCase()}
                  </div>
                  <h2 className="text-lg md:text-xl font-extrabold text-slate-950">
                    {project.title}
                  </h2>
                  <p className="text-xs md:text-sm font-mono font-bold text-mario-red mt-0.5">
                    {project.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-mono font-bold bg-mario-yellow text-slate-950 border-2 border-slate-950 self-start shrink-0">
                  <Layers className="w-3.5 h-3.5" />
                  {project.status}
                </span>
              </div>

              <p className="text-sm md:text-base text-slate-800 leading-relaxed">
                {project.description}
              </p>

              <ul className="list-disc list-outside ml-5 space-y-1 text-sm text-slate-700">
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 text-xs font-mono font-semibold bg-white text-slate-900 border-2 border-slate-950"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </TiltCard3D>
        ))}
      </div>
    </div>
  );
}
