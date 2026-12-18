import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';
import { Player, POSITION_META } from '../data/lineups';
import { JerseySvg } from './JerseySvg';

interface PlayerCardProps {
  player: Player;
  variant: 'starter' | 'sub';
  isSwapSource?: boolean;
  isSwapMode?: boolean;
  onClick: () => void;
}

/**
 * Broadcast-grade player card framed with ao_doi.jpg Navy (#0B1938) & Sky-Blue (#5AA5D8)
 * fused with Tết 2027 Gold & Crimson luminous border/glow.
 * Uses the classic inner bordered rounded frame for player photos below the #number / position header row.
 */
export const PlayerCard: React.FC<PlayerCardProps> = ({
  player,
  variant,
  isSwapSource = false,
  isSwapMode = false,
  onClick,
}) => {
  const posMeta = POSITION_META[player.position];

  if (variant === 'sub') {
    return (
      <motion.button
        type="button"
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={onClick}
        className={`group relative flex items-center gap-1.5 rounded-xl border px-1.5 py-1.5 text-left transition-all cursor-pointer overflow-hidden ${
          isSwapSource
            ? 'border-amber-300 bg-[#142C5E] ring-2 ring-amber-300 shadow-[0_0_20px_rgba(245,197,66,0.6)]'
            : isSwapMode
              ? 'border-amber-400/80 bg-[#0D1F45]/95 hover:border-amber-200'
              : 'border-amber-400/45 bg-gradient-to-br from-[#102552]/95 via-[#0B1938]/95 to-[#060E21]/95 hover:border-amber-300 hover:shadow-[0_8px_18px_rgba(0,0,0,0.55),0_0_14px_rgba(245,197,66,0.3)] shadow-[0_6px_14px_rgba(0,0,0,0.45)]'
        }`}
      >
        <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#5AA5D8] via-amber-400 to-[#DC2626]" />

        <div className="relative ml-1 h-9 w-9 min-[1400px]:h-10 min-[1400px]:w-10 shrink-0 overflow-hidden rounded-lg border border-sky-400/40 bg-[#08142E]">
          {player.photo ? (
            <img
              src={player.photo}
              alt={player.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              style={{ objectPosition: player.objectPosition || '50% 35%' }}
            />
          ) : (
            <JerseySvg
              number={player.number}
              isGk={player.position === 'GK'}
              className="h-full w-full p-0.5 transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <span className="font-numeral text-[11px] font-bold leading-none text-amber-300">
              #{player.number}
            </span>
            <span className={`rounded px-1 py-[1px] text-[8.5px] font-bold leading-none border ${posMeta.badgeBg}`}>
              {player.position}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[11px] min-[1400px]:text-[11.5px] font-bold leading-tight text-white group-hover:text-amber-200 transition-colors">
            {player.name}
          </p>
        </div>

        {isSwapMode && !isSwapSource && (
          <ArrowLeftRight className="h-3 w-3 shrink-0 text-amber-300 animate-pulse" />
        )}
      </motion.button>
    );
  }

  // Starter Card on Pitch — classic header row + inner rounded photo box, scaled comfortably larger
  return (
    <motion.button
      type="button"
      whileHover={{ y: -5, scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`group relative flex w-[92px] sm:w-[110px] lg:w-[120px] min-[1400px]:w-[134px] 2xl:w-[142px] flex-col overflow-hidden rounded-xl border transition-all cursor-pointer select-none ${
        isSwapSource
          ? 'border-amber-200 ring-2 ring-amber-300 shadow-[0_0_28px_rgba(255,228,132,0.85)]'
          : isSwapMode
            ? 'border-amber-300/90 shadow-[0_10px_24px_rgba(0,0,0,0.7)]'
            : 'border-amber-400/80 shadow-[0_12px_26px_rgba(0,0,0,0.72),0_0_18px_rgba(245,197,66,0.28)] hover:border-amber-200 hover:shadow-[0_16px_32px_rgba(0,0,0,0.8),0_0_26px_rgba(245,197,66,0.52)]'
      } bg-gradient-to-b from-[#122C63] via-[#0B1938] to-[#060E21]`}
    >
      {/* Top festive gold-crimson thin trim bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#DC2626] via-[#FFE484] to-[#DC2626]" />

      {/* Dedicated Header badges row (Number + Position) above the photo */}
      <div className="relative z-10 flex items-center justify-between px-1.5 pt-1">
        <span className="font-numeral text-xs sm:text-[13.5px] min-[1400px]:text-sm font-bold leading-none text-amber-300">
          #{player.number}
        </span>
        <span className={`rounded px-1 py-[1px] text-[8px] sm:text-[8.5px] font-extrabold leading-none border ${posMeta.badgeBg}`}>
          {player.position}
        </span>
      </div>

      {/* Classic Inner Rounded Framed Portrait or Custom Jersey */}
      <div className="relative mx-auto mt-0.5 flex h-[54px] sm:h-[60px] lg:h-[62px] min-[1400px]:h-[76px] 2xl:h-[82px] w-full items-center justify-center overflow-hidden px-1.5">
        <div
          className="pointer-events-none absolute inset-x-2 bottom-0 h-9 rounded-full opacity-40"
          style={{ background: 'radial-gradient(circle, rgba(90,165,216,0.5) 0%, transparent 70%)' }}
        />
        {player.photo ? (
          <div className="relative h-full w-full overflow-hidden rounded-lg border border-sky-300/35 bg-[#08142E]">
            <img
              src={player.photo}
              alt={player.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              style={{ objectPosition: player.objectPosition || '50% 35%' }}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3.5 bg-gradient-to-t from-[#060E21]/85 to-transparent" />
          </div>
        ) : (
          <JerseySvg
            number={player.number}
            isGk={player.position === 'GK'}
            className="relative z-10 h-full w-full transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>

      {/* Bottom Nameplate */}
      <div className="relative mt-0.5 border-t border-sky-400/30 bg-gradient-to-r from-[#071128] via-[#13264F] to-[#071128] px-1.5 py-1 text-center">
        <p className="truncate text-[10.5px] sm:text-[11.5px] min-[1400px]:text-xs font-bold tracking-tight text-white group-hover:text-amber-200 transition-colors">
          {player.name}
        </p>
      </div>

      {isSwapSource && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 bg-amber-400/95 py-0.5 text-center text-[9px] font-black uppercase tracking-wider text-[#0B1938] shadow">
          Đang chọn
        </div>
      )}
    </motion.button>
  );
};
