import React from 'react';
import { motion } from 'framer-motion';
import { PitchSlot, Player } from '../data/lineups';
import { PlayerCard } from './PlayerCard';

interface PitchBoardProps {
  starters: { slot: PitchSlot; player: Player }[];
  revealed: boolean;
  swapSourceId: string | null;
  onPlayerClick: (player: Player, isOnPitch: boolean) => void;
}

const SILKY_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Modern 2.5D Football Pitch infused with Tết 2027 Crimson & Gold glow,
 * luminous golden pitch markings, and exact center-anchored tactical nodes.
 */
export const PitchBoard: React.FC<PitchBoardProps> = ({
  starters,
  revealed,
  swapSourceId,
  onPlayerClick,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0.4, scale: 0.94 }}
      animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.94 }}
      transition={{ duration: 1.05, delay: 0.15, ease: SILKY_EASE }}
      className="relative mx-auto w-full max-w-[900px] 2xl:max-w-[950px] flex-1 min-h-[540px] sm:min-h-[580px] lg:min-h-0"
    >
      {/* Festive Outer Red-Gold Halo */}
      <div
        className="pointer-events-none absolute -inset-1.5 rounded-[26px] opacity-80"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245,197,66,0.32) 0%, rgba(220,38,38,0.22) 55%, transparent 78%)',
        }}
      />

      {/* Main Pitch Surface */}
      <div className="pitch-turf relative h-full w-full overflow-hidden rounded-[22px] border-2 border-amber-400/85 shadow-[inset_0_0_55px_rgba(0,0,0,0.55),0_18px_44px_rgba(0,0,0,0.75),0_0_28px_rgba(220,38,38,0.26)]">
        {/* Warm Festive Edge Tint */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 76% 76% at 50% 50%, transparent 48%, rgba(185,28,28,0.22) 86%, rgba(245,197,66,0.16) 100%)',
          }}
        />

        {/* Luminous Golden Tết Football Pitch Markings (SVG without heavy filter lag) */}
        <svg
          viewBox="0 0 600 440"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Soft wide under-stroke for natural golden glow at zero filter cost */}
          <g stroke="#F59E0B" strokeOpacity="0.22" strokeWidth="5.5">
            <rect x="20" y="16" width="560" height="408" rx="6" />
            <line x1="20" y1="220" x2="580" y2="220" />
            <circle cx="300" cy="220" r="56" />
            <rect x="165" y="16" width="270" height="78" />
            <rect x="165" y="346" width="270" height="78" />
          </g>

          {/* Crisp golden core lines */}
          <g stroke="#FDE68A" strokeOpacity="0.68" strokeWidth="1.9">
            <rect x="20" y="16" width="560" height="408" rx="6" />
            <line x1="20" y1="220" x2="580" y2="220" />
            <circle cx="300" cy="220" r="56" />
            <circle cx="300" cy="220" r="4" fill="#FFE484" />

            {/* Top Penalty Area & Goal Box */}
            <rect x="165" y="16" width="270" height="78" />
            <rect x="230" y="16" width="140" height="30" />
            <path d="M250 94 A56 56 0 0 0 350 94" />
            <circle cx="300" cy="68" r="2.8" fill="#FFE484" />
            <rect x="260" y="6" width="80" height="10" stroke="#F5C542" strokeOpacity="0.85" />

            {/* Bottom Penalty Area & Goal Box */}
            <rect x="165" y="346" width="270" height="78" />
            <rect x="230" y="394" width="140" height="30" />
            <path d="M250 346 A56 56 0 0 1 350 346" />
            <circle cx="300" cy="372" r="2.8" fill="#FFE484" />
            <rect x="260" y="424" width="80" height="10" stroke="#F5C542" strokeOpacity="0.85" />

            {/* Four Corner Arcs */}
            <path d="M20 32 A16 16 0 0 0 36 16" />
            <path d="M564 16 A16 16 0 0 0 580 32" />
            <path d="M20 408 A16 16 0 0 1 36 424" />
            <path d="M564 424 A16 16 0 0 1 580 408" />
          </g>

          {/* Subtle Golden Watermark in Center Circle */}
          <g opacity="0.24">
            <text
              x="300"
              y="214"
              textAnchor="middle"
              fill="#FFE484"
              fontFamily="Playfair Display, Georgia, serif"
              fontWeight="700"
              fontSize="16"
              letterSpacing="2"
            >
              Trẻ Văn Quán
            </text>
            <text
              x="300"
              y="234"
              textAnchor="middle"
              fill="#F5C542"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontStyle="italic"
              fontWeight="700"
              fontSize="13.5"
              letterSpacing="1.5"
            >
              Xuân Đinh Mùi · 2027
            </text>
          </g>
        </svg>

        {/* Four Festive Corner Apricot Blossoms */}
        {['top-2.5 left-2.5', 'top-2.5 right-2.5', 'bottom-2.5 left-2.5', 'bottom-2.5 right-2.5'].map((pos, idx) => (
          <svg
            key={idx}
            className={`pointer-events-none absolute ${pos} h-4 w-4 text-amber-300/80`}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <circle cx="12" cy="5.5" r="3.4" />
            <circle cx="18.2" cy="10" r="3.4" />
            <circle cx="15.8" cy="17.2" r="3.4" />
            <circle cx="8.2" cy="17.2" r="3.4" />
            <circle cx="5.8" cy="10" r="3.4" />
            <circle cx="12" cy="12" r="2.5" fill="#DC2626" />
          </svg>
        ))}

        {/* 7 Starter Nodes — Outer motion.div animates ONLY left/top (never transform!),
            Middle div permanently applies -translate-x-1/2 -translate-y-1/2 for 0.0px centering error,
            Inner motion.div handles smooth entrance scale/opacity! */}
        {starters.map(({ slot, player }, index) => (
          <motion.div
            key={player.id}
            initial={false}
            animate={{
              left: `${slot.x}%`,
              top: `${slot.y}%`,
            }}
            transition={{
              left: { type: 'spring', stiffness: 250, damping: 26 },
              top: { type: 'spring', stiffness: 250, damping: 26 },
            }}
            style={{
              position: 'absolute',
              zIndex: swapSourceId === player.id ? 30 : 20,
            }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div
                initial={{ opacity: 0, scale: 0.72, y: 16 }}
                animate={
                  revealed
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 0, scale: 0.72, y: 16 }
                }
                transition={{
                  duration: 0.65,
                  delay: revealed ? 0.55 + index * 0.075 : 0,
                  ease: SILKY_EASE,
                }}
              >
                <PlayerCard
                  player={player}
                  variant="starter"
                  isSwapSource={swapSourceId === player.id}
                  isSwapMode={swapSourceId !== null}
                  onClick={() => onPlayerClick(player, true)}
                />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
