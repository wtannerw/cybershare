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
      <Shell>
        <main className="mx-auto max-w-6xl px-5 pt-40">
          <h1 className="font-display text-5xl">That vehicle is not in the book.</h1>
          <a href="/fleet" className="press mt-8 inline-flex h-12 items-center bg-gold px-7 text-sm font-medium text-bg">VEHICLES</a>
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

  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-5 pt-28 pb-16 md:px-8 md:pt-32">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <a href={withHeld("/fleet", held)} className="text-xs tracking-[0.22em] text-muted uppercase">← THE BOOK</a>
            <Photo path={cab.image} alt={cab.name} className="mt-5 h-80 w-full object-cover md:h-96" />
          </div>
          <div className="glass p-6 md:p-8 md:pt-10">
            <p className="eyebrow">{cab.status} · {cab.city}</p>
            <h1 className="mt-3 font-display text-6xl">{cab.name}</h1>
            <p className="mt-3 text-muted">{cab.note}</p>
            <p className="mt-6 text-sm text-muted">
              You hold <span className="text-fg tabular-nums">{owned}</span> of {cab.shares.toLocaleString()}. {available.toLocaleString()} remain.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a href={withHeld(`/fleet/${cab.id}`, held, fewer)} className="press inline-flex h-12 w-12 items-center justify-center border border-line text-xl" aria-label="Fewer shares">−</a>
              <p className="w-28 text-center font-display text-3xl tabular-nums">{safe}</p>
              <a href={withHeld(`/fleet/${cab.id}`, held, more)} className="press inline-flex h-12 w-12 items-center justify-center border border-line text-xl" aria-label="More shares">+</a>
              <span className="text-sm text-muted">shares</span>
            </div>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              <Row k="This purchase" v={`${((safe / cab.shares) * 100).toFixed(2)}%`} />
              <Row k="Capital" v={`$${(safe * cab.price).toLocaleString()}`} />
              <Row k="Est. monthly" v={`$${Math.round((safe / cab.shares) * cab.pool).toLocaleString()}`} />
            </dl>
            {available < 1 ? (
              <p className="press mt-8 flex h-12 items-center justify-center bg-gold/40 text-sm font-medium text-bg">CONFIRM ALLOCATION</p>
            ) : (
              <a href={withHeld("/fleet/holdings", next)} className="press mt-8 flex h-12 items-center justify-center bg-gold text-sm font-medium text-bg">
                CONFIRM ALLOCATION
              </a>
            )}
          </div>
        </div>
      </main>
    </Shell>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between py-3">
      <dt className="text-sm text-muted">{k}</dt>
      <dd className="font-display text-2xl tabular-nums">{v}</dd>
    </div>
  );
}
