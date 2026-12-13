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
      <section className="relative min-h-dvh overflow-hidden bg-black">
        <Photo path="/fleet/holdings.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-[center_50%]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/5 to-black/25" />
        <div className="relative z-10 flex min-h-dvh flex-col justify-end px-5 pt-36 pb-10 md:px-12 md:pb-14">
          <a
            href={withHeld("/fleet", held)}
            className="absolute top-28 right-5 text-[0.68rem] tracking-[0.22em] text-fg/80 uppercase hover:text-fg md:right-12"
          >
            VEHICLES
          </a>
          <p className="text-[0.65rem] tracking-[0.24em] text-champagne uppercase">Holdings</p>
          <h1 className="mt-2 font-display text-6xl leading-none md:text-8xl">What you hold.</h1>
          {lines.length === 0 ? (
            <>
              <p className="mt-4 max-w-sm text-sm text-fg/80">The book is empty.</p>
              <a href={withHeld("/fleet", held)} className="press mt-8 inline-flex h-12 w-fit items-center bg-gold px-7 text-sm font-medium text-bg">
                OPEN A VEHICLE
              </a>
            </>
          ) : (
            <p className="mt-4 text-sm tracking-wide text-fg/80">
              {totals.count} shares
              <span className="mx-2 text-white/30">/</span>
              ${Math.round(totals.monthly).toLocaleString()} monthly
              <span className="mx-2 text-white/30">/</span>
              ${totals.invested.toLocaleString()} placed
            </p>
          )}
        </div>
      </section>

      {lines.map((cab, i) => {
        const count = Math.min(cab.shares, owned[cab.id] ?? 0);
        const monthly = Math.round((count / cab.shares) * cab.pool);
        return (
          <section key={cab.id} className="relative min-h-dvh overflow-hidden bg-black">
            <Photo path={cab.image} alt="" className="absolute inset-0 h-full w-full object-cover object-[center_46%]" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/5 to-black/25" />
            <a href={withHeld(`/fleet/${cab.id}`, held)} className="absolute inset-0 z-10" aria-label={cab.name} />
            <div className="pointer-events-none relative z-20 flex min-h-dvh flex-col justify-end px-5 pt-36 pb-10 md:px-12 md:pb-14">
              <p className="text-[0.65rem] tracking-[0.24em] text-champagne uppercase">
                {String(i + 1).padStart(2, "0")} · {cab.city}
              </p>
              <h2 className="mt-2 font-display text-6xl leading-none md:text-8xl">{cab.name}</h2>
              <p className="mt-4 text-sm tracking-wide text-fg/80">
                {count} shares
                <span className="mx-2 text-white/30">/</span>
                {((count / cab.shares) * 100).toFixed(1)}%
                <span className="mx-2 text-white/30">/</span>
                ${monthly.toLocaleString()} monthly
              </p>
            </div>
          </section>
        );
      })}
    </Shell>
  );
}
