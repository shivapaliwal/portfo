import { useEffect, useRef, useState } from 'react';

interface Sparkle {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"]')
      );
      setHovering(interactive);
    };

    const onDown = (e: MouseEvent) => {
      setPressed(true);
      const id = Date.now() + Math.random();
      setSparkles((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 450);
    };

    const onUp = () => setPressed(false);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    let rafId = 0;
    const loop = () => {
      pos.current.rx += (pos.current.x - pos.current.rx) * 0.22;
      pos.current.ry += (pos.current.y - pos.current.ry) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.rx}px, ${pos.current.ry}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Outer Trailing Mario Star Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] -ml-4 -mt-4"
      >
        <div
          className={`w-8 h-8 border-2 border-slate-950 transition-all duration-150 flex items-center justify-center ${
            hovering
              ? 'scale-125 bg-mario-yellow/40 rotate-45 shadow-pixel-sm'
              : 'scale-100 bg-white/15 rounded-full'
          } ${pressed ? 'scale-90' : ''}`}
        />
      </div>

      {/* Inner Precision Mario Pixel Star / Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -ml-2 -mt-2"
      >
        <div
          className={`w-4 h-4 border-2 border-slate-950 transition-transform duration-100 flex items-center justify-center ${
            hovering ? 'bg-mario-red scale-110 rotate-12' : 'bg-mario-yellow'
          } ${pressed ? 'scale-75' : ''}`}
        >
          <span className="w-1 h-1 bg-white" />
        </div>
      </div>

      {/* Click Coin-Sparkle Bursts */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          aria-hidden="true"
          style={{ left: s.x, top: s.y }}
          className="pointer-events-none fixed z-[9997] -ml-3 -mt-3 font-pixel text-[10px] text-mario-yellow drop-shadow-[2px_2px_0_#111827] animate-pop-up"
        >
          ★
        </div>
      ))}
    </>
  );
}
