import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { TiltCard3D } from '../TiltCard3D';

export function EducationPage() {
  return (
    <div className="space-y-6 text-slate-900">
      <div className="pixel-card p-5">
        <div className="font-pixel text-[10px] text-mario-red mb-1.5">WORLD 1-5 // TRAINING ACADEMY</div>
        <h1 className="font-pixel text-lg md:text-xl text-slate-950 flex items-center gap-2.5">
          <GraduationCap className="w-5 h-5 text-blue-700" />
          <span>EDUCATION</span>
        </h1>
      </div>

      <div className="space-y-5">
        {portfolioData.education.map((edu) => (
          <TiltCard3D key={edu.institution} intensity={4}>
            <article className="pixel-card p-6 md:p-7 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-slate-950">
                  {edu.institution}
                </h2>
                <p className="text-base text-mario-red font-bold mt-1">{edu.degree}</p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-mono text-slate-700">
                  <MapPin className="w-3.5 h-3.5 text-mario-green" />
                  {edu.location}
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold bg-mario-yellow text-slate-950 border-2 border-slate-950 self-start">
                <Calendar className="w-3.5 h-3.5" />
                {edu.timeframe}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {edu.specialization && (
                <div className="bg-white border-3 border-slate-950 p-4 shadow-pixel-sm">
                  <div className="text-[10px] font-mono font-bold uppercase text-slate-500">
                    Specialization
                  </div>
                  <div className="text-sm md:text-base font-extrabold text-slate-950 mt-1">
                    {edu.specialization}
                  </div>
                </div>
              )}
              {edu.cgpa && (
                <div className="bg-mario-green border-3 border-slate-950 p-4 shadow-pixel-sm text-white">
                  <div className="text-[10px] font-mono font-bold uppercase text-emerald-100">
                    CGPA
                  </div>
                  <div className="font-pixel text-base md:text-lg mt-1">{edu.cgpa}</div>
                </div>
              )}
            </div>

            {edu.coursework && edu.coursework.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-pixel text-slate-950">
                  <BookOpen className="w-4 h-4 text-mario-brick" />
                  <span>RELEVANT COURSEWORK</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3.5 py-1.5 text-xs font-mono font-bold bg-white text-slate-950 border-2 border-slate-950"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
            </article>
          </TiltCard3D>
        ))}
      </div>
    </div>
  );
}
