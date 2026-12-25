import { motion, useReducedMotion } from "framer-motion";

// MYAH's face: a small night-dark orb ringed with the site's wood-grain
// contour lines (turning slowly in sage) and two round eyes that blink.
// While she's thinking the eyes glance side to side. It keeps its night
// colours in both themes, like a little character rather than a UI icon.

const CORE = "#0d0e0c";
const SAGE = "#8e9c66";
const BONE = "#e8e3d8";

// A ring that wobbles a little, like a growth ring rather than a circle.
const ring = (r: number, wobble: number, seed: number) => {
  const steps = 48;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const rr = r + Math.sin(a * 3 + seed) * wobble + Math.sin(a * 5 + seed * 2) * wobble * 0.5;
    const x = 50 + Math.cos(a) * rr;
    const y = 50 + Math.sin(a) * rr;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return `${d}Z`;
};

const RINGS = [
  { d: ring(45, 1.4, 0.3), o: 0.7 },
  { d: ring(39, 1.6, 1.9), o: 0.5 },
  { d: ring(33, 1.3, 3.1), o: 0.32 },
];

const MyahFace = ({
  size = 40,
  thinking = false,
  blink = true,
  className = "",
}: {
  size?: number;
  thinking?: boolean;
  // Off while the chat is open: she holds still while you talk.
  blink?: boolean;
  className?: string;
}) => {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle cx="50" cy="51" r="49" fill={CORE} />
      <g
        className="motion-safe:animate-[spin_24s_linear_infinite]"
        style={{ transformOrigin: "50px 50px" }}
      >
        {RINGS.map((r, i) => (
          <path key={i} d={r.d} fill="none" stroke={SAGE} strokeWidth="2" strokeOpacity={r.o} />
        ))}
      </g>
      <motion.g
        animate={
          reduce
            ? undefined
            : thinking
              ? { x: [0, -5, 5, 0] }
              : { x: 0 }
        }
        transition={thinking ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
      >
        {/* Round, wide-set eyes, so it reads as a face, not a pause icon. */}
        {[37, 63].map((cx) => (
          <motion.ellipse
            key={cx}
            cx={cx}
            cy="51"
            rx="8"
            ry="10.5"
            fill={BONE}
            style={{ transformOrigin: `${cx}px 51px` }}
            animate={reduce || !blink ? { scaleY: 1 } : { scaleY: [1, 1, 0.1, 1, 1] }}
            transition={
              reduce || !blink
                ? { duration: 0.15 }
                : { duration: 4.2, times: [0, 0.9, 0.93, 0.96, 1], repeat: Infinity }
            }
          />
        ))}
      </motion.g>
    </svg>
  );
};

export default MyahFace;
