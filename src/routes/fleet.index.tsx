import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { CABS } from "@/lib/fleet";
import { decodeHeld, holdingTotals, readHeldSearch, withHeld } from "@/lib/held";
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
            <Photo
              path={cab.image}
              alt=""
              className="hero-still absolute inset-0 h-full w-full object-cover object-[center_42%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/50" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/15 to-transparent" />
            <a href={withHeld(`/fleet/${cab.id}`, held)} className="absolute inset-0 z-10" aria-label={cab.name} />
            <div className="pointer-events-none relative z-20 mx-auto flex min-h-dvh max-w-6xl flex-col justify-between px-5 pt-40 pb-8 md:px-8 md:pt-32 md:pb-10">
              <div className="pointer-events-auto flex items-start justify-between gap-6">
                <p className="eyebrow">{i === 0 ? "The book" : `Vehicle ${String(i + 1).padStart(2, "0")}`}</p>
                {i === 0 && (
                  <div className="flex gap-6 text-[0.68rem] tracking-[0.22em]">
                    <a href={withHeld("/fleet", held)} className="text-fg">VEHICLES</a>
                    <a href={withHeld("/fleet/holdings", held)} className="text-fg/70 hover:text-fg">
                      HOLDINGS{totals.count ? ` · ${totals.count}` : ""}
                    </a>
                  </div>
                )}
              </div>
              <div>
                <p className="text-[0.65rem] tracking-[0.22em] text-champagne uppercase">{String(i + 1).padStart(2, "0")} · {cab.city}</p>
                <h2 className="mt-2 font-display text-5xl leading-[0.9] md:text-8xl">{cab.name}</h2>
                <p className="mt-3 max-w-md text-sm text-fg/90">{cab.note}</p>
                <dl className="mt-6 divide-y divide-white/20 border-t border-white/25 md:mt-8 md:grid md:max-w-3xl md:grid-cols-3 md:divide-y-0">
                  <Spec label="Per share" value={`$${cab.price}`} />
                  <Spec label="Pool / mo" value={`$${cab.pool.toLocaleString()}`} />
                  <Spec label="Status" value={cab.status} />
                </dl>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-white/20 py-3.5 md:block md:border-l md:px-6 md:py-4 md:first:border-l-0 md:first:pl-0">
      <dt className="text-[0.65rem] tracking-[0.18em] text-champagne/80 uppercase">{label}</dt>
      <dd className="mt-2 font-display text-2xl tabular-nums md:text-3xl">{value}</dd>
    </div>
  );
}
