import { useState } from 'react';

interface Cube3DProps {
  onCoinPop?: () => void;
}

const POP_MESSAGES = ['+1 COIN!', 'AI +1UP!', 'ML BOOST!', 'CV POWER!'];

export function Cube3D({ onCoinPop }: Cube3DProps) {
  const [pops, setPops] = useState<{ id: number; text: string }[]>([]);
  const [bouncing, setBouncing] = useState(false);

  const handleClick = () => {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 220);

    const id = Date.now() + Math.random();
    const text = POP_MESSAGES[Math.floor(Math.random() * POP_MESSAGES.length)];
    setPops((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== id));
    }, 750);

    onCoinPop?.();
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none py-3">
      {/* Floating Pop Text */}
      {pops.map((pop) => (
        <span
          key={pop.id}
          className="pointer-events-none absolute -top-4 z-20 font-pixel text-[10px] text-mario-yellow drop-shadow-[2px_2px_0_#111827] animate-pop-up whitespace-nowrap"
        >
          {pop.text}
        </span>
      ))}

      <button
        type="button"
        onClick={handleClick}
        aria-label="Hit 3D Question Block for a coin"
        title="Click the 3D ? Block!"
        className={`cube-scene p-4 transition-transform duration-150 ${
          bouncing ? '-translate-y-4 scale-105' : 'hover:scale-105'
        }`}
      >
        <div className="cube-3d">
          <div className="cube-face cube-front bg-mario-yellow font-pixel text-3xl text-slate-950">
            ?
          </div>
          <div className="cube-face cube-back bg-mario-yellow font-pixel text-3xl text-slate-950">
            ?
          </div>
          <div className="cube-face cube-right bg-amber-400 font-pixel text-2xl text-mario-red">
            AI
          </div>
          <div className="cube-face cube-left bg-amber-400 font-pixel text-2xl text-mario-red">
            ML
          </div>
          <div className="cube-face cube-top bg-yellow-300 font-pixel text-xl text-slate-950">
            ★
          </div>
          <div className="cube-face cube-bottom bg-mario-brick font-pixel text-xl text-white">
            1UP
          </div>
        </div>
      </button>

      <span className="mt-1 font-pixel text-[9px] text-slate-700 bg-mario-yellow/80 px-2 py-0.5 border-2 border-slate-950">
        CLICK 3D BLOCK!
      </span>
    </div>
  );
}
