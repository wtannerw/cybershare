import { useEffect, useRef, type ReactNode } from "react";

const layers = new Set<HTMLElement>();
let frame = 0;
let bound = false;

function tick() {
  frame = 0;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const view = window.innerHeight || 1;
  for (const layer of layers) {
    const frameEl = layer.parentElement;
    if (!frameEl) continue;
    if (reduce) {
      layer.style.transform = "";
      continue;
    }
    const rect = frameEl.getBoundingClientRect();
    if (rect.bottom < -120 || rect.top > view + 120) continue;
    const progress = (rect.top + rect.height / 2 - view / 2) / view;
    const shift = Math.max(-64, Math.min(64, progress * -48));
    layer.style.transform = `translate3d(0, ${shift}px, 0)`;
  }
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(tick);
}

function bind() {
  if (bound || typeof window === "undefined") return;
  bound = true;
  window.addEventListener("scroll", onScroll, { passive: true, capture: true });
  window.addEventListener("resize", onScroll);
}

export function Parallax({ children }: { children: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    bind();
    layers.add(el);
    onScroll();
    return () => {
      layers.delete(el);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div ref={layer} className="absolute inset-x-0 -top-[14%] h-[128%] will-change-transform">
        {children}
      </div>
    </div>
  );
}
