// The Fun page: random side projects, the same things posted on Instagram.
// Add an entry per piece. Files go in /public/fun/. Leave `src` out to show a
// placeholder print until the image is added.
export interface FunItem {
  title: string;
  // e.g. "Sketch", "3D render", "Writing", "Photo".
  medium: string;
  // One image, or two shots of the same piece that flip back and forth.
  src?: string | [string, string];
  // Width / height for a piece shown whole instead of cropped to 3:4.
  aspect?: number;
  // Show at full colour, without the page's slight muting.
  vivid?: boolean;
  type?: "image" | "video";
}

export const INSTAGRAM_URL = "https://www.instagram.com/fruitl0_0p/";

// Videos are kept as short looping GIFs, so they play like photos.
export const funItems: FunItem[] = [
  { title: "Identity Theft", medium: "Animation", src: "/fun/lineDrawing.gif" },
  { title: "Sculpting", medium: "Joint compound", src: ["/fun/plasterTile1.jpg", "/fun/plasterTile2.jpg"] },
  { title: "Rat Skulls", medium: "Resin printing", src: "/fun/uvSkull.gif" },
  { title: "Jewelry Tray", medium: "Woodworking and CAM", src: ["/fun/roseBrick1.jpg", "/fun/roseBrick2.jpg"] },
  { title: "Lava Lamp", medium: "Arduino", src: "/fun/glowDish.gif" },
  { title: "Personalities", medium: "Procreate", src: "/fun/personalities.jpg", aspect: 2360 / 1640 },
  { title: "Guillotine Cuckoo Clock", medium: "Arduino", src: "/fun/camMachine.gif" },
  { title: "Tag", medium: "Typography", src: "/fun/tag.jpg" },
  { title: "Cymatics", medium: "Sound", src: "/fun/speakerBox.gif", vivid: true },
  { title: "Glitch Exploration", medium: "Electronics", src: "/fun/tinyScreen.gif", vivid: true },
  { title: "Ski Day", medium: "Photography", src: "/fun/skiDay.jpg" },
];
