/** Abstract “structural lock” stack — pairs with plateau section (benchmark §7.2). */
export function PlateauLayersDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 440 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="plShade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(184,132,45,0.22)" />
          <stop offset="100%" stopColor="rgba(9,10,12,0.4)" />
        </linearGradient>
      </defs>
      <rect width="440" height="320" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${24 + i * 6}, ${32 + i * 44})`}>
          <rect
            width={392 - i * 12}
            height="36"
            rx="10"
            fill="url(#plShade)"
            className="stroke-brand-700/35"
            strokeWidth="1"
            opacity={0.45 + i * 0.1}
          />
        </g>
      ))}
      <circle cx="220" cy="268" r="5" className="fill-brand-500/90" />
      <path
        d="M220 248v-12M220 200v-12M220 152v-12M220 104v-8"
        className="stroke-brand-400/50"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
