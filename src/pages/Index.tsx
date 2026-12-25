import { motion } from "framer-motion";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Tile from "@/components/Tile";
import IndexSection from "@/components/IndexSection";
import { type Project, caseStudies, experiments, tileAspect } from "@/data/projects";
import { setActiveSection } from "@/lib/activeSection";

// A row of tiles that all share one height: each tile's width grows with its
// photo's aspect ratio (flex-grow = aspect), so with the gaps taken out every
// photo is shown whole at its own shape. On mobile the tiles stack.
const TileRow = ({ projects, className = "" }: { projects: Project[]; className?: string }) => (
  <div className={`flex flex-col gap-14 md:flex-row md:gap-10 lg:gap-16 ${className}`}>
    {projects.map((project) => (
      <div
        key={project.slug}
        className="min-w-0 md:[flex:var(--ar)_1_0%]"
        style={{ "--ar": tileAspect(project) } as React.CSSProperties}
      >
        <Tile project={project} />
      </div>
    ))}
  </div>
);

// Home-page sections the nav breadcrumb tracks, in page order.
const SECTIONS = [
  { id: "case-studies", label: "Case studies" },
  { id: "experiments", label: "Experiments" },
  { id: "index", label: "Index" },
];
// A section is "current" once its top rises past this share of the screen
// height, so the label switches as soon as a group is in view rather than
// only when it reaches the nav bar.
const REFERENCE_SHARE = 0.6;

const Index = () => {
  const location = useLocation();

  // /index lands on the Index section; /#work (the project pages' back
  // link) on the gallery; anything else at the top.
  useEffect(() => {
    const target =
      location.pathname === "/index" ? "index" : location.hash.slice(1);
    const el = target ? document.getElementById(target) : null;
    if (el) {
      el.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  // Scroll-spy for the nav breadcrumb: the last section whose top has
  // crossed the reference line is the current one ("" over the hero).
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const line = window.innerHeight * REFERENCE_SHARE;
      let label = "";
      for (const { id, label: l } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) label = l;
      }
      setActiveSection(label);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      setActiveSection("");
    };
  }, []);

  return (
    <main className="relative w-full bg-paper text-ink">
      {/* Hero: the wordmark on a faint wood-grain contour. */}
      <section
        id="home"
        className="texture px-4 pb-24 pt-28 [--texture-opacity:0.16] md:px-8 md:pb-40 md:pt-36"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-display text-[clamp(64px,17vw,232px)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em]"
        >
          Navya
          <br />
          Batra
        </motion.h1>
        <div className="mt-4">
          <span className="label text-ink-muted">Creative Technologist | Product Designer</span>
        </div>
      </section>

      {/* Gallery: one quiet, spacious block. Case studies run large across
          the top; experiments sit smaller beneath, centred. Only the nav breadcrumb names the two groups. */}
      <section id="work" className="scroll-mt-20 px-4 pb-24 pt-32 md:px-12 md:pb-32 md:pt-48 lg:px-20">
        <div id="case-studies" className="scroll-mt-24">
          <h2 className="sr-only">Case studies</h2>
          <TileRow projects={caseStudies} />
        </div>

        <div id="experiments" className="mt-16 scroll-mt-24 md:mt-24">
          <h2 className="sr-only">Experiments</h2>
          <TileRow projects={experiments} className="md:mx-auto md:w-[68%]" />
        </div>
      </section>

      <IndexSection />
    </main>
  );
};

export default Index;
