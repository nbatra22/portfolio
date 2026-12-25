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
  <li className="flex items-baseline gap-2 py-0.5">
    <span className="shrink-0 text-ink">{label}</span>
    <span className="min-w-4 flex-1 translate-y-[-0.25em] border-b border-dotted border-line-strong" />
    <span className="shrink-0 text-right">{value}</span>
  </li>
);

const IndexSection = () => (
  <section id="index" className="scroll-mt-14 border-t border-line bg-paper px-4 pb-32 pt-24 md:px-8 md:pt-32">
    {/* Two columns: the INDEX title with the author's note under it on the
        left; Explored Concepts starting level with the title on the right. */}
    <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-x-20">
      <div>
        <h2 className="font-display text-[clamp(64px,14vw,184px)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em]">
          Index
        </h2>
        <h3 className="mt-16 text-3xl font-bold tracking-[-0.03em] md:text-5xl">
          Message from the author
        </h3>
        <p className="mt-3 max-w-xl text-base leading-[26px] text-ink-muted">
          …
        </p>
        <p className="mt-6 max-w-xl text-base leading-[26px] text-ink-muted">
          Refik Anadol, the exhibits of TeamLab, and Tina Taraghian are few
          designers that largely inspire my projects and style.
        </p>
      </div>

      <div className="flex flex-col gap-16">
        <div>
          <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-5xl">
            Explored Concepts
          </h3>
          <ul className="mt-3 text-sm text-ink-muted md:text-base">
            {concepts.map(([label, value]) => (
              <LeaderRow key={label} label={label} value={value} />
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-5xl">
            Contact
          </h3>
          <ul className="mt-3 text-sm text-ink-muted md:text-base">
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
