import { motion } from "framer-motion";
import { FADE_UP, useReveal } from "@/lib/reveal";

// DRAFT COPY from Navya's essay on qualia; she'll edit.
const tenets: [string, string][] = [
  [
    "Raw and natural",
    "I start from real materials, real textures, and the way people already touch, hold and move through things. I borrow from nature, but I never dress technology up as something human.",
  ],
  [
    "The body is the interface",
    "Breath, pulse, touch, movement, even brainwaves: my work listens to the body and answers in light, motion and vibration, not another screen.",
  ],
  [
    "Beautiful and technical",
    "It has to be worth looking at and hold up as engineering: mechanisms tuned until they feel alive, and tracking that keeps up in real time.",
  ],
  [
    "Fits what already exists",
    "I design to slot into existing spaces, routines and systems: off-the-shelf boards, pop-ups that go up in hours, and channels people already use.",
  ],
];

// One screen on desktop, between the case studies and the experiments: the
// heading, a statement, and her design principles under it, on the page's
// one block of colour.
const PhilosophySection = () => {
  const reveal = useReveal();
  return (
    <section
      id="philosophy"
      className="block-moss scroll-mt-14 px-4 pb-24 pt-24 md:flex md:min-h-[calc(100svh-3.5rem)] md:flex-col md:justify-center md:px-8 md:py-16"
    >
      <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-6">
        <h2 className="font-display text-[clamp(56px,min(9vw,14vh),140px)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em] md:col-span-12">
          Philosophy
        </h2>

        <motion.p
          {...reveal(FADE_UP.from, FADE_UP.to, { delay: 0.1 })}
          className="font-display text-[clamp(26px,2.9vw,44px)] font-normal leading-[1.08] tracking-[-0.03em] md:col-span-8 md:col-start-1 md:mt-[2vh]"
        >
          I design in the rawest form: from the way we experience the world
          with no technology at all, and I carry that into everything I make.
        </motion.p>

        <motion.p
          {...reveal(FADE_UP.from, FADE_UP.to, { delay: 0.2 })}
          className="max-w-xl text-base leading-[26px] text-ink-muted md:col-span-4 md:col-start-9 md:self-end md:text-sm md:leading-[22px]"
        >
          To be human is to experience. Philosophers call it qualia: the feeling of warmth, the sensation of
          movement, the emotional texture of a moment. Technology has usually
          been its opposite, a tool for efficiency, abstraction and scale. I
          design the other way, drawing on the real world and on experience in
          its rawest form, so technology can invite feeling and interpretation
          the way art does.
        </motion.p>

        <ul className="grid grid-cols-1 gap-10 border-t border-line pt-8 md:col-span-12 md:mt-[4vh] md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {tenets.map(([title, body], i) => (
            <motion.li key={title} {...reveal(FADE_UP.from, FADE_UP.to, { delay: 0.3 + i * 0.08 })}>
              <h3 className="text-2xl font-bold tracking-[-0.03em] md:text-[clamp(20px,1.7vw,26px)]">{title}</h3>
              <p className="mt-3 max-w-md text-base leading-[26px] text-ink-muted md:text-sm md:leading-[22px]">{body}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PhilosophySection;
