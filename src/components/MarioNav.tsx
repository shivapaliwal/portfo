import { useState } from 'react';
import { Gamepad2, Github, Globe, Linkedin, Mail, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionId, SocialLink } from '../types/portfolio';
import { SectionIcon } from './SectionIcon';

interface MarioNavProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  coins: number;
}

const WORLD_LABELS: Record<SectionId, string> = {
  about: 'ABOUT',
  experience: 'EXPERIENCE',
  skills: 'SKILLS',
  projects: 'PROJECTS',
  education: 'EDUCATION',
  certifications: 'CERTS',
  leadership: 'LEADERSHIP',
  awards: 'AWARDS',
  contact: 'CONTACT',
  game: 'PLAY MARIO',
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

export function MarioNav({ activeSection, onSelectSection, coins }: MarioNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const headerSocials = portfolioData.socialLinks.filter((s) => s.kind !== 'phone');
  const activeIdx = portfolioData.sections.findIndex((s) => s.id === activeSection) + 1;

  return (
    <header className="sticky top-0 z-40 bg-mario-night border-b-4 border-slate-950 shadow-pixel">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Classic Mario Scoreboard Row */}
        <div className="h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectSection('about')}
            className="flex items-center gap-3 text-left group shrink-0"
          >
            <div className="w-10 h-10 bg-mario-yellow border-3 border-slate-950 shadow-pixel-sm flex items-center justify-center font-pixel text-base text-slate-950 group-hover:bg-mario-red group-hover:text-white transition-colors">
              ?
            </div>
            <div>
              <div className="font-pixel text-xs md:text-sm text-white tracking-wide">
                SHIVANG WORLD
              </div>
              <div className="text-[10px] font-mono text-mario-yellow mt-0.5">
                AI &amp; ML ENGINEER · WORLD 1-{activeIdx}
              </div>
            </div>
          </button>

          {/* Center Scoreboard Metrics */}
          <div className="hidden lg:flex items-center gap-6 font-pixel text-[10px] text-white">
            <div className="text-center">
              <div className="text-slate-400">COINS</div>
              <div className="text-mario-yellow mt-1 flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-3.5 rounded-full bg-mario-yellow border border-slate-950" />
                x{String(coins).padStart(2, '0')}
              </div>
            </div>
            <div className="text-center">
              <div className="text-slate-400">CERTS</div>
              <div className="text-emerald-400 mt-1">{portfolioData.certifications.length}</div>
            </div>
            <div className="text-center">
              <div className="text-slate-400">WORLD</div>
              <div className="text-sky-300 mt-1">1-{activeIdx}</div>
            </div>
          </div>

          {/* Right Socials + Play Button */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectSection('game')}
              className="pixel-btn bg-mario-red hover:bg-mario-yellow text-white hover:text-slate-950 px-3 py-2 font-pixel text-[10px] flex items-center gap-1.5 mr-1"
            >
              <Gamepad2 className="w-4 h-4" />
              <span>PLAY MARIO</span>
            </button>

            {headerSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.kind === 'email' ? undefined : '_blank'}
                rel={social.kind === 'email' ? undefined : 'noopener noreferrer'}
                title={social.tooltip}
                aria-label={social.name}
                className="p-2 bg-slate-800 hover:bg-mario-yellow text-white hover:text-slate-950 border-2 border-slate-950 transition-colors"
              >
                {renderSocialIcon(social.kind)}
              </a>
            ))}
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectSection('game')}
              className="pixel-btn bg-mario-red text-white px-2.5 py-2 font-pixel text-[9px] flex items-center gap-1"
            >
              <Gamepad2 className="w-3.5 h-3.5" />
              <span>PLAY</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="pixel-btn bg-mario-yellow text-slate-950 p-2"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Desktop World Stage Selector */}
        <nav
          aria-label="Portfolio World Stages"
          className="hidden md:flex items-center gap-1.5 pb-3 overflow-x-auto"
        >
          {portfolioData.sections.map((section, idx) => {
            const isActive = activeSection === section.id;
            const isGame = section.id === 'game';
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className={`px-2.5 py-1.5 font-mono text-xs font-bold border-2 border-slate-950 flex items-center gap-1.5 transition-all shrink-0 ${
                  isGame
                    ? isActive
                      ? 'bg-mario-red text-white shadow-pixel-sm -translate-y-0.5'
                      : 'bg-mario-green text-white hover:bg-mario-red'
                    : isActive
                      ? 'bg-mario-yellow text-slate-950 shadow-pixel-sm -translate-y-0.5'
                      : 'bg-mario-cream text-slate-900 hover:bg-white'
                }`}
              >
                <span className={isGame ? 'text-mario-yellow' : 'text-mario-red'}>
                  1-{idx + 1}
                </span>
                <SectionIcon id={section.id} className="w-3.5 h-3.5" />
                <span>{WORLD_LABELS[section.id]}</span>
                {section.badge && (
                  <span className="px-1.5 py-0.2 bg-slate-950 text-mario-yellow text-[10px] rounded-sm">
                    {section.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile World Map Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t-4 border-slate-950 bg-mario-night px-4 py-4 space-y-3 animate-fade-in">
          <div className="grid grid-cols-2 gap-2">
            {portfolioData.sections.map((section, idx) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => {
                    onSelectSection(section.id);
                    setMobileOpen(false);
                  }}
                  className={`px-3 py-2.5 border-2 border-slate-950 font-mono text-xs font-bold flex items-center justify-between ${
                    section.id === 'game'
                      ? 'bg-mario-red text-white'
                      : isActive
                        ? 'bg-mario-yellow text-slate-950'
                        : 'bg-mario-cream text-slate-900'
                  }`}
                >
                  <span className="truncate">
                    1-{idx + 1} {WORLD_LABELS[section.id]}
                  </span>
                  {section.badge && (
                    <span className="px-1 bg-slate-950 text-mario-yellow text-[10px]">
                      {section.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-3 pt-2 border-t border-slate-700">
            {headerSocials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.kind === 'email' ? undefined : '_blank'}
                rel={social.kind === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.name}
                className="p-2 bg-mario-yellow text-slate-950 border-2 border-slate-950"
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
