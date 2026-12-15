import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { CABS } from "@/lib/fleet";
import { addPurchase, decodeHeld, readHeldSearch, withHeld } from "@/lib/held";
import { Parallax } from "@/components/parallax";
import { Figure } from "@/components/figure";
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

  return <PurchaseForm cab={cab} held={held} qty={qty} />;
}

function PurchaseForm({
  cab,
  held,
  qty,
}: {
  cab: (typeof CABS)[number];
  held: string;
  qty: number;
}) {
  const owned = Math.min(cab.shares, decodeHeld(held)[cab.id] ?? 0);
  const available = cab.shares - owned;
  const cap = Math.max(1, available);
  const initial = Math.min(Math.max(1, qty), cap);
  const [draft, setDraft] = useState(String(initial));
  const typed = Number(draft);
  const shares = draft.trim() === "" || !Number.isFinite(typed) ? initial : Math.min(Math.max(1, Math.floor(typed)), cap);
  const next = addPurchase(held, cab.id, shares, cab.shares);
  const funding = cab.status === "Funding";
  const specs = [
    ["This purchase", `${((shares / cab.shares) * 100).toFixed(2)}%`],
    ["Capital", `$${(shares * cab.price).toLocaleString()}`],
    [funding ? "Projected monthly" : "Est. monthly", `$${Math.round((shares / cab.shares) * cab.pool).toLocaleString()}`],
  ] as const;

  function setShares(value: number) {
    const nextValue = Math.min(Math.max(1, Math.floor(value)), cap);
    setDraft(String(nextValue));
  }

  return (
    <Shell tone="hero">
      <section className="relative min-h-dvh overflow-hidden bg-black">
        <Parallax>
          <Photo path={cab.image} alt={cab.name} className="h-full w-full object-cover object-[center_42%]" />
        </Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/45" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col justify-between px-5 pt-40 pb-8 md:px-8 md:pt-36 md:pb-10">
          <a href={withHeld("/fleet", held)} className="hairline text-[0.68rem] tracking-[0.22em] text-fg/80 uppercase">← THE BOOK</a>
          <div>
            <p className="eyebrow">{cab.status} · {cab.city}</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.9] md:text-8xl">{cab.name}</h1>
            <p className="mt-3 max-w-md text-sm text-fg/75">{cab.note}</p>
            <dl className="ledger mt-6 max-w-5xl divide-y divide-white/20 border-t border-white/20 md:grid md:grid-cols-4 md:divide-y-0">
              {[
                ["Gross ride revenue", `$${cab.gross.toLocaleString()}/mo`],
                ["Network fee, 30%", `− $${Math.round(cab.gross * 0.3).toLocaleString()}/mo`],
                ["Insurance, energy, care", `− $${cab.care.toLocaleString()}/mo`],
                ["Distributable to holders", `$${cab.pool.toLocaleString()}/mo`],
              ].map(([label, value], i, lines) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3 md:block md:border-l md:border-white/20 md:px-4 md:py-3 md:first:border-l-0 md:first:pl-0">
                  <dt className="text-[0.62rem] tracking-[0.16em] text-champagne/90 uppercase">{label}</dt>
                  <dd className={`font-display text-2xl whitespace-nowrap tabular-nums md:mt-2 md:text-[1.7rem] ${i === lines.length - 1 ? "text-champagne" : ""}`}>
                    <Figure value={value} />
                  </dd>
                </div>
              ))}
            </dl>
            {funding && (
              <p className="mt-3 max-w-md text-sm text-muted">Projected. The pool starts when this cab enters service.</p>
            )}
            <p className="mt-4 text-sm text-muted">
              You hold <span className="text-fg tabular-nums">{owned}</span> of {cab.shares.toLocaleString()}. {available.toLocaleString()} remain.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                className="press inline-flex h-12 w-12 shrink-0 items-center justify-center border border-white/25 text-xl disabled:opacity-30"
                aria-label="Fewer shares"
                disabled={available < 1 || shares <= 1}
                onClick={() => setShares(shares - 1)}
              >
                −
              </button>
              <input
                inputMode="numeric"
                aria-label="Number of shares"
                value={draft}
                disabled={available < 1}
                onChange={(event) => setDraft(event.target.value.replace(/[^\d]/g, "").slice(0, 4))}
                onBlur={() => setDraft(String(shares))}
                className="w-24 border-b border-white/30 bg-transparent text-center font-display text-4xl tabular-nums text-fg outline-none"
              />
              <button
                type="button"
                className="press inline-flex h-12 w-12 shrink-0 items-center justify-center border border-white/25 text-xl disabled:opacity-30"
                aria-label="More shares"
                disabled={available < 1 || shares >= available}
                onClick={() => setShares(shares + 1)}
              >
                +
              </button>
              <span className="text-[0.62rem] tracking-[0.16em] text-muted uppercase">shares</span>
            </div>
            <dl className="ledger mt-6 divide-y divide-white/20 border-t border-white/20 md:mt-8 md:grid md:max-w-3xl md:grid-cols-3 md:divide-y-0">
              {specs.map(([label, value], i) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3.5 md:block md:border-l md:border-white/20 md:px-5 md:py-4 md:first:border-l-0 md:first:pl-0">
                  <dt className="text-[0.62rem] tracking-[0.16em] text-champagne/90 uppercase">{label}</dt>
                  <dd className={`font-display text-2xl tabular-nums md:mt-2 md:text-3xl ${i === specs.length - 1 ? "text-champagne" : ""}`}>{value}</dd>
                </div>
              ))}
            </dl>
            {available < 1 ? (
              <p className="mt-6 flex h-12 w-full items-center justify-center bg-gold/40 text-sm font-medium tracking-[0.16em] text-bg uppercase md:w-auto md:px-7">CONFIRM ALLOCATION</p>
            ) : (
              <a href={withHeld("/fleet/holdings", next)} className="press mt-6 flex h-12 w-full items-center justify-center bg-gold px-7 text-sm font-medium text-bg md:inline-flex md:w-auto">
                {funding ? "The pool starts when the cab does" : "Confirm allocation"}
              </a>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}
