import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';

interface MarioGameProps {
  onCollectCoin?: () => void;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Block extends Rect {
  kind: 'brick' | 'question' | 'pipe';
  hit?: boolean;
  reward?: 'coin' | 'powerup';
  skillLabel?: string;
  bumpOffset?: number;
}

interface Coin {
  x: number;
  y: number;
  collected: boolean;
}

interface Enemy {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  minX: number;
  maxX: number;
  alive: boolean;
  squashTimer: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface PowerUp {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  label: string;
  active: boolean;
}

const CANVAS_W = 860;
const CANVAS_H = 420;
const GROUND_Y = 360;
const WORLD_W = 3150;
const GRAVITY = 0.56;

const GROUND_SEGMENTS: Rect[] = [
  { x: 0, y: GROUND_Y, w: 740, h: 60 },
  { x: 840, y: GROUND_Y, w: 660, h: 60 },
  { x: 1610, y: GROUND_Y, w: 620, h: 60 },
  { x: 2330, y: GROUND_Y, w: 820, h: 60 },
];

function createInitialBlocks(): Block[] {
  return [
    // Early ? blocks and bricks
    { x: 230, y: 245, w: 36, h: 36, kind: 'question', hit: false, reward: 'coin' },
    { x: 340, y: 245, w: 36, h: 36, kind: 'brick' },
    { x: 376, y: 245, w: 36, h: 36, kind: 'question', hit: false, reward: 'powerup', skillLabel: 'TensorFlow' },
    { x: 412, y: 245, w: 36, h: 36, kind: 'brick' },
    { x: 448, y: 245, w: 36, h: 36, kind: 'question', hit: false, reward: 'coin' },
    { x: 376, y: 145, w: 36, h: 36, kind: 'question', hit: false, reward: 'coin' },

    // Pipe 1
    { x: 560, y: 296, w: 54, h: 64, kind: 'pipe' },

    // Mid-air bridge over first pit
    { x: 745, y: 265, w: 36, h: 36, kind: 'brick' },
    { x: 781, y: 265, w: 36, h: 36, kind: 'brick' },

    // Section 2 blocks & pipe
    { x: 960, y: 245, w: 36, h: 36, kind: 'question', hit: false, reward: 'powerup', skillLabel: 'OpenCV' },
    { x: 1090, y: 280, w: 54, h: 80, kind: 'pipe' },
    { x: 1240, y: 230, w: 36, h: 36, kind: 'brick' },
    { x: 1276, y: 230, w: 36, h: 36, kind: 'question', hit: false, reward: 'coin' },
    { x: 1312, y: 230, w: 36, h: 36, kind: 'brick' },

    // Elevated step over pit 2
    { x: 1525, y: 255, w: 36, h: 36, kind: 'brick' },
    { x: 1561, y: 255, w: 36, h: 36, kind: 'question', hit: false, reward: 'coin' },

    // Section 3
    { x: 1750, y: 245, w: 36, h: 36, kind: 'question', hit: false, reward: 'powerup', skillLabel: 'Python AI' },
    { x: 1786, y: 245, w: 36, h: 36, kind: 'brick' },
    { x: 1822, y: 245, w: 36, h: 36, kind: 'question', hit: false, reward: 'coin' },
    { x: 1960, y: 270, w: 54, h: 90, kind: 'pipe' },
    { x: 2100, y: 210, w: 36, h: 36, kind: 'brick' },
    { x: 2136, y: 210, w: 36, h: 36, kind: 'brick' },

    // Final staircase before flagpole
    { x: 2500, y: 324, w: 36, h: 36, kind: 'brick' },
    { x: 2536, y: 324, w: 36, h: 36, kind: 'brick' },
    { x: 2536, y: 288, w: 36, h: 36, kind: 'brick' },
    { x: 2572, y: 324, w: 36, h: 36, kind: 'brick' },
    { x: 2572, y: 288, w: 36, h: 36, kind: 'brick' },
    { x: 2572, y: 252, w: 36, h: 36, kind: 'brick' },
    { x: 2608, y: 324, w: 36, h: 36, kind: 'brick' },
    { x: 2608, y: 288, w: 36, h: 36, kind: 'brick' },
    { x: 2608, y: 252, w: 36, h: 36, kind: 'brick' },
    { x: 2608, y: 216, w: 36, h: 36, kind: 'brick' },
  ];
}

function createInitialCoins(): Coin[] {
  return [
    { x: 290, y: 315, collected: false },
    { x: 575, y: 245, collected: false },
    { x: 760, y: 215, collected: false },
    { x: 796, y: 215, collected: false },
    { x: 970, y: 195, collected: false },
    { x: 1105, y: 228, collected: false },
    { x: 1276, y: 178, collected: false },
    { x: 1545, y: 205, collected: false },
    { x: 1786, y: 195, collected: false },
    { x: 1975, y: 215, collected: false },
    { x: 2260, y: 260, collected: false },
    { x: 2295, y: 260, collected: false },
    { x: 2430, y: 315, collected: false },
  ];
}

function createInitialEnemies(): Enemy[] {
  return [
    { x: 460, y: GROUND_Y - 30, w: 32, h: 30, vx: -1.3, minX: 250, maxX: 525, alive: true, squashTimer: 0 },
    { x: 920, y: GROUND_Y - 30, w: 32, h: 30, vx: 1.4, minX: 850, maxX: 1055, alive: true, squashTimer: 0 },
    { x: 1340, y: GROUND_Y - 30, w: 32, h: 30, vx: -1.5, minX: 1160, maxX: 1465, alive: true, squashTimer: 0 },
    { x: 1840, y: GROUND_Y - 30, w: 32, h: 30, vx: -1.6, minX: 1640, maxX: 1920, alive: true, squashTimer: 0 },
    { x: 2160, y: GROUND_Y - 30, w: 32, h: 30, vx: 1.5, minX: 2030, maxX: 2200, alive: true, squashTimer: 0 },
    { x: 2420, y: GROUND_Y - 30, w: 32, h: 30, vx: -1.7, minX: 2340, maxX: 2470, alive: true, squashTimer: 0 },
  ];
}

function aabb(a: Rect, b: Rect) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function MarioGame({ onCollectCoin }: MarioGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [hud, setHud] = useState({
    score: 0,
    coins: 0,
    lives: 3,
    status: 'playing' as 'playing' | 'won' | 'gameover',
    powerSkill: 'BASE',
  });

  const keysRef = useRef({ left: false, right: false, jump: false });
  const soundOnRef = useRef(true);
  soundOnRef.current = soundOn;

  const stateRef = useRef({
    player: {
      x: 70,
      y: GROUND_Y - 40,
      w: 30,
      h: 40,
      vx: 0,
      vy: 0,
      onGround: false,
      facing: 1 as 1 | -1,
      superMode: false,
      invuln: 0,
      walkTick: 0,
    },
    cameraX: 0,
    blocks: createInitialBlocks(),
    coins: createInitialCoins(),
    enemies: createInitialEnemies(),
    powerUps: [] as PowerUp[],
    floats: [] as FloatingText[],
    score: 0,
    coinsCollected: 0,
    lives: 3,
    status: 'playing' as 'playing' | 'won' | 'gameover',
    powerSkill: 'BASE',
    tick: 0,
  });

  const playTone = useCallback((type: 'jump' | 'coin' | 'stomp' | 'powerup' | 'hurt' | 'win') => {
    if (!soundOnRef.current) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      const now = ctx.currentTime;

      if (type === 'jump') {
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(560, now + 0.14);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (type === 'coin') {
        osc.frequency.setValueAtTime(987, now);
        osc.frequency.setValueAtTime(1318, now + 0.06);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === 'stomp') {
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.12);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      } else if (type === 'powerup') {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554, now + 0.07);
        osc.frequency.setValueAtTime(659, now + 0.14);
        osc.frequency.setValueAtTime(880, now + 0.21);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.34);
      } else if (type === 'hurt') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(90, now + 0.25);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.26);
      } else if (type === 'win') {
        [523, 659, 784, 1046].forEach((freq, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'square';
          o.frequency.setValueAtTime(freq, now + i * 0.1);
          g.gain.setValueAtTime(0.06, now + i * 0.1);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.18);
          o.connect(g);
          g.connect(ctx.destination);
          o.start(now + i * 0.1);
          o.stop(now + i * 0.1 + 0.18);
        });
      }
    } catch {
      // Ignore audio errors when blocked
    }
  }, []);

  const resetGame = useCallback(() => {
    stateRef.current = {
      player: {
        x: 70,
        y: GROUND_Y - 40,
        w: 30,
        h: 40,
        vx: 0,
        vy: 0,
        onGround: false,
        facing: 1,
        superMode: false,
        invuln: 0,
        walkTick: 0,
      },
      cameraX: 0,
      blocks: createInitialBlocks(),
      coins: createInitialCoins(),
      enemies: createInitialEnemies(),
      powerUps: [],
      floats: [],
      score: 0,
      coinsCollected: 0,
      lives: 3,
      status: 'playing',
      powerSkill: 'BASE',
      tick: 0,
    };
    setHud({
      score: 0,
      coins: 0,
      lives: 3,
      status: 'playing',
      powerSkill: 'BASE',
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space', ' '].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysRef.current.right = true;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        keysRef.current.jump = true;
      }
      if (e.key === 'r' || e.key === 'R') {
        resetGame();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysRef.current.right = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        keysRef.current.jump = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [resetGame]);

  useEffect(() => {
    let rafId = 0;

    const syncHud = () => {
      const s = stateRef.current;
      setHud({
        score: s.score,
        coins: s.coinsCollected,
        lives: s.lives,
        status: s.status,
        powerSkill: s.powerSkill,
      });
    };

    const respawnAfterHit = () => {
      const s = stateRef.current;
      if (s.player.superMode) {
        s.player.superMode = false;
        s.player.invuln = 80;
        s.powerSkill = 'BASE';
        playTone('hurt');
        syncHud();
        return;
      }
      s.lives -= 1;
      playTone('hurt');
      if (s.lives <= 0) {
        s.status = 'gameover';
        syncHud();
        return;
      }
      s.player.x = Math.max(70, s.cameraX + 60);
      // Snap safely to nearest ground segment if over a pit
      const overGround = GROUND_SEGMENTS.some(
        (g) => s.player.x + s.player.w > g.x && s.player.x < g.x + g.w
      );
      if (!overGround) s.player.x = 70;
      s.player.y = 180;
      s.player.vx = 0;
      s.player.vy = 0;
      s.player.invuln = 90;
      syncHud();
    };

    const step = () => {
      const s = stateRef.current;
      s.tick += 1;

      if (s.status === 'playing') {
        const p = s.player;
        const keys = keysRef.current;

        if (p.invuln > 0) p.invuln -= 1;

        const moveSpeed = p.superMode ? 4.9 : 4.2;
        if (keys.left) {
          p.vx = -moveSpeed;
          p.facing = -1;
          p.walkTick += 1;
        } else if (keys.right) {
          p.vx = moveSpeed;
          p.facing = 1;
          p.walkTick += 1;
        } else {
          p.vx *= 0.72;
          if (Math.abs(p.vx) < 0.2) p.vx = 0;
        }

        if (keys.jump && p.onGround) {
          p.vy = p.superMode ? -12.6 : -11.8;
          p.onGround = false;
          playTone('jump');
        }

        p.vy = Math.min(p.vy + GRAVITY, 13);

        // Horizontal movement & collisions
        p.x += p.vx;
        if (p.x < 0) p.x = 0;
        if (p.x + p.w > WORLD_W) p.x = WORLD_W - p.w;

        const solids: Rect[] = [...GROUND_SEGMENTS, ...s.blocks];
        for (const sol of solids) {
          if (aabb(p, sol)) {
            if (p.vx > 0) p.x = sol.x - p.w;
            else if (p.vx < 0) p.x = sol.x + sol.w;
            p.vx = 0;
          }
        }

        // Vertical movement & collisions
        p.y += p.vy;
        p.onGround = false;

        for (const sol of solids) {
          if (aabb(p, sol)) {
            if (p.vy > 0) {
              p.y = sol.y - p.h;
              p.vy = 0;
              p.onGround = true;
            } else if (p.vy < 0) {
              p.y = sol.y + sol.h;
              p.vy = 0;

              // Check if it's a ? block
              const blk = sol as Block;
              if (blk.kind === 'question' && !blk.hit) {
                blk.hit = true;
                blk.bumpOffset = -8;
                if (blk.reward === 'powerup') {
                  playTone('powerup');
                  s.powerUps.push({
                    x: blk.x + 4,
                    y: blk.y - 28,
                    w: 28,
                    h: 28,
                    vx: 1.8,
                    vy: -2,
                    label: blk.skillLabel || 'AI BOOST',
                    active: true,
                  });
                } else {
                  playTone('coin');
                  s.coinsCollected += 1;
                  s.score += 100;
                  onCollectCoin?.();
                  s.floats.push({
                    x: blk.x + 6,
                    y: blk.y - 12,
                    text: '+100',
                    color: '#fbd000',
                    life: 40,
                  });
                  syncHud();
                }
              } else if (blk.kind === 'brick') {
                blk.bumpOffset = -5;
              }
            }
          }
        }

        // Fell into pit
        if (p.y > CANVAS_H + 50) {
          s.player.superMode = false;
          respawnAfterHit();
        }

        // Animate block bump reset
        for (const b of s.blocks) {
          if (b.bumpOffset && b.bumpOffset < 0) {
            b.bumpOffset = Math.min(0, b.bumpOffset + 1);
          }
        }

        // Collectible floating coins
        for (const c of s.coins) {
          if (!c.collected && aabb(p, { x: c.x, y: c.y, w: 22, h: 26 })) {
            c.collected = true;
            s.coinsCollected += 1;
            s.score += 100;
            playTone('coin');
            onCollectCoin?.();
            s.floats.push({
              x: c.x,
              y: c.y - 8,
              text: '+100',
              color: '#fbd000',
              life: 36,
            });
            syncHud();
          }
        }

        // Power-up mushrooms
        for (const pu of s.powerUps) {
          if (!pu.active) continue;
          pu.vy = Math.min(pu.vy + 0.45, 9);
          pu.x += pu.vx;
          for (const sol of solids) {
            if (aabb(pu, sol)) {
              pu.vx *= -1;
              pu.x += pu.vx * 2;
            }
          }
          pu.y += pu.vy;
          for (const sol of solids) {
            if (aabb(pu, sol) && pu.vy > 0) {
              pu.y = sol.y - pu.h;
              pu.vy = 0;
            }
          }
          if (aabb(p, pu)) {
            pu.active = false;
            p.superMode = true;
            s.score += 250;
            s.powerSkill = pu.label.toUpperCase();
            playTone('powerup');
            s.floats.push({
              x: pu.x - 12,
              y: pu.y - 12,
              text: `${pu.label}! +250`,
              color: '#39ff14',
              life: 60,
            });
            syncHud();
          }
        }

        // Enemies (Goomba-bugs)
        for (const en of s.enemies) {
          if (!en.alive) {
            if (en.squashTimer > 0) en.squashTimer -= 1;
            continue;
          }
          en.x += en.vx;
          if (en.x <= en.minX || en.x + en.w >= en.maxX) {
            en.vx *= -1;
          }
          if (aabb(p, en)) {
            const stomping = p.vy > 0 && p.y + p.h - p.vy <= en.y + 14;
            if (stomping) {
              en.alive = false;
              en.squashTimer = 24;
              p.vy = -8.5;
              s.score += 150;
              playTone('stomp');
              s.floats.push({
                x: en.x,
                y: en.y - 10,
                text: 'BUG FIXED +150',
                color: '#ffffff',
                life: 42,
              });
              syncHud();
            } else if (p.invuln === 0) {
              respawnAfterHit();
            }
          }
        }

        // Floating combat/coin text
        for (const fl of s.floats) {
          fl.y -= 0.7;
          fl.life -= 1;
        }
        s.floats = s.floats.filter((f) => f.life > 0);

        // Goal Flagpole check (x = 2860)
        if (p.x + p.w >= 2855) {
          s.status = 'won';
          s.score += 500;
          playTone('win');
          syncHud();
        }

        // Smooth camera follow
        const targetCam = Math.max(0, Math.min(WORLD_W - CANVAS_W, p.x - CANVAS_W * 0.35));
        s.cameraX += (targetCam - s.cameraX) * 0.14;
      }

      // RENDER
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        const cam = s.cameraX;
        // Sky
        const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
        grad.addColorStop(0, '#4a85f6');
        grad.addColorStop(1, '#94c0ff');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Distant Hills (parallax 0.35)
        ctx.fillStyle = '#38a146';
        for (let hx = 40; hx < WORLD_W; hx += 420) {
          const sx = hx - cam * 0.35;
          ctx.beginPath();
          ctx.arc(sx, GROUND_Y, 95, Math.PI, 0);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(sx + 160, GROUND_Y, 62, Math.PI, 0);
          ctx.fill();
        }

        // Pixel Clouds (parallax 0.5)
        for (let cx = 90; cx < WORLD_W; cx += 310) {
          const sx = cx - cam * 0.5;
          const cy = 62 + ((cx * 17) % 55);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(sx, cy, 68, 22);
          ctx.fillRect(sx + 14, cy - 12, 38, 16);
          ctx.fillStyle = '#dbeafe';
          ctx.fillRect(sx + 4, cy + 16, 60, 6);
        }

        ctx.save();
        ctx.translate(-Math.round(cam), 0);

        // Ground Segments
        for (const g of GROUND_SEGMENTS) {
          ctx.fillStyle = '#e09050';
          ctx.fillRect(g.x, g.y, g.w, g.h);
          ctx.fillStyle = '#43b047';
          ctx.fillRect(g.x, g.y, g.w, 12);
          ctx.fillStyle = '#257a29';
          ctx.fillRect(g.x, g.y + 12, g.w, 4);

          ctx.strokeStyle = '#9c5620';
          ctx.lineWidth = 2;
          for (let bx = g.x; bx < g.x + g.w; bx += 36) {
            ctx.strokeRect(bx, g.y + 16, 36, 44);
          }
        }

        // Blocks & Pipes
        for (const b of s.blocks) {
          const by = b.y + (b.bumpOffset || 0);
          if (b.kind === 'pipe') {
            ctx.fillStyle = '#257a29';
            ctx.fillRect(b.x, by, b.w, b.h);
            ctx.fillStyle = '#43b047';
            ctx.fillRect(b.x + 4, by + 2, b.w - 14, b.h - 2);
            // Pipe lip
            ctx.fillStyle = '#43b047';
            ctx.fillRect(b.x - 5, by, b.w + 10, 18);
            ctx.strokeStyle = '#111827';
            ctx.lineWidth = 3;
            ctx.strokeRect(b.x, by + 18, b.w, b.h - 18);
            ctx.strokeRect(b.x - 5, by, b.w + 10, 18);
          } else if (b.kind === 'brick') {
            ctx.fillStyle = '#c84c0c';
            ctx.fillRect(b.x, by, b.w, b.h);
            ctx.strokeStyle = '#111827';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(b.x, by, b.w, b.h);
            ctx.beginPath();
            ctx.moveTo(b.x, by + b.h / 2);
            ctx.lineTo(b.x + b.w, by + b.h / 2);
            ctx.moveTo(b.x + b.w / 2, by);
            ctx.lineTo(b.x + b.w / 2, by + b.h / 2);
            ctx.stroke();
          } else {
            ctx.fillStyle = b.hit ? '#9c7840' : '#fbd000';
            ctx.fillRect(b.x, by, b.w, b.h);
            ctx.strokeStyle = '#111827';
            ctx.lineWidth = 3;
            ctx.strokeRect(b.x, by, b.w, b.h);
            if (!b.hit) {
              ctx.fillStyle = '#111827';
              ctx.font = 'bold 20px "Press Start 2P", monospace';
              ctx.fillText('?', b.x + 9, by + 27);
            }
          }
        }

        // Floating Coins
        for (const c of s.coins) {
          if (c.collected) continue;
          const bob = Math.sin(s.tick * 0.1 + c.x) * 3;
          ctx.fillStyle = '#fbd000';
          ctx.beginPath();
          ctx.ellipse(c.x + 11, c.y + 13 + bob, 9, 12, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#111827';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.fillStyle = '#fff3a1';
          ctx.fillRect(c.x + 9, c.y + 7 + bob, 4, 12);
        }

        // Power-up Mushrooms
        for (const pu of s.powerUps) {
          if (!pu.active) continue;
          ctx.fillStyle = '#e52521';
          ctx.fillRect(pu.x, pu.y, pu.w, 16);
          ctx.fillStyle = '#fff9e6';
          ctx.fillRect(pu.x + 5, pu.y + 16, pu.w - 10, 12);
          ctx.fillRect(pu.x + 5, pu.y + 4, 6, 6);
          ctx.fillRect(pu.x + 17, pu.y + 4, 6, 6);
          ctx.strokeStyle = '#111827';
          ctx.lineWidth = 2;
          ctx.strokeRect(pu.x, pu.y, pu.w, pu.h);
        }

        // Enemies (Goomba-style bugs)
        for (const en of s.enemies) {
          if (!en.alive && en.squashTimer <= 0) continue;
          if (!en.alive) {
            ctx.fillStyle = '#7c3f16';
            ctx.fillRect(en.x, en.y + 18, en.w, 12);
            continue;
          }
          // Cap
          ctx.fillStyle = '#8b4513';
          ctx.fillRect(en.x + 2, en.y, en.w - 4, 18);
          // Body
          ctx.fillStyle = '#f5d0a9';
          ctx.fillRect(en.x + 6, en.y + 18, en.w - 12, 8);
          // Eyes
          ctx.fillStyle = '#111827';
          ctx.fillRect(en.x + 7, en.y + 8, 5, 6);
          ctx.fillRect(en.x + 20, en.y + 8, 5, 6);
          // Feet
          const footOffset = Math.floor(s.tick / 8) % 2 === 0 ? 0 : 3;
          ctx.fillRect(en.x + 3 + footOffset, en.y + 25, 9, 5);
          ctx.fillRect(en.x + 20 - footOffset, en.y + 25, 9, 5);
        }

        // Goal Flagpole & Pixel Castle
        ctx.fillStyle = '#e5e7eb';
        ctx.fillRect(2860, 120, 8, GROUND_Y - 120);
        ctx.fillStyle = '#fbd000';
        ctx.beginPath();
        ctx.arc(2864, 116, 8, 0, Math.PI * 2);
        ctx.fill();
        // Flag
        ctx.fillStyle = '#43b047';
        ctx.fillRect(2868, 128, 48, 28);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px monospace';
        ctx.fillText('AI', 2882, 146);

        // Mini Castle
        ctx.fillStyle = '#b45309';
        ctx.fillRect(2960, 240, 120, 120);
        ctx.fillRect(2990, 200, 60, 40);
        ctx.fillStyle = '#111827';
        ctx.fillRect(3005, 300, 30, 60);
        ctx.fillStyle = '#e52521';
        ctx.fillRect(3017, 170, 4, 30);
        ctx.fillRect(3021, 170, 22, 14);

        // Draw Player (Pixel Mario Hero)
        const p = s.player;
        const blink = p.invuln > 0 && Math.floor(p.invuln / 5) % 2 === 0;
        if (!blink) {
          const px = Math.round(p.x);
          const py = Math.round(p.y);

          // Super aura if powered up
          if (p.superMode) {
            ctx.strokeStyle = s.tick % 8 < 4 ? '#fbd000' : '#00f0ff';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(px - 3, py - 3, p.w + 6, p.h + 6);
          }

          // Hat
          ctx.fillStyle = '#e52521';
          ctx.fillRect(px + 4, py, 22, 8);
          ctx.fillRect(p.facing === 1 ? px + 8 : px + 2, py + 5, 20, 4);
          // Face
          ctx.fillStyle = '#ffcc99';
          ctx.fillRect(px + 6, py + 9, 18, 11);
          // Eye & Mustache
          ctx.fillStyle = '#111827';
          ctx.fillRect(p.facing === 1 ? px + 18 : px + 8, py + 11, 3, 4);
          ctx.fillRect(p.facing === 1 ? px + 14 : px + 6, py + 16, 10, 3);
          // Overalls & Shirt
          ctx.fillStyle = '#e52521';
          ctx.fillRect(px + 4, py + 20, 22, 8);
          ctx.fillStyle = '#2563eb';
          ctx.fillRect(px + 6, py + 23, 18, 11);
          // Buttons
          ctx.fillStyle = '#fbd000';
          ctx.fillRect(px + 9, py + 25, 3, 3);
          ctx.fillRect(px + 18, py + 25, 3, 3);
          // Boots
          ctx.fillStyle = '#78350f';
          const stepOffset = !p.onGround ? 3 : Math.floor(p.walkTick / 5) % 2 === 0 ? 0 : 2;
          ctx.fillRect(px + 4, py + 34 - stepOffset, 9, 6);
          ctx.fillRect(px + 17, py + 34 + (p.onGround ? stepOffset : 0), 9, 6);
        }

        // Floating Texts
        for (const fl of s.floats) {
          ctx.fillStyle = fl.color;
          ctx.font = 'bold 12px "Press Start 2P", monospace';
          ctx.fillText(fl.text, fl.x, fl.y);
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onCollectCoin, playTone]);

  return (
    <div className="space-y-5">
      {/* Arcade Cabinet Header */}
      <div className="pixel-card rounded-none p-4 md:p-5 bg-mario-night text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-pixel text-[10px] text-mario-yellow mb-1">
              WORLD 1-1 // AI-ML QUEST
            </div>
            <h2 className="font-pixel text-sm md:text-lg text-white">
              SUPER SHIVANG BROS.
            </h2>
          </div>

          {/* Live Arcade HUD */}
          <div className="flex flex-wrap items-center gap-3 md:gap-5 font-pixel text-[10px] md:text-xs">
            <div className="bg-black/40 border-2 border-mario-yellow px-3 py-1.5">
              SCORE: <span className="text-mario-yellow">{String(hud.score).padStart(5, '0')}</span>
            </div>
            <div className="bg-black/40 border-2 border-amber-400 px-3 py-1.5">
              COINS: <span className="text-amber-300">x{hud.coins}</span>
            </div>
            <div className="bg-black/40 border-2 border-mario-red px-3 py-1.5">
              LIVES: <span className="text-mario-red">{'♥'.repeat(Math.max(0, hud.lives))}</span>
            </div>
            <div className="bg-black/40 border-2 border-emerald-400 px-3 py-1.5 hidden sm:block">
              SKILL: <span className="text-emerald-300">{hud.powerSkill}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSoundOn((prev) => !prev)}
              aria-label={soundOn ? 'Mute 8-bit audio' : 'Unmute 8-bit audio'}
              className="pixel-btn bg-mario-yellow text-slate-950 p-2"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={resetGame}
              className="pixel-btn bg-mario-red text-white px-3 py-2 font-pixel text-[10px] flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RESET</span>
            </button>
          </div>
        </div>
      </div>

      {/* Canvas Container */}
      <div className="relative border-4 border-slate-900 shadow-pixel-lg bg-[#4a85f6] overflow-hidden">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="w-full h-auto block"
          style={{ imageRendering: 'pixelated' }}
        />

        {/* Win / Game Over Overlay */}
        {hud.status !== 'playing' && (
          <div className="absolute inset-0 bg-slate-950/80 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
            {hud.status === 'won' ? (
              <>
                <Trophy className="w-12 h-12 text-mario-yellow mb-3 animate-bounce" />
                <div className="font-pixel text-lg md:text-2xl text-mario-yellow mb-2">
                  COURSE CLEAR!
                </div>
                <p className="font-mono text-sm md:text-base text-white mb-5">
                  You cleared World 1-1 with {hud.score} points and {hud.coins} coins!
                </p>
              </>
            ) : (
              <>
                <div className="font-pixel text-lg md:text-2xl text-mario-red mb-2">
                  GAME OVER
                </div>
                <p className="font-mono text-sm md:text-base text-white mb-5">
                  Final Score: {hud.score} — Watch out for those syntax bugs!
                </p>
              </>
            )}
            <button
              type="button"
              onClick={resetGame}
              className="pixel-btn bg-mario-green text-white px-6 py-3 font-pixel text-xs hover:brightness-110"
            >
              PLAY AGAIN (R)
            </button>
          </div>
        )}
      </div>

      {/* Touch / Mouse Controls + Instructions */}
      <div className="pixel-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xs md:text-sm font-mono text-slate-800 space-y-1">
          <div>
            <strong>Controls:</strong> Arrow Keys or <kbd className="px-1.5 py-0.5 bg-white border-2 border-slate-900 font-bold">A</kbd>{' '}
            <kbd className="px-1.5 py-0.5 bg-white border-2 border-slate-900 font-bold">D</kbd> to move ·{' '}
            <kbd className="px-1.5 py-0.5 bg-white border-2 border-slate-900 font-bold">SPACE</kbd> /{' '}
            <kbd className="px-1.5 py-0.5 bg-white border-2 border-slate-900 font-bold">W</kbd> to jump ·{' '}
            <kbd className="px-1.5 py-0.5 bg-white border-2 border-slate-900 font-bold">R</kbd> to restart
          </div>
          <div className="text-slate-600">
            Bump <strong>?</strong> blocks for Coins &amp; AI Skill Power-Ups (TensorFlow, OpenCV, Python AI), stomp bugs, and reach the flagpole!
          </div>
        </div>

        {/* On-Screen Arcade Pad */}
        <div className="flex items-center gap-3 select-none">
          <button
            type="button"
            onMouseDown={() => (keysRef.current.left = true)}
            onMouseUp={() => (keysRef.current.left = false)}
            onMouseLeave={() => (keysRef.current.left = false)}
            onTouchStart={(e) => {
              e.preventDefault();
              keysRef.current.left = true;
            }}
            onTouchEnd={() => (keysRef.current.left = false)}
            aria-label="Move Left"
            className="pixel-btn bg-white text-slate-900 p-3 active:bg-mario-yellow"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onMouseDown={() => (keysRef.current.right = true)}
            onMouseUp={() => (keysRef.current.right = false)}
            onMouseLeave={() => (keysRef.current.right = false)}
            onTouchStart={(e) => {
              e.preventDefault();
              keysRef.current.right = true;
            }}
            onTouchEnd={() => (keysRef.current.right = false)}
            aria-label="Move Right"
            className="pixel-btn bg-white text-slate-900 p-3 active:bg-mario-yellow"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onMouseDown={() => (keysRef.current.jump = true)}
            onMouseUp={() => (keysRef.current.jump = false)}
            onMouseLeave={() => (keysRef.current.jump = false)}
            onTouchStart={(e) => {
              e.preventDefault();
              keysRef.current.jump = true;
            }}
            onTouchEnd={() => (keysRef.current.jump = false)}
            aria-label="Jump"
            className="pixel-btn bg-mario-red text-white px-5 py-3 font-pixel text-[10px] flex items-center gap-1.5"
          >
            <ArrowUp className="w-4 h-4" />
            <span>JUMP</span>
          </button>
        </div>
      </div>
    </div>
  );
}
