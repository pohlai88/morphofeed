/**
 * Abstract "morphology field" — trapped structure → designed value (benchmark §7.1, §6).
 * SVG only; no stock imagery.
 */
export function MorphologyField({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 900 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <radialGradient id="mfCore" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="rgba(184,132,45,0.35)" />
          <stop offset="45%" stopColor="rgba(26,29,36,0.9)" />
          <stop offset="100%" stopColor="rgba(9,10,12,1)" />
        </radialGradient>
        <linearGradient id="mfGrid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(232,228,220,0.06)" />
          <stop offset="100%" stopColor="rgba(184,132,45,0.12)" />
        </linearGradient>
        <filter id="mfGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="900" height="520" fill="url(#mfCore)" rx="4" />
      {/* Field grid — scientific diagram tone */}
      <g opacity="0.35" stroke="url(#mfGrid)" strokeWidth="0.5">
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={`v${i}`} x1={60 + i * 60} y1="40" x2={60 + i * 60} y2="480" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1="40" y1={50 + i * 52} x2="860" y2={50 + i * 52} />
        ))}
      </g>
      {/* Trapped domains (irregular enclosures) */}
      <path
        d="M180 320 Q240 200 380 240 T520 180 Q640 140 720 260 L680 400 Q520 440 360 400 Q240 380 180 320Z"
        stroke="rgba(148,144,136,0.35)"
        strokeWidth="1.2"
        fill="rgba(18,20,26,0.65)"
      />
      <path
        d="M420 300 Q500 240 580 280 Q660 320 640 400 L520 420 Q440 400 420 300Z"
        stroke="rgba(184,132,45,0.25)"
        strokeWidth="1"
        fill="rgba(26,29,36,0.5)"
        filter="url(#mfGlow)"
      />
      {/* Transformation corridor */}
      <path
        d="M120 400 C280 360 400 200 760 140"
        stroke="rgba(184,132,45,0.55)"
        strokeWidth="2"
        strokeDasharray="6 10"
        fill="none"
      />
      {/* Retained architecture cap */}
      <rect
        x="560"
        y="100"
        width="220"
        height="88"
        rx="4"
        stroke="rgba(232,228,220,0.2)"
        fill="rgba(18,20,26,0.85)"
      />
      <text
        x="575"
        y="138"
        fill="rgba(232,228,220,0.45)"
        fontSize="13"
        fontFamily="system-ui, sans-serif"
      >
        retained architecture
      </text>
      <text x="575" y="168" fill="rgba(184,132,45,0.9)" fontSize="15" fontFamily="Georgia, serif">
        SKU specification
      </text>
      {/* Analytical overlay ticks */}
      <g stroke="rgba(232,228,220,0.15)" strokeWidth="1">
        <line x1="100" y1="460" x2="100" y2="440" />
        <line x1="100" y1="460" x2="120" y2="460" />
        <line x1="800" y1="460" x2="800" y2="440" />
        <line x1="780" y1="460" x2="800" y2="460" />
      </g>
    </svg>
  );
}
