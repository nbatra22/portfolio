import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ProjectVideo from "@/components/ProjectVideo";
import { type FunItem, INSTAGRAM_URL, funItems } from "@/data/fun";

// Placeholder frames cycle through the three biomimicry textures.
const PLACEHOLDERS = ["", "texture-ripple", "texture-wing"];

// Two shots of one piece, cut back and forth like a two-frame GIF. Both stay
// mounted so the swap never waits on a load. Holds still on the first shot
// when the visitor prefers reduced motion.
const Flipper = ({ srcs, title }: { srcs: [string, string]; title: string }) => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setShown((v) => 1 - v), 1200);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="relative h-full w-full">
      {srcs.map((src, k) => (
        <img
          key={src}
          src={src}
          alt={k === 0 ? title : ""}
          aria-hidden={k === 0 ? undefined : true}
          className={`absolute inset-0 h-full w-full object-cover ${shown === k ? "visible" : "invisible"}`}
          loading="lazy"
        />
      ))}
    </div>
  );
};

// A static frame: Fun is for looking, not clicking, so nothing here reacts
// to the pointer.
const FunFrame = ({ item, i }: { item: FunItem; i: number }) => (
  <figure className="m-0 h-full">
    {/* Frame height follows the strip (whatever the screen leaves), less
        room for the caption; width follows from the 3:4 shape (or the piece's
        own shape when it's shown whole). Pieces keep
        their real colour, just slightly muted. */}
    <div
      className={`h-[calc(100%-3.5rem)] ${item.vivid ? "" : "[filter:saturate(.82)_contrast(.97)]"}`}
      style={{ aspectRatio: item.aspect ?? 3 / 4 }}
    >
      {Array.isArray(item.src) ? (
        <Flipper srcs={item.src} title={item.title} />
      ) : item.src ? (
        item.type === "video" ? (
          <ProjectVideo
            src={item.src}
            className="h-full w-full"
            videoClassName="h-full w-full object-cover"
          />
        ) : (
          <img src={item.src} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
        )
      ) : (
        <div
          className={`texture ${PLACEHOLDERS[i % 3]} flex h-full w-full items-end bg-paper-sunk p-3 [--texture-opacity:0.3]`}
        >
          <span className="label text-ink-muted">Image to come</span>
        </div>
      )}
    </div>
    <figcaption className="mt-3 text-center">
      <span className="block text-sm font-semibold tracking-[-0.01em]">{item.title}</span>
      <span className="label mt-0.5 block text-ink-muted">{item.medium}</span>
    </figcaption>
  </figure>
);

// One screen, no vertical scroll: a sideways-scrolling strip of frames that
// fills whatever height is left, centred arrow controls, and a large title
// band — after the gallery reference Navya shared.
const Fun = () => {
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollStrip = (direction: 1 | -1) => {
    const strip = stripRef.current;
    if (!strip) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollBy({
      left: direction * strip.clientWidth * 0.8,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <main className="flex h-[100svh] w-full flex-col overflow-hidden bg-paper pt-14 text-ink">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 pb-5 pt-8 md:px-8 md:pt-10">
        <span className="label text-ink-muted">Side projects, sketches &amp; things I make for fun</span>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="label shrink-0 text-moss underline-offset-4 hover:underline"
        >
          More on Instagram ↗
        </a>
      </div>

      <div
        ref={stripRef}
        className="no-scrollbar flex min-h-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 md:scroll-px-8 md:px-8"
        tabIndex={0}
        aria-label="Fun projects, scroll sideways"
      >
        {funItems.map((item, i) => (
          <div
            key={`${item.title}-${i}`}
            className="h-full shrink-0 snap-start"
          >
            <FunFrame item={item} i={i} />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 px-4 py-4 md:px-8">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => scrollStrip(dir)}
            aria-label={dir === -1 ? "Previous" : "Next"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-ink-muted transition-colors hover:border-moss hover:text-moss"
          >
            {dir === -1 ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
          </button>
        ))}
      </div>

      <div className="flex items-end justify-end border-t border-line px-4 pb-6 pt-4 md:px-8 md:pb-8">
        <h1 className="font-display text-[clamp(40px,min(8vw,11vh),112px)] font-normal uppercase leading-[0.85] tracking-[-0.04em]">
          Fun
        </h1>
      </div>
    </main>
  );
};

export default Fun;
