/** Three-lane bridge — heritage → translation → execution (benchmark §7.3). */
export function HeritageBridgeDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 440 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="440" height="280" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <path
        d="M48 200 Q220 72 392 200"
        className="stroke-brand-500/35"
        strokeWidth="2"
        fill="none"
      />
      {[72, 220, 368].map((cx, i) => (
        <g key={i}>
          <line x1={cx} y1="200" x2={cx} y2="120" className="stroke-brand-600/40" strokeWidth="1.5" />
          <rect
            x={cx - 44}
            y="120"
            width="88"
            height="72"
            rx="12"
            className="fill-raised/90 stroke-brand-700/40"
            strokeWidth="1"
          />
          <circle cx={cx} cy="96" r="10" className="stroke-brand-400/60" strokeWidth="1.5" fill="rgba(18,20,26,0.9)" />
        </g>
      ))}
      <path
        d="M120 228h200"
        className="stroke-moss/30"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
    </svg>
  );
}
