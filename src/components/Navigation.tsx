import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { findProject } from "@/data/projects";
import { readHomeScroll } from "@/lib/homeScroll";
import { useActiveSection } from "@/lib/activeSection";
import { setTheme, useTheme } from "@/lib/theme";

const externalLinks = [
  { href: "https://www.linkedin.com/in/navya-batra/", label: "LinkedIn" },
  { href: "https://github.com/nbatra22", label: "GitHub" },
  { href: "https://www.navyabatra.com/resume.pdf", label: "Resume" },
];

// Switches between the Night (dark) and Bone (light) themes. The icon shows
// the theme you'd switch to.
const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const theme = useTheme();
  const next = theme === "light" ? "dark" : "light";
  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={`text-ink-muted transition-colors hover:text-ink ${className}`}
    >
      {next === "light" ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
};

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const project = findProject(location.pathname.slice(1));
  const activeSection = useActiveSection();
  // Project pages: "/ Case studies / ConneQ". Home: whichever section is
  // under the nav bar ("/ Experiments"), nothing over the hero.
  // Where you are, on the left of the bar: "Case studies / ConneQ" on a
  // project page, the section in view on the home page.
  const section = project ? (project.kind === "case-study" ? "Case studies" : "Experiments") : "";
  const breadcrumb = project
    ? `${section} / ${project.title}`
    : location.pathname === "/fun"
      ? "Fun"
      : activeSection;
  const onFun = location.pathname === "/fun";
  // Home page only: a hairline in moss along the bottom of the bar that fills
  // left to right as you scroll down the page.
  const onHome = location.pathname === "/" || location.pathname === "/index";
  const { scrollYProgress } = useScroll();
  const eased = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });
  const progress = useReducedMotion() ? scrollYProgress : eased;

  return (
    <motion.nav
      className="fixed left-0 right-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {onHome && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-moss"
          style={{ scaleX: progress }}
        />
      )}

      {/* Three columns, after the void.photo bar: where you are on the left,
          the name centred as the wordmark, links and controls on the right. */}
      <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-8">
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            {breadcrumb && (
              <motion.span
                key={breadcrumb}
                className="hidden truncate text-base text-ink-muted md:block"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                {project ? (
                  <>
                    {/* The section takes you back to the home page, where you
                        left off (or to the section, if you came straight
                        here). The name always opens home at the top. */}
                    <button
                      type="button"
                      onClick={() =>
                        readHomeScroll() !== null
                          ? navigate("/", { state: { restore: true } })
                          : navigate(`/#${project.kind === "case-study" ? "case-studies" : "experiments"}`)
                      }
                      className="transition-colors hover:text-ink"
                    >
                      {section}
                    </button>
                    {` / ${project.title}`}
                  </>
                ) : (
                  breadcrumb
                )}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <Link
          to="/"
          onClick={() => {
            setMobileMenuOpen(false);
            // Already home: the link goes nowhere new, so glide back to the
            // top. (From any other page, home itself opens at the top.)
            if (location.pathname === "/" && !location.hash) {
              const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
            }
          }}
          className="font-display text-lg font-extrabold uppercase leading-none tracking-[-0.03em] transition-colors hover:text-moss md:text-2xl"
        >
          Navya Batra
        </Link>

        <div className="flex items-center justify-end">
          {/* Desktop: links inline. Mobile: a hamburger toggling the panel below. */}
          <div className="hidden items-center gap-8 md:flex">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="label text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            {/* Fun gets the accent: it's the playful side door. */}
            <Link
              to="/fun"
              aria-current={onFun ? "page" : undefined}
              className={`label border-b pb-0.5 text-moss transition-colors hover:border-moss ${
                onFun ? "border-moss" : "border-transparent"
              }`}
            >
              Fun
            </Link>
            <ThemeToggle />
          </div>
          <div className="flex items-center gap-5 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="transition-colors hover:text-moss"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-line bg-paper md:hidden"
          >
            <div className="flex flex-col px-4">
              {externalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="label border-b border-line py-4 text-ink-muted"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/fun"
                aria-current={onFun ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className="label py-4 text-moss"
              >
                Fun
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
