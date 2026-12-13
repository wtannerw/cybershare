import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { CABS } from "@/lib/fleet";
import { decodeHeld, holdingTotals, readHeldSearch, withHeld } from "@/lib/held";
import { Parallax } from "@/components/parallax";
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
      <ul>
        {CABS.map((cab, i) => (
          <li key={cab.id} className="relative min-h-dvh overflow-hidden bg-black">
            <Parallax>
              <Photo path={cab.image} alt="" className="h-full w-full object-cover object-[center_46%]" />
            </Parallax>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/5 to-black/25" />
            <a href={withHeld(`/fleet/${cab.id}`, held)} className="absolute inset-0 z-10" aria-label={cab.name} />
            <div className="pointer-events-none relative z-20 flex min-h-dvh flex-col justify-end px-5 pt-36 pb-10 md:px-12 md:pb-14">
              {i === 0 && (
                <a
                  href={withHeld("/fleet/holdings", held)}
                  className="pointer-events-auto absolute top-28 right-5 text-[0.68rem] tracking-[0.22em] text-fg/80 uppercase hover:text-fg md:top-28 md:right-12"
                >
                  HOLDINGS{totals.count ? ` · ${totals.count}` : ""}
                </a>
              )}
              <p className="text-[0.65rem] tracking-[0.24em] text-champagne uppercase">
                {String(i + 1).padStart(2, "0")} · {cab.city}
              </p>
              <h2 className="mt-2 font-display text-6xl leading-none md:text-8xl">{cab.name}</h2>
              <p className="mt-4 text-sm tracking-wide text-fg/80">
                ${cab.price} a share
                <span className="mx-2 text-white/30">/</span>
                ${cab.pool.toLocaleString()} pool
                <span className="mx-2 text-white/30">/</span>
                {cab.status}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
