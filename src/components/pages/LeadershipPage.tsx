import { Calendar, ShieldCheck, Users } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { TiltCard3D } from '../TiltCard3D';

export function LeadershipPage() {
  return (
    <div className="space-y-6 text-slate-900">
      <div className="pixel-card p-5">
        <div className="font-pixel text-[10px] text-mario-red mb-1.5">
          WORLD 1-7 // GUILDS &amp; CLUBS
        </div>
        <h1 className="font-pixel text-lg md:text-xl text-slate-950 flex items-center gap-2.5">
          <Users className="w-5 h-5 text-mario-green" />
          <span>LEADERSHIP &amp; ACTIVITIES</span>
        </h1>
      </div>

      <div className="space-y-5">
        {portfolioData.leadership.map((item) => (
          <TiltCard3D key={`${item.organization}-${item.role}`} intensity={5}>
            <article className="pixel-card p-5 md:p-6 space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <h2 className="text-lg md:text-xl font-extrabold text-slate-950 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-mario-red shrink-0" />
                  <span>{item.role}</span>
                </h2>
                <p className="text-sm font-bold text-mario-brick mt-1">
                  {item.organization}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold bg-mario-yellow text-slate-950 border-2 border-slate-950 self-start">
                <Calendar className="w-3.5 h-3.5" />
                {item.timeframe}
              </span>
            </div>

            <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm md:text-base text-slate-800">
              {item.description.map((desc, idx) => (
                <li key={idx}>{desc}</li>
              ))}
            </ul>

            {item.tags && (
              <div className="pt-1 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 text-xs font-mono font-bold bg-white text-slate-900 border-2 border-slate-950"
                  >
                    #{tag}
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
