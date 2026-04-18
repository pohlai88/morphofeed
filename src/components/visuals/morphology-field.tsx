"use client";

import { memo, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

const CHAMBER_OUTER_PATH =
  "M178 292C194 226 258 184 346 176C412 170 462 178 520 168C592 156 664 164 714 208C760 248 770 312 746 362C718 420 654 450 586 450C526 450 472 430 414 426C346 422 270 430 220 392C180 362 162 324 178 292Z";

const CHAMBER_INNER_PATH =
  "M216 292C230 242 282 208 354 202C412 198 458 206 510 198C572 188 630 196 672 230C710 260 720 314 700 354C676 400 624 424 568 424C516 424 470 408 418 404C362 400 302 408 258 380C224 358 204 326 216 292Z";

const RETENTION_RING_PATH =
  "M240 292C254 252 298 224 358 218C412 212 456 220 504 214C558 208 612 216 648 244C680 268 688 314 670 348C650 386 604 406 554 406C508 406 468 394 420 390C368 386 316 392 278 370C248 352 230 324 240 292Z";

const FLOW_PATH =
  "M104 386C192 354 254 324 312 286C378 244 438 214 512 206C592 198 676 220 754 194C804 178 842 152 876 124";

const MEMBRANE_SEGMENTS = [
  [264, 236, 286, 226],
  [318, 220, 342, 214],
  [378, 212, 404, 210],
  [444, 212, 470, 212],
  [512, 214, 538, 216],
  [578, 222, 602, 228],
  [634, 242, 654, 254],
  [660, 286, 672, 304],
  [656, 338, 646, 360],
  [628, 382, 608, 394],
  [576, 402, 552, 408],
  [514, 402, 488, 402],
  [450, 398, 426, 394],
  [386, 394, 362, 392],
  [326, 388, 304, 380],
  [280, 366, 262, 352],
] as const;

const MICROBES = [
  { cx: 160, cy: 354, rx: 26, ry: 8, rotate: -16 },
  { cx: 228, cy: 246, rx: 22, ry: 8, rotate: 10 },
  { cx: 736, cy: 220, rx: 24, ry: 8, rotate: 14 },
] as const;

const NUTRIENT_BEADS = [
  [344, 270, 5.8],
  [360, 286, 5.2],
  [378, 258, 5.6],
  [396, 278, 5.0],
  [414, 250, 4.7],
  [432, 294, 5.4],
  [450, 268, 5.7],
  [468, 286, 5.0],
  [488, 256, 4.8],
  [506, 276, 5.2],
  [524, 248, 4.6],
  [542, 294, 5.0],
  [366, 336, 4.6],
  [392, 324, 4.4],
  [418, 340, 4.7],
  [446, 328, 4.5],
  [474, 338, 4.4],
  [504, 324, 4.6],
] as const;

const RELEASE_BEADS = [
  [474, 274, 22, -8, 0.42, 3.4],
  [494, 284, 34, -11, 0.5, 3.2],
  [514, 292, 44, -14, 0.58, 3.0],
  [534, 300, 54, -16, 0.66, 2.9],
] as const;

const ANNOTATIONS = [
  {
    id: "disposal",
    label: "Biological disposal",
    tooltip: "Microbial bodies frame the living disposal layer around the chamber.",
    line: "M116 354C146 344 178 338 208 334",
    x: 46,
    y: 328,
    width: 146,
  },
  {
    id: "motion",
    label: "Scientific motion",
    tooltip: "The beam marks measured transport through the morphology field rather than decorative motion.",
    line: "M628 118C594 146 564 168 538 196",
    x: 640,
    y: 74,
    width: 132,
  },
  {
    id: "release",
    label: "Nutrient release",
    tooltip: "Beads collect in the retention chamber, then release along the outgoing vector.",
    line: "M624 360C590 340 560 322 532 306",
    x: 636,
    y: 356,
    width: 142,
  },
] as const;

const CYCLE = 18;
const fluidEase = [0.4, 0, 0.2, 1] as const;
const driftEase = [0.25, 0.1, 0.25, 1] as const;
const cycleTimes = [0, 0.2, 0.42, 0.62, 0.82, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15, ease: fluidEase },
  },
};

const MicrobeShape = memo(function MicrobeShape({
  cx,
  cy,
  rx,
  ry,
  rotate,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotate: number;
}) {
  return (
    <g transform={`rotate(${rotate} ${cx} ${cy})`}>
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill="rgba(92,107,82,0.1)"
        stroke="rgba(232,228,220,0.1)"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx * 0.14}
        ry={ry * 0.14}
        fill="rgba(232,228,220,0.14)"
      />
    </g>
  );
});

const NutrientBead = memo(function NutrientBead({
  cx,
  cy,
  r,
  i,
  reduced,
}: {
  cx: number;
  cy: number;
  r: number;
  i: number;
  reduced: boolean;
}) {
  const dirX = i % 2 === 0 ? 1.6 : -1.6;
  const dirY = i % 3 === 0 ? -1.8 : -1.1;

  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r * 0.56}
      fill="rgba(232,228,220,0.56)"
      stroke="rgba(201,166,104,0.14)"
      strokeWidth={r * 0.42}
      initial={{ opacity: 0, scale: 0 }}
      animate={
        reduced
          ? { opacity: 0.42, scale: 1 }
          : {
              opacity: [0.22, 0.34, 0.5, 0.62, 0.48, 0.3, 0.22],
              x: [0, dirX * 0.4, dirX, dirX * 0.6, 0, -dirX * 0.2, 0],
              y: [0, dirY * 0.3, dirY, dirY * 0.5, 0, -dirY * 0.2, 0],
              scale: [0.96, 0.99, 1.03, 1.05, 1.01, 0.98, 0.96],
            }
      }
      transition={{
        duration: CYCLE,
        repeat: Infinity,
        ease: driftEase,
        delay: i * 0.08,
        times: cycleTimes,
        scale: { duration: 0.8, ease: fluidEase },
      }}
    />
  );
});

const ReleasedBead = memo(function ReleasedBead({
  x,
  y,
  dx,
  dy,
  delay,
  r,
  reduced,
}: {
  x: number;
  y: number;
  dx: number;
  dy: number;
  delay: number;
  r: number;
  reduced: boolean;
}) {
  return (
    <motion.circle
      cx={x}
      cy={y}
      r={r}
      fill="rgba(232,228,220,0.3)"
      stroke="rgba(201,166,104,0.08)"
      strokeWidth={r * 0.62}
      initial={{ opacity: 0, x: 0, y: 0, scale: 0.8 }}
      animate={
        reduced
          ? { opacity: 0.08, x: 0, y: 0, scale: 1 }
          : {
              opacity: [0, 0, 0.08, 0.22, 0.3, 0.18, 0],
              x: [0, 0, dx * 0.18, dx * 0.42, dx * 0.68, dx, dx * 1.08],
              y: [0, 0, dy * 0.16, dy * 0.4, dy * 0.66, dy, dy * 1.04],
              scale: [0.8, 0.8, 0.9, 1.02, 1.08, 0.98, 0.84],
            }
      }
      transition={{
        duration: CYCLE,
        repeat: Infinity,
        ease: driftEase,
        delay,
        times: cycleTimes,
      }}
    />
  );
});

const AnnotationChip = memo(function AnnotationChip({
  label,
  tooltip,
  line,
  x,
  y,
  width,
  reduced,
}: {
  label: string;
  tooltip: string;
  line: string;
  x: number;
  y: number;
  width: number;
  reduced: boolean;
}) {
  return (
    <g>
      <title>{tooltip}</title>

      <motion.path
        d={line}
        stroke="rgba(232,228,220,0.22)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 7"
        initial={{ pathLength: 0.2, opacity: 0.22 }}
        animate={{ pathLength: 1, opacity: 0.34 }}
        transition={{ duration: 2.2, ease: fluidEase }}
      />

      <motion.circle
        cx={x + width + 12}
        cy={y + 14}
        r="2.2"
        fill="rgba(201,166,104,0.72)"
        animate={reduced ? { opacity: 0.8 } : { opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: driftEase }}
      />

      <rect
        x={x}
        y={y}
        width={width}
        height="28"
        rx="14"
        fill="rgba(10,13,16,0.72)"
        stroke="rgba(232,228,220,0.1)"
      />

      <text
        x={x + 14}
        y={y + 18}
        fill="rgba(232,228,220,0.82)"
        fontSize="11"
        fontWeight="500"
        letterSpacing="0.12em"
      >
        {label.toUpperCase()}
      </text>
    </g>
  );
});

export const MorphologyField = memo(function MorphologyField({
  className = "",
}: {
  className?: string;
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const instanceId = useId().replace(/:/g, "");

  return (
    <motion.svg
      className={className}
      viewBox="0 0 900 520"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      data-testid="morphology-field"
    >
      <defs>
        <linearGradient
          id={`bg-${instanceId}`}
          x1="104"
          y1="46"
          x2="802"
          y2="472"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#050609" />
          <stop offset="0.5" stopColor="#0F141A" />
          <stop offset="0.82" stopColor="#110F0C" />
          <stop offset="1" stopColor="#06070A" />
        </linearGradient>

        <radialGradient
          id={`amber-${instanceId}`}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(386 268) rotate(18) scale(290 210)"
        >
          <stop offset="0" stopColor="#C9A668" stopOpacity="0.14" />
          <stop offset="0.42" stopColor="#C9A668" stopOpacity="0.06" />
          <stop offset="1" stopColor="#C9A668" stopOpacity="0" />
        </radialGradient>

        <radialGradient
          id={`cool-${instanceId}`}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(612 210) rotate(148) scale(220 186)"
        >
          <stop offset="0" stopColor="#4C6C93" stopOpacity="0.12" />
          <stop offset="0.5" stopColor="#4C6C93" stopOpacity="0.04" />
          <stop offset="1" stopColor="#4C6C93" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id={`flow-${instanceId}`}
          x1="112"
          y1="382"
          x2="876"
          y2="124"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#5C6B52" stopOpacity="0.08" />
          <stop offset="0.28" stopColor="#C9A668" stopOpacity="0.34" />
          <stop offset="0.56" stopColor="#E8E4DC" stopOpacity="0.78" />
          <stop offset="0.82" stopColor="#C9A668" stopOpacity="0.2" />
          <stop offset="1" stopColor="#C9A668" stopOpacity="0.04" />
        </linearGradient>

        <filter id={`glow-${instanceId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="900" height="520" rx="28" fill={`url(#bg-${instanceId})`} />
      <rect width="900" height="520" rx="28" fill={`url(#amber-${instanceId})`} />
      <rect width="900" height="520" rx="28" fill={`url(#cool-${instanceId})`} />

      <motion.path
        d={FLOW_PATH}
        stroke={`url(#flow-${instanceId})`}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeDasharray="110 260"
        filter={`url(#glow-${instanceId})`}
        initial={{ strokeDashoffset: 0, opacity: 0.26 }}
        animate={
          reducedMotion
            ? { opacity: 0.34, strokeDashoffset: 0 }
            : {
                strokeDashoffset: [-280, 0],
                opacity: [0.26, 0.4, 0.52, 0.44, 0.34, 0.26],
                strokeWidth: [6.2, 6.3, 6.8, 6.6, 6.3, 6.2],
              }
        }
        transition={{
          duration: CYCLE,
          repeat: Infinity,
          ease: "linear",
          times: cycleTimes,
        }}
      />

      <path
        d={FLOW_PATH}
        stroke="rgba(232,228,220,0.10)"
        strokeWidth="1.1"
        strokeDasharray="3 14"
      />

      <g>
        <motion.path
          d={CHAMBER_OUTER_PATH}
          fill="rgba(9,11,13,0.58)"
          stroke="rgba(232,228,220,0.15)"
          strokeWidth="1.1"
          style={{ transformOrigin: "center", transformBox: "fill-box" }}
          initial={{ opacity: 0.94, scale: 1 }}
          animate={
            reducedMotion
              ? { opacity: 0.9, scale: 1 }
              : {
                  opacity: [0.94, 0.9, 0.78, 0.68, 0.8, 0.9],
                  scale: [1, 1.002, 1.008, 1.012, 1.006, 1],
                }
          }
          transition={{
            duration: CYCLE,
            repeat: Infinity,
            ease: driftEase,
            times: cycleTimes,
          }}
        />

        <motion.path
          d={CHAMBER_OUTER_PATH}
          fill="none"
          stroke="rgba(232,228,220,0.1)"
          strokeWidth="1.1"
          strokeDasharray="6 18"
          animate={
            reducedMotion
              ? { opacity: 0.1, strokeDashoffset: 0 }
              : {
                  opacity: [0.16, 0.14, 0.1, 0.06, 0.08, 0.12, 0.16],
                  strokeDashoffset: [0, -18, -42, -68, -42, -18, 0],
                }
          }
          transition={{
            duration: CYCLE,
            repeat: Infinity,
            ease: driftEase,
            times: cycleTimes,
          }}
        />

        <motion.path
          d={CHAMBER_INNER_PATH}
          fill="rgba(13,17,22,0.34)"
          stroke="rgba(92,107,82,0.18)"
          strokeWidth="1"
          style={{ transformOrigin: "center", transformBox: "fill-box" }}
          initial={{ opacity: 0.9, scale: 1 }}
          animate={
            reducedMotion
              ? { opacity: 0.86, scale: 1 }
              : {
                  opacity: [0.9, 0.9, 0.86, 0.72, 0.64, 0.84],
                  scale: [1, 1, 1.002, 1.006, 1.004, 1],
                }
          }
          transition={{
            duration: CYCLE,
            repeat: Infinity,
            ease: driftEase,
            times: cycleTimes,
          }}
        />

        <motion.path
          d={RETENTION_RING_PATH}
          fill="none"
          stroke="rgba(232,228,220,0.12)"
          strokeWidth="1"
          animate={
            reducedMotion
              ? { opacity: 0.12 }
              : {
                  opacity: [0.14, 0.12, 0.09, 0.07, 0.09, 0.12, 0.14],
                }
          }
          transition={{
            duration: CYCLE,
            repeat: Infinity,
            ease: driftEase,
            times: cycleTimes,
          }}
        />

        <motion.g stroke="rgba(232,228,220,0.16)" strokeWidth="1.2" strokeLinecap="round">
          {MEMBRANE_SEGMENTS.map(([x1, y1, x2, y2], i) => {
            const localDelay = i * 0.22;
            return (
              <motion.line
                key={`memb-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                initial={{ opacity: 0.28 }}
                animate={
                  reducedMotion
                    ? { opacity: 0.26, strokeWidth: 1.1 }
                    : {
                        opacity: [0.28, 0.22, 0.14, 0.1, 0.16, 0.24, 0.28],
                        strokeWidth: [1.2, 1.14, 1.04, 0.92, 1.02, 1.1, 1.2],
                      }
                }
                transition={{
                  duration: CYCLE,
                  repeat: Infinity,
                  ease: driftEase,
                  delay: localDelay,
                  times: cycleTimes,
                }}
              />
            );
          })}
        </motion.g>

        {NUTRIENT_BEADS.map(([cx, cy, r], i) => (
          <NutrientBead
            key={`nut-${i}`}
            cx={cx}
            cy={cy}
            r={r}
            i={i}
            reduced={reducedMotion}
          />
        ))}

        {RELEASE_BEADS.map(([x, y, dx, dy, delay, r], i) => (
          <ReleasedBead
            key={`rel-${i}`}
            x={x}
            y={y}
            dx={dx}
            dy={dy}
            delay={delay}
            r={r}
            reduced={reducedMotion}
          />
        ))}
      </g>

      <g>
        {MICROBES.map(({ cx, cy, rx, ry, rotate }, i) => {
          const driftX = i % 2 === 0 ? [0, 3, -1.5, -3, 0] : [0, -3, 1.5, 3, 0];
          const driftY = i % 2 === 0 ? [0, -2, 1.5, -0.8, 0] : [0, 1.5, -2, 0.8, 0];
          return (
            <motion.g
              key={`mic-${i}`}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={
                reducedMotion
                  ? { opacity: 0.24, scale: 1 }
                  : {
                      x: driftX,
                      y: driftY,
                      opacity: [0.1, 0.24, 0.34, 0.2, 0.1],
                      scale: 1,
                    }
              }
              transition={{
                duration: CYCLE + i * 1.8,
                repeat: Infinity,
                ease: driftEase,
              }}
            >
              <MicrobeShape cx={cx} cy={cy} rx={rx} ry={ry} rotate={rotate} />
            </motion.g>
          );
        })}
      </g>

      <g>
        {ANNOTATIONS.map((annotation) => (
          <AnnotationChip key={annotation.id} reduced={reducedMotion} {...annotation} />
        ))}
      </g>
    </motion.svg>
  );
});