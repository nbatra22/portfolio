import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Colophon from "@/components/Colophon";
import ProjectVideo from "@/components/ProjectVideo";
import { type Project, tileAspect } from "@/data/projects";
import { useLinkedHover } from "@/lib/linkedHover";
import { FADE_UP, useReveal } from "@/lib/reveal";

// The two halves of a gallery "spread": a project's photo and the text that
// sits somewhere beside it. The home page places them on an editorial grid,
// each pair a little differently, after the void.photo reference.

// Which biomimicry texture stands in for a project that has no image yet.
const PLACEHOLDER_TEXTURE: Record<string, string> = {
  nimbus: "",
  "cal-nino": "texture-ripple",
  noema: "texture-wing",
};

// The project's video (its `backdrop`) or thumbnail, shown whole at its own
// shape in the tonal photocopy treatment; colour comes back while
// the project is hovered (see useLinkedHover).
// On desktop it's never taller than `maxH`, so a project's photo and the
// things placed beside it all fit on screen at once.
export const SpreadPhoto = ({
  project,
  maxH = "calc(100svh - 9rem)",
  colophon = "below",
  className = "",
}: {
  project: Project;
  maxH?: string;
  // Where the colophon hangs: under the photo's right edge, or beside its
  // bottom-left corner where there's no room below.
  colophon?: "below" | "left";
  className?: string;
}) => {
  const video =
    project.backdrop?.type === "video" ? project.backdrop : undefined;
  const image =
    project.backdrop?.type === "image"
      ? project.backdrop.src
      : project.thumbnail;
  const ar = tileAspect(project);
  const { isHot, handlers } = useLinkedHover(project.slug);

  return (
    <Link
      to={`/${project.slug}`}
      {...handlers}
      className={`group relative block w-full md:max-w-[var(--photo-max)] ${isHot ? "is-hot" : ""} ${className}`}
      style={{ "--photo-max": `calc(${maxH} * ${ar})` } as React.CSSProperties}
      aria-label={project.title}
    >
      <div
        className="relative aspect-[var(--ar)] overflow-hidden bg-paper-sunk"
        style={{ "--ar": ar } as React.CSSProperties}
      >
        <div className="photocopy tonal absolute inset-0 transition-transform duration-700 ease-out group-[.is-hot]:scale-[1.02] motion-reduce:transition-none motion-reduce:group-[.is-hot]:scale-100">
          {video ? (
            <ProjectVideo
              src={video.src}
              poster={video.poster}
              className="h-full w-full"
              videoClassName="h-full w-full object-cover"
            />
          ) : image ? (
            <img
              src={image}
              alt={`${project.title}: ${project.tagline}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div
              className={`texture ${PLACEHOLDER_TEXTURE[project.slug] ?? ""} flex h-full w-full items-end p-4 [--texture-opacity:0.28]`}
            >
              <span className="label text-ink-muted">Project to come</span>
            </div>
          )}
        </div>
      </div>
      {/* The project's colophon hangs just under the photo's right edge, as
          on void.photo; it takes no room in the layout. */}
      <Colophon
        project={project}
        specs={[
          ["Dates", project.dates],
          ...(project.process ? ([["Steps", String(project.process.length)]] as [string, string][]) : []),
        ]}
        className={`pointer-events-none absolute hidden whitespace-nowrap md:block ${
          colophon === "left" ? "bottom-[38%] right-full mr-5 !text-right" : "right-0 top-full mt-3"
        }`}
      />
    </Link>
  );
};

// The text for a photo: the project's name as the title, its one-line
// description under it. "lead" is the big VOID-style version, "compact" a
// smaller note. It lights up together with its photo (see useLinkedHover).
export const SpreadCaption = ({
  project,
  size = "lead",
  className = "",
}: {
  project: Project;
  size?: "lead" | "compact";
  className?: string;
}) => {
  const { isHot, handlers } = useLinkedHover(project.slug);
  const reveal = useReveal();
  const lead = size === "lead";
  return (
    <Link
      to={`/${project.slug}`}
      {...handlers}
      className={`group block ${isHot ? "is-hot" : ""} ${className}`}
    >
      <motion.h3
        {...reveal(FADE_UP.from, FADE_UP.to, { delay: 0.15 })}
        className={`transition-colors group-[.is-hot]:text-moss ${
          lead
            ? "text-[clamp(34px,3.4vw,52px)] font-normal leading-[1] tracking-[-0.045em]"
            : "text-[28px] font-normal leading-tight tracking-[-0.035em]"
        }`}
      >
        {project.title}
      </motion.h3>
      <motion.p
        {...reveal(FADE_UP.from, FADE_UP.to, { delay: 0.25 })}
        className={`text-ink-muted ${
          lead
            ? "mt-3 max-w-[32ch] text-[clamp(16px,1.35vw,20px)] leading-snug"
            : "mt-2 text-sm leading-snug"
        }`}
      >
        {project.tagline}
      </motion.p>
    </Link>
  );
};

// Tags as a short stacked list, like the fine print beside the VOID offer.
// Hovering them lights the project up too.
export const SpreadTags = ({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) => {
  const { handlers } = useLinkedHover(project.slug);
  const reveal = useReveal();
  return (
    <ul
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      className={`w-fit space-y-2 font-mono text-[10px] uppercase leading-4 tracking-[0.08em] text-ink-muted ${className}`}
    >
      {/* One after another, just after the title. */}
      {project.tags.map((tag, i) => (
        <motion.li key={tag} {...reveal({ opacity: 0 }, { opacity: 1 }, { duration: 0.4, delay: 0.35 + i * 0.05 })}>
          {tag}
        </motion.li>
      ))}
    </ul>
  );
};
