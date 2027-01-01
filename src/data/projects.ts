export interface ProjectMedia {
  type: "image" | "video";
  src: string;
}

// One step of a project's process, shown along the process line on its page.
export interface ProcessStep {
  title: string;
  // An optional handwritten note in the margin of the step.
  note?: string;
  body: string;
  // Width / height for each piece, so a step's media can share one height.
  media: (ProjectMedia & { aspect: number; poster?: string })[];
  // Optional quotes, set as text under the step's media.
  quotes?: { text: string; by: string; role: string }[];
}

export interface Project {
  slug: string;
  title: string;
  kind: "case-study" | "experiment";
  // Short line under the title and in the gallery caption.
  tagline: string;
  year: string;
  // Hang-tag "Dates" row: when the project ran.
  dates: string;
  // Colophon "style" line: the discipline or context of the project.
  style: string;
  // Handwritten margin notes beside the project on the home page
  // ("\n" breaks a note onto a second line).
  notes?: string[];
  description: string;
  // What the project entailed: shown as chips in the gallery and on its page.
  tags: string[];
  tools?: string[];
  // Gallery image, shown whole (never cropped). Without one, the gallery
  // shows a texture placeholder.
  thumbnail?: string;
  // Width / height of the thumbnail, so the gallery can size it without
  // cropping. Defaults to 4 / 5.
  thumbnailAspect?: number;
  // Optional full-width backdrop for the gallery (an image or video shown
  // whole, with the project's caption card laid over it).
  backdrop?: ProjectMedia & { aspect: number; poster?: string };
  // Optional process steps, in order, shown along a line on the project page.
  process?: ProcessStep[];
  media: ProjectMedia[];
}

// PLACEHOLDER COPY: style / description / year for Nimbus, Cal-Niño and
// Noema are stand-ins until the real case studies are written.
export const projects: Project[] = [
  {
    slug: "nimbus",
    title: "Nimbus",
    kind: "case-study",
    tagline: "Kinetic breathing lamp",
    year: "2026",
    dates: "Sept 2026 – Nov 2026",
    style: "Tangible UI Design",
    notes: ["it breathes"],
    description:
      "A kinetic lamp whose form and light move in a slow, breathing rhythm.",
    tags: ["User research", "0→1", "Fabrication", "ESP32", "Tangible user interfaces"],
    backdrop: {
      type: "video",
      src: "/nimbus/nimbus.mp4",
      poster: "/nimbus/nimbus-poster.jpg",
      aspect: 720 / 1280,
    },
    // Draft copy written from the deck and photos; Navya to edit.
    process: [
      {
        title: "Researching + moodboarding",
        body:
          "We started with only two restrictions: build something for the athletic space, and make it a tangible UI. Our first instinct was to pick one sport and design for its athletes. When we took our questions to that audience, the feedback was pretty negative. People didn't want another biometric tracker, and the real problem they kept describing was emotional regulation.",
        media: [
          { type: "image", src: "/nimbus/process/s0-a.jpg", aspect: 1600 / 750 },
          { type: "image", src: "/nimbus/process/s0-b.jpg", aspect: 1600 / 765 },
          { type: "image", src: "/nimbus/process/s0-c.jpg", aspect: 1600 / 768 },
          { type: "image", src: "/nimbus/process/s0-d.jpg", aspect: 1600 / 1039 },
        ],
        quotes: [
          {
            text: "I don’t just want another wearable. I want something that makes me better.",
            by: "Interview participant",
            role: "User research",
          },
          {
            text: "The last thing I want is more gear for motion tracking.",
            by: "Interview participant",
            role: "User research",
          },
          {
            text: "I have an Apple Watch, but I don’t really track activities.",
            by: "Interview participant",
            role: "User research",
          },
        ],
      },
      {
        title: "Important pivot",
        body:
          "That research led to the most important pivot of the project. We stayed with athletics but shifted to the emotional regulation it gives people, a space still about health, but closer to mental health. More desk and user research brought us to giving our regulation tool the form of a lamp.",
        media: [
          { type: "image", src: "/nimbus/process/s1-d.jpg", aspect: 1600 / 802 },
          { type: "image", src: "/nimbus/process/s1-c.jpg", aspect: 4 / 3 },
        ],
      },
      {
        title: "Designing the mechanism",
        body:
          "Our first form was a frisbee pressing into a ball, with a servo expanding and contracting it. The feedback: it read as breathing, but felt inorganic, a little “Death Star.” So we abstracted it into something more skeletal, and designed a flesh around it to make it feel more tangible.",
        media: [
          { type: "image", src: "/nimbus/process/s2-b.jpg", aspect: 3 / 4 },
          { type: "video", src: "/nimbus/process/s2-c.mp4", poster: "/nimbus/process/s2-c.jpg", aspect: 9 / 16 },
          { type: "image", src: "/nimbus/process/s2-a.jpg", aspect: 1600 / 928 },
        ],
      },
      {
        title: "Building the skeleton",
        body:
          "The skeleton came together in the shop: fabricated ribs, a central column and light at the core, wired to an ESP32. We tuned the speed and travel until the rise and fall felt slow and calm instead of mechanical.",
        media: [
          { type: "image", src: "/nimbus/process/s3-a.jpg", aspect: 4 / 3 },
          { type: "video", src: "/nimbus/process/s3-b.mp4", poster: "/nimbus/process/s3-b.jpg", aspect: 9 / 16 },
        ],
      },
      {
        title: "Giving it a body",
        body:
          "We wrapped the skeleton in a soft, cloud-like skin that diffuses the light and hides the hardware. The movement became gentle swelling instead of visible parts, and Nimbus started to feel like an object you would want to be near.",
        media: [
          { type: "video", src: "/nimbus/process/s4-a.mp4", poster: "/nimbus/process/s4-a.jpg", aspect: 9 / 16 },
          { type: "image", src: "/nimbus/process/s4-b.jpg", aspect: 4 / 3 },
        ],
      },
      {
        title: "Showcase",
        body:
          "We showed Nimbus at our first showcase. People reached out to touch it almost without thinking, and stayed to watch it breathe, which told us the form and rhythm were doing their job. But many didn't fully understand it was a lamp, or where it would live, so we added a lamp stand and a heart rate monitor to make the input clear.",
        media: [
          { type: "video", src: "/nimbus/process/s5-a.mp4", poster: "/nimbus/process/s5-a.jpg", aspect: 16 / 9 },
          { type: "video", src: "/nimbus/process/s5-b.mp4", poster: "/nimbus/process/s5-b.jpg", aspect: 9 / 16 },
        ],
      },
      {
        title: "Nimbus",
        note: "it breathes",
        body:
          "The finished lamp: a kinetic object whose form and light rise and fall in a slow breathing rhythm, made to sit quietly in a room and invite you to slow down with it.",
        media: [
          { type: "video", src: "/nimbus/process/s6-a.mp4", poster: "/nimbus/process/s6-a.jpg", aspect: 9 / 16 },
          { type: "video", src: "/nimbus/nimbus.mp4", poster: "/nimbus/nimbus-poster.jpg", aspect: 9 / 16 },
          { type: "video", src: "/nimbus/process/s6-c.mp4", poster: "/nimbus/process/s6-c.jpg", aspect: 9 / 16 },
        ],
      },
    ],
    media: [
      { type: "video", src: "/nimbus/nimbus.mp4" },
      { type: "video", src: "/nimbus/nimbus-clip-1.mp4" },
      { type: "video", src: "/nimbus/nimbus-clip-2.mp4" },
      { type: "video", src: "/nimbus/nimbus-clip-3.mp4" },
      { type: "video", src: "/nimbus/nimbus-clip-4.mp4" },
      { type: "video", src: "/nimbus/nimbus-clip-5.mp4" },
      { type: "image", src: "/nimbus/nimbus-1.jpg" },
      { type: "image", src: "/nimbus/nimbus-2.jpg" },
      { type: "image", src: "/nimbus/nimbus-3.jpg" },
      { type: "image", src: "/nimbus/nimbus-4.jpg" },
    ],
  },
  {
    slug: "cal-nino",
    title: "Cal-Niño",
    kind: "case-study",
    tagline: "Pop-up escape room to encourage El Niño flood preparation",
    year: "2026",
    dates: "Sept 2026 – Nov 2026",
    style: "Experience Design",
    notes: ["builds and comes\napart in hours!"],
    description:
      "A pop-up escape room designed to encourage El Niño flood preparation.",
    tags: [
      "User research",
      "0→1",
      "Civic climate experience design",
      "Jetson Nano",
      "App design",
      "Branding",
    ],
    thumbnail: "/calNino/calNino.jpg",
    thumbnailAspect: 1500 / 2000,
    // Order from Navya's numbered folder; draft copy for Navya to edit.
    process: [
      {
        title: "Research + seeing the problem",
        body:
          "The brief was a civic climate experience, so we designed for our own community, the one we could most easily research. The project began during El Niño season, and California had just declared a state of emergency. Desk research, student and expert interviews showed us flooded paths, blocked storm drains and people caught unprepared. That led to the question behind the whole project: how might we simplify complex El Niño forecasts into accessible information that helps Berkeley students understand its impact on their lives and feel prepared?",
        media: [
          { type: "image", src: "/calNino/process/s1-a.jpg", aspect: 1600 / 1013 },
        ],
        quotes: [
          {
            text: "It’s not about shaming people or operating from a place of fear. Meet people where they are.",
            by: "Keally DeWitt",
            role: "Climate change expert",
          },
          {
            text: "An alert only helps if you know what it means for you. People need to connect a warning to their own situation: where they are, where they can go, and what they can do next.",
            by: "Office of Emergency Management",
            role: "City of Berkeley",
          },
          {
            text: "Uncertainty is not a reason to stay silent, it’s a reason to prepare. Resilience needs to begin long before the emergency.",
            by: "Eric Rodenbeck",
            role: "Founder, Stamen Design",
          },
        ],
      },
      {
        title: "Storyboarding the room",
        body:
          "After lots of iteration, we settled on an escape room: an immersive El Niño experience that puts Berkeley students in the middle of a storm and flood scenario, challenging them to make quick, informed decisions in a safe space that builds their confidence to prepare for the season.",
        media: [
          { type: "image", src: "/calNino/process/s2-a.jpg", aspect: 1509 / 1600 },
          { type: "image", src: "/calNino/process/s2-b.jpg", aspect: 2000 / 1106 },
        ],
      },
      {
        title: "Micro-pilot tests",
        body:
          "We tested a rough version with whatever was around: a whiteboard as the door, copier paper as sandbags, scenario cards and a timer. Participants played, then joined a short debrief. Testing with and without a checklist showed that a checklist made people grab everything instead of thinking, so we saved it for the debrief as a takeaway.",
        media: [
          { type: "image", src: "/calNino/process/s3-a.jpg", aspect: 1197 / 1600 },
          { type: "image", src: "/calNino/process/s3-b.jpg", aspect: 1308 / 1600 },
          { type: "image", src: "/calNino/process/s3-c.jpg", aspect: 1479 / 1600 },
          { type: "image", src: "/calNino/process/s3-d.jpg", aspect: 1192 / 1600 },
          { type: "image", src: "/calNino/process/s3-e.jpg", aspect: 1561 / 1600 },
        ],
      },
      {
        title: "Planning the apartment",
        body:
          "We turned the room into a student apartment with a bedroom and kitchen. A floor plan placed every prop: go-bag supplies in one closet, a cat hiding in another, a wallet, IDs and a flashlight to find, and hidden speakers playing thunder and meowing.",
        media: [
          { type: "image", src: "/calNino/process/s4-a.jpg", aspect: 4 / 3 },
          { type: "image", src: "/calNino/process/s4-b.jpg", aspect: 4 / 3 },
        ],
      },
      {
        title: "Building the room",
        note: "builds and comes apart in hours!",
        body:
          "The pop-up went up and came down in a matter of hours. Players worked through five tasks: clear the storm drain, pack a go-bag, sandbag the front door, unplug electronics, and find the pet and escape. Inside, an alerts app built for the players fired tasks and emergency alerts on a countdown, with water rising as time ran out. Outside, a TV live-streamed the room, so people walking by could watch the storm play out and be enticed to step in.",
        media: [
          { type: "image", src: "/calNino/process/s5-a.jpg", aspect: 4 / 3 },
          { type: "image", src: "/calNino/process/s5-b.jpg", aspect: 4 / 3 },
        ],
      },
      {
        title: "Branding + outreach",
        body:
          "The experience didn't end at the door. Everyone left with a photostrip, a go-bag checklist, stickers and a pocket Storm Ready Guide for Cal students. A QR code on the photostrip led to @thecalnino on Instagram, for flood news, alerts and tips through the season.",
        media: [
          { type: "image", src: "/calNino/process/s6-a.jpg", aspect: 674 / 1600 },
          { type: "image", src: "/calNino/process/s6-b.jpg", aspect: 1167 / 1600 },
        ],
      },
      {
        title: "Showcase",
        body:
          "At the final critique, guests played through the room. Critics framed it as designing for stress and recovery, pushed us to let people leave with a real go-bag, and reminded us to check accessibility needs before anyone enters. Each note pointed to the same next step: more care after the storm, not just during it.",
        media: [
          { type: "image", src: "/calNino/process/s7-a.jpg", aspect: 3 / 4 },
          { type: "image", src: "/calNino/process/s7-b.jpg", aspect: 1600 / 898 },
          { type: "image", src: "/calNino/process/s7-c.jpg", aspect: 674 / 1600 },
        ],
      },
    ],
    media: [
      { type: "image", src: "/calNino/calNino.jpg" },
      { type: "image", src: "/calNino/calNino-1.jpg" },
      { type: "image", src: "/calNino/calNino-2.jpg" },
      { type: "image", src: "/calNino/calNino-3.jpg" },
      { type: "image", src: "/calNino/calNino-4.jpg" },
      { type: "image", src: "/calNino/calNino-5.jpg" },
      { type: "image", src: "/calNino/calNino-6.jpg" },
      { type: "image", src: "/calNino/calNino-7.jpg" },
      { type: "image", src: "/calNino/calNino-8.jpg" },
    ],
  },
  {
    slug: "conneq",
    title: "ConneQ",
    kind: "case-study",
    tagline: "Haptic sleeve to materialize emotion",
    year: "2026",
    dates: "April 2026",
    style: "MIT Media Lab Hack-A-Thon",
    notes: ["won hard mode", "built in one night"],
    description:
      "A wearable system that analyzes biometric data to output a named emotion and frequency of vibration.",
    tags: ["Arduino Q", "Fabrication", "Embodied AI"],
    thumbnail: "/conneQ/conneQ.jpeg",
    thumbnailAspect: 1086 / 1470,
    // Order from Navya's numbered folder; draft copy for Navya to edit.
    process: [
      {
        title: "Prototyping the electronics",
        note: "built in one night",
        body:
          "We started on the bench with the Arduino Q, reading biometric signals and driving vibration motors, to see whether a feeling could be turned into a pattern you can sense on your skin.",
        media: [
          { type: "video", src: "/conneQ/process/s1-a.mp4", poster: "/conneQ/process/s1-a.jpg", aspect: 9 / 16 },
        ],
      },
      {
        title: "Building the sleeve",
        body:
          "We moved the electronics onto the arm. The sleeve came together as a team, with the sensors and haptics placed so the vibration is clear without being distracting.",
        media: [
          { type: "image", src: "/conneQ/process/s2-a.jpg", aspect: 3 / 4 },
          { type: "video", src: "/conneQ/process/s2-b.mp4", poster: "/conneQ/process/s2-b.jpg", aspect: 9 / 16 },
        ],
      },
      {
        title: "Demo",
        note: "won hard mode",
        body:
          "The finished sleeve reads the wearer's signals, names an emotion, and plays it back as a vibration frequency, making an invisible state something you and others can feel.",
        media: [
          { type: "video", src: "/conneQ/process/s3-a.mp4", poster: "/conneQ/process/s3-a.jpg", aspect: 9 / 16 },
        ],
      },
    ],
    media: [
      { type: "image", src: "/ConneQThumnbail.png" },
      { type: "image", src: "/conneQ/conneQmedia3.JPG" },
      { type: "image", src: "/conneQ/conneQ.jpeg" },
    ],
  },
  {
    slug: "second-skin",
    title: "Second Skin",
    kind: "experiment",
    tagline: "Projection mapping animation for fashion shows",
    year: "2025",
    dates: "Dec 2025",
    style: "Fashion Tech",
    notes: ["made of light"],
    description:
      "A projection-mapping system that uses computer vision to turn body movement into responsive digital art.",
    tags: ["TouchDesigner", "Python", "User testing"],
    tools: ["OpenCV", "MediaPipe", "Python", "TouchDesigner"],
    thumbnail: "/secondSkinthumbnail.jpeg",
    thumbnailAspect: 1170 / 2203,
    backdrop: {
      type: "video",
      src: "/secondSkin/secondSkin2.mov",
      poster: "/secondSkin/phase2.png",
      aspect: 1920 / 1334,
    },
    // Order guessed; draft copy for Navya to edit.
    process: [
      {
        title: "Tracking the body",
        body:
          "We started with pose tracking: MediaPipe and OpenCV following the body's landmarks live from a camera, so movement could become data.",
        media: [
          { type: "image", src: "/secondSkin/process/s1-a.jpg", aspect: 1600 / 1026 },
        ],
      },
      {
        title: "From skeleton to projection",
        body:
          "The tracked skeleton went into TouchDesigner, where we mapped it onto projected visuals and tuned how quickly the art followed the body.",
        media: [
          { type: "video", src: "/secondSkin/process/s2-a.mp4", poster: "/secondSkin/process/s2-a.jpg", aspect: 1280 / 890 },
        ],
      },
      {
        title: "Projecting at full scale",
        note: "made of light",
        body:
          "We took it to full scale and tested it with people moving in front of the projection. Their silhouette became a living pattern that followed every gesture, a second skin made of light, built with a runway show in mind.",
        media: [
          { type: "video", src: "/secondSkin/process/s3-a.mp4", poster: "/secondSkin/process/s3-a.jpg", aspect: 9 / 16 },
        ],
      },
    ],
    media: [
      { type: "video", src: "/secondSkin/secondSkin2.mov" },
      { type: "image", src: "/secondSkinthumbnail.jpeg" },
      { type: "image", src: "/secondSkin/phase2.png" },
      { type: "video", src: "/secondSkin/phase4_media0.mov" },
    ],
  },
  {
    slug: "noema",
    title: "Noema",
    kind: "experiment",
    tagline: "Visualizing thought",
    year: "2026",
    dates: "2026",
    style: "Neurotech / EEG",
    notes: ["coming soon"],
    description:
      "Visualizing thought: neurotech and EEG signals turned into installation art.",
    tags: ["Neurotech", "EEG", "Installation art"],
    media: [],
  },
];

// Width / height of what a gallery tile shows: its backdrop, else its
// thumbnail, else a 4:5 placeholder.
export const tileAspect = (project: Project) =>
  project.backdrop?.aspect ?? project.thumbnailAspect ?? 4 / 5;

export const caseStudies = projects.filter((p) => p.kind === "case-study");
export const experiments = projects.filter((p) => p.kind === "experiment");

export const findProject = (slug?: string) =>
  projects.find((p) => p.slug === slug);

// "Case study" / "Experiment": the project's group, unnumbered.
export const projectIndexLabel = (project: Project) =>
  project.kind === "case-study" ? "Case study" : "Experiment";

// The barcode's code: YEAR SLUG, e.g. "2025 SECOND-SKIN".
export const projectCode = (project: Project) =>
  `${project.year} ${project.slug.toUpperCase()}`;

// DO NOT DELETE — archived from the old scrap-gallery Vault, kept for
// possible future use elsewhere (e.g. a writing/blog section):
// {
//   title: "CO-EVOLUTION: TECHNOLOGY AND HUMANITY",
//   medium: "WRITING",
//   year: "2026",
//   text: "I saw a video discussion on Meta's new Tribe v2 model. Got me thinking about technology and its trajectory. Wrote about it:)",
//   link: "https://fr00tl00p.substack.com/p/co-evolution-technology-and-humanity",
// },
// {
//   title: "STORYBOARDING",
//   medium: "SKETCH",
//   year: "2025",
//   media: { type: "image", src: "/vaultItems/storyboard.png" },
//   text: "My friend made a song that sparked a conversation about the type of scene he pictured along with the song. This is a storyboard and some rough animations of the idea.",
// },
// {
//   title: "LOVE IN SILENCE",
//   medium: "WRITING",
//   year: "2025",
//   text: "",
// },
// {
//   title: "TREE CHAIR",
//   medium: "GENERATIVE 3D RENDER",
//   year: "2024",
//   media: { type: "video", src: "/vaultItems/benchClip.mov" },
//   text: "While on a walk, I saw a fallen tree stump that inspired an idea for a bark style bench. This is the original log, my vision, and an AI generated 3D render.",
// },
// {
//   title: "AT THE TRAIN STATION",
//   medium: "WRITING",
//   year: "2023",
//   text: "Setting: A curly haired girl sits on a wooden bench at Union Station, waiting for her train in an hour. The sound of the general public, hustle and bustle of an early Monday morning echos the large Union Station lobby.",
//   link: "https://substack.com/@fr00tl00p/note/c-229415147?r=45xfi0&utm_source=notes-share-action&utm_medium=web",
// },
// {
//   title: "MOTHER NATURE",
//   medium: "POETRY",
//   year: "2021",
//   text: "",
// },
