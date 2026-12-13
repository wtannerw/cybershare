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
      <header className="relative z-20 mx-auto flex max-w-6xl flex-col gap-6 px-5 pt-32 pb-8 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="eyebrow">The book</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[0.92] md:text-7xl">
            Three vehicles.
            <span className="block italic text-champagne">One thousand shares each.</span>
          </h1>
        </div>
        <div className="flex gap-6 text-[0.68rem] tracking-[0.22em]">
          <a href={withHeld("/fleet", held)} className="text-fg">VEHICLES</a>
          <a href={withHeld("/fleet/holdings", held)} className="text-muted transition-colors hover:text-fg">
            HOLDINGS{totals.count ? ` · ${totals.count}` : ""}
          </a>
        </div>
      </header>
      <ul>
        {CABS.map((cab, i) => (
          <li key={cab.id} className="border-t border-white/15">
            <a href={withHeld(`/fleet/${cab.id}`, held)} className="group relative block h-[78vh] min-h-[32rem] overflow-hidden bg-black">
              <Photo
                path={cab.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[center_40%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30" />
              <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-8 md:px-8 md:pb-10">
                <p className="text-[0.65rem] tracking-[0.22em] text-champagne uppercase">{String(i + 1).padStart(2, "0")} · {cab.city}</p>
                <h2 className="mt-2 font-display text-6xl leading-none group-hover:text-champagne md:text-8xl">{cab.name}</h2>
                <p className="mt-3 max-w-md text-sm text-fg/75">{cab.note}</p>
                <dl className="mt-8 grid max-w-3xl grid-cols-3 border-t border-white/20">
                  <Spec label="Per share" value={`$${cab.price}`} />
                  <Spec label="Pool / mo" value={`$${cab.pool.toLocaleString()}`} />
                  <Spec label="Status" value={cab.status} />
                </dl>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-white/20 py-4 pr-4 not-first:border-l not-first:pl-4">
      <dt className="text-[0.65rem] tracking-[0.18em] text-champagne/80 uppercase">{label}</dt>
      <dd className="mt-2 font-display text-2xl tabular-nums md:text-3xl">{value}</dd>
    </div>
  );
}
