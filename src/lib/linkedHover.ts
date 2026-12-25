import { useSyncExternalStore } from "react";

// Which project's photo or caption the pointer (or keyboard focus) is on, so
// the two light up together: hovering the photo turns the caption moss, and
// hovering the caption brings the photo's colour back.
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
