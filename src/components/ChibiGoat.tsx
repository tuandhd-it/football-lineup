import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  emitElementFlowerBurst,
  playDrumHitSfx,
  playLuckyBounceSfx,
  playTrophyChimeSfx,
} from '../utils/doorSound';

export type GoatVariant = 'push-left' | 'push-right' | 'cheer' | 'juggle';

interface ChibiGoatProps {
  variant?: GoatVariant;
  isPushing?: boolean;
  interactive?: boolean;
  className?: string;
}

const GOAT_TET_WISHES = [
  'Chúc Mừng Năm Mới · Vạn Sự Cát Tường!',
  'Lì Xì Đỏ Thắm · Tài Lộc Đầy Tay!',
  'Xuân Đinh Mùi · Gia Đình Hạnh Phúc, Bình An!',
  'Phúc Lộc Thọ Toàn · Tân Xuân Như Ý!',
  'Khai Xuân Đón Lộc · Phú Quý Vinh Hoa!',
  'An Khang Thịnh Vượng · Xuân Mới Rạng Ngời!',
];

/**
 * High-detail 3D-rendered Đinh Mùi 2027 Chibi Goat mascot component
 * with transparent alpha matting, hover & click bounce, flower burst, and pure Tết blessing bubble.
 */
export const ChibiGoat: React.FC<ChibiGoatProps> = ({
  variant = 'cheer',
  isPushing = false,
  interactive = true,
  className = 'w-32 h-32',
}) => {
  const isJuggler = variant === 'juggle' || variant === 'push-right';
  const imgSrc = isJuggler ? '/assets/goat-juggle.png' : '/assets/goat-cheer.png';
  const shouldFlip = variant === 'push-right';

  const [hopPulse, setHopPulse] = useState(0);
  const [wishIdx, setWishIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleGoatClick = () => {
    if (!interactive || isPushing) return;
    playLuckyBounceSfx();
    emitElementFlowerBurst(boxRef.current, 'soft');
    setHopPulse((k) => k + 1);
    setWishIdx((prev) => {
      const start = isJuggler ? 3 : 0;
      return prev === null ? start : (prev + 1) % GOAT_TET_WISHES.length;
    });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setWishIdx(null);
    }, 3200);
  };

  const gatePushAnim = isPushing
    ? {
        x: variant === 'push-left' ? [0, -8, 32, 60] : [0, 8, -32, -60],
        scale: [1, 1.04, 0.92, 0.78],
        rotate: variant === 'push-left' ? [0, -5, 8, 12] : [0, 5, -8, -12],
        opacity: [1, 1, 0.85, 0],
      }
    : {
        y: [0, -6, 0],
        rotate: variant === 'push-left' ? [-1.5, 2, -1.5] : [1.5, -2, 1.5],
      };

  const gatePushTransition = isPushing
    ? { duration: 1.85, ease: [0.34, 0.03, 0.2, 1] as const }
    : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <div ref={boxRef} className="relative flex flex-col items-center">
      {/* Pure Tết Blessing Bubble on Click */}
      <AnimatePresence>
        {wishIdx !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute -top-14 z-40 w-48 rounded-xl border border-amber-300/85 bg-gradient-to-br from-[#6F0D15]/95 via-[#4A070D]/95 to-[#2D0307]/95 px-3 py-1.5 text-center shadow-[0_10px_24px_rgba(0,0,0,0.75),0_0_18px_rgba(245,197,66,0.38)]"
          >
            <p className="font-couplet text-[13px] italic font-bold leading-snug text-amber-100">
              “{GOAT_TET_WISHES[wishIdx]}”
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        onClick={interactive && !isPushing ? handleGoatClick : undefined}
        whileHover={interactive && !isPushing ? { scale: 1.1, y: -5, rotate: isJuggler ? -3 : 3 } : undefined}
        whileTap={interactive && !isPushing ? { scale: 0.94 } : undefined}
        animate={gatePushAnim}
        transition={gatePushTransition}
        title={interactive && !isPushing ? 'Bấm vào chú dê nhận lời chúc Tết!' : undefined}
        className={`group relative flex items-center justify-center select-none ${
          interactive && !isPushing ? 'cursor-pointer pointer-events-auto' : ''
        } ${className}`}
        style={{ willChange: 'transform, opacity' }}
      >
        {/* Extra spring hop wrapper on click */}
        <motion.div
          key={hopPulse}
          animate={
            hopPulse > 0
              ? { y: [0, -18, 2, -7, 0], scale: [1, 1.12, 0.96, 1.04, 1] }
              : undefined
          }
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="relative flex h-full w-full items-center justify-center"
        >
          {/* Warm Golden Aura Halo Behind 3D Mascot */}
          <div
            className="pointer-events-none absolute inset-2 rounded-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                'radial-gradient(circle, rgba(255,224,130,0.42) 0%, rgba(220,38,38,0.2) 52%, transparent 74%)',
            }}
          />

          {/* Glowing 3D Ground Pedestal Ring */}
          <div
            className="pointer-events-none absolute bottom-1 left-1/2 h-4 w-3/4 -translate-x-1/2 rounded-full border border-amber-300/50 transition-all duration-300 group-hover:border-amber-200 group-hover:w-4/5"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(245,197,66,0.48) 0%, rgba(185,28,28,0.22) 60%, transparent 100%)',
            }}
          />

          <img
            src={imgSrc}
            alt="Linh vật Dê Chibi Đinh Mùi 2027"
            draggable={false}
            className="relative z-10 h-full w-full object-contain"
            style={{ transform: shouldFlip ? 'scaleX(-1)' : undefined }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

interface Tet3DPropProps {
  kind: 'trophy' | 'drum';
  label: string;
  sublabel: string;
}

/**
 * Interactive 3D Broadcast Prop Card for left & right stage columns.
 * Hover gives 3D tilt + golden backlight; Click plays Drumbeat / Trophy Chime,
 * emits shockwave rings & blossom shower, and shows a pure Tết celebratory toast!
 */
export const Tet3DProp: React.FC<Tet3DPropProps> = ({ kind, label, sublabel }) => {
  const src = kind === 'trophy' ? '/assets/prop-trophy.png' : '/assets/prop-drum.png';
  const [pulseCount, setPulseCount] = useState(0);
  const [showBanner, setShowBanner] = useState(false);
  const timerRef = useRef<number | null>(null);
  const propRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handlePropClick = () => {
    if (kind === 'drum') {
      playDrumHitSfx();
    } else {
      playTrophyChimeSfx();
    }
    emitElementFlowerBurst(propRef.current, 'grand');
    setPulseCount((c) => c + 1);
    setShowBanner(true);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setShowBanner(false);
    }, 2800);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Pure Tết Celebratory Toast */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-none absolute -top-11 z-40 w-44 rounded-xl border border-amber-300/90 bg-gradient-to-r from-[#6F0D15]/95 via-[#8B111B]/95 to-[#6F0D15]/95 px-2.5 py-1 text-center shadow-[0_10px_24px_rgba(0,0,0,0.75),0_0_20px_rgba(245,197,66,0.45)]"
          >
            <p className="font-couplet text-[13px] italic font-bold text-amber-100">
              {kind === 'drum'
                ? '“Trống Xuân Vang · Lộc Đầy Nhà!”'
                : '“Kim Bảo Khai Xuân · Đại Cát!”'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={propRef}
        type="button"
        onClick={handlePropClick}
        whileHover={{ scale: 1.09, rotateY: kind === 'trophy' ? -10 : 10, y: -3 }}
        whileTap={{ scale: 0.93 }}
        transition={{ type: 'spring', stiffness: 280, damping: 18 }}
        title={kind === 'drum' ? 'Bấm đánh trống khai xuân!' : 'Bấm rước lộc kim bảo đầu xuân!'}
        className="group relative flex flex-col items-center select-none cursor-pointer focus:outline-none"
        style={{ perspective: 800 }}
      >
        <motion.div
          key={pulseCount}
          animate={
            pulseCount > 0
              ? kind === 'drum'
                ? { scale: [1, 1.16, 0.93, 1.06, 1], rotate: [0, -3, 3, -1, 0] }
                : { y: [0, -14, 0], scale: [1, 1.14, 1], rotate: [0, 4, -4, 0] }
              : undefined
          }
          transition={{ duration: 0.52, ease: 'easeOut' }}
          className={`relative flex h-24 w-24 min-[1400px]:h-32 min-[1400px]:w-32 2xl:h-36 2xl:w-36 items-center justify-center ${
            kind === 'trophy' ? 'animate-float-3d' : 'animate-float-3d-delayed'
          }`}
        >
          {/* Expanding golden shockwave ring on click */}
          {pulseCount > 0 && (
            <motion.span
              key={`ring-${pulseCount}`}
              initial={{ opacity: 0.9, scale: 0.45 }}
              animate={{ opacity: 0, scale: 1.85 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-3 rounded-full border-2 border-amber-300"
            />
          )}

          {/* Ambient Gold-Crimson Backlight */}
          <div
            className="pointer-events-none absolute inset-1 rounded-full opacity-85 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110"
            style={{
              background:
                'radial-gradient(circle, rgba(255,228,132,0.44) 0%, rgba(185,28,28,0.25) 52%, transparent 74%)',
            }}
          />
          {/* 3D Pedestal Ring */}
          <div
            className="pointer-events-none absolute bottom-0.5 left-1/2 h-3.5 w-24 -translate-x-1/2 rounded-full border border-amber-300/50 transition-all duration-300 group-hover:border-amber-200 group-hover:w-28"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(245,197,66,0.52) 0%, rgba(127,29,29,0.24) 70%, transparent 100%)',
            }}
          />
          <img
            src={src}
            alt={label}
            draggable={false}
            className="relative z-10 h-full w-full object-contain"
          />
        </motion.div>

        <div className="mt-1 flex flex-col items-center text-center">
          <span className="rounded-full border border-amber-400/55 bg-gradient-to-r from-[#3B080E]/90 via-[#590D16]/90 to-[#3B080E]/90 px-3 py-0.5 font-couplet text-[13px] font-bold tracking-wide text-amber-200 shadow-sm transition-colors group-hover:border-amber-200 group-hover:text-amber-100">
            {label}
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-amber-100/60 group-hover:text-amber-100/85">
            {sublabel}
          </span>
        </div>
      </motion.button>
    </div>
  );
};
