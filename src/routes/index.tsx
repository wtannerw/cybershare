import { createFileRoute } from "@tanstack/react-router";
import { Parallax } from "@/components/parallax";
import { YearChart } from "@/components/year-chart";
import { Shell } from "@/components/shell";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/")({ component: Atelier });

const STEPS = [
  ["01", "Select a vehicle", "Each Cybercab is its own book. City, duty cycle, and monthly pool are stated before you commit."],
  ["02", "Take a percentage", "One thousand shares. Buy any count. Your claim is that fraction of the vehicle, nothing else."],
  ["03", "Collect the remainder", "Network fee and operating costs leave first. What remains is paid in proportion to the shares you hold."],
] as const;

const LEDGER = [
  ["Gross ride revenue", "$6,500"],
  ["Network fee, assumed 30%", "− $1,950"],
  ["Insurance, energy, care", "− $1,200"],
  ["Distributable to holders", "$3,350"],
] as const;

function Atelier() {
  return (
    <Shell tone="hero">
      <section className="relative min-h-dvh overflow-hidden bg-black">
        <Parallax>
          <Photo
            path="/fleet/home.jpg"
            alt="Champagne Cybercab at night"
            className="h-full w-full object-cover object-[68%_center]"
          />
        </Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/50" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col justify-between px-5 pt-40 pb-10 md:px-8 md:pt-36">
          <div className="rise max-w-3xl">
            <p className="eyebrow">Private fleet equity</p>
          <h1 className="mt-4 font-display text-5xl leading-[0.88] font-medium tracking-tight md:text-8xl">
              A share of the cab.
              <span className="block italic text-champagne">Every fare.</span>
            </h1>
          </div>
          <div className="rise d3">
            <p className="max-w-md text-sm leading-relaxed text-fg/80">
              CyberShare allocates individual Cybercabs to retail holders. You own a percentage. You receive that percentage of what the vehicle clears.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/fleet" className="press flex h-12 w-full items-center justify-center bg-gold px-7 text-sm font-medium tracking-wide text-bg sm:inline-flex sm:w-auto">
                VIEW THE ALLOCATION
              </a>
              <a href="/cut" className="press flex h-12 w-full items-center justify-center border border-white/25 px-7 text-sm tracking-wide text-fg sm:inline-flex sm:w-auto">
                THE CUT
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/15 bg-bg">
        <div className="mx-auto grid max-w-6xl md:grid-cols-3">
          {STEPS.map(([n, title, copy]) => (
            <article key={n} className="border-b border-white/15 px-5 py-12 md:border-r md:border-b-0 md:px-8 last:md:border-r-0">
              <p className="text-[0.65rem] tracking-[0.22em] text-champagne uppercase">{n}</p>
              <h2 className="mt-4 font-display text-3xl">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/15 bg-black">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Illustrative ledger</p>
              <h2 className="mt-4 font-display text-5xl leading-[0.92] md:text-7xl">
                What one cab
                <span className="block italic text-champagne">can clear.</span>
              </h2>
            </div>
            <a href="/cut" className="press inline-flex h-12 items-center border border-white/25 px-7 text-sm tracking-wide text-fg">
              OPEN THE CUT
            </a>
          </div>
          <dl className="ledger mt-10 divide-y divide-white/20 border-t border-white/20 md:mt-12 md:grid md:grid-cols-4 md:divide-y-0">
            {LEDGER.map(([label, value], i) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-3.5 md:block md:border-l md:border-white/20 md:px-6 md:py-5 md:first:border-l-0 md:first:pl-0">
                <dt className="text-[0.62rem] tracking-[0.16em] text-champagne/90 uppercase">{label}</dt>
                <dd className={`font-display text-2xl tabular-nums md:mt-2 md:text-4xl ${i === LEDGER.length - 1 ? "text-champagne" : ""}`}>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16 border-t border-white/15 pt-12">
            <p className="text-[0.65rem] tracking-[0.24em] text-champagne uppercase">100 shares</p>
            <h3 className="mt-3 font-display text-4xl md:text-5xl">What a holder could clear.</h3>
            <p className="mt-3 max-w-md text-sm text-muted">
              One hundred shares is 10% of the cab. That is $335 a month from the $3,350 left for holders. Move across the year to see it add up. Illustrative, not a forecast.
            </p>
            <div className="mt-8">
              <YearChart monthly={335} />
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[80dvh] overflow-hidden border-t border-white/15 bg-black">
        <Parallax>
          <Photo
            path="/fleet/cabin.jpg"
            alt="Cybercab cabin"
            className="h-full w-full object-cover object-center"
          />
        </Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className="relative z-10 mx-auto flex min-h-[80dvh] max-w-6xl flex-col justify-end px-5 py-16 md:px-8 md:py-24">
          <p className="eyebrow">The list</p>
          <h2 className="mt-4 max-w-xl font-display text-5xl leading-[0.92] md:text-7xl">
            First allocation,
            <span className="block italic text-champagne">quietly.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm text-fg/75">
            Leave an address. We write when the first vehicles are open to holders — no cadence, no newsletter.
          </p>
          <form action="/list" method="get" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@address.com"
              className="h-12 flex-1 border border-white/20 bg-black/35 px-4 text-fg outline-none backdrop-blur-md placeholder:text-muted focus:border-gold"
            />
            <button type="submit" className="press h-12 w-full bg-gold px-6 text-sm font-medium text-bg sm:w-auto">
              REQUEST A PLACE
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/15 bg-bg px-5 py-10 text-center text-xs leading-relaxed text-muted md:px-8">
        CyberShare is a concept. Fractional vehicle ownership may be a security. Nothing here is an offer or a solicitation. All revenue figures are illustrative.
      </footer>
    </Shell>
  );
}
