import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/")({ component: Atelier });

function Atelier() {

  return (
    <Shell tone="hero">
      <section className="relative min-h-dvh overflow-hidden">
        <Photo
          path="/fleet/gold.jpg"
          alt="Champagne Cybercab at night"
          className="hero-still absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/30 md:hidden" />
        <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col justify-end px-5 pb-16 pt-32 md:justify-center md:px-8 md:pb-0">
          <div className="glass rise max-w-xl p-7 md:p-10">
            <p className="eyebrow">Private fleet equity</p>
            <h1 className="mt-5 font-display text-5xl leading-[0.92] font-medium tracking-tight text-fg md:text-7xl">
              A share of the cab.
              <span className="block italic text-champagne">Every fare.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-fg/80">
              CyberShare allocates individual Cybercabs to retail holders. You own a percentage. You receive that percentage of what the vehicle clears.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/fleet" className="press inline-flex h-12 items-center bg-gold px-7 text-sm font-medium tracking-wide text-bg">
                VIEW THE ALLOCATION
              </a>
              <a href="/cut" className="press inline-flex h-12 items-center border border-line bg-bg/30 px-7 text-sm tracking-wide text-fg">
                THE CUT
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl md:grid-cols-3">
          {[
            ["01", "Select a vehicle", "Each Cybercab is its own book. City, duty cycle, and monthly pool are stated before you commit."],
            ["02", "Take a percentage", "One thousand shares. Buy any count. Your claim is that fraction of the vehicle, nothing else."],
            ["03", "Collect the remainder", "Network fee and operating costs leave first. What remains is paid in proportion to the shares you hold."],
          ].map(([n, title, copy], i) => (
            <article key={n} className="rise border-b border-line px-5 py-12 md:border-r md:border-b-0 md:px-8 last:md:border-r-0" style={{ animationDelay: `${180 + i * 120}ms` }}>
              <p className="font-display text-4xl text-gold">{n}</p>
              <h2 className="mt-6 font-display text-3xl">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="ledger" className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div>
            <p className="eyebrow">Illustrative ledger</p>
            <h2 className="mt-4 font-display text-5xl leading-none md:text-6xl">
              What one cab can clear.
            </h2>
            <p className="mt-5 max-w-sm text-muted">
              A demonstration, not a forecast. Actual fares, utilization, and regulation will move every line.
            </p>
            <a href="/cut" className="press mt-8 inline-flex h-12 items-center border border-line px-7 text-sm tracking-wide text-fg">
              OPEN THE CUT
            </a>
          </div>
          <dl className="glass rise d3 divide-y divide-line px-6">
            {[
              ["Gross ride revenue", "$6,500"],
              ["Network fee, assumed 30%", "− $1,950"],
              ["Insurance, energy, care", "− $1,200"],
              ["Distributable to holders", "$3,350"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between py-4">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="font-display text-2xl tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-24 md:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <Photo path="/fleet/cabin.jpg" alt="Cybercab cabin" className="h-80 w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02] md:h-96" />
            <div>
              <p className="eyebrow">The list</p>
              <h2 className="mt-4 font-display text-5xl">First allocation, quietly.</h2>
              <p className="mt-4 max-w-sm text-muted">
                Leave an address. We write when the first vehicles are open to holders — no cadence, no newsletter.
              </p>
              <form action="/list" method="get" className="mt-8 flex flex-col gap-3 sm:flex-row">
                <label className="sr-only" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@address.com"
                  className="h-12 flex-1 border border-line bg-bg/40 px-4 text-fg outline-none backdrop-blur-md placeholder:text-muted focus:border-gold"
                />
                <button type="submit" className="press h-12 bg-fg px-6 text-sm font-medium text-bg">
                  REQUEST A PLACE
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-line px-5 py-10 text-center text-xs leading-relaxed text-muted md:px-8">
        CyberShare is a concept. Fractional vehicle ownership may be a security. Nothing here is an offer or a solicitation. All revenue figures are illustrative.
      </footer>
    </Shell>
  );
}
