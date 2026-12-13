import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { CABS } from "@/lib/fleet";
import { decodeHeld, holdingTotals, readHeldSearch, withHeld } from "@/lib/held";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/fleet/holdings")({
  validateSearch: readHeldSearch,
  component: Holdings,
});

function Holdings() {
  const { held } = Route.useSearch();
  const owned = decodeHeld(held);
  const totals = holdingTotals(owned);
  const lines = CABS.filter((cab) => (owned[cab.id] ?? 0) > 0);

  return (
    <Shell tone="hero">
      <section className="relative min-h-[70dvh] overflow-hidden bg-black">
        <Photo path="/fleet/holdings.jpg" alt="" className="hero-still absolute inset-0 h-full w-full object-cover object-[center_55%]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/55" />
        <div className="relative z-10 mx-auto flex min-h-[70dvh] max-w-6xl flex-col justify-between px-5 pt-40 pb-8 md:px-8 md:pt-36">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">The book</p>
              <h1 className="mt-3 font-display text-6xl leading-[0.9] md:text-8xl">
                What you <span className="italic text-champagne">hold.</span>
              </h1>
            </div>
            <div className="flex gap-6 text-[0.68rem] tracking-[0.22em]">
              <a href={withHeld("/fleet", held)} className="text-muted transition-colors hover:text-fg">VEHICLES</a>
              <a href={withHeld("/fleet/holdings", held)} className="text-fg">
                HOLDINGS{totals.count ? ` · ${totals.count}` : ""}
              </a>
            </div>
          </div>
          <dl className="divide-y divide-white/20 border-t border-white/20 md:grid md:grid-cols-3 md:divide-y-0">
            <Stat label="Shares held" value={String(totals.count)} />
            <Stat label="Est. monthly" value={`$${Math.round(totals.monthly).toLocaleString()}`} />
            <Stat label="Capital placed" value={`$${totals.invested.toLocaleString()}`} />
          </dl>
        </div>
      </section>

      <section className="bg-black">
        {lines.length === 0 ? (
          <div className="mx-auto flex min-h-[40vh] max-w-6xl flex-col justify-center px-5 py-20 md:px-8">
            <p className="font-display text-5xl leading-[0.92] md:text-7xl">The book is empty.</p>
            <a href={withHeld("/fleet", held)} className="press mt-8 inline-flex h-12 w-fit items-center bg-gold px-7 text-sm font-medium text-bg">
              OPEN A VEHICLE
            </a>
          </div>
        ) : (
          <ul>
            {lines.map((cab) => {
              const count = Math.min(cab.shares, owned[cab.id] ?? 0);
              const monthly = (count / cab.shares) * cab.pool;
              return (
                <li key={cab.id} className="border-t border-white/15">
                  <a href={withHeld(`/fleet/${cab.id}`, held)} className="group relative block h-[52vh] min-h-[22rem] overflow-hidden bg-black">
                    <Photo path={cab.image} alt="" className="absolute inset-0 h-full w-full object-cover object-[center_40%] transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/20" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/15 to-transparent" />
                    <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-8 md:px-8">
                      <p className="font-display text-5xl leading-none group-hover:text-champagne md:text-7xl">{cab.name}</p>
                      <dl className="mt-6 grid max-w-xl grid-cols-2 border-t border-white/20">
                        <div className="py-4 pr-4">
                          <dt className="text-[0.65rem] tracking-[0.18em] text-champagne/80 uppercase">Shares</dt>
                          <dd className="mt-2 font-display text-3xl tabular-nums">{count}</dd>
                        </div>
                        <div className="border-l border-white/20 py-4 pl-4">
                          <dt className="text-[0.65rem] tracking-[0.18em] text-champagne/80 uppercase">Est. monthly</dt>
                          <dd className="mt-2 font-display text-3xl text-champagne tabular-nums">${Math.round(monthly)}</dd>
                        </div>
                      </dl>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
        <p className="mx-auto max-w-6xl px-5 py-8 text-xs leading-relaxed text-muted md:px-8">
          Simulated for this session only. Purchases are not recorded, and the monthly figures are the same illustrative pool shown on the atelier page.
        </p>
      </section>
    </Shell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-white/20 py-3.5 md:block md:border-l md:px-5 md:py-5 md:first:border-l-0 md:first:pl-0">
      <dt className="text-[0.65rem] tracking-[0.18em] text-champagne/80 uppercase">{label}</dt>
      <dd className="mt-2 font-display text-3xl tabular-nums md:text-5xl">{value}</dd>
    </div>
  );
}
