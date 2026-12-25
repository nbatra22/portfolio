import { useSyncExternalStore } from "react";

// Which home-page section is under the nav bar right now ("" for the hero).
// The home page writes it from a scroll listener; the nav reads it for its
// breadcrumb.
let active = "";
const listeners = new Set<() => void>();

export const setActiveSection = (label: string) => {
  if (label === active) return;
  active = label;
  listeners.forEach((l) => l());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useActiveSection = () =>
  useSyncExternalStore(subscribe, () => active);
