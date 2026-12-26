export interface ProjectMedia {
  type: "image" | "video";
  src: string;
}

// One step of a project's process, shown along the process line on its page.
export interface ProcessStep {
  title: string;
  body: string;
  // Width / height for each piece, so a step's media can share one height.
  media: (ProjectMedia & { aspect: number; poster?: string })[];
}

export interface Project {
  slug: string;
  title: string;
  kind: "case-study" | "experiment";
  // Short line under the title and in the gallery caption.
  tagline: string;
  year: string;
  // Hang-tag "Style" row: discipline(s), kept to ~18 characters.
  style: string;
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

const PROCESS_PLACEHOLDER =
  "Placeholder text. A few sentences about this step: what you were trying, what you made, and what you learned before moving on to the next one.";

// PLACEHOLDER COPY: style / description / year for Nimbus, Cal-Niño and
// Noema are stand-ins until the real case studies are written.
export const projects: Project[] = [
  {
    slug: "nimbus",
    title: "Nimbus",
    kind: "case-study",
    tagline: "Kinetic breathing lamp",
    year: "2026",
    style: "Kinetic object",
    description:
      "A kinetic lamp whose form and light move in a slow, breathing rhythm.",
    tags: ["User research", "0→1", "Fabrication", "ESP32", "Tangible user interfaces"],
    backdrop: {
      type: "video",
      src: "/nimbus/nimbus.mp4",
      poster: "/nimbus/nimbus-poster.jpg",
      aspect: 720 / 1280,
    },
    // PLACEHOLDER COPY: step titles and text are stand-ins.
    process: [
      {
        title: "Step one",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/nimbus/process/s1-d.jpg", aspect: 1600 / 802 },
          { type: "image", src: "/nimbus/process/s1-c.jpg", aspect: 4 / 3 },
        ],
      },
      {
        title: "Step two",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/nimbus/process/s2-a.jpg", aspect: 1600 / 928 },
        ],
      },
      {
        title: "Step three",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/nimbus/process/s3-a.jpg", aspect: 4 / 3 },
          { type: "video", src: "/nimbus/process/s3-b.mp4", poster: "/nimbus/process/s3-b.jpg", aspect: 9 / 16 },
        ],
      },
      {
        title: "Step four",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "video", src: "/nimbus/process/s4-a.mp4", poster: "/nimbus/process/s4-a.jpg", aspect: 9 / 16 },
          { type: "image", src: "/nimbus/process/s4-b.jpg", aspect: 4 / 3 },
        ],
      },
      {
        title: "Step five",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "video", src: "/nimbus/process/s5-a.mp4", poster: "/nimbus/process/s5-a.jpg", aspect: 16 / 9 },
          { type: "video", src: "/nimbus/process/s5-b.mp4", poster: "/nimbus/process/s5-b.jpg", aspect: 9 / 16 },
        ],
      },
      {
        title: "Step six",
        body: PROCESS_PLACEHOLDER,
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
    style: "Experience design",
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
    // PLACEHOLDER: order guessed and text stand-in until Navya numbers her own.
    process: [
      {
        title: "Step one",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/calNino/process/s1-a.jpg", aspect: 1600 / 1013 },
        ],
      },
      {
        title: "Step two",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/calNino/process/s2-a.jpg", aspect: 4 / 3 },
          { type: "image", src: "/calNino/process/s2-b.jpg", aspect: 4 / 3 },
        ],
      },
      {
        title: "Step three",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/calNino/process/s3-a.jpg", aspect: 4 / 3 },
          { type: "image", src: "/calNino/process/s3-b.jpg", aspect: 4 / 3 },
        ],
      },
      {
        title: "Step four",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/calNino/process/s4-a.jpg", aspect: 1167 / 1600 },
          { type: "image", src: "/calNino/process/s4-b.jpg", aspect: 674 / 1600 },
        ],
      },
      {
        title: "Step five",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/calNino/process/s5-a.jpg", aspect: 674 / 1600 },
          { type: "image", src: "/calNino/process/s5-b.jpg", aspect: 1600 / 898 },
        ],
      },
      {
        title: "Step six",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/calNino/process/s6-a.jpg", aspect: 3 / 4 },
          { type: "video", src: "/calNino/process/s6-b.mp4", poster: "/calNino/process/s6-b.jpg", aspect: 16 / 9 },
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
    style: "Affective / haptics",
    description:
      "A wearable system that analyzes biometric data to output a named emotion and frequency of vibration.",
    tags: ["Arduino Q", "Fabrication", "Embodied AI"],
    thumbnail: "/conneQ/conneQ.jpeg",
    thumbnailAspect: 1086 / 1470,
    // PLACEHOLDER: order guessed and text stand-in until Navya numbers her own.
    process: [
      {
        title: "Step one",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/conneQ/process/s1-a.jpg", aspect: 16 / 9 },
        ],
      },
      {
        title: "Step two",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/conneQ/process/s2-a.jpg", aspect: 1182 / 1600 },
        ],
      },
      {
        title: "Step three",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/conneQ/process/s3-a.jpg", aspect: 3 / 4 },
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
    style: "CV / projection",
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
    // PLACEHOLDER: order guessed and text stand-in until Navya numbers her own.
    process: [
      {
        title: "Step one",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "image", src: "/secondSkin/process/s1-a.jpg", aspect: 1600 / 1026 },
        ],
      },
      {
        title: "Step two",
        body: PROCESS_PLACEHOLDER,
        media: [
          { type: "video", src: "/secondSkin/process/s2-a.mp4", poster: "/secondSkin/process/s2-a.jpg", aspect: 1280 / 890 },
        ],
      },
      {
        title: "Step three",
        body: PROCESS_PLACEHOLDER,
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
    style: "Neurotech / EEG",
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
