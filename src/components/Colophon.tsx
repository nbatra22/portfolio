import { Fragment } from "react";
import type { Project } from "@/data/projects";

// A book-style colophon, after the details under each title on void.photo:
// centred monospace lines (the style), then a spec row where a
// tiny label sits on the baseline before each value.
export const SpecRow = ({
  specs,
  className = "",
}: {
  specs: [string, string][];
  className?: string;
}) => (
  <p className={`font-mono text-[13px] leading-5 text-ink ${className}`}>
    {specs.map(([label, value], i) => (
      <Fragment key={label}>
        {i > 0 && " "}
        <span className="text-[8px] uppercase tracking-[0.08em] text-ink-muted">{label}</span>
        <span className="relative -top-[0.35em] ml-0.5">{value}</span>
      </Fragment>
    ))}
  </p>
);

// By default one line, the project's style; pass `lines` to set more (the
// home page adds the tagline), and `tags` for a line of fine print.
const Colophon = ({
  project,
  specs,
  lines,
  tags,
  className = "",
}: {
  project: Project;
  specs: [string, string][];
  lines?: string[];
  tags?: string[];
  className?: string;
}) => (
  <div className={`text-center font-mono text-[14px] leading-[19px] text-ink ${className}`}>
    {(lines ?? [project.style.toUpperCase()]).map((line) => (
      <p key={line} className="mx-auto max-w-[24rem] whitespace-normal">
        {line}
      </p>
    ))}
    {tags && (
      <p className="mt-1 max-w-[19rem] whitespace-normal text-[9px] uppercase leading-[14px] tracking-[0.08em] text-ink-muted mx-auto">
        {tags.join(" / ")}
      </p>
    )}
    <SpecRow specs={specs} className="mt-0.5" />
  </div>
);

export default Colophon;
