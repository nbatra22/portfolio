import { useEffect, useRef } from "react";

// A cursor trail: one hairline, like a contour line from the page background,
// that follows the pointer, fades towards its tail and shrinks away when the
// pointer stops. After the trail on khyatitrehan.com, in the biomimicry
// system.
//
// It's a single fixed canvas that ignores the pointer, so it never blocks a
// click. It only runs with a real mouse (no touch screens) and stays off when
// the visitor prefers reduced motion.

const LIFE = 650; // ms a point of the trail lives
const EASE = 0.35; // how quickly the head catches up with the pointer

type Point = { x: number; y: number; t: number };

// "41 26% 88%" (the theme's --ink) → a canvas colour at an opacity.
const inkAt = (ink: string, alpha: number) => `hsl(${ink} / ${alpha.toFixed(3)})`;

const ContourTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let points: Point[] = [];
    let pointer: { x: number; y: number } | null = null;
    let head: { x: number; y: number } | null = null;
    let frame = 0;
    let ink = "";
    let inkReadAt = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (now: number) => {
      // Re-read the ink colour now and then, so the trail follows the theme.
      if (now - inkReadAt > 500) {
        ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();
        inkReadAt = now;
      }

      // The head eases towards the pointer, which smooths the line.
      if (pointer) {
        if (!head) head = { ...pointer };
        const dx = pointer.x - head.x;
        const dy = pointer.y - head.y;
        head.x += dx * EASE;
        head.y += dy * EASE;
        const last = points[points.length - 1];
        if (!last || Math.hypot(head.x - last.x, head.y - last.y) > 1.5) {
          points.push({ x: head.x, y: head.y, t: now });
        }
      }
      points = points.filter((p) => now - p.t < LIFE);

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (points.length > 2) {
        ctx.lineWidth = 1;
        ctx.lineCap = "round";
        for (let i = 1; i < points.length; i++) {
          const a = points[i - 1];
          const b = points[i];
          // Freshness: 0 at the tail, 1 at the head.
          const f = 1 - (now - b.t) / LIFE;
          ctx.strokeStyle = inkAt(ink, 0.75 * Math.pow(f, 1.4));
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Keep drawing while there's a trail to show or the head is still
      // catching up; otherwise rest until the pointer moves again.
      const settling = pointer && head && Math.hypot(pointer.x - head.x, pointer.y - head.y) > 0.5;
      frame = points.length || settling ? requestAnimationFrame(draw) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(draw);
    };
    // Leaving the window: let the trail fade out rather than jump back in.
    const onLeave = () => {
      pointer = null;
      head = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
};

export default ContourTrail;
