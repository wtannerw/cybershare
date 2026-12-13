import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/cut")({ component: Cut });

export function Cut() {
  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-5 pt-28 pb-16 md:px-8 md:pt-32">
        <p className="eyebrow">The cut</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl leading-none md:text-7xl">What one cab can clear.</h1>
        <p className="mt-5 max-w-md text-muted">
          A demonstration, not a forecast. Network fee and care come out first. Holders split what remains.
        </p>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          <div className="relative h-72 overflow-hidden md:h-auto md:min-h-80">
            <Photo
              path="/fleet/cut.jpg"
              alt="Champagne Cybercab on a wet street at night"
              className="hero-still absolute inset-0 h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg/50 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-bg/25" />
          </div>
          <dl className="glass divide-y divide-line px-6">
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

        <div className="mt-14 border-t border-line pt-10">
          <p className="text-sm tracking-widest text-gold uppercase">Five percent of Aureum 001</p>
          <p className="mt-3 font-display text-6xl tabular-nums md:text-7xl">
            $167<span className="text-2xl text-muted"> / mo</span>
          </p>
          <p className="mt-4 max-w-sm text-sm text-muted">
            Not an offer to sell a security. The figure exists so the equation is visible before a real allocation opens.
          </p>
          <a href="/fleet" className="press mt-8 inline-flex h-12 items-center bg-gold px-7 text-sm font-medium tracking-wide text-bg">
            VIEW THE ALLOCATION
          </a>
        </div>
      </main>
    </Shell>
  );
}
