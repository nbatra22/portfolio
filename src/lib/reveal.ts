import { useReducedMotion, type Transition } from "framer-motion";

// Quiet reveals for the home page's text: titles, taglines and tags settle into place once, the first
// time about a fifth of them is on screen. Visitors who prefer reduced motion
// get everything as it is, with no animation.

const EASE_OUT: Transition["ease"] = [0.22, 1, 0.36, 1];

export const VIEWPORT = { once: true, amount: 0.2 } as const;

// Props for a motion element: start state, end state, timing. Empty when
// reduced motion is on, so the element just renders.
export const useReveal = () => {
  const reduce = useReducedMotion();
  return (
    from: Record<string, string | number>,
    to: Record<string, string | number>,
    transition: Transition = {},
  ) =>
    reduce
      ? {}
      : {
          initial: from,
          whileInView: to,
          viewport: VIEWPORT,
          transition: { duration: 0.6, ease: EASE_OUT, ...transition },
        };
};

// The common one: text settling up into place.
export const FADE_UP = { from: { opacity: 0, y: 12 }, to: { opacity: 1, y: 0 } };
