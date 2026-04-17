/** Abstract “handoff / partnership” motif — collaboration section. */
export function CollaborationVisual({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 440 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="440" height="240" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <path
        d="M48 120c72-48 144-48 176 0s104 48 176 0"
        className="stroke-brand-500/35"
        strokeWidth="2"
        fill="none"
      />
      {[72, 220, 368].map((cx, i) => (
        <g key={i}>
          <rect
            x={cx - 40}
            y={80}
            width="80"
            height="80"
            rx="16"
            className="fill-raised/90 stroke-brand-600/35"
            strokeWidth="1"
          />
          <circle cx={cx} cy="120" r="8" className="fill-brand-500/50" />
        </g>
      ))}
    </svg>
  );
}
