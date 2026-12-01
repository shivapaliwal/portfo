import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const CATEGORY_LABELS: { key: keyof typeof portfolioData.skills; title: string; accent: string }[] = [
  {
    key: 'coreAreas',
    title: '01 // Core AI, ML & Engineering Areas',
    accent: 'border-cyber-cyan/50 text-cyber-cyan bg-cyber-cyan/10',
  },
  {
    key: 'frameworksAndTools',
    title: '02 // Frameworks & Neural Tooling',
    accent: 'border-cyber-pink/50 text-cyber-pink bg-cyber-pink/10',
  },
  {
    key: 'languages',
    title: '03 // Programming & Query Languages',
    accent: 'border-cyber-lime/45 text-cyber-lime bg-cyber-lime/10',
  },
  {
    key: 'researchDomains',
    title: '04 // Research & Applied Domains',
    accent: 'border-cyber-yellow/45 text-cyber-yellow bg-cyber-yellow/10',
  },
  {
    key: 'other',
    title: '05 // Strengths & Execution',
    accent: 'border-purple-400/45 text-purple-300 bg-purple-500/10',
  },
];

export function SkillsPage() {
  const [rawJson, setRawJson] = useState(false);

  return (
    <div className="space-y-6 text-cyber-fg">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-cyber-border pb-4">
        <div>
          <div className="font-mono text-xs text-cyber-pink mb-1">SECTOR 03 // TECH MATRIX</div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2.5 uppercase tracking-wide">
            <Code2 className="w-6 h-6 text-cyber-yellow" />
            <span>Skills &amp; Neural Stack</span>
          </h1>
        </div>

        <div className="inline-flex border border-cyber-border bg-cyber-panel p-1 font-mono text-xs self-start cyber-chamfer-sm">
          <button
            type="button"
            onClick={() => setRawJson(false)}
            className={`px-3 py-1 transition-colors ${
              !rawJson ? 'bg-cyber-cyan text-slate-950 font-bold' : 'text-cyber-muted hover:text-white'
            }`}
          >
            CYBER MATRIX
          </button>
          <button
            type="button"
            onClick={() => setRawJson(true)}
            className={`px-3 py-1 transition-colors ${
              rawJson ? 'bg-cyber-pink text-white font-bold' : 'text-cyber-muted hover:text-white'
            }`}
          >
            RAW JSON
          </button>
        </div>
      </div>

      {rawJson ? (
        <pre className="cyber-chamfer border border-cyber-cyan/40 bg-cyber-surface p-6 text-xs md:text-sm font-mono text-cyber-cyan overflow-x-auto leading-relaxed">
          {JSON.stringify(portfolioData.skills, null, 2)}
        </pre>
      ) : (
        <div className="space-y-5">
          {CATEGORY_LABELS.map(({ key, title, accent }) => (
            <section
              key={key}
              className="cyber-chamfer border border-cyber-border bg-cyber-surface/85 p-5 md:p-6 space-y-3.5"
            >
              <h2 className="text-xs font-mono uppercase tracking-widest text-cyber-muted">
                {title}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {portfolioData.skills[key].map((skill) => (
                  <span
                    key={skill}
                    className={`cyber-chamfer-sm px-3.5 py-1.5 text-xs md:text-sm font-mono border ${accent}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
