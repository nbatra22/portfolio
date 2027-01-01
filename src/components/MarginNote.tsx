import { motion, useReducedMotion } from "framer-motion";

// A handwritten note in the margin, after the marker scrawls on void.photo:
// a vein-like stroke (from dragonfly and butterfly wings) curling up from the note to the text
// above it, the way you'd annotate a printout. Used under process steps and
// beside projects on the home page. It draws itself in the first time it's
// seen. The strokes are stand-ins: swap them for traced pen strokes later.
//
// Each note gets one of several arrows and its own tilt, picked from its text,
// so no two notes look stamped from the same drawing, but a note always looks
// the same. Every arrow starts bottom right (by the note) and points up at
// the text.
const ARROWS: string[][] = [
  // A dragonfly wing's leading vein, crossed by the short veins between its
  // cells.
  ["M44 32 C30 34 14 28 10 6", "M35 29 L37 37", "M25 26 L27 34", "M16 20 L21 25", "M4 13 L10 5 L16 12"],
  // Two parallel veins joined by cross-veins, like the edge of a wing.
  ["M44 29 C32 31 19 25 13 6", "M44 36 C30 38 14 32 7 11", "M35 30 L34 37", "M25 28 L22 34", "M16 20 L11 25", "M7 12 L13 4 L19 11"],
  // A butterfly vein, branching outward as it runs.
  ["M44 34 C28 34 16 26 11 6", "M31 33 C31 27 35 23 40 21", "M20 27 C22 21 26 18 31 17", "M5 12 L11 5 L17 12"],
  // Nearly straight, with a knot where veins meet.
  ["M42 35 L31 25 Q23 17 15 8", "M31 25 c-4 -1 -4 -6 1 -6 c4 0 4 5 -1 6", "M10 16 L14 7 L23 9"],
  // A wide hook cut into cells.
  ["M46 26 C22 32 8 26 10 4", "M36 24 L37 32", "M25 25 L25 33", "M15 20 L9 24", "M5 10 L10 3 L15 9"],
  // Gone over twice, like a marker that caught.
  ["M44 33 C28 36 16 30 12 8", "M41 30 C29 33 19 27 15 10", "M7 14 L12 6 L18 12"],
];
const TILTS = [-4, -2, -6, 2, -1, -5, 3];

// A small string hash. The salts below were picked so that every note on
// the site gets a different arrow and tilt from its neighbours.
const pick = (text: string, salt: number, n: number) => {
  let h = salt >>> 0;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 2654435761) >>> 0;
  h ^= h >>> 15;
  h = Math.imul(h, 2246822519) >>> 0;
  h ^= h >>> 13;
  return (h >>> 0) % n;
};

// Which way the arrow points. The drawings all point up and to the left;
// the other directions mirror them: "right" puts the arrow after the note,
// pointing up and right; "down" flips it to point down and left.
type Point = "up" | "right" | "down";
const POINT: Record<Point, { svg: string; after: boolean; text: string }> = {
  up: { svg: "", after: false, text: "pt-5" },
  right: { svg: "-scale-x-100", after: true, text: "pt-5" },
  down: { svg: "-scale-y-100", after: false, text: "pt-0" },
};

const MarginNote = ({
  note,
  point = "up",
  className = "",
}: {
  note: string;
  point?: Point;
  className?: string;
}) => {
  const dir = POINT[point];
  const reduce = useReducedMotion();
  const arrow = ARROWS[pick(note, 209, ARROWS.length)];
  const tilt = TILTS[pick(note, 53, TILTS.length)];
  const inView = { once: true, amount: 0.8 } as const;
  const draw = (i: number) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: inView,
          transition: { duration: 0.6, ease: "easeInOut" as const, delay: 0.4 + i * 0.1 },
        };
  return (
    <div
      className={`flex origin-left items-start gap-1.5 ${dir.after ? "flex-row-reverse" : ""} ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <svg aria-hidden="true" viewBox="0 0 48 40" className={`h-11 w-[3.25rem] shrink-0 overflow-visible ${dir.svg}`} fill="none">
        {arrow.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            className="stroke-ink"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...draw(i)}
          />
        ))}
      </svg>
      <motion.span
        className={`font-hand whitespace-pre ${dir.text} text-[30px] leading-[0.85] text-ink`}
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: inView,
              transition: { duration: 0.3, delay: 1 },
            })}
      >
        {note}
      </motion.span>
    </div>
  );
};

export default MarginNote;
