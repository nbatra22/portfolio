import { motion } from "framer-motion";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import HangTag from "@/components/HangTag";
import Tags from "@/components/Tags";
import Colophon from "@/components/Colophon";
import ProcessLine from "@/components/ProcessLine";
import ProjectVideo from "@/components/ProjectVideo";
import NotFound from "@/pages/NotFound";
import {
  findProject,
  projectIndexLabel,
  projects,
  type ProjectMedia,
} from "@/data/projects";

const MediaPrint = ({ media, alt }: { media: ProjectMedia; alt: string }) => (
  <figure className="m-0 mb-12 break-inside-avoid">
    <div className="photocopy">
      {media.type === "video" ? (
        <ProjectVideo
          src={media.src}
          className="w-full"
          videoClassName="block h-auto w-full"
        />
      ) : (
        <img src={media.src} alt={alt} className="block h-auto w-full" loading="lazy" />
      )}
    </div>
    <figcaption className="mt-3 border-b border-line pb-3">
      <span className="label text-ink-muted">{alt}</span>
    </figcaption>
  </figure>
);

const Project = () => {
  const { slug } = useParams();
  const project = findProject(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) return <NotFound />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main className="w-full bg-paper text-ink">
      {/* Header: title on a faint wing-venation texture, hang tag beside it */}
      <section className="texture texture-wing px-4 pb-16 pt-24 [--texture-opacity:0.18] md:px-8 md:pb-24 md:pt-32">
        <Link
          to={`/#${project.kind === "case-study" ? "case-studies" : "experiments"}`}
          className="label text-ink-muted transition-colors hover:text-moss">
          ← All work
        </Link>
        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <p className="label text-ink-muted">
              {projectIndexLabel(project)} / {project.year}
            </p>
            <h1 className="mt-3 font-display text-[clamp(56px,11vw,144px)] font-extrabold leading-[0.88] tracking-[-0.04em]">
              {project.title}
            </h1>
            <p className="mt-4 text-2xl font-semibold tracking-[-0.015em]">{project.tagline}</p>
            <Tags tags={project.tags} className="mt-4" />
            <p className="mt-4 max-w-[64ch] text-base leading-[26px] text-ink-muted">
              {project.description}
            </p>
          </motion.div>
          <HangTag project={project} className="shrink-0 rotate-[1.5deg]" />
        </div>
      </section>

      {/* A project with a process tells its story along the line; the rest
          show their photos in a grid. */}
      {project.process ? (
        <>
          <ProcessLine steps={project.process} title={project.title} seed={project.slug} />
          {/* The process closes on its colophon, like the back of a book. */}
          <Colophon
            project={project}
            specs={[
              ["Steps", String(project.process.length)],
              ["Images", String(project.process.flatMap((s) => s.media).filter((m) => m.type === "image").length)],
              ["Video", String(project.process.flatMap((s) => s.media).filter((m) => m.type === "video").length)],
              ["Dates", project.dates],
            ]}
            className="px-4 pb-20 pt-12 md:pb-28"
          />
        </>
      ) : (
        <section className="px-4 pb-24 md:px-8">
          {project.media.length > 0 ? (
            <div className="mt-12 columns-1 gap-6 md:columns-2">
              {project.media.map((m) => (
                <MediaPrint key={m.src} media={m} alt={project.title} />
              ))}
            </div>
          ) : (
            <div className="texture mt-12 flex aspect-[16/7] items-end bg-paper-sunk p-6 [--texture-opacity:0.2]">
              <span className="label text-ink-muted">Case study in progress</span>
            </div>
          )}
        </section>
      )}

      {/* Next project */}
      <Link
        to={`/${next.slug}`}
        className="group flex items-baseline justify-between gap-6 border-t border-line px-4 py-10 md:px-8"
      >
        <span className="label text-ink-muted">Next</span>
        <span className="font-display text-4xl font-bold tracking-[-0.03em] transition-colors group-hover:text-moss md:text-6xl">
          {next.title} →
        </span>
      </Link>

    </main>
  );
};

export default Project;
