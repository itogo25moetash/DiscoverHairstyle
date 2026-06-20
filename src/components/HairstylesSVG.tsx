import React from "react";

interface HairstyleRendererProps {
  svgKey: string;
  color: string;
  opacity: number;
}

export const HairstyleRenderer: React.FC<HairstyleRendererProps> = ({
  svgKey,
  color,
  opacity,
}) => {
  // We'll prepare gradients and shadows to make the hair look gorgeous, shiny, and dimensional.
  const gradientId = `hair-grad-${svgKey}-${color.replace("#", "")}`;

  // Color variations for highlights and shadows based on selected color
  // Let's parse base color slightly to make highlights
  const baseColor = color;
  const highlightColor = "#ffffff22"; // transparency overlay for shine
  const shadowColor = "#00000044"; // shadow layer

  switch (svgKey) {
    case "fade": // Modern Men's Fade
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={baseColor} />
              <stop offset="100%" stopColor={baseColor} stopOpacity="0.45" />
            </linearGradient>
          </defs>
          {/* Main Hair Volume on Top */}
          <path
            d="M 60 70 C 60 40, 140 40, 140 70 C 144 80, 135 88, 130 92 C 122 88, 78 88, 70 92 C 65 88, 56 80, 60 70 Z"
            fill={baseColor}
          />
          {/* Top textured strands */}
          <path
            d="M 65 65 C 70 50, 90 45, 100 55 C 110 45, 130 50, 135 65 C 125 55, 110 60, 100 58 C 90 60, 75 55, 65 65 Z"
            fill={highlightColor}
          />
          {/* Faded Sides (soft gradient) */}
          <path
            d="M 60 70 C 58 75, 59 85, 61 95 C 62 100, 65 105, 67 100 C 68 95, 65 85, 66 75 C 67 72, 63 69, 60 70 Z"
            fill={`url(#${gradientId})`}
          />
          <path
            d="M 140 70 C 142 75, 141 85, 139 95 C 138 100, 135 105, 133 100 C 132 95, 135 85, 134 75 C 133 72, 137 69, 140 70 Z"
            fill={`url(#${gradientId})`}
          />
          {/* Spiky details */}
          <path d="M 75 48 L 85 40 L 90 48 M 105 45 L 115 38 L 122 47" stroke={baseColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case "undercut": // Sleek Brushed-Back Undercut
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          {/* Main voluminous flow backward */}
          <path
            d="M 60 70 C 55 25, 145 15, 140 68 C 135 82, 130 82, 100 78 C 70 82, 65 82, 60 70 Z"
            fill={baseColor}
          />
          {/* Swept hair strands/lines */}
          <path
            d="M 68 55 C 75 35, 125 25, 132 50"
            stroke={highlightColor}
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 78 45 C 85 30, 115 22, 125 40"
            stroke={highlightColor}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 62 65 C 75 45, 125 40, 135 60"
            stroke={shadowColor}
            strokeWidth="3"
            fill="none"
          />
          {/* Elegant shaving lines style */}
          <path
            d="M 48 85 L 56 82"
            stroke={baseColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M 45 92 L 53 89"
            stroke={baseColor}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
      );

    case "curly-men": // Charming curls
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          {/* Curls formed by overlapping rounded shapes */}
          <g fill={baseColor}>
            <circle cx="100" cy="55" r="22" />
            <circle cx="80" cy="65" r="20" />
            <circle cx="120" cy="65" r="20" />
            <circle cx="70" cy="80" r="15" />
            <circle cx="130" cy="80" r="15" />
            <circle cx="90" cy="45" r="18" />
            <circle cx="110" cy="45" r="18" />
            {/* Inner details to suggest curls */}
            <circle cx="100" cy="70" r="12" fill={shadowColor} />
            <circle cx="82" cy="75" r="10" fill={shadowColor} />
            <circle cx="118" cy="75" r="10" fill={shadowColor} />
          </g>
          {/* Shiny curls */}
          <path
            d="M 85 45 C 90 40, 95 48, 92 52 M 105 45 C 110 40, 115 48, 112 52"
            stroke={highlightColor}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );

    case "classic-part": // Classic Professional Combover
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          {/* Sweez part - swooping left to right */}
          <path
            d="M 52 75 C 50 60, 68 45, 82 45 C 88 45, 145 35, 142 75 C 138 85, 128 85, 100 82 C 72 85, 62 85, 52 75 Z"
            fill={baseColor}
          />
          {/* Parting slit line */}
          <path
            d="M 78 46 C 75 52, 72 65, 74 72"
            stroke={shadowColor}
            strokeWidth="3.5"
            fill="none"
          />
          {/* Swoop highlighted strands */}
          <path
            d="M 86 48 C 100 48, 130 55, 138 70"
            stroke={highlightColor}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 94 54 C 105 54, 125 60, 132 72"
            stroke={highlightColor}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Neatly combed side */}
          <path
            d="M 70 50 C 62 55, 58 65, 56 75"
            stroke={baseColor}
            strokeWidth="4"
            fill="none"
          />
        </svg>
      );

    case "crop": // Messy Modern Crop / Fringe
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          {/* Blunt front fringe overlaying forehead */}
          <path
            d="M 54 75 C 55 42, 145 42, 146 75 C 146 80, 142 85, 135 78 C 125 84, 115 76, 100 82 C 85 76, 75 84, 65 78 C 58 85, 54 80, 54 75 Z"
            fill={baseColor}
          />
          {/* Spiky textures on top */}
          <path
            d="M 58 62 C 65 48, 70 52, 75 45 C 80 50, 88 45, 95 48 C 102 44, 110 50, 118 45 C 125 50, 132 52, 142 58"
            stroke={baseColor}
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Blunt crop cutting lines */}
          <path
            d="M 68 76 L 66 84 M 82 78 L 80 86 M 100 79 L 99 87 M 118 78 L 117 86 M 132 76 L 131 84"
            stroke={shadowColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Highlight spikes */}
          <path
            d="M 75 52 L 80 47 M 100 50 L 104 44 C 110 46, 115 48, 120 44"
            stroke={highlightColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case "bob": // Sleek Women's Bob
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          {/* Fully framing outer bob shape */}
          <path
            d="M 45 80 C 45 35, 155 35, 155 80 C 158 115, 150 135, 142 135 C 135 110, 145 92, 140 80 C 130 90, 70 90, 60 80 C 55 92, 65 110, 58 135 C 50 135, 42 115, 45 80 Z"
            fill={baseColor}
          />
          {/* Straight horizontal bangs */}
          <path
            d="M 58 72 C 65 78, 135 78, 142 72 C 145 80, 140 85, 130 82 C 115 85, 85 85, 70 82 C 60 85, 55 80, 58 72 Z"
            fill={baseColor}
          />
          {/* Cute gap slits in bangs */}
          <path
            d="M 85 75 L 83 83 M 115 75 L 117 83"
            stroke={shadowColor}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Hair shine ring (Bob glow) */}
          <path
            d="M 52 68 C 65 52, 135 52, 148 68"
            stroke={highlightColor}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M 50 90 C 48 105, 52 118, 55 125"
            stroke={highlightColor}
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M 150 90 C 152 105, 148 118, 145 125"
            stroke={highlightColor}
            strokeWidth="2.5"
            fill="none"
          />
        </svg>
      );

    case "long-waves": // Majestic Long Waves
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          {/* Voluminous base of long waves falling down */}
          <path
            d="M 52 70 C 48 20, 152 20, 148 70 C 145 90, 160 110, 152 145 C 146 170, 135 180, 130 160 C 125 140, 142 110, 138 85 C 122 100, 78 100, 62 85 C 58 110, 75 140, 70 160 C 65 180, 54 170, 48 145 C 40 110, 55 90, 52 70 Z"
            fill={baseColor}
          />
          {/* Intermittent waves line-art */}
          <path
            d="M 68 35 C 58 50, 52 80, 58 100 C 62 115, 52 135, 58 152"
            stroke={highlightColor}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 132 35 C 142 50, 148 80, 142 100 C 138 115, 148 135, 142 152"
            stroke={highlightColor}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          {/* Center parting swoop */}
          <path
            d="M 100 42 C 95 50, 70 65, 62 76 M 100 42 C 105 50, 130 65, 138 76"
            stroke={shadowColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 98 42 L 102 75"
            stroke={shadowColor}
            strokeWidth="2"
            fill="none"
            opacity="0.85"
          />
          {/* Inner shade curves */}
          <path
            d="M 58 105 Q 68 122 58 140 M 142 105 Q 132 122 142 140"
            stroke={shadowColor}
            strokeWidth="3"
            fill="none"
          />
        </svg>
      );

    case "pixie": // Edgy Pixie Cut
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          {/* Short sharp crown spikes and fine sideburns */}
          <path
            d="M 52 75 C 50 45, 150 45, 148 75 C 146 80, 142 90, 138 82 C 132 88, 122 80, 100 86 C 78 80, 68 88, 62 82 C 58 90, 54 80, 52 75 Z"
            fill={baseColor}
          />
          {/* Sideburns */}
          <path
            d="M 52 75 C 50 82, 53 90, 56 94"
            stroke={baseColor}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 148 75 C 150 82, 147 90, 144 94"
            stroke={baseColor}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Top spiky wisps to emphasize short layers */}
          <path
            d="M 65 52 V 46 L 70 50 M 85 45 V 38 L 92 44 M 115 44 L 118 36 L 123 43"
            stroke={baseColor}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Fringe definition highlights */}
          <path
            d="M 68 76 C 75 70, 95 72, 102 78 C 110 72, 125 70, 132 76"
            stroke={highlightColor}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );

    case "curtain-bangs": // Beautiful Curtain Bangs
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          {/* Outer sweeping frames parted down the middle */}
          <path
            d="M 50 70 C 48 20, 152 20, 150 70 C 155 90, 145 115, 148 140 C 140 140, 135 115, 132 90 C 122 68, 105 55, 100 68 C 95 55, 78 68, 68 90 C 65 115, 60 140, 52 140 C 55 115, 45 90, 50 70 Z"
            fill={baseColor}
          />
          {/* Curtain parting sweep line-art */}
          <path
            d="M 100 50 C 95 55, 80 68, 70 82"
            stroke={highlightColor}
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 100 50 C 105 55, 120 68, 130 82"
            stroke={highlightColor}
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          {/* Subtle light lines in waves */}
          <path
            d="M 55 75 C 52 90, 58 110, 55 125"
            stroke={highlightColor}
            strokeWidth="2.5"
            fill="none"
          />
          <path
            d="M 145 75 C 148 90, 142 110, 145 125"
            stroke={highlightColor}
            strokeWidth="2.5"
            fill="none"
          />
          {/* Dark root parting */}
          <path
            d="M 100 38 L 100 62"
            stroke={shadowColor}
            strokeWidth="3.5"
            fill="none"
          />
        </svg>
      );

    default: // Universal crown fallback if key is not found
      return (
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full transition-all duration-300 pointer-events-none"
          style={{ opacity }}
        >
          <path
            d="M 50 60 C 50 30, 150 30, 150 60 C 155 75, 145 80, 135 85 C 120 80, 80 80, 65 85 C 55 80, 45 75, 50 60 Z"
            fill={baseColor}
          />
          <path
            d="M 60 55 C 70 45, 130 45, 140 55"
            stroke={highlightColor}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
  }
};
