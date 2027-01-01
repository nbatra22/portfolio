import { Mark } from "@/components/Strays";

const concepts: [string, string][] = [
  ["User Research", "Nimbus, Cal-Niño"],
  ["0→1 Product Development", "Nimbus, Cal-Niño"],
  ["Tangible User Interfaces", "Nimbus"],
  ["Kinetic Objects", "Nimbus"],
  ["Fabrication", "Nimbus, ConneQ"],
  ["Embedded Systems (ESP32, Arduino Q)", "Nimbus, ConneQ"],
  ["Hardware Exploration", "Nimbus, ConneQ, Second Skin"],
  ["Civic Climate Experience Design", "Cal-Niño"],
  ["Affective Computing", "ConneQ"],
  ["Haptics", "ConneQ"],
  ["Embodied AI", "ConneQ"],
  ["Computer Vision", "Second Skin"],
  ["Real-Time Tracking", "Second Skin"],
  ["Projection-Mapping", "Second Skin"],
  ["User Testing", "Second Skin"],
  ["Neurotech / EEG", "Noema"],
  ["Installation Art", "Noema"],
  ["Large Language Models", "Portfolio Chatbot"],
  ["Counterfunctional Design", "Second Skin, Portfolio"],
  ["Process-Driven Design", "ConneQ, Second Skin"],
];

const contact: [string, string][] = [
  ["Email", "mailto:navya.batra@gmail.com"],
  ["LinkedIn", "https://www.linkedin.com/in/navya-batra/"],
  ["GitHub", "https://github.com/nbatra22"],
  ["Resume", "https://www.navyabatra.com/resume.pdf"],
];

// A dotted leader between a label and its page/reference, like the PDF's
// index — the dots stretch to fill whatever width is left.
const LeaderRow = ({ label, value }: { label: string; value: string }) => (
  <li className="flex break-inside-avoid items-baseline gap-2 py-0.5">
    <span className="shrink-0 text-ink">{label}</span>
    <span className="min-w-4 flex-1 translate-y-[-0.25em] border-b border-dotted border-line-strong" />
    <span className="shrink-0 text-right">{value}</span>
  </li>
);

const IndexSection = () => (
  <section
    id="index"
    className="scroll-mt-14 border-t border-line px-4 pb-32 pt-24 md:flex md:min-h-[calc(100svh-3.5rem)] md:flex-col md:justify-center md:px-8 md:py-10"
  >
    {/* One screen on desktop: INDEX with the author's note and the
        childhood photo on the left; the concepts in two columns and the
        contact rows on the right. */}
    <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-x-6 md:gap-y-0">
      <div className="md:col-span-5">
        <h2 className="font-display text-[clamp(64px,min(11vw,17vh),168px)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em]">
          Index
        </h2>
        <div className="mt-10 flex flex-col gap-10 md:mt-[4vh] md:flex-row md:items-start md:gap-6">
          <div className="md:flex-1">
            <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-[clamp(22px,2vw,30px)]">
              Message from the author
            </h3>
            <p className="mt-3 text-base leading-[26px] text-ink-muted md:text-sm md:leading-[22px]">
              I designed this portfolio the way I design everything else: from
              nature first. The dragonfly started it. Its wings are a mesh of
              veins, and the contour lines rippling out from it down the
              page borrow that same pattern, like rings on water or a
              topographic map. The photos are printed like photocopies, grainy
              and thresholded, so the site feels like paper and texture you
              could touch, not a screen.
            </p>
            <p className="mt-4 max-w-xl text-base leading-[26px] text-ink-muted md:text-sm md:leading-[22px]">
              Refik Anadol, the exhibits of TeamLab, and Tina Taraghian are few
              designers that largely inspire my projects and style.
            </p>
          </div>
          {/* A childhood photo, printed like the dragonfly, beside the note. */}
          <Mark
            name="kids"
            fade="[mask-image:radial-gradient(ellipse_44%_52%_at_46%_50%,black_25%,transparent_100%)]"
            className="w-[min(60vw,260px)] md:w-[min(11vw,24vh)] md:shrink-0"
          />
        </div>
      </div>

      <div className="flex flex-col gap-16 md:col-span-7 md:col-start-6 md:gap-[5vh]">
        <div>
          <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-[clamp(22px,2vw,30px)]">
            Explored Concepts
          </h3>
          <ul className="mt-3 text-sm text-ink-muted md:columns-2 md:gap-x-10 md:text-[13px]">
            {concepts.map(([label, value]) => (
              <LeaderRow key={label} label={label} value={value} />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-[clamp(22px,2vw,30px)]">
            Contact
          </h3>
          <ul className="mt-3 text-sm text-ink-muted md:max-w-[calc(50%-1.25rem)] md:text-[13px]">
            {contact.map(([label, href]) => (
              <li key={label} className="flex items-baseline gap-2 py-0.5">
                <span className="shrink-0 text-ink">{label}</span>
                <span className="min-w-4 flex-1 translate-y-[-0.25em] border-b border-dotted border-line-strong" />
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="shrink-0 underline decoration-1 underline-offset-4 transition-colors hover:text-moss"
                >
                  {href.replace(/^mailto:|^https?:\/\/(www\.)?/g, "").replace(/\/$/, "")}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default IndexSection;
