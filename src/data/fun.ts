// The Fun page: random side projects, the same things posted on Instagram.
// Add an entry per piece. Files go in /public/fun/. Leave `src` out to show a
// placeholder print until the image is added.
export interface FunItem {
  title: string;
  // e.g. "Sketch", "3D render", "Writing", "Photo".
  medium: string;
  // One image, or two shots of the same piece that flip back and forth.
  src?: string | [string, string];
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
  { title: "Personalities", medium: "Adobe Procreate", src: "/fun/personalities.jpg" },
  { title: "Guillotine Cuckoo Clock", medium: "Arduino", src: "/fun/camMachine.gif" },
  { title: "Tag", medium: "Typography", src: "/fun/tag.jpg" },
  { title: "Cymatics", medium: "Sound", src: "/fun/speakerBox.gif" },
  { title: "Glitch Exploration", medium: "Electronics", src: "/fun/tinyScreen.gif" },
  { title: "Ski Day", medium: "Photography", src: "/fun/skiDay.jpg" },
];
