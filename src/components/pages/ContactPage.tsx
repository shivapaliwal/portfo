import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolio';

export function ContactPage() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const copyValue = async (type: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject || `Portfolio Inquiry from ${senderName || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Hi Shivang,\n\n${message}\n\nBest regards,\n${senderName || 'Portfolio Visitor'}`
    );
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <div className="space-y-6 text-slate-900">
      <div className="pixel-card p-5">
        <div className="font-pixel text-[10px] text-mario-red mb-1.5">
          WORLD 1-9 // WARP PIPE HUB
        </div>
        <h1 className="font-pixel text-lg md:text-xl text-slate-950 flex items-center gap-2.5">
          <Mail className="w-5 h-5 text-mario-green" />
          <span>CONTACT &amp; LINKS</span>
        </h1>
      </div>

      {/* Direct Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="pixel-card p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-mario-red text-white border-2 border-slate-950 shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono font-bold uppercase text-slate-500">
                Direct Email
              </div>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="text-sm font-mono font-bold text-slate-950 hover:text-mario-red truncate block"
              >
                {portfolioData.contact.email}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => copyValue('email', portfolioData.contact.email)}
            aria-label="Copy email"
            className="pixel-btn p-2 bg-mario-yellow text-slate-950 shrink-0"
          >
            {copied === 'email' ? (
              <Check className="w-4 h-4 text-mario-green-dark" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        <div className="pixel-card p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 bg-mario-green text-white border-2 border-slate-950 shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono font-bold uppercase text-slate-500">
                Phone
              </div>
              <a
                href={`tel:${portfolioData.contact.phone.replace(/\s+/g, '')}`}
                className="text-sm font-mono font-bold text-slate-950 hover:text-mario-green-dark truncate block"
              >
                {portfolioData.contact.phone}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => copyValue('phone', portfolioData.contact.phone)}
            aria-label="Copy phone"
            className="pixel-btn p-2 bg-mario-yellow text-slate-950 shrink-0"
          >
            {copied === 'phone' ? (
              <Check className="w-4 h-4 text-mario-green-dark" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Warp Links */}
      <section className="space-y-3">
        <h2 className="font-pixel text-xs text-white drop-shadow-[2px_2px_0_#111827]">
          WARP LINKS &amp; BASE
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={portfolioData.contact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-card p-3.5 flex items-center justify-between hover:bg-mario-yellow transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-mono font-bold text-slate-950">
              <Globe className="w-4 h-4 text-mario-sky-dark" />
              <span>{portfolioData.contact.websiteLabel}</span>
            </span>
            <ExternalLink className="w-4 h-4 text-slate-700" />
          </a>

          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-card p-3.5 flex items-center justify-between hover:bg-mario-yellow transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-mono font-bold text-slate-950">
              <Linkedin className="w-4 h-4 text-blue-700" />
              <span>LinkedIn Profile</span>
            </span>
            <ExternalLink className="w-4 h-4 text-slate-700" />
          </a>

          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-card p-3.5 flex items-center justify-between hover:bg-mario-yellow transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-mono font-bold text-slate-950">
              <Github className="w-4 h-4 text-slate-950" />
              <span>GitHub (shivapaliwal)</span>
            </span>
            <ExternalLink className="w-4 h-4 text-slate-700" />
          </a>

          <div className="pixel-card p-3.5 flex items-center gap-3 text-sm font-mono font-bold text-slate-900">
            <MapPin className="w-4 h-4 text-mario-red shrink-0" />
            <span className="truncate">{portfolioData.contact.location}</span>
          </div>
        </div>
      </section>

      {/* Message Form */}
      <section className="pixel-card p-6 space-y-4">
        <h2 className="font-pixel text-xs text-slate-950 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-mario-red" />
          <span>SEND MESSAGE PIPE</span>
        </h2>
        <form onSubmit={handleCompose} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your Name"
              className="bg-white border-3 border-slate-950 px-3.5 py-2.5 text-sm font-mono text-slate-950 placeholder:text-slate-500 focus:outline-none"
            />
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject (AI/ML Freelance / Collaboration)"
              className="bg-white border-3 border-slate-950 px-3.5 py-2.5 text-sm font-mono text-slate-950 placeholder:text-slate-500 focus:outline-none"
            />
          </div>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            required
            className="w-full bg-white border-3 border-slate-950 px-3.5 py-2.5 text-sm font-mono text-slate-950 placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="pixel-btn inline-flex items-center gap-2 px-5 py-3 bg-mario-green hover:bg-mario-green-dark text-white font-pixel text-[10px]"
          >
            <Send className="w-4 h-4" />
            <span>SEND EMAIL</span>
          </button>
        </form>
      </section>
    </div>
  );
}
