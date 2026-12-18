import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { ChibiGoat } from "./ChibiGoat";
import { TetLantern } from "./TetDecorations";

interface IntroGatesProps {
  onOpenStart: () => void;
  onGatesCleared: () => void;
}

// Gentle ceremonial S-curve: soft start, fluid mid-glide, and feathery settle
const SOFT_GATE_EASE = [0.34, 0.03, 0.2, 1] as const;

/**
 * Top scalloped silk & cloud valance arch that frames the upper portal softly
 * so rotating door leaves never expose harsh top-corner spikes.
 */
const TopCloudValance: React.FC<{ isOpening: boolean }> = ({ isOpening }) => (
  <motion.div
    initial={{ opacity: 0.95, y: 0 }}
    animate={isOpening ? { y: "-110%", opacity: 0 } : { y: 0, opacity: 0.95 }}
    transition={{ duration: 1.75, delay: 0.12, ease: SOFT_GATE_EASE }}
    className="pointer-events-none absolute inset-x-0 top-0 z-30"
    style={{ willChange: "transform, opacity" }}
  >
    <svg
      viewBox="0 0 1440 86"
      preserveAspectRatio="none"
      className="h-12 sm:h-16 w-full"
      fill="none"
    >
      <defs>
        <linearGradient
          id="valanceGrad"
          x1="50%"
          y1="0%"
          x2="50%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="#3D0409"
          />
          <stop
            offset="75%"
            stopColor="#6D0B14"
          />
          <stop
            offset="100%"
            stopColor="#991B1B"
            stopOpacity="0.88"
          />
        </linearGradient>
      </defs>
      <path
        d="M0 0 H1440 V42 Q1350 78 1260 46 Q1170 78 1080 46 Q990 78 900 46 Q810 82 720 52 Q630 82 540 46 Q450 78 360 46 Q270 78 180 46 Q90 78 0 42 Z"
        fill="url(#valanceGrad)"
      />
      <path
        d="M0 42 Q90 78 180 46 Q270 78 360 46 Q450 78 540 46 Q630 82 720 52 Q810 82 900 46 Q990 78 1080 46 Q1170 78 1260 46 Q1350 78 1440 42"
        stroke="#FDE68A"
        strokeOpacity="0.65"
        strokeWidth="2.2"
      />
    </svg>
  </motion.div>
);

/**
 * Stylized multi-layered Vietnamese Auspicious Cloud bank (Mây Ngũ Sắc / Vân Mây)
 * that parts smoothly left & right as the 3D gates swing inward.
 */
const AuspiciousCloudBank: React.FC<{
  side: "left" | "right";
  isOpening: boolean;
}> = ({ side, isOpening }) => {
  const isLeft = side === "left";
  return (
    <motion.div
      initial={{ opacity: 0.94, x: "0%", scale: 1 }}
      animate={
        isOpening
          ? {
              x: isLeft ? "-62%" : "62%",
              y: "6%",
              scale: 1.24,
              opacity: [0.95, 1, 0.55, 0],
            }
          : {
              x: isLeft ? ["0%", "2%", "0%"] : ["0%", "-2%", "0%"],
              opacity: 0.94,
            }
      }
      transition={
        isOpening
          ? { duration: 2.05, ease: SOFT_GATE_EASE }
          : { duration: 5.8, repeat: Infinity, ease: "easeInOut" }
      }
      className={`pointer-events-none absolute bottom-0 z-30 w-[64%] max-w-[850px] ${
        isLeft ? "left-0" : "right-0"
      }`}
      style={{ willChange: "transform, opacity" }}
    >
      <svg
        viewBox="0 0 640 240"
        className="h-auto w-full"
        style={{ transform: isLeft ? undefined : "scaleX(-1)" }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id={`cloudBack-${side}`}
            x1="50%"
            y1="0%"
            x2="50%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#F59E0B"
              stopOpacity="0.45"
            />
            <stop
              offset="50%"
              stopColor="#B91C1C"
              stopOpacity="0.62"
            />
            <stop
              offset="100%"
              stopColor="#450A0A"
              stopOpacity="0.88"
            />
          </linearGradient>
          <linearGradient
            id={`cloudFront-${side}`}
            x1="50%"
            y1="0%"
            x2="50%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#FFFBEB"
              stopOpacity="0.94"
            />
            <stop
              offset="42%"
              stopColor="#FDE68A"
              stopOpacity="0.88"
            />
            <stop
              offset="100%"
              stopColor="#D97706"
              stopOpacity="0.8"
            />
          </linearGradient>
        </defs>

        <path
          d="M-20 240 L-20 130 C25 105 78 118 102 146 C126 98 198 86 244 128 C278 92 348 96 382 140 C425 112 488 122 516 164 C558 148 608 168 628 208 L640 240 Z"
          fill={`url(#cloudBack-${side})`}
        />

        <path
          d="M-20 240 L-20 162 C18 138 72 144 96 174 C126 128 196 122 238 162 C272 132 338 138 366 176 C405 150 466 158 492 194 C532 180 578 196 598 240 Z"
          fill={`url(#cloudFront-${side})`}
          stroke="#FEF3C7"
          strokeOpacity="0.85"
          strokeWidth="1.8"
        />

        <path
          d="M62 194 C52 174 78 158 96 172 C108 182 96 198 82 194"
          stroke="#B45309"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M188 188 C174 160 212 142 236 164 C252 178 236 202 214 196"
          stroke="#B45309"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M320 202 C308 178 340 164 360 180 C372 192 358 210 340 206"
          stroke="#B45309"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
    </motion.div>
  );
};

/**
 * Corner blooming blossom branch SVG (Hoa Mai / Hoa Đào) adorning the top arch of the gate.
 */
const CornerBlossomBough: React.FC<{ side: "left" | "right" }> = ({ side }) => (
  <svg
    viewBox="0 0 220 140"
    className={`pointer-events-none absolute top-4 z-10 w-36 sm:w-52 opacity-90 ${
      side === "left" ? "left-0" : "right-0 -scale-x-100"
    }`}
    fill="none"
  >
    <path
      d="M0 12 Q64 24 118 58 Q154 80 186 74 M82 36 Q104 68 96 98 M134 66 Q158 92 154 116"
      stroke="#3E190E"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <path
      d="M0 12 Q64 24 118 58 Q154 80 186 74"
      stroke="#854D0E"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.7"
    />
    {[
      { x: 56, y: 28, r: 10, c: "#FACC15" },
      { x: 112, y: 54, r: 12, c: "#FDE047" },
      { x: 96, y: 92, r: 9.5, c: "#FDA4AF" },
      { x: 152, y: 74, r: 11, c: "#FACC15" },
      { x: 184, y: 74, r: 8.5, c: "#FDA4AF" },
      { x: 154, y: 112, r: 9, c: "#FDE047" },
    ].map((b, idx) => (
      <g
        key={idx}
        transform={`translate(${b.x}, ${b.y})`}
      >
        {[0, 72, 144, 216, 288].map((deg) => (
          <circle
            key={deg}
            cx={Math.cos((deg * Math.PI) / 180) * (b.r * 0.55)}
            cy={Math.sin((deg * Math.PI) / 180) * (b.r * 0.55)}
            r={b.r * 0.44}
            fill={b.c}
          />
        ))}
        <circle
          cx="0"
          cy="0"
          r={b.r * 0.22}
          fill="#991B1B"
        />
      </g>
    ))}
  </svg>
);

/**
 * Softened, rounded Imperial Gate Leaf interior detailing (rounded inner moldings,
 * warm golden diffuse borders instead of sharp corners).
 */
const GateLeafOrnament: React.FC<{ side: "left" | "right" }> = ({ side }) => {
  const isLeft = side === "left";
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,224,130,0.07) 0px, rgba(255,224,130,0.07) 1px, transparent 1px, transparent 48px), radial-gradient(circle at 24px 24px, rgba(245,197,66,0.2) 1.2px, transparent 1.2px)",
          backgroundSize: "48px 48px",
        }}
      />

      <CornerBlossomBough side={side} />

      <div
        className={`pointer-events-none absolute top-6 ${isLeft ? "left-6 sm:left-12" : "right-6 sm:right-12"} hidden sm:block`}
      >
        <TetLantern
          className="h-24 w-16"
          delay={isLeft ? 0 : 1.2}
        />
      </div>

      {/* Soft Rounded Carved Gold Frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 flex flex-col justify-between rounded-3xl border border-amber-300/50 p-3 sm:p-5 shadow-[inset_0_0_24px_rgba(245,197,66,0.12)]">
        {/* UPPER CARVED RELIEF PANEL */}
        <div className="relative h-[43%] w-full rounded-2xl border border-amber-300/30 bg-gradient-to-b from-[#7B0D16]/50 to-[#51070D]/50 p-3">
          <div className="flex items-center justify-around px-4 pt-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-full border border-amber-100/60 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 shadow-sm"
              />
            ))}
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-22">
            <div className="flex h-24 w-24 sm:h-32 sm:w-32 items-center justify-center rounded-full border border-dashed border-amber-300">
              <div className="h-16 w-16 sm:h-22 sm:w-22 rounded-full border border-amber-200/70" />
            </div>
          </div>

          {/* Brass Ring Knocker positioned safely high & clear of center title plaque */}
          <div
            className={`pointer-events-none absolute top-[36%] -translate-y-1/2 flex flex-col items-center ${
              isLeft
                ? "right-12 sm:right-28 md:right-36"
                : "left-12 sm:left-28 md:left-36"
            }`}
          >
            <div className="flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 border-amber-200/85 bg-gradient-to-br from-amber-200 via-amber-500 to-amber-800 shadow-md">
              <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full border border-amber-100 bg-[#6D121B]" />
            </div>
            <div className="-mt-2 h-7 w-7 sm:h-9 sm:w-9 rounded-full border-[3px] border-amber-300/90" />
          </div>
        </div>

        {/* MIDDLE CARVED WAIST BAND */}
        <div className="my-2 flex h-7 items-center justify-around rounded-full border border-amber-400/35 bg-[#46060B]/60 px-6">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="h-1.5 w-8 rounded-full bg-amber-300/40"
            />
          ))}
        </div>

        {/* LOWER CARVED RELIEF PANEL */}
        <div className="relative flex h-[45%] w-full flex-col justify-between rounded-2xl border border-amber-300/30 bg-gradient-to-b from-[#5E0911]/55 to-[#380408]/70 p-3">
          <div className="pointer-events-none flex flex-1 items-center justify-center opacity-22">
            <svg
              viewBox="0 0 180 90"
              className="h-20 w-44"
              fill="none"
            >
              <path
                d="M18 45 Q54 12 90 45 Q126 12 162 45 Q126 78 90 45 Q54 78 18 45 Z"
                stroke="#FDE68A"
                strokeWidth="1.8"
              />
              <circle
                cx="90"
                cy="45"
                r="11"
                stroke="#F5C542"
                strokeWidth="1.8"
              />
            </svg>
          </div>

          <div className="flex items-center justify-around px-4 pb-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-full border border-amber-100/60 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 shadow-sm"
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

/**
 * "Song Dương Khai Môn" Softened 3D Inward-Gliding Imperial Gates with Billowing Cloud Veil.
 */
export const IntroGates: React.FC<IntroGatesProps> = ({
  onOpenStart,
  onGatesCleared,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpenStart();
    window.setTimeout(() => {
      onGatesCleared();
    }, 2120);
  };

  return (
    <div
      className="gate-perspective fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
      role="dialog"
      aria-label="Cổng Khai Xuân Trẻ Văn Quán 2027"
    >
      {/* Top Scalloped Cloud Valance framing upper edges softly */}
      <TopCloudValance isOpening={isOpening} />

      {/* Warm Volumetric Golden Dawn & Seam Cloud Mist Veil */}
      <AnimatePresence>
        {isOpening && (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                opacity: [0, 0.88, 0.45, 0],
                scale: [0.6, 1.25, 1.7, 2.1],
              }}
              transition={{ duration: 2.05, ease: SOFT_GATE_EASE }}
              className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(255,240,180,0.88)_0%,rgba(245,158,11,0.42)_36%,transparent_72%)]"
              style={{ willChange: "transform, opacity" }}
            />
            {/* Soft Seam Cloud Mist Cushion that masks & softens inner door edges while swinging */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0.25 }}
              animate={{
                opacity: [0, 0.92, 0.55, 0],
                scaleX: [0.25, 1.35, 2.2, 2.8],
              }}
              transition={{ duration: 1.95, ease: SOFT_GATE_EASE }}
              className="pointer-events-none absolute inset-y-0 left-1/2 z-25 w-[44%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(255,247,214,0.88)_0%,rgba(253,224,71,0.38)_38%,rgba(220,38,38,0.12)_65%,transparent_85%)]"
              style={{ willChange: "transform, opacity" }}
            />
          </>
        )}
      </AnimatePresence>

      {/* LEFT 3D GATE LEAF — Rounded inner lip, gentle S-curve +66deg inward glide + soft dissolve */}
      <motion.div
        onClick={handleOpen}
        initial={{ rotateY: 0, x: "0%", scale: 1, opacity: 1 }}
        animate={
          isOpening
            ? {
                rotateY: 66,
                x: "-10%",
                scale: 0.94,
                opacity: [1, 0.96, 0.62, 0],
              }
            : { rotateY: 0, x: "0%", scale: 1, opacity: 1 }
        }
        transition={{
          rotateY: { duration: 2.05, ease: SOFT_GATE_EASE },
          x: { duration: 2.05, ease: SOFT_GATE_EASE },
          scale: { duration: 2.05, ease: SOFT_GATE_EASE },
          opacity: {
            duration: 2.05,
            times: [0, 0.42, 0.76, 1],
            ease: "easeInOut",
          },
        }}
        style={{ transformOrigin: "0% 50%" }}
        className={`gate-leaf-3d relative z-20 flex h-full w-1/2 cursor-pointer flex-col justify-between overflow-hidden border-r border-amber-200/55 bg-gradient-to-br from-[#991520] via-[#720C15] to-[#42050A] shadow-[0_0_32px_rgba(255,214,102,0.32),inset_-18px_0_38px_rgba(255,200,90,0.12)] ${
          isOpening ? "rounded-r-[36px]" : "rounded-r-[10px]"
        }`}
      >
        <GateLeafOrnament side="left" />
        {/* Warm golden-crimson ambient depth veil instead of harsh black darkening */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpening ? 0.35 : 0 }}
          transition={{ duration: 1.6 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-amber-200/20 via-transparent to-black/50"
        />
      </motion.div>

      {/* RIGHT 3D GATE LEAF — Rounded inner lip, gentle S-curve -66deg inward glide + soft dissolve */}
      <motion.div
        onClick={handleOpen}
        initial={{ rotateY: 0, x: "0%", scale: 1, opacity: 1 }}
        animate={
          isOpening
            ? {
                rotateY: -66,
                x: "10%",
                scale: 0.94,
                opacity: [1, 0.96, 0.62, 0],
              }
            : { rotateY: 0, x: "0%", scale: 1, opacity: 1 }
        }
        transition={{
          rotateY: { duration: 2.05, ease: SOFT_GATE_EASE },
          x: { duration: 2.05, ease: SOFT_GATE_EASE },
          scale: { duration: 2.05, ease: SOFT_GATE_EASE },
          opacity: {
            duration: 2.05,
            times: [0, 0.42, 0.76, 1],
            ease: "easeInOut",
          },
        }}
        style={{ transformOrigin: "100% 50%" }}
        className={`gate-leaf-3d relative z-20 flex h-full w-1/2 cursor-pointer flex-col justify-between overflow-hidden border-l border-amber-200/55 bg-gradient-to-bl from-[#991520] via-[#720C15] to-[#42050A] shadow-[0_0_32px_rgba(255,214,102,0.32),inset_18px_0_38px_rgba(255,200,90,0.12)] ${
          isOpening ? "rounded-l-[36px]" : "rounded-l-[10px]"
        }`}
      >
        <GateLeafOrnament side="right" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpening ? 0.35 : 0 }}
          transition={{ duration: 1.6 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-amber-200/20 via-transparent to-black/50"
        />
      </motion.div>

      {/* PARTING AUSPICIOUS TẾT CLOUDS (Mây Ngũ Sắc rẽ đôi khi cổng mở) */}
      <AuspiciousCloudBank
        side="left"
        isOpening={isOpening}
      />
      <AuspiciousCloudBank
        side="right"
        isOpening={isOpening}
      />

      {/* FLANKING 3D CHIBI GOATS — Positioned below CTA on mobile and flanking wide on md+ (0px collision!) */}
      <div className="pointer-events-none absolute inset-x-0 top-[76%] md:top-[56%] z-30 flex -translate-y-1/2 items-center justify-center">
        <div className="flex w-full max-w-[320px] md:max-w-[960px] items-center justify-between px-4 md:px-12">
          <ChibiGoat
            variant="push-left"
            isPushing={isOpening}
            interactive={false}
            className="h-28 w-28 sm:h-36 sm:w-36 md:h-48 md:w-48"
          />
          <ChibiGoat
            variant="push-right"
            isPushing={isOpening}
            interactive={false}
            className="h-28 w-28 sm:h-36 sm:w-36 md:h-48 md:w-48"
          />
        </div>
      </div>

      {/* CENTER ROYAL PLAQUE & FESTIVE CTA BUTTON */}
      <AnimatePresence>
        {!isOpening && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08, y: -8 }}
            transition={{ duration: 0.52, ease: SOFT_GATE_EASE }}
            className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center px-4 text-center"
          >
            {/* Ornate Carved Royal Name Plaque (Ngọc Bài) */}
            <div className="relative mb-5 flex max-w-[440px] flex-col items-center rounded-3xl border border-amber-300/75 bg-gradient-to-b from-[#5B0810]/95 via-[#43050B]/95 to-[#2D0307]/95 px-7 py-5 sm:px-10 sm:py-6 shadow-[0_18px_45px_rgba(0,0,0,0.72),0_0_36px_rgba(245,197,66,0.26)]">
              <div className="pointer-events-none absolute inset-1.5 rounded-[18px] border border-amber-300/30" />

              <div className="mb-1 inline-flex items-center gap-2 text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="font-script text-xl sm:text-2xl font-bold tracking-wide text-amber-200">
                  Xuân Đinh Mùi 2027
                </span>
                <Sparkles className="h-3.5 w-3.5" />
              </div>

              <h1 className="font-heritage text-3xl sm:text-5xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-b from-[#FFF9E2] via-[#FFE07D] to-[#E5A93B] drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] leading-tight">
                Trẻ Văn Quán
              </h1>

              <div className="mt-2 h-[1px] w-32 bg-gradient-to-r from-transparent via-amber-300/75 to-transparent" />

              <p className="mt-2 font-couplet text-base sm:text-lg italic font-semibold tracking-wide text-amber-100/90">
                Song Dương Khai Môn · Đội Hình Sân 7
              </p>
            </div>

            {/* Soft Festive Tết Medallion CTA Button */}
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="pointer-events-auto shimmer-sweep group relative flex items-center gap-3 overflow-hidden rounded-full border-2 border-amber-300/90 bg-gradient-to-r from-[#9E141E] via-[#C81E2B] to-[#9E141E] px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold tracking-wide text-amber-50 shadow-[0_12px_32px_rgba(0,0,0,0.72),0_0_26px_rgba(245,197,66,0.42)] transition hover:border-amber-100 focus:outline-none focus:ring-4 focus:ring-amber-400/50 cursor-pointer"
            >
              <svg
                className="h-5 w-5 shrink-0 text-amber-300 transition-transform duration-500 group-hover:rotate-45"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle
                  cx="12"
                  cy="5.5"
                  r="3.4"
                />
                <circle
                  cx="18.2"
                  cy="10"
                  r="3.4"
                />
                <circle
                  cx="15.8"
                  cy="17.2"
                  r="3.4"
                />
                <circle
                  cx="8.2"
                  cy="17.2"
                  r="3.4"
                />
                <circle
                  cx="5.8"
                  cy="10"
                  r="3.4"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="2.5"
                  fill="#991B1B"
                />
              </svg>
              <span className="relative z-10 font-heritage text-base sm:text-lg font-bold tracking-wide">
                Click vào cổng để xem
              </span>
              <svg
                className="h-5 w-5 shrink-0 text-amber-300 transition-transform duration-500 group-hover:-rotate-45"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle
                  cx="12"
                  cy="5.5"
                  r="3.4"
                />
                <circle
                  cx="18.2"
                  cy="10"
                  r="3.4"
                />
                <circle
                  cx="15.8"
                  cy="17.2"
                  r="3.4"
                />
                <circle
                  cx="8.2"
                  cy="17.2"
                  r="3.4"
                />
                <circle
                  cx="5.8"
                  cy="10"
                  r="3.4"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="2.5"
                  fill="#991B1B"
                />
              </svg>
            </motion.button>

            <span className="mt-3 font-couplet text-sm italic text-amber-100/80 drop-shadow">
              Chạm vào cổng để mở màn khai xuân
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
