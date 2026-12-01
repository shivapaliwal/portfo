import { useMemo, useState } from 'react';
import { BookMarked, CheckCircle2, FileBadge2, Search } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { CertificationItem } from '../../types/portfolio';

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
    <div className="space-y-6 text-cyber-fg">
      {/* Header */}
      <div className="border-b border-cyber-border pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="font-mono text-xs text-cyber-pink mb-1">
            SECTOR 06 // VERIFIED CREDENTIALS
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2.5 uppercase tracking-wide">
            <FileBadge2 className="w-6 h-6 text-cyber-cyan" />
            <span>Certifications &amp; Training</span>
          </h1>
        </div>
        <span className="cyber-chamfer-sm px-3.5 py-1.5 text-xs font-mono bg-cyber-pink/15 text-cyber-pink border border-cyber-pink/50 self-start">
          {portfolioData.certifications.length} CREDENTIALS LOADED
        </span>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-cyber-cyan absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Scan credentials (e.g. TensorFlow, Neural Networks, SQL, C++)..."
            className="w-full pl-10 pr-4 py-2.5 rounded bg-cyber-surface border border-cyber-border text-sm font-mono text-cyber-fg placeholder:text-cyber-muted/60 focus:outline-none focus:border-cyber-cyan"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cyber-chamfer-sm px-3 py-1.5 text-xs font-mono border transition-colors ${
                category === cat
                  ? 'bg-cyber-cyan text-slate-950 border-cyber-cyan font-bold shadow-neon-cyan'
                  : 'bg-cyber-panel text-cyber-muted border-cyber-border hover:text-white hover:border-cyber-pink/50'
              }`}
            >
              {cat} ({countFor(cat)})
            </button>
          ))}
        </div>
      </div>

      {/* Certifications Grid */}
      {filtered.length === 0 ? (
        <div className="cyber-chamfer border border-cyber-border bg-cyber-surface/70 p-8 text-center text-sm font-mono text-cyber-muted">
          NO CREDENTIALS MATCH &quot;{query}&quot;
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((cert) => (
            <article
              key={cert.name}
              className="cyber-chamfer border border-cyber-border hover:border-cyber-cyan/60 bg-cyber-surface/90 p-5 flex flex-col justify-between gap-3 transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/35">
                    {cert.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono border ${
                      cert.kind === 'Notebooks'
                        ? 'bg-cyber-pink/15 text-cyber-pink border-cyber-pink/40'
                        : 'bg-cyber-lime/10 text-cyber-lime border-cyber-lime/40'
                    }`}
                  >
                    {cert.kind === 'Notebooks' ? (
                      <BookMarked className="w-3 h-3" />
                    ) : (
                      <CheckCircle2 className="w-3 h-3" />
                    )}
                    {cert.kind}
                  </span>
                </div>

                <h2 className="font-display text-sm md:text-base font-bold text-white leading-snug tracking-wide">
                  {cert.name}
                </h2>
                <p className="text-xs md:text-sm text-cyber-muted leading-relaxed">
                  {cert.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
