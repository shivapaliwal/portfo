import { FormEvent, useEffect, useRef, useState } from 'react';
import { Bot, MessageSquare, Send, User, X } from 'lucide-react';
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
  'Play the Mario game!',
  'Show AI/ML projects',
  'List all 13 certifications',
  'Tell me about PopErrors',
];

function generateReply(query: string, onSelectSection: (id: SectionId) => void): string {
  const q = query.toLowerCase();

  if (q.includes('game') || q.includes('mario') || q.includes('play')) {
    onSelectSection('game');
    return `WAHOO! Warping you to World 1-1: Super Shivang Bros.! Use Arrow Keys or WASD + Space to jump, hit ? blocks for AI/ML power-ups, and stomp bugs!`;
  }

  if (q.includes('cert') || q.includes('course') || q.includes('daniel') || q.includes('tensorflow')) {
    onSelectSection('certifications');
    return `Shivang has collected ${portfolioData.certifications.length} certifications & study tracks — including Supervised Machine Learning, Improving Deep Neural Networks, Machine Learning: Classification, Deep Learning with TensorFlow (Daniel Bourke Notebooks), Statistics & SQL for Data Science, Algorithmic Toolbox, C++ Data Structures, Networks, OS, and Project Planning!`;
  }

  if (q.includes('project') || q.includes('god') || q.includes('coal') || q.includes('traffic') || q.includes('food')) {
    onSelectSection('projects');
    return `Here are his Boss Projects:\n• God's Eye — Real-time deep learning violence detection from IP cameras with WhatsApp/Telegram alerts.\n• CoalTrack — Predictive ML supply-chain optimization (Bennett Hackathon 2023 Winner).\n• AI-Based Traffic Management System — Reinforcement learning signal optimization.\n• FoodDonor — Blockchain donation platform.`;
  }

  if (q.includes('poperrors') || q.includes('founder') || q.includes('experience') || q.includes('freelance') || q.includes('intern')) {
    onSelectSection('experience');
    return `Shivang is Co-Founder of PopErrors (Indian EdTech platform with automated Java/Python/C/C++ tutor & AI cheating detection), Freelance AI/ML & Software Developer (CCTV construction safety anomaly detection, ML wellness app, fragrance e-commerce), and Marketing Intern at Rasik Infra Constructions (2024 & 2026).`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('python') || q.includes('opencv')) {
    onSelectSection('skills');
    return `Power-Ups Equipped:\n• Core: ${portfolioData.skills.coreAreas.join(', ')}\n• Tools: ${portfolioData.skills.frameworksAndTools.join(', ')}\n• Languages: ${portfolioData.skills.languages.join(', ')}`;
  }

  if (q.includes('edu') || q.includes('bennett') || q.includes('cgpa') || q.includes('degree')) {
    onSelectSection('education');
    return `B.Tech in CSE (Artificial Intelligence) at Bennett University (2023 – Present), CGPA: 7.5. Coursework: Machine Learning, Deep Learning, Computer Vision, Development.`;
  }

  if (q.includes('award') || q.includes('hack') || q.includes('win')) {
    onSelectSection('awards');
    return `Winner – Bennett University Hackathon 2023 (AI-powered coal monitoring and tracking system)!`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('reach')) {
    onSelectSection('contact');
    return `Warp to Contact:\nEmail: ${portfolioData.contact.email}\nPhone: ${portfolioData.contact.phone}\nWeb: ${portfolioData.contact.websiteLabel}`;
  }

  return `Hello! I'm Toad AI Guide! Ask me about Shivang's AI/ML projects, 13 certifications, PopErrors, skills, or type "play mario" to jump straight into the game!`;
}

export function CopilotDrawer({ onSelectSection }: CopilotDrawerProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hello! Welcome to ${portfolioData.name}'s Mushroom AI Kingdom! Ask me about his AI/ML projects, 13 certifications, or click "Play the Mario game!" to jump right in.`,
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
      {/* Desktop right-edge ? Block Trigger */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden md:block">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Toad AI Guide"
          className="flex flex-col items-center gap-1.5 py-3.5 px-2.5 bg-mario-yellow hover:bg-mario-red text-slate-950 hover:text-white border-4 border-r-0 border-slate-950 shadow-pixel transition-colors"
        >
          <span className="font-pixel text-sm">?</span>
          <span className="[writing-mode:vertical-rl] text-[9px] font-pixel tracking-wider">
            GUIDE
          </span>
        </button>
      </div>

      {/* Mobile Floating ? Block */}
      <div className="md:hidden fixed bottom-5 right-4 z-40">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Toad AI Guide"
          className="h-12 w-12 pixel-btn bg-mario-yellow text-slate-950 flex items-center justify-center font-pixel text-base"
        >
          ?
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside className="relative z-10 flex flex-col w-full max-w-md h-full bg-mario-cream border-l-4 border-slate-950 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between px-4 py-3.5 border-b-4 border-slate-950 bg-mario-red text-white">
              <div className="flex items-center gap-2 font-pixel text-xs">
                <MessageSquare className="w-4 h-4 text-mario-yellow" />
                <span>TOAD AI GUIDE</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Guide"
                className="p-1.5 bg-mario-yellow text-slate-950 border-2 border-slate-950"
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
                    <div className="w-8 h-8 bg-mario-yellow border-2 border-slate-950 text-slate-950 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 border-2 border-slate-950 shadow-pixel-sm whitespace-pre-wrap leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-mario-sky text-white font-semibold'
                        : 'bg-white text-slate-900'
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 bg-mario-red border-2 border-slate-950 text-white flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="px-4 py-2.5 border-t-2 border-slate-950 flex flex-wrap gap-1.5 bg-amber-100">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendQuery(s)}
                  className="text-[11px] font-mono font-bold px-2.5 py-1 bg-white hover:bg-mario-yellow text-slate-900 border-2 border-slate-950 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 p-3 border-t-4 border-slate-950 bg-mario-night"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Toad about projects, certs, or Mario..."
                className="flex-1 bg-white border-2 border-slate-950 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="pixel-btn bg-mario-yellow text-slate-950 p-2.5 disabled:opacity-40"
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
