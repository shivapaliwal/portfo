import { Calendar, ShieldCheck, Users } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function LeadershipPage() {
  return (
    <div className="space-y-6 text-cyber-fg">
      <div className="border-b border-cyber-border pb-4">
        <div className="font-mono text-xs text-cyber-pink mb-1">
          SECTOR 07 // COMMAND &amp; COMMUNITY
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2.5 uppercase tracking-wide">
          <Users className="w-6 h-6 text-cyber-pink" />
          <span>Leadership &amp; Activities</span>
        </h1>
      </div>

      <div className="space-y-5">
        {portfolioData.leadership.map((item) => (
          <article
            key={`${item.organization}-${item.role}`}
            className="cyber-chamfer border border-cyber-border hover:border-cyber-pink/50 bg-cyber-surface/90 p-5 md:p-6 space-y-3.5 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <h2 className="font-display text-lg md:text-xl font-bold text-white flex items-center gap-2 tracking-wide">
                  <ShieldCheck className="w-4 h-4 text-cyber-cyan shrink-0" />
                  <span>{item.role}</span>
                </h2>
                <p className="text-sm font-semibold text-cyber-pink mt-1">
                  {item.organization}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono bg-cyber-panel text-cyber-yellow border border-cyber-yellow/35 self-start">
                <Calendar className="w-3.5 h-3.5" />
                {item.timeframe}
              </span>
            </div>

            <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm md:text-base text-cyber-fg/85">
              {item.description.map((desc, idx) => (
                <li key={idx}>{desc}</li>
              ))}
            </ul>

            {item.tags && (
              <div className="pt-1 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded text-xs font-mono bg-cyber-panel text-cyber-cyan border border-cyber-cyan/25"
                  >
                    #{tag}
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
