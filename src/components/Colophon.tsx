import { Fragment } from "react";
import type { Project } from "@/data/projects";

// A book-style colophon, after the details under each title on void.photo:
// centred monospace lines (name and style), then a spec row where a
// tiny label sits on the baseline before each value.
export const SpecRow = ({ specs, className = "" }: { specs: [string, string][]; className?: string }) => (
  <p className={`font-mono text-[11px] leading-5 text-ink ${className}`}>
    {specs.map(([label, value], i) => (
      <Fragment key={label}>
        {i > 0 && " "}
        <span className="text-[7px] uppercase tracking-[0.08em] text-ink-muted">{label}</span>
        <span className="relative -top-[0.35em] ml-0.5">{value}</span>
      </Fragment>
    ))}
  </p>
);

const Colophon = ({
  project,
  specs,
  className = "",
}: {
  project: Project;
  specs: [string, string][];
  className?: string;
}) => (
  <div className={`text-center font-mono text-[12px] leading-[18px] text-ink ${className}`}>
    <p className="uppercase">{project.title}</p>
    <p className="uppercase">{project.style}</p>
    <SpecRow specs={specs} className="mt-1" />
  </div>
);

export default Colophon;
