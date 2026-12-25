// What a project entailed, as small mono chips with a hairline border.
const Tags = ({ tags, className = "" }: { tags: string[]; className?: string }) => (
  <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="What this project entailed">
    {tags.map((tag) => (
      <li
        key={tag}
        className="border border-line-strong px-1.5 py-0.5 font-mono text-[10px] uppercase leading-4 tracking-[0.06em] text-ink-muted"
      >
        {tag}
      </li>
    ))}
  </ul>
);

export default Tags;
