import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import MarginNote from "@/components/MarginNote";
import ProjectVideo from "@/components/ProjectVideo";
import type { ProcessStep } from "@/data/projects";

// A project's process as a path: each step's photos with its text beside
// them, alternating sides, threaded together by one line that draws itself as
// you scroll and brings each step in as it arrives. After the process spread
// Navya shared; square corners and a hairline, in the biomimicry system.
//
// Each project gets its own variation of the layout (which side it starts on,
// how wide each step is, the spacing, how the line swings between steps),
// drawn from a random sequence seeded by the project's slug. So a project
// always looks the same, but no two projects look alike.

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// A small seeded random number generator (mulberry32), so the "random"
// layout is the same on every visit.
const seeded = (seed: string) => {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

type StepLayout = {
  right: boolean;
  mediaCol: string; // grid-column on desktop
  textCol: string;
  textAlign: "start" | "center" | "end";
  gap: number; // rem above this step on desktop
  maxH: number; // vh cap on the photos' height
  // How the line leaves this step for the next: how far down the curve's
  // handles reach (as a share of the gap) and how far they swing sideways.
  k1: number;
  k2: number;
  dx1: number;
  dx2: number;
};

const planLayout = (seed: string, count: number): StepLayout[] => {
  const r = seeded(seed);
  const startRight = r() < 0.5;
  return Array.from({ length: count }, (_, i) => {
    const right = startRight ? i % 2 === 0 : i % 2 === 1;
    const span = 6 + Math.floor(r() * 3); // 6 to 8 columns
    const inset = span < 8 && r() < 0.5 ? 1 : 0; // sometimes off the edge
    let mediaStart: number;
    let textStart: number;
    let textSpan: number;
    if (right) {
      mediaStart = 13 - span - inset;
      textStart = 1;
      textSpan = Math.min(4, mediaStart - 2);
    } else {
      mediaStart = 1 + inset;
      textStart = mediaStart + span + 1;
      textSpan = Math.min(4, 13 - textStart);
    }
    return {
      right,
      mediaCol: `${mediaStart} / span ${span}`,
      textCol: `${textStart} / span ${textSpan}`,
      textAlign: (["start", "center", "end"] as const)[Math.floor(r() * 3)],
      gap: 7 + r() * 6,
      maxH: 56 + r() * 16,
      k1: 0.3 + r() * 0.6,
      k2: 0.3 + r() * 0.6,
      dx1: (r() - 0.5) * 240,
      dx2: (r() - 0.5) * 240,
    };
  });
};

// The line runs down through the middle of each step's photos (hidden behind
// them), then swings across the gap to the next step, each swing shaped by
// that step's layout.
const buildPath = (
  boxes: { x: number; top: number; bottom: number }[],
  layout: StepLayout[],
  height: number,
) => {
  if (!boxes.length) return "";
  const first = boxes[0];
  let d = `M ${first.x} 0 L ${first.x} ${first.top}`;
  boxes.forEach((b, i) => {
    d += ` L ${b.x} ${b.bottom}`;
    const next = boxes[i + 1];
    const l = layout[i];
    if (next && l) {
      const gap = next.top - b.bottom;
      d += ` C ${b.x + l.dx1} ${b.bottom + gap * l.k1} ${next.x + l.dx2} ${next.top - gap * l.k2} ${next.x} ${next.top}`;
    }
  });
  return `${d} L ${boxes[boxes.length - 1].x} ${height}`;
};

// Four or more pieces wrap into two rows (five as three over two), so none
// of them gets too small.
const toRows = <T,>(items: T[]): T[][] =>
  items.length <= 3 ? [items] : [items.slice(0, Math.ceil(items.length / 2)), items.slice(Math.ceil(items.length / 2))];

const StepMedia = ({
  media,
  quotes,
  alt,
  align,
  maxH,
  rowRef,
}: {
  media: ProcessStep["media"];
  quotes?: ProcessStep["quotes"];
  alt: string;
  align: "left" | "right";
  maxH: number;
  // The line is threaded through this block, so it's measured.
  rowRef: (el: HTMLDivElement | null) => void;
}) => {
  const rows = toRows(media);
  // Pieces in a row share one height: each grows in proportion to its width /
  // height. The whole block (every row, the gaps between them and any quotes)
  // fits in `maxH` of the screen, so a step's media and text can be seen
  // together without scrolling.
  const gaps = (rows.length - 1) * 16;
  const quoteSpace = quotes ? "14rem" : "0px";
  const rowH = `min((${maxH}vh - ${gaps}px - ${quoteSpace}) / ${rows.length}, ${600 / rows.length}px)`;
  const rowMax = (row: typeof media) =>
    `calc(${row.reduce((sum, m) => sum + m.aspect, 0)} * ${rowH})`;
  const side = align === "right" ? "ml-auto" : "";
  return (
    <div
      ref={rowRef}
      className={`flex flex-col gap-3 md:gap-4 ${side}`}
      style={{ maxWidth: `max(${[...rows.map(rowMax), ...(quotes ? ["44rem"] : [])].join(", ")})` }}
    >
      {rows.map((row, r) => (
        <div key={r} className={`flex w-full items-start gap-3 md:gap-4 ${side}`} style={{ maxWidth: rowMax(row) }}>
          {row.map((m) => (
            <div
              key={m.src}
              className="min-w-0 bg-paper-sunk"
              style={{ flex: `${m.aspect * 100} 1 0%`, aspectRatio: m.aspect }}
            >
              <div className="photocopy tonal h-full w-full">
                {m.type === "video" ? (
                  <ProjectVideo
                    src={m.src}
                    poster={m.poster}
                    className="h-full w-full"
                    videoClassName="h-full w-full object-cover"
                  />
                ) : (
                  <img src={m.src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
                )}
              </div>
            </div>
          ))}
        </div>
      ))}
      {quotes && (
        <div className="relative mt-4 grid gap-8 border-t border-line bg-paper pt-6 sm:grid-cols-3 md:mt-6 md:gap-6">
          {quotes.map((q) => (
            <figure key={q.text} className="bg-paper">
              <blockquote className="text-base leading-6 tracking-[-0.01em] text-ink">
                “{q.text}”
              </blockquote>
              <figcaption className="mt-4">
                <span className="block text-sm font-semibold text-ink">{q.by}</span>
                <span className="label mt-1 block text-ink-muted">{q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
};

const ProcessLine = ({
  steps,
  title,
  seed,
}: {
  steps: ProcessStep[];
  title: string;
  // Usually the project's slug: picks this project's variation of the layout.
  seed: string;
}) => {
  const layout = useMemo(() => planLayout(seed, steps.length), [seed, steps.length]);
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [path, setPath] = useState({ d: "", w: 0, h: 0 });
  const reduce = useReducedMotion();

  // The line draws from the top of the section to the bottom as it scrolls
  // past the middle of the screen.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 55%", "end end"],
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // Measure where each step's photos sit, and redraw the line whenever the
  // layout changes (resizing, images loading).
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    // Offsets rather than screen boxes, so the steps' entrance slide (a
    // transform) doesn't throw the line off.
    const measure = () => {
      const boxes = mediaRefs.current
        .filter((el): el is HTMLDivElement => !!el)
        .map((el) => {
          let top = 0;
          let left = 0;
          for (let n: HTMLElement | null = el; n && n !== section; n = n.offsetParent as HTMLElement | null) {
            top += n.offsetTop;
            left += n.offsetLeft;
          }
          return { x: left + el.offsetWidth / 2, top, bottom: top + el.offsetHeight };
        });
      const w = section.offsetWidth;
      const h = section.offsetHeight;
      setPath({ d: buildPath(boxes, layout, h), w, h });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    mediaRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [steps, layout]);

  const reveal = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 0.7, ease: EASE_OUT, delay },
        };

  return (
    <section ref={sectionRef} className="relative px-4 pb-32 md:px-8">
      {/* The line, behind everything. */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 ${path.w || 1} ${path.h || 1}`}
        preserveAspectRatio="none"
      >
        <motion.path
          d={path.d}
          fill="none"
          className="stroke-ink"
          strokeWidth={1.5}
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength: drawn }}
        />
      </svg>

      <ol className="relative pt-16 md:pt-24">
        {steps.map((step, i) => {
          const l = layout[i];
          // A lone photo is narrower than its columns, which would leave a hole
          // between it and the text. So a single piece and its text sit side by
          // side in the middle instead, and the space goes to the edges.
          const lone = step.media.length === 1 && !step.quotes;
          const media = (
            <motion.div
              {...reveal()}
              className={`relative ${lone ? "w-full shrink-0 md:w-auto" : "md:row-start-1 md:[grid-column:var(--media-col)]"}`}
              style={lone ? { width: `min(100%, calc(${step.media[0].aspect} * min(${l.maxH}vh, 600px)))` } : undefined}
            >
              <StepMedia
                media={step.media}
                quotes={step.quotes}
                alt={`${title}, ${step.title}`}
                align={l.right ? "right" : "left"}
                maxH={l.maxH}
                rowRef={(el) => {
                  mediaRefs.current[i] = el;
                }}
              />
            </motion.div>
          );
          const text = (
            <motion.div
              {...reveal(0.15)}
              className={`relative bg-paper py-2 md:[align-self:var(--text-align)] ${
                lone ? "md:w-[22rem] md:shrink-0" : "md:row-start-1 md:[grid-column:var(--text-col)]"
              }`}
            >
              <h3 className="text-[clamp(26px,2.3vw,34px)] font-normal leading-[1.05] tracking-[-0.04em]">{step.title}</h3>
              <p className="mt-3 max-w-[40ch] text-base leading-[26px] text-ink-muted">{step.body}</p>
              {step.note && <MarginNote note={step.note} className="ml-6 mt-3" />}
            </motion.div>
          );
          return (
            <li
              key={step.title}
              // Hovering anywhere on a step brings all of its photos back to
              // colour together.
              className={`group ${
                lone
                  ? "flex flex-col gap-6 md:flex-row md:items-center md:justify-center md:gap-16"
                  : "grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-x-6"
              } ${i > 0 ? "mt-24 md:mt-[var(--gap)]" : ""}`}
              style={
                {
                  "--gap": `${l.gap}rem`,
                  "--media-col": l.mediaCol,
                  "--text-col": l.textCol,
                  "--text-align": l.textAlign,
                } as React.CSSProperties
              }
            >
              {lone && l.right ? (
                <>
                  {text}
                  {media}
                </>
              ) : (
                <>
                  {media}
                  {text}
                </>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default ProcessLine;
