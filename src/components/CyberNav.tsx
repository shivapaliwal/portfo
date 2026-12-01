import { useState } from 'react';
import { BrainCircuit, Github, Globe, Linkedin, Mail, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionId, SocialLink } from '../types/portfolio';
import { SectionIcon } from './SectionIcon';

interface CyberNavProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
}

const NAV_LABELS: Record<SectionId, string> = {
  about: 'OVERVIEW',
  experience: 'EXPERIENCE',
  skills: 'SKILLS',
  projects: 'PROJECTS',
  education: 'EDUCATION',
  certifications: 'CERTS',
  leadership: 'LEADERSHIP',
  awards: 'AWARDS',
  contact: 'CONTACT',
};

function renderSocialIcon(kind: SocialLink['kind']) {
  switch (kind) {
    case 'website':
      return <Globe className="w-4 h-4" />;
    case 'github':
      return <Github className="w-4 h-4" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4" />;
    case 'email':
      return <Mail className="w-4 h-4" />;
    default:
      return null;
  }
}

export function CyberNav({ activeSection, onSelectSection }: CyberNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerSocials = portfolioData.socialLinks.filter((s) => s.kind !== 'phone');

  return (
    <header className="sticky top-0 z-40 border-b border-cyber-cyan/25 bg-cyber-bg/85 backdrop-blur-xl">
      {/* Top Neon Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-cyber-pink via-cyber-cyan to-cyber-purple" />

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onSelectSection('about')}
            className="flex items-center gap-3 text-left group shrink-0"
          >
            <div className="w-10 h-10 cyber-chamfer-sm bg-cyber-panel border border-cyber-cyan/50 flex items-center justify-center text-cyber-cyan shadow-neon-cyan group-hover:border-cyber-pink group-hover:text-cyber-pink transition-colors">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display text-sm md:text-base font-bold tracking-wider text-white flex items-center gap-2">
                <span>SHIVANG</span>
                <span className="text-cyber-cyan">//</span>
                <span className="text-cyber-pink">AI</span>
              </div>
              <div className="text-[10px] font-mono text-cyber-muted flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-lime animate-pulse" />
                <span>ML &amp; COMPUTER VISION CORE</span>
              </div>
            </div>
          </button>

          {/* Desktop Quick Socials + Status */}
          <div className="hidden md:flex items-center gap-2">
            <span className="mr-2 px-2.5 py-1 rounded border border-cyber-border bg-cyber-surface font-mono text-[11px] text-cyber-cyan">
              NODE: BENNETT_UNIV // AI
            </span>
            {headerSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.kind === 'email' ? undefined : '_blank'}
                rel={social.kind === 'email' ? undefined : 'noopener noreferrer'}
                title={social.tooltip}
                aria-label={social.name}
                className="p-2 rounded border border-cyber-border bg-cyber-surface text-cyber-muted hover:text-cyber-cyan hover:border-cyber-cyan/60 transition-colors"
              >
                {renderSocialIcon(social.kind)}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Navigation"
            className="md:hidden p-2 rounded border border-cyber-cyan/40 bg-cyber-panel text-cyber-cyan"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Desktop Page Navigation Bar (All 9 Pages) */}
        <nav
          aria-label="Portfolio sections"
          className="hidden md:flex items-center gap-1.5 pb-3 overflow-x-auto"
        >
          {portfolioData.sections.map((section, idx) => {
            const isActive = activeSection === section.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className={`relative cyber-chamfer-sm px-3 py-1.5 font-mono text-xs flex items-center gap-1.5 border transition-all shrink-0 ${
                  isActive
                    ? 'bg-cyber-cyan/15 text-white border-cyber-cyan shadow-neon-cyan'
                    : 'bg-cyber-surface/80 text-cyber-muted border-cyber-border hover:text-white hover:border-cyber-pink/50'
                }`}
              >
                <span className={isActive ? 'text-cyber-cyan' : 'text-cyber-pink/80'}>{num}</span>
                <SectionIcon id={section.id} className="w-3.5 h-3.5" />
                <span className="tracking-wide font-semibold">{NAV_LABELS[section.id]}</span>
                {section.badge && (
                  <span className="ml-0.5 px-1.5 py-0.2 rounded bg-cyber-pink/20 text-cyber-pink border border-cyber-pink/40 text-[10px]">
                    {section.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-cyber-border bg-cyber-surface/95 backdrop-blur-xl px-4 py-4 space-y-3 animate-fade-in">
          <div className="grid grid-cols-2 gap-2">
            {portfolioData.sections.map((section, idx) => {
              const isActive = activeSection === section.id;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => {
                    onSelectSection(section.id);
                    setMobileOpen(false);
                  }}
                  className={`cyber-chamfer-sm px-3 py-2.5 font-mono text-xs flex items-center justify-between border transition-colors ${
                    isActive
                      ? 'bg-cyber-cyan/15 text-white border-cyber-cyan shadow-neon-cyan'
                      : 'bg-cyber-panel text-cyber-muted border-cyber-border'
                  }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span className="text-cyber-pink">{num}</span>
                    <span className="truncate">{NAV_LABELS[section.id]}</span>
                  </span>
                  {section.badge && (
                    <span className="px-1.5 rounded bg-cyber-pink/20 text-cyber-pink text-[10px]">
                      {section.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-3 pt-2 border-t border-cyber-border">
            {headerSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.kind === 'email' ? undefined : '_blank'}
                rel={social.kind === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.name}
                className="p-2 rounded border border-cyber-border bg-cyber-panel text-cyber-cyan"
              >
                {renderSocialIcon(social.kind)}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
