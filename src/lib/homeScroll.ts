// Remembers how far down the home page you were, so coming back to it (with
// the nav breadcrumb or the browser's back button) lands where you left off.
const KEY = "home-scroll";

export const saveHomeScroll = (y: number) => {
  try {
    sessionStorage.setItem(KEY, String(Math.round(y)));
  } catch {
    // Storage can be unavailable (private modes); then nothing is remembered.
  }
};

export const readHomeScroll = (): number | null => {
  try {
    const v = sessionStorage.getItem(KEY);
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
};
