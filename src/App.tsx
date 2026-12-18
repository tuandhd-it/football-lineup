import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  VolumeX,
  RotateCcw,
  ArrowLeftRight,
  Sparkles,
  Play,
} from "lucide-react";
import {
  AssignedLineup,
  buildInitialLineup,
  FORMATIONS,
  FormationId,
  Player,
  TET_COUPLETS,
} from "./data/lineups";
import {
  emitElementFlowerBurst,
  playDoorOpenSfx,
  playTrophyChimeSfx,
  setSfxMuted,
} from "./utils/doorSound";
import { IntroGates } from "./components/IntroGates";
import { PitchBoard } from "./components/PitchBoard";
import { PlayerCard } from "./components/PlayerCard";
import { PlayerModal } from "./components/PlayerModal";
import { ChibiGoat, Tet3DProp } from "./components/ChibiGoat";
import {
  TetCanvasOverlay,
  TetCouplet,
  TetLantern,
} from "./components/TetDecorations";

const FORMATION_ORDER: FormationId[] = ["3-2-1", "3-1-2"];
const SILKY_EASE = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const [formation, setFormation] = useState<FormationId>("3-2-1");
  const [lineups, setLineups] = useState<Record<FormationId, AssignedLineup>>(
    () => ({
      "3-2-1": buildInitialLineup("3-2-1"),
      "3-1-2": buildInitialLineup("3-1-2"),
    }),
  );
  const [hasCustomSwaps, setHasCustomSwaps] = useState<
    Record<FormationId, boolean>
  >({
    "3-2-1": false,
    "3-1-2": false,
  });

  // Intro & Audio states
  const [showGates, setShowGates] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const crestRef = useRef<HTMLButtonElement | null>(null);

  // Interaction states
  const [selectedModal, setSelectedModal] = useState<{
    player: Player;
    isOnPitch: boolean;
  } | null>(null);
  const [swapSourceId, setSwapSourceId] = useState<string | null>(null);

  const currentLineup = lineups[formation];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setIsPlayingAudio(false);
    const handlePlay = () => setIsPlayingAudio(true);
    const handlePause = () => setIsPlayingAudio(false);

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const handleGateOpenStart = () => {
    playDoorOpenSfx();
    setRevealed(true);

    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.muted = false;
      audio.volume = 0.88;
      audio.play().catch(() => {});
    }

    // Stagger confetti spawn slightly after GPU 3D door rotation begins for silky first frames
    window.setTimeout(() => {
      setBurstKey((k) => k + 1);
    }, 220);
  };

  const toggleAudioButton = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlayingAudio) {
      const nextMuted = !isMuted;
      audio.muted = nextMuted;
      setIsMuted(nextMuted);
      setSfxMuted(nextMuted);
    } else {
      audio.currentTime = 0;
      audio.muted = false;
      setIsMuted(false);
      setSfxMuted(false);
      audio.play().catch(() => {});
    }
  };

  const handleFormationChange = (next: FormationId) => {
    setFormation(next);
    setSwapSourceId(null);
    setSelectedModal(null);
  };

  const executeSwap = (idA: string, idB: string) => {
    if (idA === idB) {
      setSwapSourceId(null);
      return;
    }
    setLineups((prev) => {
      const curr = prev[formation];
      const nextStarters = curr.starters.map((item) => ({ ...item }));
      const nextSubs = [...curr.subs];

      const idxStarterA = nextStarters.findIndex((s) => s.player.id === idA);
      const idxStarterB = nextStarters.findIndex((s) => s.player.id === idB);
      const idxSubA = nextSubs.findIndex((p) => p.id === idA);
      const idxSubB = nextSubs.findIndex((p) => p.id === idB);

      if (idxStarterA !== -1 && idxStarterB !== -1) {
        const tmp = nextStarters[idxStarterA].player;
        nextStarters[idxStarterA].player = nextStarters[idxStarterB].player;
        nextStarters[idxStarterB].player = tmp;
      } else if (idxStarterA !== -1 && idxSubB !== -1) {
        const tmp = nextStarters[idxStarterA].player;
        nextStarters[idxStarterA].player = nextSubs[idxSubB];
        nextSubs[idxSubB] = tmp;
      } else if (idxSubA !== -1 && idxStarterB !== -1) {
        const tmp = nextSubs[idxSubA];
        nextSubs[idxSubA] = nextStarters[idxStarterB].player;
        nextStarters[idxStarterB].player = tmp;
      } else if (idxSubA !== -1 && idxSubB !== -1) {
        const tmp = nextSubs[idxSubA];
        nextSubs[idxSubA] = nextSubs[idxSubB];
        nextSubs[idxSubB] = tmp;
      }

      return {
        ...prev,
        [formation]: { starters: nextStarters, subs: nextSubs },
      };
    });

    setHasCustomSwaps((prev) => ({ ...prev, [formation]: true }));
    setSwapSourceId(null);
  };

  const handlePlayerClick = (player: Player, isOnPitch: boolean) => {
    if (swapSourceId) {
      executeSwap(swapSourceId, player.id);
      return;
    }
    setSelectedModal({ player, isOnPitch });
  };

  const handleStartSwapFromModal = (player: Player) => {
    setSelectedModal(null);
    setSwapSourceId(player.id);
  };

  const handleResetLineup = () => {
    setLineups((prev) => ({
      ...prev,
      [formation]: buildInitialLineup(formation),
    }));
    setHasCustomSwaps((prev) => ({ ...prev, [formation]: false }));
    setSwapSourceId(null);
  };

  const swapSourcePlayer = swapSourceId
    ? [
        ...currentLineup.starters.map((s) => s.player),
        ...currentLineup.subs,
      ].find((p) => p.id === swapSourceId)
    : null;

  return (
    <div className="relative flex min-h-screen lg:h-screen w-full flex-col overflow-x-hidden lg:overflow-hidden bg-[radial-gradient(ellipse_at_top,#4B0B16_0%,#1F060C_46%,#090305_100%)] text-white">
      {/* Audio Element (Plays once to completion & auto-stops) */}
      <audio
        ref={audioRef}
        src="/assets/audio.m4a"
        preload="auto"
      />

      {/* Ambient Stadium Floodlights & Festive Golden-Crimson Glow */}
      <div className="stadium-floodlight-left pointer-events-none fixed inset-0 z-0" />
      <div className="stadium-floodlight-right pointer-events-none fixed inset-0 z-0" />
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 14% 28%, rgba(245,197,66,0.22) 0%, transparent 32%), radial-gradient(circle at 86% 28%, rgba(245,197,66,0.22) 0%, transparent 32%), radial-gradient(circle at 50% 96%, rgba(220,38,38,0.28) 0%, transparent 45%)",
        }}
      />

      {/* Locked 60fps Offscreen-Sprite Canvas Overlay */}
      <TetCanvasOverlay burstKey={burstKey} />

      {/* Intro "Song Dương Khai Môn" 3D Gates */}
      {showGates && (
        <IntroGates
          onOpenStart={handleGateOpenStart}
          onGatesCleared={() => setShowGates(false)}
        />
      )}

      {/* TOP BROADCAST HEADER BAR (Clean, symmetrical, never truncates "Trẻ Văn Quán"!) */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1440px] shrink-0 flex-wrap items-center justify-between gap-2 px-4 pt-2.5 pb-1.5 sm:px-8">
        {/* Left: Interactive Team Identity */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <motion.button
            ref={crestRef}
            type="button"
            whileHover={{ scale: 1.09, rotate: -4 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => {
              playTrophyChimeSfx();
              emitElementFlowerBurst(crestRef.current, "grand");
            }}
            title="Bấm huy hiệu TVQ tung hoa khai xuân!"
            className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/80 bg-gradient-to-br from-[#14306B] via-[#0B1938] to-[#7F1D1D] shadow-[0_0_16px_rgba(245,197,66,0.3)] transition hover:border-amber-200 cursor-pointer"
          >
            <span className="font-heritage text-sm sm:text-base font-bold tracking-tight text-amber-200">
              TVQ
            </span>
          </motion.button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heritage whitespace-nowrap text-xl sm:text-2xl xl:text-[27px] font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#FFF7DA] via-[#FFE07D] to-[#E8A938]">
                Trẻ Văn Quán
              </h1>
              <span className="hidden min-[1360px]:inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/50 bg-red-950/70 px-2.5 py-0.5 font-script text-sm font-bold text-amber-200">
                <Sparkles className="h-3 w-3 text-amber-300" />
                Xuân Đinh Mùi 2027
              </span>
            </div>
            <p className="hidden md:block whitespace-nowrap text-[11px] font-medium text-amber-100/65">
              Đội hình sân 7
            </p>
          </div>
        </div>

        {/* Center: Formation Switcher Tabs (Dead-center at 50% on md+, full-width centered row on mobile) */}
        <div className="order-3 md:order-2 flex w-full md:w-auto justify-center md:absolute md:left-1/2 md:-translate-x-1/2">
          <div
            className="relative inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-[#19060A]/90 p-1 shadow-[0_6px_20px_rgba(0,0,0,0.6)]"
            role="tablist"
            aria-label="Chọn sơ đồ đội hình"
          >
            {FORMATION_ORDER.map((id) => {
              const active = formation === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFormationChange(id)}
                  className={`relative z-10 flex items-center gap-1.5 rounded-full px-4 py-1 text-xs sm:text-sm font-extrabold tracking-wide transition-colors cursor-pointer ${
                    active
                      ? "text-[#1A0507]"
                      : "text-amber-100/80 hover:text-amber-200"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFormationPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-400 shadow-[0_0_14px_rgba(245,197,66,0.6)]"
                    />
                  )}
                  <span className="font-numeral text-sm sm:text-base">
                    {FORMATIONS[id].label}
                  </span>
                  {id === "3-2-1" && (
                    <span
                      className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                        active
                          ? "bg-[#7F1D1D] text-amber-200"
                          : "bg-amber-400/20 text-amber-300"
                      }`}
                    >
                      Chính
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Controls: Reset Swap + Audio Status/Replay */}
        <div className="order-2 sm:order-3 flex items-center justify-end gap-2">
          {hasCustomSwaps[formation] && (
            <button
              type="button"
              onClick={handleResetLineup}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/50 bg-[#0B1938]/85 px-3 py-1.5 text-xs font-bold text-sky-200 transition hover:border-sky-300 hover:bg-[#14306B] cursor-pointer"
              title="Khôi phục đội hình mặc định"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Mặc định</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleAudioButton}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/55 bg-[#2A090E]/85 px-3.5 py-1.5 text-xs font-bold text-amber-200 transition hover:border-amber-300 hover:bg-red-900/75 cursor-pointer"
            title={
              isPlayingAudio
                ? isMuted
                  ? "Bật âm thanh"
                  : "Tắt âm thanh"
                : "Phát lại nhạc xuân"
            }
          >
            {isPlayingAudio ? (
              isMuted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-amber-300" />
                  <span className="hidden sm:inline">Đã tắt</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
                  <span className="hidden sm:inline">Nhạc xuân</span>
                </>
              )
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-amber-300 fill-amber-300" />
                <span className="hidden sm:inline">Phát lại</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* ACTIVE SWAP HELPER BANNER */}
      <AnimatePresence>
        {swapSourcePlayer && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-30 mx-auto mb-1 flex items-center gap-3 rounded-full border border-amber-300/80 bg-[#142958]/95 px-4 py-1 text-xs font-semibold text-amber-100 shadow-lg"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-amber-300 animate-pulse" />
            <span>
              Chọn cầu thủ muốn đổi vị trí với{" "}
              <strong className="text-amber-300">
                #{swapSourcePlayer.number} {swapSourcePlayer.name}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => setSwapSourceId(null)}
              className="rounded-full bg-red-700/80 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-red-600 cursor-pointer"
            >
              Hủy
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN SYMMETRICAL 3-COLUMN STAGE */}
      <main className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 min-h-0 items-stretch justify-center gap-4 2xl:gap-6 px-3 pb-2.5 sm:px-6 lg:pb-3">
        {/* LEFT STAGE COLUMN: Lantern + Couplet + 3D Festival Drum & Football + 3D Cheer Goat */}
        <motion.aside
          initial={{ opacity: 0, x: -24 }}
          animate={revealed ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
          transition={{ duration: 0.85, delay: 0.45, ease: SILKY_EASE }}
          className="hidden xl:flex w-[196px] 2xl:w-[224px] shrink-0 flex-col items-center justify-around rounded-2xl border border-amber-400/20 bg-gradient-to-b from-[#2B070D]/45 via-[#180408]/35 to-[#2B070D]/45 py-2 px-2"
        >
          {/* Top Mini Lantern + Couplet Pair */}
          <div className="relative flex w-full items-start justify-center">
            <TetLantern
              interactive
              className="absolute top-0 left-1 z-20 h-14 w-10 opacity-90"
              delay={0}
            />
            <TetCouplet
              lines={TET_COUPLETS.left}
              side="left"
            />
          </div>

          {/* Middle 3D Prop: Vietnamese Festival Drum & Trẻ Văn Quán Golden-Navy Football */}
          <Tet3DProp
            kind="drum"
            label="Trống Hội Khai Trận"
            sublabel="Khí thế sân 7 rực lửa"
          />

          {/* Bottom 3D Chibi Goat Mascot with Lì Xì */}
          <div className="flex flex-col items-center">
            <ChibiGoat
              variant="cheer"
              className="h-24 w-24 min-[1400px]:h-32 min-[1400px]:w-32"
            />
            <span className="-mt-1 rounded-full border border-amber-400/50 bg-[#3B080E]/90 px-3 py-0.5 font-couplet text-[13px] font-bold text-amber-200">
              Lì Xì Khai Xuân
            </span>
          </div>
        </motion.aside>

        {/* CENTER COLUMN: Perfectly Centered 2.5D Pitch + Wide 6-Slot Substitutes Dock */}
        <section className="flex flex-1 max-w-[1000px] 2xl:max-w-[1060px] min-w-0 min-h-0 flex-col justify-between gap-2">
          <PitchBoard
            starters={currentLineup.starters}
            revealed={revealed}
            swapSourceId={swapSourceId}
            onPlayerClick={handlePlayerClick}
          />

          {/* SUBSTITUTES BENCH DOCK (6 Sub players — wide enough so zero names truncate!) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: 0.65, ease: SILKY_EASE }}
            className="mx-auto w-full shrink-0 rounded-2xl border border-amber-400/55 bg-gradient-to-r from-[#1E070C]/92 via-[#0B1938]/92 to-[#1E070C]/92 px-3 py-2 shadow-[0_10px_26px_rgba(0,0,0,0.6)]"
          >
            <div className="mb-1.5 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="font-heritage text-xs font-bold tracking-wide text-amber-200">
                  Đội Hình Dự Bị ({currentLineup.subs.length})
                </span>
              </div>
              <span className="text-[10px] text-amber-100/65"></span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
              {currentLineup.subs.map((sub) => (
                <PlayerCard
                  key={sub.id}
                  player={sub}
                  variant="sub"
                  isSwapSource={swapSourceId === sub.id}
                  isSwapMode={swapSourceId !== null}
                  onClick={() => handlePlayerClick(sub, false)}
                />
              ))}
            </div>
          </motion.div>
        </section>

        {/* RIGHT STAGE COLUMN: Lantern + Couplet + 3D Golden Hoa Mai Trophy + 3D Juggler Goat */}
        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={revealed ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
          transition={{ duration: 0.85, delay: 0.45, ease: SILKY_EASE }}
          className="hidden xl:flex w-[196px] 2xl:w-[224px] shrink-0 flex-col items-center justify-around rounded-2xl border border-amber-400/20 bg-gradient-to-b from-[#2B070D]/45 via-[#180408]/35 to-[#2B070D]/45 py-2 px-2"
        >
          {/* Top Mini Lantern + Couplet Pair */}
          <div className="relative flex w-full items-start justify-center">
            <TetLantern
              interactive
              className="absolute top-0 right-1 z-20 h-14 w-10 opacity-90"
              delay={1.1}
            />
            <TetCouplet
              lines={TET_COUPLETS.right}
              side="right"
            />
          </div>

          {/* Middle 3D Prop: Golden Tết Championship Trophy with Hoa Mai */}
          <Tet3DProp
            kind="trophy"
            label="Cúp Vàng Đinh Mùi"
            sublabel="Khai xuân đại thắng 2027"
          />

          {/* Bottom 3D Chibi Goat Mascot Juggling Football */}
          <div className="flex flex-col items-center">
            <ChibiGoat
              variant="juggle"
              className="h-24 w-24 min-[1400px]:h-32 min-[1400px]:w-32"
            />
            <span className="-mt-1 rounded-full border border-amber-400/50 bg-[#3B080E]/90 px-3 py-0.5 font-couplet text-[13px] font-bold text-amber-200">
              Đinh Mùi Chiến Thắng
            </span>
          </div>
        </motion.aside>
      </main>

      {/* Player Detail & Swap Modal */}
      <PlayerModal
        player={selectedModal?.player ?? null}
        isOnPitch={selectedModal?.isOnPitch ?? false}
        onClose={() => setSelectedModal(null)}
        onStartSwap={handleStartSwapFromModal}
      />
    </div>
  );
}
