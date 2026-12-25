import { useMemo, useState } from 'react';
import { BookMarked, CheckCircle2, ExternalLink, FileBadge2, Search } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { CertificationItem } from '../../types/portfolio';
import { TiltCard3D } from '../TiltCard3D';

type CertCategory = 'All' | CertificationItem['category'];

const CATEGORIES: CertCategory[] = [
  'All',
  'AI & Deep Learning',
  'Data Science & Python',
  'Algorithms & C++',
  'Systems & Delivery',
];

export function CertificationsPage() {
  const [category, setCategory] = useState<CertCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portfolioData.certifications.filter((cert) => {
      const matchesCat = category === 'All' || cert.category === category;
      const matchesQuery =
        !q ||
        cert.name.toLowerCase().includes(q) ||
        cert.focus.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  const countFor = (cat: CertCategory) =>
    cat === 'All'
      ? portfolioData.certifications.length
      : portfolioData.certifications.filter((c) => c.category === cat).length;

  return (
    <div className="space-y-6 text-slate-900">
      {/* Header */}
      <div className="pixel-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="font-pixel text-[10px] text-mario-red mb-1.5">
            WORLD 1-6 // STAR BADGES
          </div>
          <h1 className="font-pixel text-lg md:text-xl text-slate-950 flex items-center gap-2.5">
            <FileBadge2 className="w-5 h-5 text-mario-red" />
            <span>CERTIFICATIONS</span>
          </h1>
        </div>
        <span className="px-3.5 py-1.5 text-xs font-pixel bg-mario-yellow text-slate-950 border-3 border-slate-950 shadow-pixel-sm self-start">
          ★ {portfolioData.certifications.length} COLLECTED
        </span>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search badges (e.g. TensorFlow, Neural Networks, SQL, C++)..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border-3 border-slate-950 shadow-pixel-sm text-sm font-mono text-slate-950 placeholder:text-slate-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-mono font-bold border-2 border-slate-950 transition-colors ${
                category === cat
                  ? 'bg-mario-red text-white shadow-pixel-sm'
                  : 'bg-white text-slate-900 hover:bg-mario-yellow'
              }`}
            >
              {cat} ({countFor(cat)})
            </button>
          ))}
        </div>
      </div>

      {/* Certifications Grid */}
      {filtered.length === 0 ? (
        <div className="pixel-card p-8 text-center text-sm font-mono text-slate-700">
          No certifications match &quot;{query}&quot;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((cert) => (
            <TiltCard3D key={cert.name} intensity={6}>
              <article className="pixel-card p-5 flex flex-col justify-between gap-3 h-full">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="px-2.5 py-0.5 text-[11px] font-mono font-bold bg-mario-yellow text-slate-950 border-2 border-slate-950">
                      {cert.category}
                    </span>

                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-mono font-bold border-2 border-slate-950 hover:brightness-110 transition-all ${
                          cert.kind === 'Notebooks'
                            ? 'bg-mario-sky text-white'
                            : 'bg-mario-green text-white'
                        }`}
                      >
                        {cert.kind === 'Notebooks' ? (
                          <BookMarked className="w-3 h-3" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        <span>{cert.kind}</span>
                        <ExternalLink className="w-3 h-3 ml-0.5" />
                      </a>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-mono font-bold border-2 border-slate-950 ${
                          cert.kind === 'Notebooks'
                            ? 'bg-mario-sky text-white'
                            : 'bg-mario-green text-white'
                        }`}
                      >
                        {cert.kind === 'Notebooks' ? (
                          <BookMarked className="w-3 h-3" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                        {cert.kind}
                      </span>
                    )}
                  </div>

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 text-base font-extrabold text-slate-950 hover:text-mario-red leading-snug transition-colors"
                    >
                      <span>{cert.name}</span>
                      <ExternalLink className="w-4 h-4 shrink-0 mt-0.5" />
                    </a>
                  ) : (
                    <h2 className="text-base font-extrabold text-slate-950 leading-snug">
                      {cert.name}
                    </h2>
                  )}

                  <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
                    {cert.focus}
                  </p>
                </div>
              </article>
            </TiltCard3D>
          ))}
        </div>
      )}
    </div>
  );
}
