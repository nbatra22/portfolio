// Small marks scattered through the home gallery, after void.photo's crossed
// out logo littered down its page: Navya's hand-lettered, crossed-out name
// tag, thresholded photo fragments and cut-outs. They're decoration, so they
// are hidden from screen readers; the marks ignore the pointer, while a
// project's fragments light that project up when hovered and open it
// when clicked.

import { Link } from "react-router-dom";
import { useLinkedHover } from "@/lib/linkedHover";
import { useTheme } from "@/lib/theme";

// A fragment of one of a project's photos, printed 1-bit, with a file name.
// While that project is hovered (its photo, text or any of its fragments),
// the print gives way to the photo itself, in colour.
export const Fragment = ({
  name,
  project,
  file,
  className = "",
}: {
  // /strays/{name}.png is the print, /strays/{name}-color.jpg the photo.
  name: string;
  project: string;
  file: string;
  className?: string;
}) => {
  const { isHot, handlers } = useLinkedHover(project);
  return (
    // A link to the project like its photo and title, but kept out of the
    // tab order and away from screen readers, which already have those two.
    <Link
      to={`/${project}`}
      aria-hidden="true"
      tabIndex={-1}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
      className={`block cursor-pointer select-none ${className}`}
    >
      <div className="relative">
        <img src={`/strays/${name}.png`} alt="" loading="lazy" className="threshold block w-full" />
        <img
          src={`/strays/${name}-color.jpg`}
          alt=""
          loading="lazy"
          className={`absolute inset-0 h-full w-full transition-opacity duration-[400ms] ease-out motion-reduce:transition-none ${
            isHot ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
      <span className="mt-2 block whitespace-nowrap font-mono text-[10px] leading-4 tracking-[0.08em] text-ink-muted">
        {file}
      </span>
    </Link>
  );
};

// A loose thresholded cut-out printed like the dragonfly: no frame, the
// paper half drops out against the page and the edges fade into the
// contour lines. Each comes in two prints, bone on black and ink on bone.
export const Mark = ({
  name,
  fade = true,
  className = "",
}: {
  name: string;
  // true for the standard soft oval, false for none, or a mask class of its own.
  fade?: boolean | string;
  className?: string;
}) => {
  const theme = useTheme();
  return (
    <img
      src={`/marks/${name}-${theme === "light" ? "light" : "dark"}.png`}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className={`pointer-events-none block select-none mix-blend-lighten light:mix-blend-darken ${
        typeof fade === "string"
          ? fade
          : fade
            ? "[mask-image:radial-gradient(ellipse_56%_56%_at_50%_50%,black_30%,transparent_100%)]"
            : ""
      } ${className}`}
    />
  );
};

// Navya's hand-lettered name, struck through again in heavy marker like the
// VOID logo. The marker is drawn over the print in ink, so it follows the
// theme. The whole mark is faded about a third and speckled through the
// grain so it sits back into the page rather than standing out.
export const Signature = ({ className = "" }: { className?: string }) => {
  // A transparent print (no blending needed), so the fade and speckle below
  // don't box it in.
  const theme = useTheme();
  return (
  <div
    aria-hidden="true"
    className={`pointer-events-none relative select-none [mask-image:url(/textures/grain.svg),linear-gradient(rgb(0_0_0/0.5),rgb(0_0_0/0.5))] [mask-size:90px,100%] ${className}`}
  >
    <img
      src={`/marks/signature-${theme === "light" ? "light" : "dark"}.png`}
      alt=""
      loading="lazy"
      className="block w-full"
    />
    <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible text-ink">
      {/* One unbroken marker line: back and forth through NAVYA, a slash
          down, then back and forth through BATRA. */}
      <path
        d="M-3 19.5 C14 15.8 30 22.6 47 18.4 S80 14.2 103 19.2 C97 23.8 79 21.2 60 24.6 S20 21.4 3 25.8 C28 29.4 62 33.8 98 38.6 C104 41 92 45.4 72 43.2 S34 47.8 -2 44.6 C18 49.6 52 42.8 76 47.4 S96 45.2 104 46.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
  );
};
