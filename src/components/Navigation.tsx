import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { findProject } from "@/data/projects";
import { useActiveSection } from "@/lib/activeSection";

const externalLinks = [
  { href: "https://www.linkedin.com/in/navya-batra/", label: "LinkedIn" },
  { href: "https://github.com/nbatra22", label: "GitHub" },
  { href: "https://www.navyabatra.com/resume.pdf", label: "Resume" },
];

const Navigation = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const project = findProject(location.pathname.slice(1));
  const activeSection = useActiveSection();
  // Project pages: "/ Case studies / ConneQ". Home: whichever section is
  // under the nav bar ("/ Experiments"), nothing over the hero.
  const breadcrumb = project
    ? `/ ${project.kind === "case-study" ? "Case studies" : "Experiments"} / ${project.title}`
    : location.pathname === "/fun"
      ? "/ Fun"
      : activeSection
        ? `/ ${activeSection}`
        : "";
  const onFun = location.pathname === "/fun";

  return (
    <motion.nav
      className="fixed left-0 right-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="px-4 md:px-8">
        <div className="flex h-14 items-center justify-between">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-baseline gap-1.5"
          >
            <span className="text-sm font-extrabold uppercase tracking-[-0.01em] transition-colors group-hover:text-moss md:text-base">
              Navya Batra
            </span>
            <AnimatePresence mode="wait">
              {breadcrumb && (
                <motion.span
                  key={breadcrumb}
                  className="text-sm text-ink-muted md:text-base"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  {breadcrumb}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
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
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="transition-colors hover:text-moss md:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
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
