import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { CABS } from "@/lib/fleet";
import { decodeHeld, holdingTotals, readHeldSearch, withHeld } from "@/lib/held";
import { Parallax } from "@/components/parallax";
import { Figure } from "@/components/figure";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/fleet/")({
  validateSearch: readHeldSearch,
  component: Book,
});

function Book() {
  const { held } = Route.useSearch();
  const totals = holdingTotals(decodeHeld(held));
  return (
    <Shell tone="hero">
      <div className="relative">
        <a
          href={withHeld("/fleet/holdings", held)}
          className="hairline absolute top-28 right-5 z-30 text-[0.68rem] tracking-[0.22em] text-fg/80 uppercase md:right-8"
        >
          HOLDINGS{totals.count ? ` · ${totals.count}` : ""}
        </a>
        <ul
          className="book md:grid md:h-dvh md:grid-cols-3"
          onPointerMove={(event) => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const items = [...event.currentTarget.querySelectorAll<HTMLElement>("[data-cab]")];
            let nearest = 0;
            let best = Number.POSITIVE_INFINITY;
            items.forEach((item, index) => {
              const rect = item.getBoundingClientRect();
              const dist = Math.abs(event.clientX - (rect.left + rect.width / 2));
              if (dist < best) {
                best = dist;
                nearest = index;
              }
            });
            items.forEach((item, index) => {
              const on = index === nearest;
              item.style.setProperty("--cab-scale", on ? "1.045" : "1");
              item.style.setProperty("--cab-dim", on ? "0" : "0.72");
            });
          }}
          onPointerLeave={(event) => {
            event.currentTarget.querySelectorAll<HTMLElement>("[data-cab]").forEach((item) => {
              item.style.setProperty("--cab-scale", "1");
              item.style.setProperty("--cab-dim", "0");
            });
          }}
        >
          {CABS.map((cab, i) => (
            <li key={cab.id} data-cab className="relative h-[78vh] overflow-hidden border-white/15 bg-black md:h-dvh md:border-l md:first:border-l-0">
              <Parallax>
                <Photo path={cab.image} alt="" className="h-full w-full object-cover object-[center_46%]" />
              </Parallax>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/25" />
              <a href={withHeld(`/fleet/${cab.id}`, held)} className="absolute inset-0 z-10" aria-label={cab.name} />
              <div className="pointer-events-none relative z-20 flex h-full flex-col justify-end px-5 pt-28 pb-8 md:px-7 md:pb-10">
                <p className="text-[0.65rem] tracking-[0.24em] text-champagne uppercase">
                  {String(i + 1).padStart(2, "0")} · {cab.city}
                </p>
                <h2 className="mt-2 font-display text-5xl leading-none md:text-6xl">{cab.name}</h2>
                <p className="mt-4 text-sm tracking-wide text-fg/80">
                  <Figure value={`$${cab.price}`} />/share
                  <span className="mx-2 text-white/30">/</span>
                  <Figure value={`$${cab.pool.toLocaleString()}`} />/mo{cab.status === "Funding" ? " projected" : ""}
                  <span className="mx-2 text-white/30">/</span>
                  {cab.status}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}
