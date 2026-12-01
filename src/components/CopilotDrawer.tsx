import { FormEvent, useEffect, useRef, useState } from 'react';
import { Bot, Cpu, Send, Sparkles, User, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionId } from '../types/portfolio';

interface Message {
  role: 'assistant' | 'user';
  content: string;
}

interface CopilotDrawerProps {
  onSelectSection: (id: SectionId) => void;
}

const SUGGESTIONS = [
  'Show AI/ML projects',
  'List all 13 certifications',
  'Tell me about PopErrors',
  'How to contact Shivang?',
];

function generateReply(query: string, onSelectSection: (id: SectionId) => void): string {
  const q = query.toLowerCase();

  if (q.includes('cert') || q.includes('course') || q.includes('daniel') || q.includes('tensorflow')) {
    onSelectSection('certifications');
    return `LOADED // CERTIFICATIONS [13]\nShivang has completed ${portfolioData.certifications.length} certifications & study tracks — including Supervised Machine Learning, Improving Deep Neural Networks, Machine Learning: Classification, Deep Learning with TensorFlow (Daniel Bourke Notebooks), Statistics & SQL for Data Science, Algorithmic Toolbox, C++ Data Structures, Networks, OS, and Project Planning.`;
  }

  if (q.includes('project') || q.includes('god') || q.includes('coal') || q.includes('traffic') || q.includes('food')) {
    onSelectSection('projects');
    return `LOADED // PROJECTS\n• God's Eye — Real-time deep learning violence detection from IP cameras with WhatsApp & Telegram alerts.\n• CoalTrack — Predictive ML supply-chain optimization (Bennett Hackathon 2023 Winner).\n• AI-Based Traffic Management System — Reinforcement-learning signal optimization.\n• FoodDonor — Blockchain donation platform.`;
  }

  if (q.includes('poperrors') || q.includes('founder') || q.includes('experience') || q.includes('freelance') || q.includes('intern')) {
    onSelectSection('experience');
    return `LOADED // EXPERIENCE\n• Founder – PopErrors (EdTech): Automated programming tutor (Java, Python, C, C++) + AI cheating detection & proctoring.\n• Freelance AI/ML & Software Dev: CCTV construction safety anomaly detection, ML wellness/period-tracking app, fragrance startup e-commerce.\n• Marketing Intern – Rasik Infra Constructions (2024 & 2026).`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('python') || q.includes('opencv')) {
    onSelectSection('skills');
    return `LOADED // SKILLS\nCore: ${portfolioData.skills.coreAreas.join(', ')}\nFrameworks/Tools: ${portfolioData.skills.frameworksAndTools.join(', ')}\nLanguages: ${portfolioData.skills.languages.join(', ')}`;
  }

  if (q.includes('edu') || q.includes('bennett') || q.includes('cgpa') || q.includes('degree')) {
    onSelectSection('education');
    return `LOADED // EDUCATION\nB.Tech in CSE (Artificial Intelligence) at Bennett University (2023 – Present), CGPA: 7.5. Coursework: Machine Learning, Deep Learning, Computer Vision, Development.`;
  }

  if (q.includes('award') || q.includes('hack') || q.includes('win')) {
    onSelectSection('awards');
    return `LOADED // AWARDS\nWinner – Bennett University Hackathon 2023 (AI-powered coal monitoring and tracking system).`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('reach')) {
    onSelectSection('contact');
    return `LOADED // CONTACT\nEmail: ${portfolioData.contact.email}\nPhone: ${portfolioData.contact.phone}\nWeb: ${portfolioData.contact.websiteLabel}`;
  }

  return `NETRUNNER AI ONLINE. Ask me about Shivang's AI/ML projects, 13 certifications, PopErrors, freelance CV/ML builds, skills, education, or contact links — I'll route you right to that module.`;
}

export function CopilotDrawer({ onSelectSection }: CopilotDrawerProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `LINK ESTABLISHED // I'm ${portfolioData.name}'s NetRunner AI Copilot. Ask about his AI/ML projects, 13 certifications, PopErrors, or experience and I'll route you straight there.`,
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateReply(trimmed, onSelectSection);
    setMessages((prev) => [
      ...prev,
      { role: 'user', content: trimmed },
      { role: 'assistant', content: reply },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <>
      {/* Desktop right-edge NetRunner trigger */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:block">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open NetRunner AI Copilot"
          className="flex flex-col items-center gap-2 py-3.5 px-2.5 rounded-l-lg bg-cyber-panel hover:bg-cyber-surface text-cyber-cyan border border-cyber-cyan/50 border-r-0 shadow-neon-cyan transition-all hover:border-cyber-pink hover:text-cyber-pink"
        >
          <Sparkles className="w-4 h-4" />
          <span className="[writing-mode:vertical-rl] text-[10px] font-display tracking-widest">
            AI.COPILOT
          </span>
        </button>
      </div>

      {/* Mobile FAB */}
      <div className="md:hidden fixed bottom-5 right-4 z-40">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open NetRunner AI Copilot"
          className="h-12 w-12 cyber-chamfer-sm bg-gradient-to-br from-cyber-cyan to-cyber-pink text-slate-950 flex items-center justify-center shadow-neon-cyan"
        >
          <Cpu className="w-5 h-5" />
        </button>
      </div>

      {/* Slide-over NetRunner Panel */}
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside className="relative z-10 flex flex-col w-full max-w-md h-full bg-cyber-surface border-l border-cyber-cyan/40 shadow-2xl animate-fade-in">
            <div className="h-[2px] w-full bg-gradient-to-r from-cyber-cyan to-cyber-pink" />
            <div className="flex items-center justify-between px-4 py-3 border-b border-cyber-border bg-cyber-panel">
              <div className="flex items-center gap-2 font-display text-xs tracking-wider text-white">
                <Bot className="w-4 h-4 text-cyber-cyan" />
                <span>NETRUNNER // SHIVANG_AI</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Copilot"
                className="p-1.5 rounded border border-cyber-border text-cyber-muted hover:text-cyber-pink hover:border-cyber-pink/50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 cyber-chamfer-sm bg-cyber-cyan/15 border border-cyber-cyan/40 text-cyber-cyan flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-lg whitespace-pre-wrap leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 font-semibold'
                        : 'bg-cyber-panel text-cyber-fg border border-cyber-border'
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-7 h-7 cyber-chamfer-sm bg-cyber-pink/15 border border-cyber-pink/40 text-cyber-pink flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="px-4 py-2.5 border-t border-cyber-border flex flex-wrap gap-1.5 bg-cyber-bg/70">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendQuery(s)}
                  className="text-[11px] font-mono px-2.5 py-1 rounded bg-cyber-panel hover:border-cyber-cyan text-cyber-muted hover:text-cyber-cyan border border-cyber-border transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 p-3 border-t border-cyber-border bg-cyber-panel"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Query neural profile..."
                className="flex-1 bg-cyber-bg border border-cyber-border rounded px-3 py-2 text-sm font-mono text-cyber-fg placeholder:text-cyber-muted/60 focus:outline-none focus:border-cyber-cyan"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="p-2.5 cyber-chamfer-sm bg-cyber-cyan text-slate-950 disabled:opacity-40 hover:bg-cyber-pink hover:text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}
