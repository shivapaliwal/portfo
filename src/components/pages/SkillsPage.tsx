import { useState } from 'react';
import { Code2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

const CATEGORY_LABELS: { key: keyof typeof portfolioData.skills; title: string; badge: string }[] = [
  { key: 'coreAreas', title: 'CORE AI / ML AREAS', badge: 'bg-mario-red text-white' },
  { key: 'frameworksAndTools', title: 'FRAMEWORKS & TOOLS', badge: 'bg-mario-yellow text-slate-950' },
  { key: 'languages', title: 'PROGRAMMING LANGUAGES', badge: 'bg-mario-green text-white' },
  { key: 'researchDomains', title: 'RESEARCH DOMAINS', badge: 'bg-mario-sky text-white' },
  { key: 'other', title: 'PLAYER TRAITS', badge: 'bg-white text-slate-950' },
];

export function SkillsPage() {
  const [rawJson, setRawJson] = useState(false);

  return (
    <div className="space-y-6 text-slate-900">
      <div className="pixel-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="font-pixel text-[10px] text-mario-red mb-1.5">WORLD 1-3 // INVENTORY</div>
          <h1 className="font-pixel text-lg md:text-xl text-slate-950 flex items-center gap-2.5">
            <Code2 className="w-5 h-5 text-mario-brick" />
            <span>SKILLS &amp; POWER-UPS</span>
          </h1>
        </div>

        <div className="inline-flex border-3 border-slate-950 bg-white p-1 font-mono text-xs font-bold self-start">
          <button
            type="button"
            onClick={() => setRawJson(false)}
            className={`px-3 py-1 transition-colors ${
              !rawJson ? 'bg-mario-yellow text-slate-950' : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            POWER-UPS
          </button>
          <button
            type="button"
            onClick={() => setRawJson(true)}
            className={`px-3 py-1 transition-colors ${
              rawJson ? 'bg-mario-red text-white' : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            RAW JSON
          </button>
        </div>
      </div>

      {rawJson ? (
        <pre className="pixel-card bg-mario-night text-mario-yellow p-6 text-xs md:text-sm font-mono overflow-x-auto leading-relaxed">
          {JSON.stringify(portfolioData.skills, null, 2)}
        </pre>
      ) : (
        <div className="space-y-5">
          {CATEGORY_LABELS.map(({ key, title, badge }) => (
            <section key={key} className="pixel-card p-5 md:p-6 space-y-3.5">
              <h2 className="font-pixel text-xs text-slate-950">{title}</h2>
              <div className="flex flex-wrap gap-2.5">
                {portfolioData.skills[key].map((skill) => (
                  <span
                    key={skill}
                    className={`px-3.5 py-1.5 text-xs md:text-sm font-mono font-bold border-2 border-slate-950 shadow-pixel-sm ${badge}`}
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
