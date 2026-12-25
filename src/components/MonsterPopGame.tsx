import { useCallback, useEffect, useRef, useState } from 'react';
import { Ghost, Volume2, VolumeX, Zap } from 'lucide-react';

interface MonsterPopGameProps {
  onMonsterPop?: () => void;
}

type MonsterKind = 'boo' | 'piranha' | 'bobomb' | 'bullet' | 'goomba';

interface ActiveMonster {
  id: number;
  kind: MonsterKind;
  xPct: number;
  yPct: number;
  taunt: string;
}

interface PopBurst {
  id: number;
  xPct: number;
  yPct: number;
  text: string;
}

const MONSTER_CONFIGS: { kind: MonsterKind; label: string; taunts: string[] }[] = [
  { kind: 'boo', label: 'BOO', taunts: ['BOO! GOTCHA!', 'DON\'T BLINK!', 'SPOOKY AI!'] },
  { kind: 'piranha', label: 'PIRANHA', taunts: ['CHOMP CHOMP!', 'PIPE SURPRISE!', 'RAWR!!'] },
  { kind: 'bobomb', label: 'BOB-OMB', taunts: ['TICK-TOCK!', 'CLICK TO DEFUSE!', 'BOOM SOON!'] },
  { kind: 'bullet', label: 'BULLET BILL', taunts: ['NYOOOOM!', 'INCOMING!!', 'CATCH ME!'] },
  { kind: 'goomba', label: 'BUG GOOMBA', taunts: ['SYNTAX BUG!', 'POP ME!!', 'OVERFIT!'] },
];

function MonsterSprite({ kind }: { kind: MonsterKind }) {
  switch (kind) {
    case 'boo':
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 md:w-24 md:h-24 drop-shadow-[4px_4px_0_#111827]">
          <circle cx="32" cy="32" r="24" fill="#ffffff" stroke="#111827" strokeWidth="4" />
          <path d="M52 24 L60 18 L55 32 Z" fill="#ffffff" stroke="#111827" strokeWidth="3" />
          <circle cx="23" cy="26" r="4" fill="#111827" />
          <circle cx="39" cy="26" r="4" fill="#111827" />
          <path d="M18 37 Q32 49 46 37 Z" fill="#e52521" stroke="#111827" strokeWidth="3" />
          <rect x="23" y="37" width="5" height="5" fill="#ffffff" />
          <rect x="34" y="37" width="5" height="5" fill="#ffffff" />
        </svg>
      );
    case 'piranha':
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 md:w-24 md:h-24 drop-shadow-[4px_4px_0_#111827]">
          {/* Mini Green Pipe */}
          <rect x="18" y="42" width="28" height="18" fill="#43b047" stroke="#111827" strokeWidth="3" />
          <rect x="14" y="36" width="36" height="9" fill="#43b047" stroke="#111827" strokeWidth="3" />
          {/* Head */}
          <circle cx="32" cy="22" r="16" fill="#e52521" stroke="#111827" strokeWidth="3.5" />
          <circle cx="24" cy="18" r="3" fill="#ffffff" />
          <circle cx="39" cy="14" r="3" fill="#ffffff" />
          <path d="M17 24 L47 24 L32 34 Z" fill="#111827" />
          <polygon points="21,24 25,24 23,29" fill="#ffffff" />
          <polygon points="31,24 35,24 33,29" fill="#ffffff" />
          <polygon points="39,24 43,24 41,29" fill="#ffffff" />
        </svg>
      );
    case 'bobomb':
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 md:w-24 md:h-24 drop-shadow-[4px_4px_0_#111827]">
          <path d="M32 14 L38 6 L44 10" fill="none" stroke="#fbd000" strokeWidth="4" strokeLinecap="round" />
          <circle cx="45" cy="9" r="4" fill="#e52521" />
          <circle cx="32" cy="34" r="18" fill="#1e293b" stroke="#111827" strokeWidth="4" />
          <rect x="24" y="25" width="5" height="10" rx="2" fill="#ffffff" />
          <rect x="35" y="25" width="5" height="10" rx="2" fill="#ffffff" />
          <rect x="20" y="50" width="10" height="7" rx="2" fill="#fbd000" stroke="#111827" strokeWidth="3" />
          <rect x="34" y="50" width="10" height="7" rx="2" fill="#fbd000" stroke="#111827" strokeWidth="3" />
        </svg>
      );
    case 'bullet':
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 md:w-24 md:h-24 drop-shadow-[4px_4px_0_#111827]">
          <path d="M26 16 H56 V48 H26 C12 48 6 39 6 32 C6 25 12 16 26 16 Z" fill="#111827" stroke="#000000" strokeWidth="3" />
          <path d="M18 24 L28 28 L18 32 Z" fill="#ffffff" />
          <circle cx="24" cy="28" r="2.5" fill="#e52521" />
          <rect x="34" y="34" width="14" height="8" rx="3" fill="#e2e8f0" stroke="#111827" strokeWidth="2" />
          <rect x="52" y="20" width="6" height="24" fill="#475569" />
        </svg>
      );
    case 'goomba':
      return (
        <svg viewBox="0 0 64 64" className="w-20 h-20 md:w-24 md:h-24 drop-shadow-[4px_4px_0_#111827]">
          <path d="M10 34 C10 14 54 14 54 34 Z" fill="#8b4513" stroke="#111827" strokeWidth="3.5" />
          <rect x="20" y="34" width="24" height="14" fill="#fde68a" stroke="#111827" strokeWidth="3" />
          <path d="M20 22 L29 27 M44 22 L35 27" stroke="#111827" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="22" y="26" width="5" height="7" fill="#111827" />
          <rect x="37" y="26" width="5" height="7" fill="#111827" />
          <rect x="14" y="48" width="14" height="8" rx="3" fill="#78350f" stroke="#111827" strokeWidth="3" />
          <rect x="36" y="48" width="14" height="8" rx="3" fill="#78350f" stroke="#111827" strokeWidth="3" />
        </svg>
      );
  }
}

export function MonsterPopGame({ onMonsterPop }: MonsterPopGameProps) {
  const [enabled, setEnabled] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [poppedCount, setPoppedCount] = useState(0);
  const [monster, setMonster] = useState<ActiveMonster | null>(null);
  const [bursts, setBursts] = useState<PopBurst[]>([]);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundRef = useRef(true);
  soundRef.current = soundOn;

  const playSound = useCallback((kind: 'scare' | 'pop') => {
    if (!soundRef.current) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      if (kind === 'scare') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      } else {
        osc.type = 'square';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.setValueAtTime(980, now + 0.06);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      }
    } catch {
      // Ignore blocked audio before user gesture
    }
  }, []);

  const spawnMonster = useCallback(() => {
    const pick = MONSTER_CONFIGS[Math.floor(Math.random() * MONSTER_CONFIGS.length)];
    const taunt = pick.taunts[Math.floor(Math.random() * pick.taunts.length)];
    setMonster({
      id: Date.now() + Math.random(),
      kind: pick.kind,
      xPct: 12 + Math.random() * 70,
      yPct: 20 + Math.random() * 54,
      taunt,
    });
    playSound('scare');
  }, [playSound]);

  // Random jump-scare scheduler while surfing
  useEffect(() => {
    if (!enabled) {
      setMonster(null);
      return;
    }

    let spawnTimer: number | undefined;
    let despawnTimer: number | undefined;

    const scheduleNext = (delayMs: number) => {
      spawnTimer = window.setTimeout(() => {
        spawnMonster();
        despawnTimer = window.setTimeout(() => {
          setMonster(null);
          scheduleNext(10000 + Math.random() * 10000);
        }, 7000);
      }, delayMs);
    };

    // First surprise after 5.5s
    scheduleNext(5500);

    return () => {
      if (spawnTimer) clearTimeout(spawnTimer);
      if (despawnTimer) clearTimeout(despawnTimer);
    };
  }, [enabled, spawnMonster]);

  const handlePopMonster = () => {
    if (!monster) return;
    playSound('pop');
    setPoppedCount((c) => c + 1);
    onMonsterPop?.();

    const burstId = Date.now() + Math.random();
    setBursts((prev) => [
      ...prev,
      {
        id: burstId,
        xPct: monster.xPct,
        yPct: monster.yPct,
        text: 'POW! +1 COIN',
      },
    ]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 750);

    setMonster(null);
  };

  return (
    <>
      {/* Random Jump-Scare Poppable Monster */}
      {monster && (
        <div
          key={monster.id}
          style={{ left: `${monster.xPct}%`, top: `${monster.yPct}%` }}
          className="fixed z-[90] -translate-x-1/2 -translate-y-1/2 select-none"
        >
          <button
            type="button"
            onClick={handlePopMonster}
            aria-label="Pop Mario Monster"
            className="group relative flex flex-col items-center animate-jumpscare focus:outline-none"
          >
            {/* Comic Speech Bubble */}
            <div className="mb-1 px-2.5 py-1 bg-mario-yellow border-3 border-slate-950 shadow-pixel-sm font-pixel text-[9px] text-slate-950 whitespace-nowrap group-hover:bg-mario-red group-hover:text-white transition-colors">
              {monster.taunt}
            </div>
            <MonsterSprite kind={monster.kind} />
            <span className="mt-1 px-2 py-0.5 bg-mario-red text-white border-2 border-slate-950 font-pixel text-[8px]">
              CLICK TO POP!
            </span>
          </button>
        </div>
      )}

      {/* Popped Explosion Text */}
      {bursts.map((b) => (
        <div
          key={b.id}
          style={{ left: `${b.xPct}%`, top: `${b.yPct}%` }}
          className="pointer-events-none fixed z-[95] -translate-x-1/2 -translate-y-1/2 font-pixel text-xs md:text-sm text-mario-yellow drop-shadow-[3px_3px_0_#111827] animate-pop-up whitespace-nowrap"
        >
          💥 {b.text}
        </div>
      ))}

      {/* Compact Bottom-Left Monster Hunt Widget */}
      <div className="fixed bottom-4 left-4 z-40 flex items-center gap-1.5 bg-mario-night/95 border-3 border-slate-950 shadow-pixel p-1.5 text-white">
        <div className="px-2 py-1 flex items-center gap-1.5 font-pixel text-[9px] text-mario-yellow">
          <Ghost className="w-3.5 h-3.5 text-mario-red" />
          <span>POPPED:{poppedCount}</span>
        </div>

        <button
          type="button"
          onClick={spawnMonster}
          title="Summon a Mario monster right now!"
          className="px-2 py-1 bg-mario-red hover:bg-mario-yellow hover:text-slate-950 text-white border-2 border-slate-950 font-pixel text-[8px] flex items-center gap-1 transition-colors"
        >
          <Zap className="w-3 h-3" />
          <span>SCARE</span>
        </button>

        <button
          type="button"
          onClick={() => setEnabled((prev) => !prev)}
          title="Toggle random monster jump-scares"
          className={`px-2 py-1 border-2 border-slate-950 font-pixel text-[8px] transition-colors ${
            enabled ? 'bg-mario-green text-white' : 'bg-slate-700 text-slate-300'
          }`}
        >
          {enabled ? 'ON' : 'OFF'}
        </button>

        <button
          type="button"
          onClick={() => setSoundOn((prev) => !prev)}
          aria-label={soundOn ? 'Mute monster audio' : 'Unmute monster audio'}
          className="p-1 bg-slate-800 hover:bg-mario-yellow hover:text-slate-950 border-2 border-slate-950 transition-colors"
        >
          {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>
      </div>
    </>
  );
}
