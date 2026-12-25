import { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface FloatingBody {
  kind: 'cube' | 'coin' | 'octa';
  x: number;
  y: number;
  z: number;
  size: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  bobPhase: number;
  color: string;
  accent: string;
}

const CUBE_VERTS: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_FACES = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [0, 1, 5, 4],
  [2, 3, 7, 6],
  [1, 2, 6, 5],
  [0, 3, 7, 4],
];

const OCTA_VERTS: Vec3[] = [
  { x: 0, y: -1.35, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: -1 },
  { x: 0, y: 1.35, z: 0 },
];

const OCTA_FACES = [
  [0, 1, 2],
  [0, 2, 3],
  [0, 3, 4],
  [0, 4, 1],
  [5, 2, 1],
  [5, 3, 2],
  [5, 4, 3],
  [5, 1, 4],
];

function rotatePoint(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate X
  const cy = Math.cos(rx);
  const sy = Math.sin(rx);
  const y1 = p.y * cy - p.z * sy;
  const z1 = p.y * sy + p.z * cy;
  // Rotate Y
  const cx = Math.cos(ry);
  const sx = Math.sin(ry);
  const x2 = p.x * cx + z1 * sx;
  const z2 = -p.x * sx + z1 * cx;
  // Rotate Z
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  const x3 = x2 * cz - y1 * sz;
  const y3 = x2 * sz + y1 * cz;
  return { x: x3, y: y3, z: z2 };
}

export function Scene3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const bodies: FloatingBody[] = [
      { kind: 'cube', x: -340, y: -150, z: 440, size: 32, rx: 0.4, ry: 0.2, rz: 0, vrx: 0.009, vry: 0.014, bobPhase: 0, color: '#fbd000', accent: '#111827' },
      { kind: 'cube', x: 380, y: -110, z: 500, size: 36, rx: 0.2, ry: 0.8, rz: 0.1, vrx: 0.008, vry: -0.012, bobPhase: 1.5, color: '#c84c0c', accent: '#111827' },
      { kind: 'octa', x: -290, y: 180, z: 470, size: 28, rx: 0.5, ry: 0.1, rz: 0.2, vrx: 0.012, vry: 0.016, bobPhase: 2.4, color: '#38bdf8', accent: '#0f172a' },
      { kind: 'octa', x: 350, y: 170, z: 420, size: 30, rx: 0.3, ry: 0.6, rz: 0, vrx: -0.01, vry: 0.015, bobPhase: 3.1, color: '#e52521', accent: '#111827' },
      { kind: 'coin', x: -160, y: -210, z: 520, size: 22, rx: 0, ry: 0.4, rz: 0, vrx: 0, vry: 0.045, bobPhase: 0.7, color: '#fbd000', accent: '#111827' },
      { kind: 'coin', x: 180, y: -190, z: 490, size: 20, rx: 0, ry: 1.2, rz: 0, vrx: 0, vry: 0.05, bobPhase: 2.0, color: '#fbd000', accent: '#111827' },
      { kind: 'cube', x: 460, y: 40, z: 600, size: 28, rx: 0.7, ry: 0.3, rz: 0, vrx: 0.01, vry: 0.011, bobPhase: 4.2, color: '#43b047', accent: '#111827' },
      { kind: 'coin', x: -450, y: 40, z: 560, size: 22, rx: 0, ry: 0.9, rz: 0, vrx: 0, vry: 0.042, bobPhase: 3.8, color: '#fbd000', accent: '#111827' },
    ];

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / width - 0.5) * 90;
      mouse.ty = (e.clientY / height - 0.5) * 60;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMouseMove);

    let tick = 0;
    let rafId = 0;

    const project = (v: Vec3) => {
      const fov = 460;
      const scale = fov / (fov + v.z);
      return {
        x: width / 2 + v.x * scale,
        y: height / 2 + v.y * scale,
        z: v.z,
        scale,
      };
    };

    const draw = () => {
      tick += 0.03;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      // Sort far-to-near
      const sorted = [...bodies].sort((a, b) => b.z - a.z);

      for (const b of sorted) {
        b.rx += b.vrx;
        b.ry += b.vry;

        const bobY = Math.sin(tick + b.bobPhase) * 18;
        const cx = b.x - mouse.x * (500 / b.z);
        const cy = b.y + bobY - mouse.y * (500 / b.z);

        if (b.kind === 'coin') {
          const center = project({ x: cx, y: cy, z: b.z });
          const r = b.size * center.scale;
          const spinWidth = Math.max(0.18, Math.abs(Math.cos(b.ry)));

          ctx.save();
          ctx.translate(center.x, center.y);
          ctx.fillStyle = b.color;
          ctx.strokeStyle = b.accent;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(0, 0, r * spinWidth, r, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          if (spinWidth > 0.45) {
            ctx.fillStyle = '#fff59d';
            ctx.fillRect(-r * 0.16 * spinWidth, -r * 0.45, r * 0.32 * spinWidth, r * 0.9);
          }
          ctx.restore();
          continue;
        }

        const verts = b.kind === 'cube' ? CUBE_VERTS : OCTA_VERTS;
        const faces = b.kind === 'cube' ? CUBE_FACES : OCTA_FACES;

        const transformed = verts.map((v) => {
          const rot = rotatePoint(v, b.rx, b.ry, b.rz);
          return project({
            x: cx + rot.x * b.size,
            y: cy + rot.y * b.size,
            z: b.z + rot.z * b.size,
          });
        });

        const sortedFaces = faces
          .map((idxs, faceIdx) => {
            const avgZ = idxs.reduce((sum, idx) => sum + transformed[idx].z, 0) / idxs.length;
            return { idxs, avgZ, faceIdx };
          })
          .sort((a, f) => f.avgZ - a.avgZ);

        for (const f of sortedFaces) {
          ctx.beginPath();
          f.idxs.forEach((idx, i) => {
            const pt = transformed[idx];
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.closePath();

          const shade = 0.72 + (f.faceIdx % 3) * 0.12;
          ctx.globalAlpha = Math.min(0.88, shade);
          ctx.fillStyle = b.color;
          ctx.fill();
          ctx.globalAlpha = 0.85;
          ctx.strokeStyle = b.accent;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
