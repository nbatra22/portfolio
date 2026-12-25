import { useSyncExternalStore } from "react";

// Light/dark theme. Light (Bone) is the default; the choice is remembered in
// localStorage and applied as a `light` class on <html>. index.html applies
// the saved choice before React loads so the page never flashes.
export type Theme = "dark" | "light";

const STORAGE_KEY = "theme";
const listeners = new Set<() => void>();

const read = (): Theme =>
  document.documentElement.classList.contains("light") ? "light" : "dark";

export const setTheme = (theme: Theme) => {
  document.documentElement.classList.toggle("light", theme === "light");
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Private mode: the choice just won't persist.
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useTheme = () => useSyncExternalStore(subscribe, read, () => "light" as Theme);
