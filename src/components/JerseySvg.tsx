import React, { useId } from 'react';

interface JerseySvgProps {
  number: string;
  isGk?: boolean;
  className?: string;
}

/**
 * Custom vector jersey modeled directly after ao_doi.jpg:
 * Deep navy body, sky-blue collar/cuffs/shoulder camo accents,
 * subtle diagonal chevron texture, and crisp white lower flank curves.
 * Goalkeeper uses a distinct emerald-gold kit variant.
 */
export const JerseySvg: React.FC<JerseySvgProps> = ({ number, isGk = false, className = 'w-full h-full' }) => {
  const uid = useId().replace(/:/g, '');

  const primaryTop = isGk ? '#103B2C' : '#0E234E';
  const primaryBot = isGk ? '#061B14' : '#08142E';
  const accent = isGk ? '#F5C542' : '#5AA5D8';
  const accentLight = isGk ? '#FDE68A' : '#8CCAF0';
  const camoDark = isGk ? '#0A271D' : '#183C74';
  const camoMid = isGk ? '#D99B26' : '#3C81BA';

  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={`body-${uid}`} x1="60" y1="12" x2="60" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={primaryTop} />
          <stop offset="100%" stopColor={primaryBot} />
        </linearGradient>
        <linearGradient id={`num-${uid}`} x1="60" y1="44" x2="60" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor={accentLight} />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <clipPath id={`clip-${uid}`}>
          <path d="M36 16 L45 14 C50 22 70 22 75 14 L84 16 L112 32 L102 53 L88 46 L88 106 C80 112 40 112 32 106 L32 46 L18 53 L8 32 Z" />
        </clipPath>
        <pattern id={`chev-${uid}`} width="16" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 10 L8 4 L16 10" stroke={accent} strokeWidth="0.9" strokeOpacity="0.14" fill="none" />
        </pattern>
      </defs>

      {/* Main jersey silhouette */}
      <g clipPath={`url(#clip-${uid})`}>
        <rect x="0" y="0" width="120" height="120" fill={`url(#body-${uid})`} />
        <rect x="28" y="18" width="64" height="94" fill={`url(#chev-${uid})`} />

        {/* Shoulder camo blocks inspired by ao_doi.jpg */}
        <g opacity="0.82">
          {/* Left sleeve/shoulder camo */}
          <path d="M22 22 L38 15 L40 34 L25 41 Z" fill={camoMid} />
          <circle cx="29" cy="27" r="4" fill={camoDark} />
          <circle cx="35" cy="22" r="3" fill={accentLight} opacity="0.7" />
          <circle cx="32" cy="35" r="3.5" fill={camoDark} />
          {/* Right sleeve/shoulder camo */}
          <path d="M98 22 L82 15 L80 34 L95 41 Z" fill={camoMid} />
          <circle cx="91" cy="27" r="4" fill={camoDark} />
          <circle cx="85" cy="22" r="3" fill={accentLight} opacity="0.7" />
          <circle cx="88" cy="35" r="3.5" fill={camoDark} />
        </g>

        {/* Sleeve cuffs */}
        <path d="M8 31 L20 53 L25 50 L14 28 Z" fill={accent} />
        <path d="M112 31 L100 53 L95 50 L106 28 Z" fill={accent} />

        {/* Signature white curved side panels (ao_doi.jpg) */}
        <path d="M32 58 C38 74 39 90 32 108 L40 109 C44 92 42 74 32 58 Z" fill="#FFFFFF" opacity="0.92" />
        <path d="M88 58 C82 74 81 90 88 108 L80 109 C76 92 78 74 88 58 Z" fill="#FFFFFF" opacity="0.92" />

        {/* Lower hem sky-blue trim */}
        <path d="M32 102 Q40 109 49 109 L32 110 Z" fill={accent} />
        <path d="M88 102 Q80 109 71 109 L88 110 Z" fill={accent} />

        {/* Subtle shoulder seams */}
        <path d="M40 34 Q60 26 80 34" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.45" fill="none" />
      </g>

      {/* Outer crisp stroke */}
      <path
        d="M36 16 L45 14 C50 22 70 22 75 14 L84 16 L112 32 L102 53 L88 46 L88 106 C80 112 40 112 32 106 L32 46 L18 53 L8 32 Z"
        stroke={accentLight}
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Crew neck collar */}
      <path
        d="M44 14 C49 26 71 26 76 14"
        stroke={accent}
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M46 14 C51 23 69 23 74 14"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeOpacity="0.85"
        fill="none"
      />

      {/* Small chest club badge accent */}
      <circle cx="44" cy="40" r="3" fill={accentLight} opacity="0.85" />
      <circle cx="44" cy="40" r="1.4" fill={primaryBot} />

      {/* Centered athletic jersey number */}
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fill={`url(#num-${uid})`}
        fontFamily="Oswald, 'Be Vietnam Pro', sans-serif"
        fontWeight="700"
        fontSize={number.length > 2 ? '24' : '31'}
        letterSpacing="-0.5"
        stroke={primaryBot}
        strokeWidth="1.2"
        paintOrder="stroke"
      >
        {number}
      </text>
    </svg>
  );
};
