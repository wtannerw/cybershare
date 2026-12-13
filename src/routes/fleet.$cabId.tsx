import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { CABS } from "@/lib/fleet";
import { addPurchase, decodeHeld, readHeldSearch, withHeld } from "@/lib/held";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/fleet/$cabId")({
  validateSearch: readHeldSearch,
  component: Purchase,
});

function Purchase() {
  const { cabId } = Route.useParams();
  const { held, qty } = Route.useSearch();
  const cab = CABS.find((item) => item.id === cabId);
  if (!cab) {
    return (
      <Shell tone="hero">
        <main className="mx-auto flex min-h-dvh max-w-6xl flex-col justify-center px-5">
          <h1 className="font-display text-6xl">That vehicle is not in the book.</h1>
          <a href="/fleet" className="press mt-8 inline-flex h-12 w-fit items-center bg-gold px-7 text-sm font-medium text-bg">VEHICLES</a>
        </main>
      </Shell>
    );
  }

  const owned = Math.min(cab.shares, decodeHeld(held)[cab.id] ?? 0);
  const available = cab.shares - owned;
  const safe = Math.min(Math.max(1, qty), Math.max(1, available));
  const next = addPurchase(held, cab.id, safe, cab.shares);
  const fewer = Math.max(1, safe - 1);
  const more = Math.min(available, safe + 1);
  const specs = [
    ["This purchase", `${((safe / cab.shares) * 100).toFixed(2)}%`],
    ["Capital", `$${(safe * cab.price).toLocaleString()}`],
    ["Est. monthly", `$${Math.round((safe / cab.shares) * cab.pool).toLocaleString()}`],
  ] as const;

  return (
    <Shell tone="hero">
      <section className="relative min-h-dvh overflow-hidden bg-black">
        <Photo path={cab.image} alt={cab.name} className="hero-still absolute inset-0 h-full w-full object-cover object-[center_42%]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col justify-between px-5 pt-32 pb-8 md:px-8 md:pt-36 md:pb-10">
          <a href={withHeld("/fleet", held)} className="text-[0.68rem] tracking-[0.22em] text-fg/80 uppercase">← THE BOOK</a>
          <div>
            <p className="eyebrow">{cab.status} · {cab.city}</p>
            <h1 className="mt-3 font-display text-6xl leading-[0.9] md:text-8xl">{cab.name}</h1>
            <p className="mt-3 max-w-md text-sm text-fg/75">{cab.note}</p>
            <p className="mt-4 text-sm text-muted">
              You hold <span className="text-fg tabular-nums">{owned}</span> of {cab.shares.toLocaleString()}. {available.toLocaleString()} remain.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a href={withHeld(`/fleet/${cab.id}`, held, fewer)} className="press inline-flex h-12 w-12 items-center justify-center border border-white/25 text-xl" aria-label="Fewer shares">−</a>
              <p className="w-24 text-center font-display text-4xl tabular-nums">{safe}</p>
              <a href={withHeld(`/fleet/${cab.id}`, held, more)} className="press inline-flex h-12 w-12 items-center justify-center border border-white/25 text-xl" aria-label="More shares">+</a>
              <span className="text-[0.65rem] tracking-[0.18em] text-muted uppercase">shares</span>
            </div>
            <dl className="mt-8 grid max-w-3xl grid-cols-3 border-t border-white/20">
              {specs.map(([label, value]) => (
                <div key={label} className="border-white/20 py-4 pr-4 not-first:border-l not-first:pl-4">
                  <dt className="text-[0.65rem] tracking-[0.18em] text-champagne/80 uppercase">{label}</dt>
                  <dd className="mt-2 font-display text-2xl tabular-nums md:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
            {available < 1 ? (
              <p className="press mt-8 inline-flex h-12 items-center bg-gold/40 px-7 text-sm font-medium text-bg">CONFIRM ALLOCATION</p>
            ) : (
              <a href={withHeld("/fleet/holdings", next)} className="press mt-8 inline-flex h-12 items-center bg-gold px-7 text-sm font-medium text-bg">
                CONFIRM ALLOCATION
              </a>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}
