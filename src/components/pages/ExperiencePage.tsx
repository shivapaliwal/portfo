import { useState } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { ExperienceItem } from '../../types/portfolio';
import { TiltCard3D } from '../TiltCard3D';

type FilterType = 'All' | ExperienceItem['category'];

const FILTERS: FilterType[] = ['All', 'Co-Founder & Leadership', 'Freelance AI/ML', 'Internship'];

export function ExperiencePage() {
  const [filter, setFilter] = useState<FilterType>('All');

  const items =
    filter === 'All'
      ? portfolioData.experience
      : portfolioData.experience.filter((item) => item.category === filter);

  return (
    <div className="space-y-6 text-slate-900">
      <div className="pixel-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="font-pixel text-[10px] text-mario-red mb-1.5">WORLD 1-2 // QUEST HISTORY</div>
          <h1 className="font-pixel text-lg md:text-xl text-slate-950 flex items-center gap-2.5">
            <Briefcase className="w-5 h-5 text-mario-brick" />
            <span>EXPERIENCE</span>
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-mono font-bold border-2 border-slate-950 transition-colors ${
                filter === cat
                  ? 'bg-mario-red text-white shadow-pixel-sm'
                  : 'bg-white text-slate-900 hover:bg-mario-yellow'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {items.map((exp, idx) => (
          <TiltCard3D key={`${exp.company}-${exp.timeframe}-${idx}`} intensity={4}>
            <article className="pixel-card p-5 md:p-6 space-y-3.5">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-lg md:text-xl font-extrabold text-slate-950">{exp.role}</h2>
                    <span className="px-2.5 py-0.5 text-[11px] font-mono font-bold bg-mario-yellow text-slate-950 border-2 border-slate-950">
                      {exp.category}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm">
                    <span className="font-bold text-mario-brick">{exp.company}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-mario-green" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white bg-mario-green px-3 py-1 border-2 border-slate-950 shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                  {exp.timeframe}
                </span>
              </div>

              <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm md:text-base text-slate-800">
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
                      className="px-2.5 py-0.5 text-xs font-mono font-semibold bg-white text-slate-900 border-2 border-slate-950"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </TiltCard3D>
        ))}
      </div>
    </div>
  );
}
