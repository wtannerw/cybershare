import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; s: number; d: number; a: number };

function make(anywhere: boolean): Flake {
  const w = window.innerWidth;
  const h = window.innerHeight;
  return {
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : -8,
    r: Math.random() * 1.8 + 0.5,
    s: Math.random() * 0.55 + 0.18,
    d: Math.random() * 0.35 - 0.17,
    a: Math.random() * 0.45 + 0.12,
  };
}

export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const flakes = Array.from({ length: 140 }, () => make(true));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = window.innerWidth * dpr;
      canvas!.height = window.innerHeight * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function tick() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx!.clearRect(0, 0, w, h);
      for (const flake of flakes) {
        flake.y += flake.s;
        flake.x += flake.d + Math.sin(flake.y * 0.012) * 0.2;
        if (flake.y > h + 6 || flake.x < -10 || flake.x > w + 10) {
          const next = make(false);
          flake.x = next.x;
          flake.y = next.y;
          flake.r = next.r;
          flake.s = next.s;
          flake.d = next.d;
          flake.a = next.a;
        }
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(244, 240, 230, ${flake.a})`;
        ctx!.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
