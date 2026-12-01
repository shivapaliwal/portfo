import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function EducationPage() {
  return (
    <div className="space-y-6 text-cyber-fg">
      <div className="border-b border-cyber-border pb-4">
        <div className="font-mono text-xs text-cyber-pink mb-1">SECTOR 05 // ACADEMIC CORE</div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2.5 uppercase tracking-wide">
          <GraduationCap className="w-6 h-6 text-purple-400" />
          <span>Education</span>
        </h1>
      </div>

      <div className="space-y-5">
        {portfolioData.education.map((edu) => (
          <article
            key={edu.institution}
            className="cyber-chamfer border border-cyber-purple/40 bg-cyber-surface/90 p-6 md:p-7 space-y-5"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl md:text-2xl font-bold text-white tracking-wide">
                  {edu.institution}
                </h2>
                <p className="text-base text-cyber-cyan font-semibold mt-1">{edu.degree}</p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-mono text-cyber-muted">
                  <MapPin className="w-3.5 h-3.5 text-cyber-pink" />
                  {edu.location}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono bg-cyber-panel text-cyber-yellow border border-cyber-yellow/35 self-start">
                <Calendar className="w-3.5 h-3.5" />
                {edu.timeframe}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {edu.specialization && (
                <div className="cyber-chamfer-sm bg-cyber-panel border border-cyber-cyan/30 p-4">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-cyber-muted">
                    Specialization
                  </div>
                  <div className="font-display text-sm md:text-base font-bold text-cyber-cyan mt-1">
                    {edu.specialization}
                  </div>
                </div>
              )}
              {edu.cgpa && (
                <div className="cyber-chamfer-sm bg-cyber-panel border border-cyber-lime/35 p-4">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-cyber-muted">
                    CGPA
                  </div>
                  <div className="font-display text-sm md:text-base font-bold text-cyber-lime mt-1">
                    {edu.cgpa}
                  </div>
                </div>
              )}
            </div>

            {edu.coursework && edu.coursework.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyber-muted">
                  <BookOpen className="w-3.5 h-3.5 text-cyber-pink" />
                  <span>Relevant Coursework</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="cyber-chamfer-sm px-3.5 py-1.5 text-xs font-mono bg-cyber-panel text-cyber-fg border border-cyber-border"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
