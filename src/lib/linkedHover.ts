import { useSyncExternalStore } from "react";

// Which project the pointer (or keyboard focus) is on: its photo, its title
// and tagline, its tags or one of its fragments. Everything of that project
// lights up together: the photo's colour comes back, the title turns moss and
// the fragments show their photos.
let hot = "";
const listeners = new Set<() => void>();

const setHot = (slug: string) => {
  if (slug === hot) return;
  hot = slug;
  listeners.forEach((l) => l());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Whether this project is lit, and the handlers that light it.
export const useLinkedHover = (slug: string) => {
  const isHot = useSyncExternalStore(subscribe, () => hot === slug);
  const on = () => setHot(slug);
  const off = () => {
    if (hot === slug) setHot("");
  };
  return {
    isHot,
    handlers: { onMouseEnter: on, onMouseLeave: off, onFocus: on, onBlur: off },
  };
};
