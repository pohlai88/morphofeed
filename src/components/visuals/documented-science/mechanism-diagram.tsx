import type { ProductLineId } from "@/content/morphofeed";

const base = "h-full w-full max-h-[min(52vh,420px)] object-contain";

type Props = { lineId: ProductLineId; className?: string };

/** Abstract mechanism schematics — labels are decorative; real copy lives in page text. */
export function ProductLineMechanismDiagram({ lineId, className = "" }: Props) {
  switch (lineId) {
    case "signalQuench":
      return <SignalDiagram className={`${base} ${className}`} />;
    case "biofilmX":
      return <BiofilmDiagram className={`${base} ${className}`} />;
    case "acidFlux":
      return <AcidFluxDiagram className={`${base} ${className}`} />;
    case "peptiCore":
      return <PeptiCoreDiagram className={`${base} ${className}`} />;
    case "phagePrime":
      return <PhagePrimeDiagram className={`${base} ${className}`} />;
    case "colonyQ":
      return <ColonyQDiagram className={`${base} ${className}`} />;
  }
}

function SignalDiagram({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 440 280" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="440" height="280" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <circle cx="220" cy="140" r="18" className="stroke-moss/50 fill-moss/15" strokeWidth="1.5" />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const r = 95;
        const rad = (deg * Math.PI) / 180;
        const x = 220 + r * Math.cos(rad - Math.PI / 2);
        const y = 140 + r * Math.sin(rad - Math.PI / 2);
        return (
          <g key={deg}>
            <line x1="220" y1="140" x2={x} y2={y} className="stroke-brand-400/25" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx={x} cy={y} r="12" className="fill-raised stroke-brand-400/35" strokeWidth="1" />
          </g>
        );
      })}
      <text x="220" y="258" textAnchor="middle" fill="rgba(163,163,158,0.85)" fontSize="11" fontFamily="ui-monospace, monospace">
        QS · signaling
      </text>
    </svg>
  );
}

function BiofilmDiagram({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 440 280" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="440" height="280" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <path
        d="M48 200 Q120 120 220 132 T392 188"
        className="stroke-moss/35"
        strokeWidth="14"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path d="M60 198h320" className="stroke-white/10" strokeWidth="1" strokeDasharray="6 6" />
      {[80, 140, 200, 260, 320].map((x, i) => (
        <circle key={x} cx={x} cy={155 - i * 6} r="10" className="fill-brand-400/25 stroke-moss/40" strokeWidth="1" />
      ))}
      <text x="220" y="258" textAnchor="middle" fill="rgba(163,163,158,0.85)" fontSize="11" fontFamily="ui-monospace, monospace">
        EPS · community
      </text>
    </svg>
  );
}

function AcidFluxDiagram({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 440 280" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="440" height="280" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <ellipse cx="160" cy="140" rx="72" ry="100" className="stroke-brand-400/30 fill-brand-500/5" strokeWidth="1.5" />
      <ellipse cx="280" cy="140" rx="72" ry="100" className="stroke-moss/35 fill-moss/8" strokeWidth="1.5" />
      <path d="M118 140h204" className="stroke-ember/40" strokeWidth="2" markerEnd="url(#arr)" />
      <defs>
        <marker id="arr" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" className="fill-ember/50" />
        </marker>
      </defs>
      <text x="220" y="258" textAnchor="middle" fill="rgba(163,163,158,0.85)" fontSize="11" fontFamily="ui-monospace, monospace">
        membrane · proton load
      </text>
    </svg>
  );
}

function PeptiCoreDiagram({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 440 280" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="440" height="280" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={88 + i * 56}
          y={100 + (i % 2) * 18}
          width="40"
          height="22"
          rx="6"
          className="stroke-brand-400/35 fill-brand-500/10"
          strokeWidth="1"
        />
      ))}
      <path d="M108 122h56 M164 134h56 M220 122h56 M276 134h56" className="stroke-moss/30" strokeWidth="1.5" />
      <text x="220" y="258" textAnchor="middle" fill="rgba(163,163,158,0.85)" fontSize="11" fontFamily="ui-monospace, monospace">
        peptides · antagonism
      </text>
    </svg>
  );
}

function PhagePrimeDiagram({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 440 280" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="440" height="280" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <circle cx="200" cy="130" r="52" className="stroke-moss/30 fill-moss/10" strokeWidth="1.2" strokeDasharray="5 4" />
      <path d="M268 118 L320 96 L312 130 Z" className="fill-brand-400/35 stroke-brand-400/50" strokeWidth="1" />
      <line x1="252" y1="118" x2="288" y2="104" className="stroke-brand-300/40" strokeWidth="1.5" />
      <text x="220" y="258" textAnchor="middle" fill="rgba(163,163,158,0.85)" fontSize="11" fontFamily="ui-monospace, monospace">
        access · EPS
      </text>
    </svg>
  );
}

function ColonyQDiagram({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 440 280" fill="none" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <rect width="440" height="280" rx="24" className="fill-canvas/80 stroke-white/[0.06]" strokeWidth="1" />
      <path d="M80 190 Q220 60 360 190" className="stroke-white/12" strokeWidth="10" strokeLinecap="round" />
      {[120, 180, 240, 300].map((x) => (
        <circle key={x} cx={x} cy={175} r="9" className="fill-raised stroke-brand-400/35" strokeWidth="1" />
      ))}
      <text x="220" y="258" textAnchor="middle" fill="rgba(163,163,158,0.85)" fontSize="11" fontFamily="ui-monospace, monospace">
        attach · persist
      </text>
    </svg>
  );
}
