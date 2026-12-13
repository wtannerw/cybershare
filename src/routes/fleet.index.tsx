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
    <Shell>
      <main className="mx-auto max-w-6xl px-5 pt-28 pb-12 md:px-8 md:pt-32 md:pb-16">
        <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">The book</p>
            <h1 className="mt-3 font-display text-5xl md:text-6xl">Three vehicles. One thousand shares each.</h1>
          </div>
          <div className="flex gap-2">
            <a href={withHeld("/fleet", held)} className="press inline-flex h-11 items-center border border-gold bg-gold/15 px-5 text-sm text-champagne">VEHICLES</a>
            <a href={withHeld("/fleet/holdings", held)} className="press inline-flex h-11 items-center border border-line bg-bg/30 px-5 text-sm text-muted">
              HOLDINGS{totals.count ? ` · ${totals.count}` : ""}
            </a>
          </div>
        </div>
        <ul className="mt-10 flex flex-col">
          {CABS.map((cab, i) => (
            <li key={cab.id}>
              <a
                href={withHeld(`/fleet/${cab.id}`, held)}
                className="group grid w-full gap-6 border-b border-line py-8 text-left transition-colors duration-300 hover:bg-fg/5 md:grid-cols-[280px_1fr_auto] md:items-center"
              >
                <Photo path={cab.image} alt="" className="h-44 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] md:h-36" />
                <div>
                  <p className="text-xs tracking-[0.22em] text-gold uppercase">{String(i + 1).padStart(2, "0")} · {cab.city}</p>
                  <h2 className="mt-2 font-display text-4xl group-hover:text-champagne">{cab.name}</h2>
                  <p className="mt-2 max-w-md text-sm text-muted">{cab.note}</p>
                </div>
                <div className="md:text-right">
                  <p className="font-display text-3xl tabular-nums">${cab.price}</p>
                  <p className="text-xs tracking-widest text-muted uppercase">per share</p>
                  <p className="mt-3 text-sm text-champagne tabular-nums">${cab.pool.toLocaleString()} pool / mo</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </main>
    </Shell>
  );
}
