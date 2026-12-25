import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SpreadCaption, SpreadPhoto, SpreadTags } from "@/components/Spread";
import { Fragment, Mark, Signature } from "@/components/Strays";
import IndexSection from "@/components/IndexSection";
import { type Project, findProject } from "@/data/projects";
import { setActiveSection } from "@/lib/activeSection";

// Every project the home page lays out, by slug.
const p = (slug: string) => findProject(slug) as Project;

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

// On desktop every project gets a screen of its own, its pieces centred in it.
const SCREEN = "md:min-h-[calc(100svh-3.5rem)] md:content-center";

// The dragonfly's soft oval, shifted a little toward its head.
const DRAGONFLY_FADE =
  "[mask-image:radial-gradient(ellipse_60%_60%_at_45%_50%,black_40%,transparent_100%)]";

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
  // crossed the reference line is the current one.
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
    <main className="relative isolate w-full bg-paper pt-14 text-ink">
      {/* One contour drawing and one grain layer behind the whole page: the
          rings radiate from the dragonfly and flow down past every photo. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="contour-field absolute inset-0" />
        <div className="absolute inset-0 bg-[url(/hero/grain.png)] bg-[length:300px_300px] opacity-[0.1] light:invert" />
      </div>

      <h1 className="sr-only">Navya Batra, Creative Technologist and Product Designer</h1>

      {/* The gallery starts straight away, laid out like an editorial spread
          after void.photo: photos at different columns and sizes, each with
          its text placed a little differently beside it. Only the nav
          breadcrumb names the two groups. */}
      <section id="case-studies" className="scroll-mt-14">
        <h2 className="sr-only">Case studies</h2>

        {/* Opening spread, one screen tall on desktop: the statement, Nimbus
            with everything that goes with it, the struck-out name top right, and the
            dragonfly rising from the bottom edge with the rings radiating
            out from it behind everything. */}
        <div className="relative px-4 pb-24 pt-16 md:flex md:h-[calc(100svh-3.5rem)] md:min-h-[600px] md:flex-col md:px-8 md:pb-0 md:pt-[6vh]">
          <div className="grid grid-cols-1 gap-y-10 md:min-h-0 md:flex-1 md:grid-cols-12 md:grid-rows-[auto_1fr] md:gap-x-6 md:gap-y-0">
            <p className="relative z-10 font-display text-[clamp(40px,5.4vw,84px)] font-normal leading-[0.96] tracking-[-0.036em] md:col-span-8 md:col-start-1 md:row-start-1">
              Creative Technologist
              <br />
              Product Designer
            </p>

            <a
              href="#index"
              className="label flex h-14 w-full max-w-[15rem] items-center justify-center border-2 border-ink text-ink transition-colors hover:bg-ink hover:text-paper md:col-span-3 md:col-start-1 md:row-start-2 md:mt-10 md:self-start"
            >
              About me ↓
            </a>

            {/* Nimbus rises from the bottom of the screen to just under the
                statement; its height leaves room for both. */}
            <SpreadPhoto
              project={p("nimbus")}
              maxH="calc(100svh - 3.5rem - 6vh - 13rem)"
              className="md:col-span-3 md:col-start-6 md:row-span-2 md:row-start-1 md:mb-10 md:self-end"
            />
            <div className="md:col-span-4 md:col-start-9 md:row-start-2 md:mb-28 md:self-end">
              <SpreadCaption project={p("nimbus")} />
              <SpreadTags project={p("nimbus")} className="mt-6" />
            </div>
            <Fragment
              name="skeleton"
              project="nimbus"
              file="nimbusSkeleton.jpg"
              className="hidden w-32 md:col-span-2 md:col-start-9 md:row-start-2 md:mt-6 md:block md:self-start"
            />

            {/* The struck-out name, top right, beside the statement. */}
            <Signature className="hidden w-[min(15vw,220px)] md:col-span-3 md:col-start-10 md:row-span-2 md:row-start-1 md:mt-2 md:block md:-rotate-3 md:self-start md:justify-self-end" />

            {/* The dragonfly and hand, signed under the statement like the
                signature on the reference: only its top shows at first, the
                rest comes up as the page scrolls. */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative w-[min(70vw,320px)] md:col-span-3 md:col-start-3 md:row-start-2 md:w-auto md:translate-y-[38%] md:self-end"
            >
              <Mark name="dragonfly" fade={DRAGONFLY_FADE} className="relative -z-10 w-full" />
            </div>
          </div>
        </div>

        {/* Cal-Niño: photo left of centre, its text beside it with a scrap of
            the prep checklist under it, the pop-up room and the name tag right. */}
        <div className={`grid grid-cols-1 gap-y-6 px-4 md:grid-cols-12 md:gap-x-6 md:px-8 ${SCREEN}`}>
          <SpreadPhoto project={p("cal-nino")} className="md:col-span-4 md:col-start-2 md:row-start-1" />
          <div className="md:col-span-3 md:col-start-7 md:row-start-1 md:flex md:flex-col md:justify-between md:gap-10 md:py-6">
            <div>
              <SpreadCaption project={p("cal-nino")} />
              <SpreadTags project={p("cal-nino")} className="mt-6" />
            </div>
            <Fragment name="notes" project="cal-nino" file="prepChecklist.jpg" className="hidden w-44 rotate-1 md:block" />
          </div>
          <div className="hidden md:col-span-2 md:col-start-11 md:row-start-1 md:flex md:flex-col md:items-end md:justify-between md:gap-10">
            <Fragment name="popUp" project="cal-nino" file="popUpInstance.jpg" className="w-full" />
            <Signature className="mb-4 w-full rotate-3" />
          </div>
        </div>

        {/* ConneQ: photo far right, its text low on the left, the team's win
            top left. */}
        <div className={`mt-24 grid grid-cols-1 gap-y-6 px-4 md:mt-0 md:grid-cols-12 md:gap-x-6 md:px-8 ${SCREEN}`}>
          <SpreadPhoto project={p("conneq")} className="md:col-span-4 md:col-start-8 md:row-start-1" />
          <Mark
            name="toes"
            className="hidden w-[min(15vw,220px)] rotate-90 md:col-span-2 md:col-start-4 md:row-start-1 md:mt-6 md:block md:self-start"
          />
          <div className="md:col-span-4 md:col-start-3 md:row-start-1 md:self-end md:pb-10">
            <SpreadCaption project={p("conneq")} />
            <SpreadTags project={p("conneq")} className="mt-6" />
          </div>
          <Fragment
            name="winner"
            project="conneq"
            file="hardModeWinner.jpg"
            className="hidden w-44 -rotate-1 md:col-span-2 md:col-start-1 md:row-start-1 md:mt-10 md:block md:self-start"
          />
          <Signature className="hidden w-[min(11vw,160px)] rotate-2 md:col-span-2 md:col-start-1 md:row-start-1 md:mb-6 md:block md:self-end" />
        </div>
      </section>

      {/* Experiments: smaller notes. */}
      <section id="experiments" className="mt-24 scroll-mt-14 px-4 pb-32 md:mt-0 md:px-8 md:pb-0">
        <h2 className="sr-only">Experiments</h2>

        {/* Second Skin: wide, centred, a short note top right. */}
        <div className={`grid grid-cols-1 gap-y-6 md:grid-cols-12 md:gap-x-6 ${SCREEN}`}>
          <SpreadPhoto project={p("second-skin")} className="md:col-span-6 md:col-start-4 md:row-start-1" />
          <div className="hidden md:col-span-3 md:col-start-1 md:row-start-1 md:flex md:flex-col md:justify-end md:gap-12 md:pb-6">
            <Fragment name="hands" project="second-skin" file="poseTracking.jpg" className="w-44" />
            <Signature className="w-40 -rotate-2 self-start" />
          </div>
          <div className="md:col-span-3 md:col-start-10 md:row-start-1 md:flex md:flex-col md:justify-between md:gap-8">
            <div className="md:max-w-[12rem]">
              <SpreadCaption project={p("second-skin")} size="compact" />
              <SpreadTags project={p("second-skin")} className="mt-5" />
            </div>
            <Mark name="toes" className="hidden w-[min(12vw,180px)] md:block" />
          </div>
        </div>

        {/* The chrysalis hangs across the seam between Second Skin and Noema. */}
        <div aria-hidden="true" className="relative hidden h-0 md:block">
          <Mark
            name="chrysalis"
            className="absolute left-[50%] top-0 w-[min(11vw,170px)] -translate-y-1/2"
          />
        </div>

        {/* Noema: small, far left, its note beside it. */}
        <div className={`mt-24 grid grid-cols-1 gap-y-6 md:mt-0 md:grid-cols-12 md:gap-x-6 ${SCREEN}`}>
          <SpreadPhoto project={p("noema")} className="md:col-span-3 md:col-start-1 md:row-start-1" />
          <div className="md:col-span-3 md:col-start-5 md:row-start-1 md:self-center">
            <SpreadCaption project={p("noema")} size="compact" />
            <SpreadTags project={p("noema")} className="mt-5" />
          </div>
          <Mark
            name="dragonfly"
            fade={DRAGONFLY_FADE}
            className="hidden -scale-x-100 md:col-span-4 md:col-start-9 md:row-start-1 md:block md:self-end"
          />
          <Signature className="mt-4 w-40 -rotate-2 md:hidden" />
        </div>
      </section>

      <IndexSection />
    </main>
  );
};

export default Index;
