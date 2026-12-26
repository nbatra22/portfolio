// Small things scattered through the home gallery, after the loose prints on
// void.photo: thresholded photo fragments of each project and cut-out marks.
// They're decoration, so they are hidden from screen readers; the marks
// ignore the pointer, while a project's fragments light that project up when
// hovered and open it when clicked.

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
