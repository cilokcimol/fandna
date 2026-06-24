/**
 * FanDNA SVG Logo — fully coded, crisp at any size.
 * Props: size controls height (width auto-scales via viewBox).
 */
export default function Logo({ size = 36 }: { size?: number }) {
  const aspectRatio = 160 / 40;
  const width = size * aspectRatio;

  return (
    <svg
      width={width}
      height={size}
      viewBox="0 0 160 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="FanDNA"
    >
      {/* ── Badge circle ─────────────────────────── */}
      {/* Outer dark border */}
      <circle cx="20" cy="20" r="19" fill="#1E293B" />
      {/* Violet fill */}
      <circle cx="20" cy="20" r="17" fill="#8B5CF6" />

      {/* DNA helix strands — subtle white lines */}
      {/* Left strand */}
      <path
        d="M13 10 C13 14, 17 16, 17 20 C17 24, 13 26, 13 30"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
        fill="none"
      />
      {/* Right strand */}
      <path
        d="M27 10 C27 14, 23 16, 23 20 C23 24, 27 26, 27 30"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
        fill="none"
      />
      {/* Cross-rungs of the helix */}
      <line x1="14" y1="14.5" x2="26" y2="14.5" stroke="white" strokeWidth="1.2" opacity="0.3" strokeLinecap="round" />
      <line x1="13.5" y1="20" x2="26.5" y2="20" stroke="white" strokeWidth="1.2" opacity="0.3" strokeLinecap="round" />
      <line x1="14" y1="25.5" x2="26" y2="25.5" stroke="white" strokeWidth="1.2" opacity="0.3" strokeLinecap="round" />

      {/* "FD" bold text centered */}
      <text
        x="20"
        y="25"
        textAnchor="middle"
        fontFamily="Outfit, system-ui, sans-serif"
        fontWeight="900"
        fontSize="13"
        fill="white"
        letterSpacing="-0.5"
      >
        FD
      </text>

      {/* ── Wordmark ─────────────────────────────── */}
      {/* "Fan" in dark slate */}
      <text
        x="46"
        y="27"
        fontFamily="Outfit, system-ui, sans-serif"
        fontWeight="900"
        fontSize="22"
        fill="#1E293B"
        letterSpacing="-0.5"
      >
        Fan
      </text>
      {/* "DNA" in violet */}
      <text
        x="97"
        y="27"
        fontFamily="Outfit, system-ui, sans-serif"
        fontWeight="900"
        fontSize="22"
        fill="#8B5CF6"
        letterSpacing="-0.5"
      >
        DNA
      </text>

      {/* Amber underline accent under full wordmark */}
      <rect x="46" y="30" width="111" height="2.5" rx="1.25" fill="#F97316" opacity="0.8" />
    </svg>
  );
}
