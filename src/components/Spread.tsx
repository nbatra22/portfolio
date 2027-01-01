import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Colophon from "@/components/Colophon";
import MarginNote from "@/components/MarginNote";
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
  notes = false,
  className = "",
}: {
  project: Project;
  maxH?: string;
  // Where the colophon hangs: under the photo's right edge, beside its
  // bottom-right corner, or beside its left side where there's no room below.
  colophon?: "below" | "right" | "left";
  // Show the project's margin notes under a "left" colophon, in the open
  // space beside the photo, instead of under the tags.
  notes?: boolean;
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
        <div className="photocopy tonal stark absolute inset-0 transition-transform duration-700 ease-out group-[.is-hot]:scale-[1.02] motion-reduce:transition-none motion-reduce:group-[.is-hot]:scale-100">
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
      {/* The project's colophon hangs by the photo, as on void.photo; it
          takes no room in the layout. It's part of the photo's link, so
          hovering it lights the project up and clicking it opens it. */}
      <div
        className={`absolute hidden w-max max-w-[24rem] transition-colors group-[.is-hot]:[&_*]:!text-moss md:block ${
          colophon === "left"
            ? "bottom-[38%] right-full mr-6 text-right"
            : colophon === "right"
              ? "bottom-0 left-full ml-6 max-w-[20rem]"
              : "right-0 top-full mt-3"
        }`}
      >
        <Colophon
          project={project}
          lines={[project.tagline, project.style.toUpperCase(), project.tags.join(" / ").toUpperCase()]}
          specs={[["Dates", project.dates]]}
          className={
            colophon === "left"
              ? "!text-right [&_p]:!ml-auto [&_p]:!mr-0"
              : colophon === "right"
                ? "!text-left [&_p]:!ml-0"
                : ""
          }
        />
        {notes && project.notes?.map((note) => (
          <MarginNote key={note} note={note} point="right" className="ml-auto mt-8 w-fit" />
        ))}
      </div>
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
      {/* The tagline lives in the colophon by the photo on desktop; on
          phones, where there's no colophon, it stays here. */}
      <motion.p
        {...reveal(FADE_UP.from, FADE_UP.to, { delay: 0.25 })}
        className={`text-ink-muted md:hidden ${
          lead ? "mt-3 max-w-[32ch] text-lg leading-snug" : "mt-2 text-sm leading-snug"
        }`}
      >
        {project.tagline}
      </motion.p>
    </Link>
  );
};

// Under a project's title: its boxed button with the handwritten notes
// beside it, and on phones its tags.
export const SpreadTags = ({
  project,
  notes = "below",
  className = "",
}: {
  project: Project;
  // Which of the project's notes sit by the button: all of them, none (when
  // they're placed elsewhere on the page), or just the ones listed.
  notes?: "below" | "none" | string[];
  className?: string;
}) => {
  const { isHot, handlers } = useLinkedHover(project.slug);
  const reveal = useReveal();
  const shown =
    notes === "none"
      ? []
      : (project.notes ?? []).filter((note) => notes === "below" || notes.includes(note));
  return (
    <div className={className}>
      {/* The boxed button, with the handwritten notes scrawled just to its
          right, the way "JUST OUT" sits by the buttons on void.photo. */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <motion.div {...reveal(FADE_UP.from, FADE_UP.to, { delay: 0.25 })}>
          <Link
            to={`/${project.slug}`}
            {...handlers}
            className={`box-button ${isHot ? "!bg-ink !text-paper" : ""}`}
          >
            View project
          </Link>
        </motion.div>
        {shown.map((note, i) => (
          <MarginNote
            key={note}
            note={note}
            className={i === 0 ? "-mb-2 whitespace-nowrap" : "-mb-2 ml-6 basis-full"}
          />
        ))}
      </div>
      {/* On phones the tags are listed here; on desktop they're in the
          colophon by the photo. */}
      <ul
        onMouseEnter={handlers.onMouseEnter}
        onMouseLeave={handlers.onMouseLeave}
        className="mt-5 w-fit space-y-2 font-mono text-[10px] uppercase leading-4 tracking-[0.08em] text-ink-muted md:hidden"
      >
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </div>
  );
};
