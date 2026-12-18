import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  emitElementFlowerBurst,
  emitFlowerBurst,
  FlowerBurstDetail,
  playLuckyBounceSfx,
} from '../utils/doorSound';

interface TetCanvasOverlayProps {
  burstKey: number;
}

type SpriteKind =
  | 'mai'
  | 'dao'
  | 'cuc'
  | 'mo'
  | 'petalMai'
  | 'petalDao'
  | 'goldStar'
  | 'warmStar';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  tumble: number;
  vTumble: number;
  alpha: number;
  phase: number;
  kind: SpriteKind;
  isBurst?: boolean;
}

const PURE_TET_WISHES = [
  'Chúc Mừng Năm Mới · An Khang Thịnh Vượng!',
  'Xuân Đinh Mùi · Vạn Sự Như Ý, Lộc Đầy Nhà!',
  'Cung Chúc Tân Xuân · Sức Khỏe & Bình An!',
  'Tấn Tài Tấn Lộc · Phú Quý Cát Tường!',
  'Đắc Lộc Toàn Gia · Xuân Vui Phơi Phới!',
  'Khai Xuân Đại Cát · Phúc Thọ Viên Mãn!',
];

function buildStarSprite(coreColor: string, glowColor: string): HTMLCanvasElement {
  const size = 48;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const c = off.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  const grad = c.createRadialGradient(cx, cy, 1, cx, cy, 20);
  grad.addColorStop(0, glowColor);
  grad.addColorStop(0.45, 'rgba(245, 197, 66, 0.25)');
  grad.addColorStop(1, 'rgba(245, 197, 66, 0)');
  c.fillStyle = grad;
  c.beginPath();
  c.arc(cx, cy, 20, 0, Math.PI * 2);
  c.fill();

  c.translate(cx, cy);
  c.fillStyle = coreColor;
  c.beginPath();
  const r = 12;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const na = a + Math.PI / 4;
    c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    c.lineTo(Math.cos(na) * (r * 0.25), Math.sin(na) * (r * 0.25));
  }
  c.closePath();
  c.fill();
  return off;
}

function buildFivePetalFlowerSprite(
  outerColor: string,
  innerColor: string,
  centerColor: string,
  stamenColor: string
): HTMLCanvasElement {
  const size = 56;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const c = off.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  // Soft warm ambient glow
  const halo = c.createRadialGradient(cx, cy, 2, cx, cy, 25);
  halo.addColorStop(0, 'rgba(255, 232, 160, 0.32)');
  halo.addColorStop(1, 'rgba(255, 232, 160, 0)');
  c.fillStyle = halo;
  c.beginPath();
  c.arc(cx, cy, 25, 0, Math.PI * 2);
  c.fill();

  c.translate(cx, cy);
  const r = 16;

  // 5 sculpted heart/rounded petals
  for (let i = 0; i < 5; i++) {
    c.save();
    c.rotate((i * Math.PI * 2) / 5);
    const pGrad = c.createRadialGradient(0, -r * 0.3, 1, 0, -r * 0.55, r * 0.65);
    pGrad.addColorStop(0, innerColor);
    pGrad.addColorStop(1, outerColor);
    c.fillStyle = pGrad;

    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-r * 0.44, -r * 0.28, -r * 0.48, -r * 0.92, -r * 0.08, -r * 0.98);
    c.lineTo(0, -r * 0.88);
    c.lineTo(r * 0.08, -r * 0.98);
    c.bezierCurveTo(r * 0.48, -r * 0.92, r * 0.44, -r * 0.28, 0, 0);
    c.closePath();
    c.fill();
    c.restore();
  }

  // Stamens & Core
  c.strokeStyle = stamenColor;
  c.lineWidth = 1.1;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(a) * (r * 0.34), Math.sin(a) * (r * 0.34));
    c.stroke();
    c.fillStyle = stamenColor;
    c.beginPath();
    c.arc(Math.cos(a) * (r * 0.36), Math.sin(a) * (r * 0.36), 1.1, 0, Math.PI * 2);
    c.fill();
  }

  c.fillStyle = centerColor;
  c.beginPath();
  c.arc(0, 0, r * 0.2, 0, Math.PI * 2);
  c.fill();
  return off;
}

function buildChrysanthemumSprite(): HTMLCanvasElement {
  const size = 56;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const c = off.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  const halo = c.createRadialGradient(cx, cy, 2, cx, cy, 24);
  halo.addColorStop(0, 'rgba(251, 191, 36, 0.32)');
  halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
  c.fillStyle = halo;
  c.beginPath();
  c.arc(cx, cy, 24, 0, Math.PI * 2);
  c.fill();

  c.translate(cx, cy);
  // Outer ring of 12 slender golden petals (Hoa Cúc Đại Đóa / Đồng Tiền)
  for (let i = 0; i < 12; i++) {
    c.save();
    c.rotate((i * Math.PI * 2) / 12);
    c.fillStyle = i % 2 === 0 ? '#F59E0B' : '#FACC15';
    c.beginPath();
    c.ellipse(0, -10.5, 2.9, 6.8, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  // Inner ring of 10 bright yellow petals
  for (let i = 0; i < 10; i++) {
    c.save();
    c.rotate((i * Math.PI * 2) / 10 + 0.16);
    c.fillStyle = '#FEF08A';
    c.beginPath();
    c.ellipse(0, -6.8, 2.2, 4.8, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  c.fillStyle = '#B45309';
  c.beginPath();
  c.arc(0, 0, 3.6, 0, Math.PI * 2);
  c.fill();
  return off;
}

function buildSinglePetalSprite(tipColor: string, baseColor: string): HTMLCanvasElement {
  const size = 44;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const c = off.getContext('2d')!;
  c.translate(size / 2, size / 2);

  const grad = c.createLinearGradient(0, -13, 0, 12);
  grad.addColorStop(0, tipColor);
  grad.addColorStop(1, baseColor);
  c.fillStyle = grad;

  c.beginPath();
  c.moveTo(0, 11);
  c.bezierCurveTo(-10, 4, -11, -10, -2, -13);
  c.lineTo(0, -10.5);
  c.lineTo(2, -13);
  c.bezierCurveTo(11, -10, 10, 4, 0, 11);
  c.closePath();
  c.fill();
  return off;
}

const FLOWER_KINDS: SpriteKind[] = ['mai', 'dao', 'cuc', 'mo', 'petalMai', 'petalDao'];

/**
 * Rich, diverse 60 FPS Vietnamese Tết Blossom Shower Engine:
 * Hoa Mai vàng, Hoa Đào hồng, Hoa Cúc đồng tiền, Hoa Mơ trắng hồng,
 * 3D-tumbling single petals, and localized click-burst celebrations.
 */
export const TetCanvasOverlay: React.FC<TetCanvasOverlayProps> = ({ burstKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const sprites: Record<SpriteKind, HTMLCanvasElement> = {
      mai: buildFivePetalFlowerSprite('#EAB308', '#FEF08A', '#B91C1C', '#FDE047'),
      dao: buildFivePetalFlowerSprite('#EC4899', '#FBCFE8', '#9F1239', '#FDE68A'),
      cuc: buildChrysanthemumSprite(),
      mo: buildFivePetalFlowerSprite('#F9A8D4', '#FFFDF9', '#BE123C', '#FBBF24'),
      petalMai: buildSinglePetalSprite('#FEF08A', '#EAB308'),
      petalDao: buildSinglePetalSprite('#FCE7F3', '#F472B6'),
      goldStar: buildStarSprite('#FFE999', 'rgba(255, 215, 70, 0.62)'),
      warmStar: buildStarSprite('#FFFFFF', 'rgba(255, 232, 150, 0.5)'),
    };

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const pickFlowerKind = (): SpriteKind => {
      const r = Math.random();
      if (r < 0.24) return 'mai';
      if (r < 0.46) return 'dao';
      if (r < 0.6) return 'cuc';
      if (r < 0.72) return 'mo';
      if (r < 0.86) return 'petalMai';
      return 'petalDao';
    };

    const createAmbient = (randomY = true): Particle => {
      const rand = Math.random();
      // ~76% diverse falling flowers & fluttering petals, ~24% golden sparkles
      if (rand < 0.24) {
        return {
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -18,
          vx: (Math.random() - 0.5) * 0.22,
          vy: 0.22 + Math.random() * 0.36,
          size: 8 + Math.random() * 8,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.02,
          tumble: 0,
          vTumble: 0,
          alpha: 0.38 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          kind: Math.random() > 0.35 ? 'goldStar' : 'warmStar',
        };
      }

      const kind = pickFlowerKind();
      const isSinglePetal = kind === 'petalMai' || kind === 'petalDao';
      const depth = 0.65 + Math.random() * 0.65; // parallax layer
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -28 - Math.random() * 40,
        vx: (-0.35 + Math.random() * 0.7) * depth,
        vy: (0.48 + Math.random() * 0.68) * depth,
        size: (isSinglePetal ? 13 + Math.random() * 8 : 16 + Math.random() * 11) * (0.8 + depth * 0.28),
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * (isSinglePetal ? 0.045 : 0.028),
        tumble: Math.random() * Math.PI * 2,
        vTumble: isSinglePetal ? 0.035 + Math.random() * 0.04 : 0.014 + Math.random() * 0.018,
        alpha: 0.65 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
        kind,
      };
    };

    if (particlesRef.current.length === 0) {
      const count = Math.min(86, Math.max(46, Math.floor(width / 17)));
      for (let i = 0; i < count; i++) {
        particlesRef.current.push(createAmbient(true));
      }
    }

    const handleCustomBurst = (ev: Event) => {
      const custom = ev as CustomEvent<FlowerBurstDetail>;
      const { x, y, intensity = 'soft' } = custom.detail;
      const total = intensity === 'grand' ? 38 : 22;
      for (let i = 0; i < total; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (intensity === 'grand' ? 2.4 : 1.6) + Math.random() * (intensity === 'grand' ? 6.8 : 4.2);
        const kind: SpriteKind =
          i % 5 === 0 ? 'goldStar' : FLOWER_KINDS[i % FLOWER_KINDS.length];
        particlesRef.current.push({
          x: x + (Math.random() - 0.5) * 24,
          y: y + (Math.random() - 0.5) * 24,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: kind === 'goldStar' ? 11 + Math.random() * 7 : 15 + Math.random() * 11,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.14,
          tumble: Math.random() * Math.PI * 2,
          vTumble: 0.05 + Math.random() * 0.05,
          alpha: 1,
          phase: Math.random() * Math.PI * 2,
          kind,
          isBurst: true,
        });
      }
    };

    window.addEventListener('tet:flower-burst', handleCustomBurst);

    let tick = 0;
    const render = () => {
      tick += 0.028;
      ctx.clearRect(0, 0, width, height);

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        const isStar = p.kind === 'goldStar' || p.kind === 'warmStar';
        const wind = isStar ? 0.12 : 0.52;

        p.x += p.vx + Math.sin(tick + p.phase) * wind;
        p.y += p.vy;
        p.rot += p.vRot;
        p.tumble += p.vTumble;

        if (p.isBurst) {
          p.vy += 0.062;
          p.vx *= 0.985;
          p.alpha -= 0.011;
          if (p.alpha <= 0.02 || p.y > height + 36) {
            list.splice(i, 1);
            continue;
          }
        } else if (p.y > height + 32 || p.x < -40 || p.x > width + 40) {
          list[i] = createAmbient(false);
          continue;
        }

        const sprite = sprites[p.kind];
        const twinkle = isStar ? 0.35 + 0.65 * Math.abs(Math.sin(tick * 1.8 + p.phase)) : 1;
        const drawSize = isStar ? p.size * (0.82 + twinkle * 0.36) : p.size;
        const flipScaleY = isStar
          ? 1
          : p.kind === 'petalMai' || p.kind === 'petalDao'
            ? 0.32 + 0.68 * Math.abs(Math.cos(p.tumble))
            : 0.72 + 0.28 * Math.abs(Math.cos(p.tumble));

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, flipScaleY);
        ctx.globalAlpha = Math.max(0, p.alpha * twinkle);
        ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('tet:flower-burst', handleCustomBurst);
    };
  }, []);

  // Grand multi-flower gust when gates open
  useEffect(() => {
    if (burstKey === 0) return;
    emitFlowerBurst(window.innerWidth / 2, window.innerHeight * 0.48, 'grand');
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      aria-hidden="true"
    />
  );
};

interface TetCoupletProps {
  lines: string[];
  side: 'left' | 'right';
}

/**
 * Interactive swaying crimson & gold Vietnamese Tết calligraphy scroll (Câu đối Đinh Mùi 2027).
 * Supports hover 3D lift + click bounce, blossom shower, and pure Tết blessing toast!
 */
export const TetCouplet: React.FC<TetCoupletProps> = ({ lines, side }) => {
  const [wishIndex, setWishIndex] = useState<number | null>(null);
  const [clickPulse, setClickPulse] = useState(0);
  const timerRef = useRef<number | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCoupletClick = () => {
    playLuckyBounceSfx();
    emitElementFlowerBurst(btnRef.current, 'soft');
    setClickPulse((k) => k + 1);
    setWishIndex((prev) => {
      const base = side === 'left' ? 0 : 3;
      if (prev === null) return base;
      return (prev + 1) % PURE_TET_WISHES.length;
    });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setWishIndex(null);
    }, 3400);
  };

  return (
    <div className="relative flex flex-col items-center">
      <motion.button
        ref={btnRef}
        type="button"
        onClick={handleCoupletClick}
        whileHover={{ scale: 1.045, y: -3 }}
        whileTap={{ scale: 0.96 }}
        key={clickPulse}
        animate={
          clickPulse > 0
            ? { rotate: [0, side === 'left' ? -5 : 5, side === 'left' ? 4 : -4, -2, 0] }
            : undefined
        }
        transition={{ duration: 0.55, ease: 'easeOut' }}
        title="Bấm vào câu đối để nhận lời chúc Tết!"
        className={`group flex flex-col items-center select-none cursor-pointer focus:outline-none ${
          side === 'left' ? 'animate-tet-sway' : 'animate-tet-sway-delayed'
        }`}
      >
        {/* Hanging golden cord */}
        <div className="h-3 w-[2px] bg-gradient-to-b from-amber-300/60 to-amber-400" />
        <div className="h-2 w-2 rounded-full bg-gradient-to-br from-amber-200 to-amber-500" />

        {/* Top Wooden Gold Roller */}
        <div className="relative z-10 flex items-center">
          <div className="h-2.5 w-2.5 rounded-l-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-700" />
          <div className="h-3 w-32 rounded-sm bg-gradient-to-b from-[#6B1D14] via-[#45110B] to-[#2B0906] border-y border-amber-400/80 shadow-md transition-colors group-hover:border-amber-200" />
          <div className="h-2.5 w-2.5 rounded-r-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-700" />
        </div>

        {/* Crimson Brocade Banner */}
        <div className="shimmer-sweep relative -my-0.5 flex w-[116px] flex-col items-center justify-center overflow-hidden border-x-2 border-amber-400/85 bg-gradient-to-b from-[#A81623] via-[#8B0F19] to-[#650910] px-2.5 py-3.5 shadow-[0_12px_28px_rgba(0,0,0,0.6),0_0_20px_rgba(220,38,38,0.28)] transition-all group-hover:border-amber-200 group-hover:shadow-[0_14px_32px_rgba(0,0,0,0.7),0_0_28px_rgba(245,197,66,0.48)]">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'radial-gradient(circle at 50% 25%, #FFE484 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />
          <div className="pointer-events-none absolute inset-1.5 border border-amber-300/45 transition-colors group-hover:border-amber-200/75" />
          <div className="pointer-events-none absolute top-2 left-2 h-2 w-2 border-t-2 border-l-2 border-amber-300/85" />
          <div className="pointer-events-none absolute top-2 right-2 h-2 w-2 border-t-2 border-r-2 border-amber-300/85" />
          <div className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 border-b-2 border-l-2 border-amber-300/85" />
          <div className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 border-b-2 border-r-2 border-amber-300/85" />

          {/* Diamond Tết 2027 crest */}
          <div className="mb-2 flex h-5 w-5 rotate-45 items-center justify-center border border-amber-300/80 bg-amber-500/20 transition-transform duration-300 group-hover:scale-110">
            <span className="-rotate-45 font-heritage text-[9px] font-bold text-amber-100">27</span>
          </div>

          {/* Flowing Vietnamese Calligraphy */}
          <div className="flex flex-col items-center gap-1.5 text-center">
            {lines.map((line, idx) => (
              <p
                key={idx}
                className="font-couplet text-[16px] italic font-bold leading-[1.22] tracking-wide text-amber-100 drop-shadow-[0_2px_3px_rgba(0,0,0,0.65)] group-hover:text-amber-50"
              >
                {line.split(' ').map((word, wIdx) => (
                  <span key={wIdx} className="block">
                    {word}
                  </span>
                ))}
              </p>
            ))}
          </div>

          <div className="mt-2 h-[1.5px] w-10 rounded-full bg-gradient-to-r from-transparent via-amber-300/80 to-transparent" />
        </div>

        {/* Bottom Wooden Gold Roller */}
        <div className="relative z-10 flex items-center">
          <div className="h-2.5 w-2.5 rounded-l-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-700" />
          <div className="h-3 w-32 rounded-sm bg-gradient-to-b from-[#6B1D14] via-[#45110B] to-[#2B0906] border-y border-amber-400/80 shadow-md transition-colors group-hover:border-amber-200" />
          <div className="h-2.5 w-2.5 rounded-r-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-700" />
        </div>

        {/* Red Silk Tassel */}
        <div className="flex flex-col items-center">
          <div className="h-2 w-2 rounded-full border border-amber-300 bg-red-600" />
          <div className="h-6 w-1.5 rounded-b-full bg-gradient-to-b from-red-500 via-red-600 to-amber-400/80 opacity-90 transition-transform duration-300 group-hover:scale-y-110" />
        </div>
      </motion.button>

      {/* Pure Tết Blessing Floating Popover */}
      <AnimatePresence>
        {wishIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.92 }}
            transition={{ duration: 0.24 }}
            className={`pointer-events-none absolute top-1/2 z-40 w-48 -translate-y-1/2 rounded-xl border border-amber-300/85 bg-gradient-to-br from-[#6F0D15]/95 via-[#4A070D]/95 to-[#2D0307]/95 px-3 py-2 text-center shadow-[0_12px_28px_rgba(0,0,0,0.75),0_0_20px_rgba(245,197,66,0.35)] ${
              side === 'left' ? 'left-[104%]' : 'right-[104%]'
            }`}
          >
            <p className="font-couplet text-sm italic font-bold leading-snug text-amber-100">
              “{PURE_TET_WISHES[wishIndex]}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface TetLanternProps {
  className?: string;
  delay?: number;
  interactive?: boolean;
}

/**
 * Glowing traditional Vietnamese Tết lantern SVG with interactive hover & click swing + blossom spark.
 */
export const TetLantern: React.FC<TetLanternProps> = ({
  className = 'w-12 h-18',
  delay = 0,
  interactive = false,
}) => {
  const [swingPulse, setSwingPulse] = useState(0);
  const lanternRef = useRef<HTMLDivElement | null>(null);

  const handleClick = () => {
    if (!interactive) return;
    playLuckyBounceSfx();
    emitElementFlowerBurst(lanternRef.current, 'soft');
    setSwingPulse((k) => k + 1);
  };

  return (
    <motion.div
      ref={lanternRef}
      onClick={interactive ? handleClick : undefined}
      whileHover={interactive ? { scale: 1.12, rotate: delay > 0 ? -7 : 7 } : undefined}
      whileTap={interactive ? { scale: 0.94 } : undefined}
      key={swingPulse}
      animate={
        swingPulse > 0
          ? { rotate: [0, -14, 12, -7, 4, 0] }
          : undefined
      }
      transition={{ duration: 0.75, ease: 'easeOut' }}
      title={interactive ? 'Bấm lồng đèn rước lộc đầu xuân!' : undefined}
      className={`select-none ${interactive ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'} ${
        delay > 0 ? 'animate-tet-sway-delayed' : 'animate-tet-sway'
      } ${className}`}
      style={{ transformOrigin: 'top center' }}
    >
      <svg viewBox="0 0 80 120" className="w-full h-full" fill="none">
        <defs>
          <radialGradient id="lanternBodyGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFE484" />
            <stop offset="45%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#88131B" />
          </radialGradient>
          <radialGradient id="lanternAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(245, 197, 66, 0.42)" />
            <stop offset="100%" stopColor="rgba(239, 68, 68, 0)" />
          </radialGradient>
        </defs>
        <circle cx="40" cy="54" r="38" fill="url(#lanternAura)" />
        <line x1="40" y1="0" x2="40" y2="18" stroke="#F5C542" strokeWidth="2" />
        <rect x="27" y="16" width="26" height="7" rx="2" fill="#D97706" stroke="#FFE484" strokeWidth="1.2" />
        <ellipse cx="40" cy="52" rx="26" ry="28" fill="url(#lanternBodyGlow)" stroke="#F5C542" strokeWidth="1.6" />
        <ellipse cx="40" cy="52" rx="16.5" ry="27.5" stroke="#FFE484" strokeWidth="1.1" strokeOpacity="0.65" />
        <ellipse cx="40" cy="52" rx="7.5" ry="27.8" stroke="#FFE484" strokeWidth="1" strokeOpacity="0.55" />
        <rect x="31" y="43" width="18" height="18" rx="2" transform="rotate(45 40 52)" fill="#7F1D1D" stroke="#FFE484" strokeWidth="1.2" />
        <text x="40" y="55.5" textAnchor="middle" fill="#FFE484" fontFamily="Playfair Display, serif" fontWeight="700" fontSize="10.5">
          Xuân
        </text>
        <rect x="29" y="79" width="22" height="6" rx="2" fill="#D97706" stroke="#FFE484" strokeWidth="1.2" />
        <circle cx="40" cy="89" r="3" fill="#F5C542" />
        <path d="M38 92 L35 113 M40 92 L40 116 M42 92 L45 113" stroke="#EF4444" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
};
