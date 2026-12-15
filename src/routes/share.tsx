import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/share")({ component: Share });

const LINES = [
  ["You own", "A stated fraction of one cab’s monthly remainder, after the network fee and the cost of care."],
  ["You do not own", "Title to the vehicle."],
  ["You do not own", "Any interest in the company."],
  ["You cannot", "Sell or transfer the share here."],
] as const;

function Share() {
  return (
    <Shell>
      <main className="mx-auto flex min-h-dvh max-w-6xl flex-col justify-center px-5 pt-28 pb-10 md:px-8">
        <p className="eyebrow">The share</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.9] md:text-7xl">
          A percentage
          <span className="block italic text-champagne">of the remainder.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
          Each cab is issued as one thousand shares. A holding conveys nothing beyond the holder’s fraction of that cab’s monthly remainder.
        </p>
        <dl className="mt-8 divide-y divide-white/15 border-t border-white/15">
          {LINES.map(([term, means], i) => (
            <div
              key={term + means}
              className="rise grid gap-1 py-4 md:grid-cols-[14rem_1fr] md:items-baseline md:gap-10"
              style={{ animationDelay: `${i * 170}ms` }}
            >
              <dt className="text-[0.65rem] tracking-[0.22em] text-champagne uppercase">{term}</dt>
              <dd className="font-display text-2xl leading-tight md:text-3xl">{means}</dd>
            </div>
          ))}
        </dl>
        <a href="/cut" className="press mt-8 inline-flex h-12 w-fit items-center border border-white/25 px-7 text-sm tracking-wide text-fg">
          Open the cut
        </a>
      </main>

      <section className="border-t border-white/15">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className="eyebrow">The month</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[0.92] md:text-6xl">
            Gross, then the fee,
            <span className="block italic text-champagne">then what is left.</span>
          </h2>
          <ol className="mt-10 divide-y divide-white/15 border-t border-white/15">
            {[
              ["01", "The cab earns", "Ride revenue for the month. On Aureum 001, the illustration is $6,500."],
              ["02", "The network takes 30%", "Thirty percent of that gross leaves first. $1,950."],
              ["03", "Care comes out", "Insurance, energy, and upkeep. $1,200."],
              ["04", "Holders split the rest", "$3,350 remains. It is divided by 1,000 shares."],
            ].map(([n, title, copy]) => (
              <li key={n} className="grid gap-2 py-5 md:grid-cols-[4rem_14rem_1fr] md:items-baseline md:gap-8">
                <span className="text-[0.65rem] tracking-[0.22em] text-champagne">{n}</span>
                <span className="font-display text-2xl">{title}</span>
                <span className="text-sm leading-relaxed text-muted">{copy}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
            One share of Aureum 001 is $3,350 ÷ 1,000, which is $3.35 a month. Ten shares are $33.50. Fifty shares, five percent, are $167.50. The other pages round that to the nearest dollar. Illustrative, not a forecast, not an offer.
          </p>
        </div>
      </section>
    </Shell>
  );
}
