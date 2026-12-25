// Decorative barcode whose bars are derived from `code`, so each project
// gets a stable, unique-looking sticker (like the FORMER packaging). It
// inherits `color`.
const bars = (code: string) => {
  let seed = 0;
  for (let i = 0; i < code.length; i++) {
    seed = (seed * 31 + code.charCodeAt(i)) >>> 0;
  }
  return Array.from({ length: 46 }, () => {
    seed = (seed * 1103515245 + 12345) >>> 0;
    return { width: 1 + ((seed >>> 16) % 3), gap: 1 + ((seed >>> 8) % 2) };
  });
};

const Barcode = ({ code, className = "" }: { code: string; className?: string }) => (
  <span className={`inline-flex flex-col gap-1 ${className}`}>
    <span className="flex h-9 items-stretch" aria-hidden="true">
      {bars(code).map((b, i) => (
        <i
          key={i}
          className="block bg-current"
          style={{ width: b.width, marginRight: b.gap }}
        />
      ))}
    </span>
    <span className="font-mono text-[10px] leading-3 tracking-[0.18em]">{code}</span>
  </span>
);

export default Barcode;
