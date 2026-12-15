import { useEffect, useRef, useState } from "react";

function read(value: string) {
  const match = value.match(/^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const n = Number(match[2].replace(/,/g, ""));
  if (!Number.isFinite(n)) return null;
  return { prefix: match[1], n, decimals: (match[2].split(".")[1] ?? "").length, suffix: match[3] };
}

function money(n: number, decimals: number) {
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function Figure({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = read(value);
  const [n, setN] = useState(parsed ? 0 : 0);

  useEffect(() => {
    const target = parsed;
    const el = ref.current;
    if (!target || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(target.n);
      return;
    }
    let raf = 0;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1100);
          const eased = 1 - (1 - t) ** 3;
          setN(t === 1 || target.decimals > 0 ? target.n * eased : Math.round(target.n * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  if (!parsed) return <span>{value}</span>;
  const shown = n >= parsed.n ? parsed.n : n;
  return (
    <span ref={ref}>
      {parsed.prefix}
      {money(shown, parsed.decimals)}
      {parsed.suffix}
    </span>
  );
}
