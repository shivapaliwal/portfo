import { Award, Sparkles, Trophy } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { TiltCard3D } from '../TiltCard3D';

export function AwardsPage() {
  return (
    <div className="space-y-6 text-slate-900">
      <div className="pixel-card p-5">
        <div className="font-pixel text-[10px] text-mario-red mb-1.5">
          WORLD 1-8 // STAR TROPHIES
        </div>
        <h1 className="font-pixel text-lg md:text-xl text-slate-950 flex items-center gap-2.5">
          <Award className="w-5 h-5 text-amber-600" />
          <span>AWARDS &amp; ACHIEVEMENTS</span>
        </h1>
      </div>

      <div className="space-y-4">
        {portfolioData.awards.map((award) => (
          <TiltCard3D key={award.title} intensity={6}>
            <article className="bg-mario-yellow border-4 border-slate-950 shadow-pixel-lg p-6 md:p-7 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-mario-red font-pixel text-[10px]">
                <Trophy className="w-4 h-4" />
                <span>[{award.year}] // VICTORY!</span>
              </div>
              <span className="px-3 py-1 text-xs font-mono font-bold bg-white text-slate-950 border-2 border-slate-950">
                {award.category}
              </span>
            </div>

            <h2 className="text-xl md:text-2xl font-extrabold text-slate-950">{award.title}</h2>
            <p className="text-sm md:text-base font-medium text-slate-900">{award.description}</p>
              {award.highlight && (
                <p className="text-xs md:text-sm font-mono font-semibold text-white bg-mario-night border-2 border-slate-950 p-3.5">
                  &gt;&gt; {award.highlight}
                </p>
              )}
            </article>
          </TiltCard3D>
        ))}
      </div>

      {/* Research Interests */}
      <section className="pixel-card p-6 space-y-3.5">
        <div className="flex items-center gap-2 font-pixel text-xs text-slate-950">
          <Sparkles className="w-4 h-4 text-mario-red" />
          <span>RESEARCH INTERESTS</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {portfolioData.researchInterests.map((interest, idx) => (
            <div
              key={interest}
              className="bg-white border-2 border-slate-950 shadow-pixel-sm px-3.5 py-2.5 font-mono text-xs font-bold text-slate-950"
            >
              <span className="text-mario-red mr-2">0{idx + 1}</span>
              {interest}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
