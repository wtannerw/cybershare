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
  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-5 pt-28 pb-12 md:px-8 md:pt-32 md:pb-16">
        <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">The book</p>
            <h1 className="mt-3 font-display text-5xl md:text-6xl">What you hold.</h1>
          </div>
          <div className="flex gap-2">
            <a href={withHeld("/fleet", held)} className="press inline-flex h-11 items-center border border-line bg-bg/30 px-5 text-sm text-muted">VEHICLES</a>
            <a href={withHeld("/fleet/holdings", held)} className="press inline-flex h-11 items-center border border-gold bg-gold/15 px-5 text-sm text-champagne">
              HOLDINGS{totals.count ? ` · ${totals.count}` : ""}
            </a>
          </div>
        </div>
        <section className="mt-10">
          <div className="grid gap-3 sm:grid-cols-3">
            <Figure label="Shares held" value={String(totals.count)} />
            <Figure label="Est. monthly" value={`$${Math.round(totals.monthly).toLocaleString()}`} />
            <Figure label="Capital placed" value={`$${totals.invested.toLocaleString()}`} />
          </div>
          {totals.vehicles === 0 ? (
            <div className="glass px-6 py-20 text-center">
              <p className="font-display text-4xl">The book is empty.</p>
              <a href={withHeld("/fleet", held)} className="press mt-6 inline-flex text-sm tracking-widest text-gold">
                OPEN A VEHICLE
              </a>
            </div>
          ) : (
            <ul className="glass mt-3">
              {CABS.filter((cab) => (owned[cab.id] ?? 0) > 0).map((cab) => {
                const count = Math.min(cab.shares, owned[cab.id] ?? 0);
                const monthly = (count / cab.shares) * cab.pool;
                return (
                  <li key={cab.id}>
                    <a href={withHeld(`/fleet/${cab.id}`, held)} className="flex items-center justify-between gap-4 border-b border-line px-5 py-5 last:border-b-0">
                      <div className="flex items-center gap-4">
                        <Photo path={cab.image} alt="" className="h-16 w-24 object-cover" />
                        <div>
                          <p className="font-display text-2xl">{cab.name}</p>
                          <p className="text-sm text-muted tabular-nums">{count} shares · {((count / cab.shares) * 100).toFixed(2)}%</p>
                        </div>
                      </div>
                      <p className="font-display text-2xl text-champagne tabular-nums">${Math.round(monthly)}<span className="text-sm text-muted">/mo</span></p>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-6 text-xs leading-relaxed text-muted">
            Simulated for this session only. Purchases are not recorded, and the monthly figures are the same illustrative pool shown on the atelier page.
          </p>
        </section>
      </main>
    </Shell>
  );
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass px-5 py-8">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">{label}</p>
      <p className="mt-2 font-display text-4xl tabular-nums md:text-5xl">{value}</p>
    </div>
  );
}
