import { Link } from "react-router-dom";
import ProjectVideo from "@/components/ProjectVideo";
import { type Project, tileAspect } from "@/data/projects";

// Which biomimicry texture stands in for a project that has no image yet.
const PLACEHOLDER_TEXTURE: Record<string, string> = {
  nimbus: "",
  "cal-nino": "texture-ripple",
  noema: "texture-wing",
};

// One gallery tile: the project's video (its `backdrop`) or thumbnail shown
// whole at its own shape, with a quiet caption underneath — title, tagline
// and tags.
const Tile = ({ project }: { project: Project }) => {
  const video = project.backdrop?.type === "video" ? project.backdrop : undefined;
  const image = project.backdrop?.type === "image" ? project.backdrop.src : project.thumbnail;

  return (
    <Link to={`/${project.slug}`} className="group block">
      <div
        className="relative aspect-[var(--ar)] overflow-hidden bg-paper-sunk"
        style={{ "--ar": tileAspect(project) } as React.CSSProperties}
      >
        <div className="photocopy tonal absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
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

      <div className="mt-3 border-t border-line pt-3 transition-colors group-hover:border-moss">
        <span className="block text-[15px] font-semibold tracking-[-0.015em] transition-colors group-hover:text-moss">
          {project.title}
        </span>
        <p className="mt-0.5 text-[13px] leading-5 text-ink-muted">{project.tagline}</p>
        <p className="mt-2 font-mono text-[10px] uppercase leading-4 tracking-[0.08em] text-ink-muted/80">
          {project.tags.join("  ·  ")}
        </p>
      </div>
    </Link>
  );
};

export default Tile;
