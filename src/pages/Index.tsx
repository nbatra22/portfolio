import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import MarginNote from "@/components/MarginNote";
import { readHomeScroll, saveHomeScroll } from "@/lib/homeScroll";
import { SpreadCaption, SpreadPhoto, SpreadTags } from "@/components/Spread";
import { Fragment, Mark } from "@/components/Strays";
import IndexSection from "@/components/IndexSection";
import PhilosophySection from "@/components/PhilosophySection";
import { type Project, findProject } from "@/data/projects";
import { setActiveSection } from "@/lib/activeSection";

// Every project the home page lays out, by slug.
const p = (slug: string) => findProject(slug) as Project;

// Home-page sections the nav breadcrumb tracks, in page order.
const SECTIONS = [
  { id: "case-studies", label: "Case studies" },
  { id: "philosophy", label: "Philosophy" },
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

  const navigationType = useNavigationType();

  // Coming back (the nav breadcrumb, or the browser's back button) returns to
  // where you left off. Otherwise /index lands on the Index section, a
  // #section link on that section, and anything else at the top.
  useEffect(() => {
    const saved = readHomeScroll();
    const returning =
      (navigationType === "POP" || (location.state as { restore?: boolean } | null)?.restore) &&
      saved !== null;
    if (returning) {
      window.scrollTo(0, saved);
      // Once more after layout settles (photos sizing in).
      const t = window.setTimeout(() => window.scrollTo(0, saved), 250);
      return () => window.clearTimeout(t);
    }
    const target =
      location.pathname === "/index" ? "index" : location.hash.slice(1);
    const el = target ? document.getElementById(target) : null;
    if (el) {
      el.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash, location.state, navigationType]);

  // Remember the scroll position as you go.
  useEffect(() => {
    const onScroll = () => saveHomeScroll(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        {/* Blurred (on its own layer, since a blur on the masked element
            itself runs before the mask), so the rings read as soft tonal
            bands, a contoured surface, rather than drawn lines. */}
        <div className="contour-fade absolute inset-0">
          <div className="absolute inset-0 blur-[5px]">
            <div className="contour-field absolute inset-0" />
          </div>
        </div>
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
            with everything that goes with it, and the dragonfly rising from the bottom edge with the rings radiating
            out from it behind everything. */}
        <div className="relative px-4 pb-24 pt-16 md:flex md:h-[calc(100svh-3.5rem)] md:min-h-[600px] md:flex-col md:px-8 md:pb-0 md:pt-[6vh]">
          <div className="grid grid-cols-1 gap-y-10 md:min-h-0 md:flex-1 md:grid-cols-12 md:grid-rows-[auto_1fr] md:gap-x-6 md:gap-y-0">
            <p className="relative z-10 font-display text-[clamp(40px,5.4vw,84px)] font-normal leading-[0.96] tracking-[-0.036em] md:col-span-8 md:col-start-1 md:row-start-1">
              Creative Technologist
              <br />
              Product Designer
            </p>

            <a
              href="#philosophy"
              onClick={(e) => {
                // Glide down to the section rather than jumping.
                const el = document.getElementById("philosophy");
                if (!el) return;
                e.preventDefault();
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
              }}
              className="box-button w-fit md:col-span-3 md:col-start-1 md:row-start-2 md:mt-10 md:self-start"
            >
              About me ↓
            </a>

            {/* Nimbus rises from the bottom of the screen to just under the
                statement; its height leaves room for both. */}
            <SpreadPhoto
              project={p("nimbus")}
              maxH="calc(100svh - 3.5rem - 6vh - 13rem)"
              colophon="left"
              notes
              className="md:col-span-3 md:col-start-6 md:row-span-2 md:row-start-1 md:mb-10 md:self-end"
            />
            {/* The skeleton scrap at the top of the column and Nimbus's text at
                the bottom, in one column so they can never run into each
                other on a short screen. */}
            <div className="md:col-span-4 md:col-start-9 md:row-start-2 md:mb-28 md:mt-6 md:flex md:flex-col md:justify-between md:gap-8">
              <Fragment
                name="skeleton"
                project="nimbus"
                file="nimbusSkeleton.jpg"
                className="hidden w-32 md:block"
              />
              <div>
                <SpreadCaption project={p("nimbus")} />
                <SpreadTags project={p("nimbus")} notes="none" className="mt-6" />
              </div>
            </div>


            {/* The dragonfly and hand under the statement: only its top shows
                at first, the rest comes up as the page scrolls. */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative w-[min(70vw,320px)] md:col-span-3 md:col-start-3 md:row-start-2 md:w-auto md:translate-y-[38%] md:self-end"
            >
              <Mark name="dragonfly" fade={DRAGONFLY_FADE} className="relative -z-10 w-full" />
            </div>
          </div>
        </div>

        {/* Cal-Niño: photo off the left edge with its colophon beside it, its
            text right of centre, the pop-up room and a scrap of the prep
            checklist down the right. */}
        <div className={`grid grid-cols-1 gap-y-6 px-4 md:mt-16 md:grid-cols-12 md:gap-x-6 md:px-8 ${SCREEN}`}>
          {/* Bleeds off the left edge of the screen. */}
          <SpreadPhoto
            project={p("cal-nino")}
            colophon="right"
            className="md:col-span-4 md:col-start-1 md:row-start-1 md:-ml-8"
          />
          <div className="md:col-span-3 md:col-start-7 md:row-start-1 md:flex md:flex-col md:justify-between md:gap-10 md:pb-6 md:pt-16">
            <div>
              <SpreadCaption project={p("cal-nino")} />
              <SpreadTags project={p("cal-nino")} className="mt-6" />
            </div>
          </div>
          <div className="hidden md:col-span-2 md:col-start-11 md:row-start-1 md:flex md:flex-col md:items-end md:gap-14">
            <Fragment name="popUp" project="cal-nino" file="popUpInstance.jpg" className="w-full" />
            <Fragment name="notes" project="cal-nino" file="prepChecklist.jpg" className="w-40 rotate-1" />
          </div>
        </div>

        {/* ConneQ: photo far right, its text low on the left, the team's win
            top left. */}
        <div className={`mt-24 grid grid-cols-1 gap-y-6 px-4 md:mt-0 md:grid-cols-12 md:gap-x-6 md:px-8 ${SCREEN}`}>
          {/* Bleeds off the right edge, its colophon to the left. */}
          <SpreadPhoto
            project={p("conneq")}
            colophon="left"
            className="md:col-span-4 md:col-start-9 md:row-start-1 md:-mr-8 md:justify-self-end"
          />
          <Mark
            name="toes"
            className="hidden w-[min(15vw,220px)] rotate-90 md:col-span-2 md:col-start-4 md:row-start-1 md:mt-6 md:block md:self-start"
          />
          <div className="md:col-span-4 md:col-start-4 md:row-start-1 md:self-end md:pb-10">
            <SpreadCaption project={p("conneq")} />
            <SpreadTags project={p("conneq")} notes={["built in one night"]} className="mt-6" />
          </div>
          {/* The team's win, with its note pointing up at it. */}
          <div className="hidden md:col-span-2 md:col-start-1 md:row-start-1 md:mt-10 md:block md:self-start">
            <Fragment name="winner" project="conneq" file="hardModeWinner.jpg" className="w-44 -rotate-1" />
            <MarginNote note="won hard mode" className="ml-6 mt-3" />
          </div>
        </div>
      </section>

      <PhilosophySection />

      {/* Experiments: smaller notes. */}
      <section id="experiments" className="mt-24 scroll-mt-14 px-4 pb-32 md:mt-0 md:px-8 md:pb-0">
        <h2 className="sr-only">Experiments</h2>

        {/* Second Skin: wide, centred, a short note top right. */}
        <div className={`grid grid-cols-1 gap-y-6 md:grid-cols-12 md:gap-x-6 ${SCREEN}`}>
          <SpreadPhoto project={p("second-skin")} className="md:col-span-6 md:col-start-4 md:row-start-1" />
          <div className="hidden md:col-span-3 md:col-start-1 md:row-start-1 md:flex md:flex-col md:justify-end md:gap-12 md:pb-6">
            <Fragment name="hands" project="second-skin" file="poseTracking.jpg" className="w-44" />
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
            className="absolute left-[40%] top-0 w-[min(11vw,170px)] -translate-y-1/2"
          />
        </div>

        {/* Noema: small, far left, its note beside it. */}
        <div className={`mt-24 grid grid-cols-1 gap-y-6 md:mt-0 md:grid-cols-12 md:gap-x-6 ${SCREEN}`}>
          <SpreadPhoto project={p("noema")} className="md:col-span-3 md:col-start-1 md:row-start-1" />
          <div className="md:col-span-3 md:col-start-5 md:row-start-1 md:self-center">
            {/* Its note sits above the name, pointing down at it. */}
            <MarginNote note="coming soon" point="down" className="mb-3 ml-16" />
            <SpreadCaption project={p("noema")} size="compact" />
            <SpreadTags project={p("noema")} notes="none" className="mt-5" />
          </div>
          <Mark
            name="dragonfly"
            fade={DRAGONFLY_FADE}
            className="hidden -scale-x-100 md:col-span-4 md:col-start-9 md:row-start-1 md:block md:self-end"
          />
        </div>
      </section>

      <IndexSection />
    </main>
  );
};

export default Index;
