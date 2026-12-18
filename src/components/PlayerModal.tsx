import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeftRight, Sparkles, Shield } from "lucide-react";
import { Player, POSITION_META } from "../data/lineups";
import { JerseySvg } from "./JerseySvg";
import { emitElementFlowerBurst, playLuckyBounceSfx } from "../utils/doorSound";

interface PlayerModalProps {
  player: Player | null;
  isOnPitch: boolean;
  onClose: () => void;
  onStartSwap: (player: Player) => void;
}

export const PlayerModal: React.FC<PlayerModalProps> = ({
  player,
  isOnPitch,
  onClose,
  onStartSwap,
}) => {
  const [portraitPulse, setPortraitPulse] = useState(0);
  const portraitRef = useRef<HTMLButtonElement | null>(null);

  const handlePortraitClick = () => {
    playLuckyBounceSfx();
    emitElementFlowerBurst(portraitRef.current, "soft");
    setPortraitPulse((c) => c + 1);
  };

  return (
    <AnimatePresence>
      {player && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-2xl border-2 border-amber-400/80 bg-gradient-to-b from-[#12295B] via-[#0B1938] to-[#070E20] shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(245,197,66,0.28),0_0_55px_rgba(220,38,38,0.25)]"
          >
            {/* Top Festive Crimson & Gold Bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#DC2626] via-[#FFE484] to-[#DC2626]" />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng"
              className="absolute top-3.5 right-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/40 bg-[#071128]/80 text-amber-200 transition hover:border-amber-300 hover:bg-red-900/70 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Interactive Hero Portrait / Jersey (Hover 3D tilt + Click blossom sparkle!) */}
            <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(90,165,216,0.28)_0%,rgba(11,25,56,0.9)_65%,#060E21_100%)] px-6 pt-5 pb-3">
              <span className="pointer-events-none absolute right-4 bottom-0 font-numeral text-[110px] font-bold leading-none text-white/[0.06] select-none">
                {player.number}
              </span>

              <motion.button
                ref={portraitRef}
                type="button"
                onClick={handlePortraitClick}
                whileHover={{ scale: 1.06, rotateY: 8, rotateX: -4 }}
                whileTap={{ scale: 0.94 }}
                key={portraitPulse}
                animate={
                  portraitPulse > 0
                    ? { scale: [1, 1.12, 0.97, 1.03, 1], rotate: [0, -3, 3, 0] }
                    : undefined
                }
                transition={{ duration: 0.45 }}
                title="Bấm vào hình để tung hoa chúc mừng!"
                className="shimmer-sweep group relative z-10 cursor-pointer focus:outline-none"
                style={{ perspective: 800 }}
              >
                {player.photo ? (
                  <div className="relative h-44 w-44 overflow-hidden rounded-2xl border-2 border-amber-300/80 shadow-[0_10px_28px_rgba(0,0,0,0.7),0_0_24px_rgba(245,197,66,0.3)] transition-all group-hover:border-amber-200 group-hover:shadow-[0_14px_32px_rgba(0,0,0,0.8),0_0_32px_rgba(245,197,66,0.55)]">
                    <img
                      src={player.photo}
                      alt={player.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      style={{
                        objectPosition: player.objectPosition || "50% 35%",
                      }}
                    />
                  </div>
                ) : (
                  <div className="relative h-44 w-44 rounded-2xl p-1">
                    <JerseySvg
                      number={player.number}
                      isGk={player.position === "GK"}
                      className="h-full w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]"
                    />
                  </div>
                )}
              </motion.button>
            </div>

            {/* Player Details */}
            <div className="px-6 pb-6 pt-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-numeral text-3xl font-bold leading-none text-amber-300">
                    #{player.number}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-bold ${
                      POSITION_META[player.position].badgeBg
                    }`}
                  >
                    {player.position} · {POSITION_META[player.position].label}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    isOnPitch
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40"
                      : "bg-amber-500/20 text-amber-200 border border-amber-400/40"
                  }`}
                >
                  <Shield className="h-3 w-3" />
                  {isOnPitch ? "Đá chính" : "Dự bị"}
                </span>
              </div>

              <h2 className="mt-2 font-heritage text-2xl font-bold tracking-wide text-white">
                {player.name}
              </h2>
              <p className="text-xs font-medium text-sky-300/80 uppercase tracking-widest">
                CLB Trẻ Văn Quán · Đinh Mùi 2027
              </p>

              {/* Biệt tài callout */}
              <div className="mt-4 rounded-xl border border-amber-400/40 bg-gradient-to-r from-[#7F1D1D]/35 via-[#13264F]/60 to-[#7F1D1D]/35 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  {/* <Sparkles className="h-3.5 w-3.5" /> */}
                  <span>Special Trait</span>
                </div>
                <p className="mt-1 text-base font-bold text-amber-50">
                  “{player.trait}”
                </p>
              </div>

              {/* Actions */}
              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onStartSwap(player)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-amber-300/80 bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#991B1B] px-4 py-2.5 text-sm font-bold text-amber-100 shadow-[0_6px_18px_rgba(220,38,38,0.4)] transition hover:brightness-110 cursor-pointer"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                  <span>Đổi vị trí cầu thủ</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
