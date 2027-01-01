import Barcode from "@/components/Barcode";
import { type Project, projectCode } from "@/data/projects";

// A project's label card, cut like a garment tag: ref, style, dates, tools
// and a barcode, with an eyelet punched at the top.
const HangTag = ({ project, className = "" }: { project: Project; className?: string }) => {
  const rows: [string, string][] = [
    ["Ref", project.title],
    ["Style", project.style],
    ["Dates", project.dates],
  ];
  if (project.tools?.length) rows.push(["Tools", project.tools.join(", ")]);

  return (
    <div
      className={`relative w-64 rounded-[2px] bg-ink px-4 pb-4 pt-7 font-mono text-[11px] uppercase leading-4 tracking-[0.06em] text-paper ${className}`}
    >
      <span
        className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-paper"
        aria-hidden="true"
      />
      <dl className="mb-3 grid grid-cols-[auto_1fr] gap-x-2">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="opacity-70">{k}:</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <Barcode code={projectCode(project)} />
    </div>
  );
};

export default HangTag;
