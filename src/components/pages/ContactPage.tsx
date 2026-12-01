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
    <div className="space-y-6 text-cyber-fg">
      <div className="border-b border-cyber-border pb-4">
        <div className="font-mono text-xs text-cyber-pink mb-1">
          SECTOR 09 // TRANSMISSION UPLINK
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2.5 uppercase tracking-wide">
          <Mail className="w-6 h-6 text-cyber-cyan" />
          <span>Contact &amp; Links</span>
        </h1>
      </div>

      {/* Direct Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="cyber-chamfer-sm border border-cyber-cyan/40 bg-cyber-surface/90 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/35 shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-widest text-cyber-muted">
                Direct Email
              </div>
              <a
                href={`mailto:${portfolioData.contact.email}`}
                className="text-sm font-mono text-white hover:text-cyber-cyan truncate block"
              >
                {portfolioData.contact.email}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => copyValue('email', portfolioData.contact.email)}
            aria-label="Copy email"
            className="p-2 rounded bg-cyber-panel hover:border-cyber-cyan border border-cyber-border text-cyber-muted hover:text-cyber-cyan transition-colors shrink-0"
          >
            {copied === 'email' ? (
              <Check className="w-4 h-4 text-cyber-lime" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        <div className="cyber-chamfer-sm border border-cyber-pink/40 bg-cyber-surface/90 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded bg-cyber-pink/15 text-cyber-pink border border-cyber-pink/35 shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-widest text-cyber-muted">
                Voice / Phone
              </div>
              <a
                href={`tel:${portfolioData.contact.phone.replace(/\s+/g, '')}`}
                className="text-sm font-mono text-white hover:text-cyber-pink truncate block"
              >
                {portfolioData.contact.phone}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => copyValue('phone', portfolioData.contact.phone)}
            aria-label="Copy phone"
            className="p-2 rounded bg-cyber-panel hover:border-cyber-pink border border-cyber-border text-cyber-muted hover:text-cyber-pink transition-colors shrink-0"
          >
            {copied === 'phone' ? (
              <Check className="w-4 h-4 text-cyber-lime" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Network Nodes */}
      <section className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-widest text-cyber-muted">
          Network Nodes &amp; Location
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={portfolioData.contact.website}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-chamfer-sm flex items-center justify-between p-3.5 bg-cyber-surface/85 border border-cyber-border hover:border-cyber-cyan transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-mono text-white">
              <Globe className="w-4 h-4 text-cyber-cyan" />
              <span>{portfolioData.contact.websiteLabel}</span>
            </span>
            <ExternalLink className="w-4 h-4 text-cyber-muted" />
          </a>

          <a
            href={portfolioData.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-chamfer-sm flex items-center justify-between p-3.5 bg-cyber-surface/85 border border-cyber-border hover:border-cyber-cyan transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-mono text-white">
              <Linkedin className="w-4 h-4 text-cyber-cyan" />
              <span>LinkedIn Profile</span>
            </span>
            <ExternalLink className="w-4 h-4 text-cyber-muted" />
          </a>

          <a
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-chamfer-sm flex items-center justify-between p-3.5 bg-cyber-surface/85 border border-cyber-border hover:border-cyber-pink transition-colors"
          >
            <span className="flex items-center gap-3 text-sm font-mono text-white">
              <Github className="w-4 h-4 text-cyber-pink" />
              <span>GitHub Profile</span>
            </span>
            <ExternalLink className="w-4 h-4 text-cyber-muted" />
          </a>

          <div className="cyber-chamfer-sm flex items-center gap-3 p-3.5 bg-cyber-surface/85 border border-cyber-border text-sm font-mono text-cyber-fg/90">
            <MapPin className="w-4 h-4 text-cyber-lime shrink-0" />
            <span className="truncate">{portfolioData.contact.location}</span>
          </div>
        </div>
      </section>

      {/* Transmission Form */}
      <section className="cyber-chamfer border border-cyber-border bg-cyber-surface/85 p-6 space-y-4">
        <h2 className="font-display text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyber-pink" />
          <span>Send Direct Transmission</span>
        </h2>
        <form onSubmit={handleCompose} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your Name"
              className="rounded bg-cyber-bg border border-cyber-border px-3.5 py-2.5 text-sm font-mono text-cyber-fg placeholder:text-cyber-muted/60 focus:outline-none focus:border-cyber-cyan"
            />
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject (AI/ML Freelance / Collaboration)"
              className="rounded bg-cyber-bg border border-cyber-border px-3.5 py-2.5 text-sm font-mono text-cyber-fg placeholder:text-cyber-muted/60 focus:outline-none focus:border-cyber-cyan"
            />
          </div>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your transmission..."
            required
            className="w-full rounded bg-cyber-bg border border-cyber-border px-3.5 py-2.5 text-sm font-mono text-cyber-fg placeholder:text-cyber-muted/60 focus:outline-none focus:border-cyber-cyan"
          />
          <button
            type="submit"
            className="cyber-chamfer-sm inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyber-cyan to-cyan-400 text-slate-950 font-display font-bold text-xs tracking-wider hover:from-cyber-pink hover:to-pink-500 hover:text-white transition-all shadow-neon-cyan"
          >
            <Send className="w-4 h-4" />
            <span>TRANSMIT EMAIL</span>
          </button>
        </form>
      </section>
    </div>
  );
}
