// The Fun page: random side projects, the same things posted on Instagram.
// Add an entry per piece. Files go in /public/fun/. Leave `src` out to show a
// placeholder print until the image is added.
export interface FunItem {
  title: string;
  // e.g. "Sketch", "3D render", "Writing", "Photo".
  medium: string;
  year: string;
  src?: string;
  type?: "image" | "video";
}

export const INSTAGRAM_URL = "https://www.instagram.com/fruitl0_0p/";

// PLACEHOLDERS: swap these for real pieces.
export const funItems: FunItem[] = [
  { title: "Untitled 01", medium: "Photo", year: "2026" },
  { title: "Untitled 02", medium: "Sketch", year: "2026" },
  { title: "Untitled 03", medium: "3D render", year: "2025" },
  { title: "Untitled 04", medium: "Photo", year: "2025" },
  { title: "Untitled 05", medium: "Animation", year: "2025" },
  { title: "Untitled 06", medium: "Photo", year: "2024" },
];
