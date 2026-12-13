import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/cut")({ component: Cut });

const LINES = [
  ["Gross ride revenue", "$6,500"],
  ["Network fee, assumed 30%", "− $1,950"],
  ["Insurance, energy, care", "− $1,200"],
  ["Distributable to holders", "$3,350"],
] as const;

export function Cut() {
  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-5 pt-28 pb-20 md:px-8 md:pt-32">
        <div className="grid items-end gap-8 border-b border-line pb-10 md:grid-cols-[1.4fr_0.7fr]">
          <div>
            <p className="eyebrow">The cut</p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[0.92] md:text-7xl">
              What one cab can clear.
            </h1>
          </div>
          <p className="max-w-sm text-muted md:pb-1">
            A demonstration, not a forecast. Network fee and care come out first. Holders split what remains.
          </p>
        </div>

        <figure className="relative mt-10">
          <div className="relative h-[28rem] overflow-hidden md:h-[40rem]">
            <Photo
              path="/fleet/cut.jpg"
              alt="Champagne Cybercab on a wet street at night"
              className="hero-still absolute inset-0 h-full w-full object-cover object-[28%_center]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/15 to-bg/10" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-bg/55 via-transparent to-transparent" />
          </div>
          <dl className="glass rise relative z-10 -mt-32 divide-y divide-line px-6 md:-mt-40 md:ml-auto md:max-w-md md:px-8">
            {LINES.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="font-display text-2xl tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </figure>

        <div className="mt-16 grid items-end gap-8 border-t border-line pt-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm tracking-widest text-gold uppercase">Five percent of Aureum 001</p>
            <p className="mt-3 font-display text-6xl tabular-nums md:text-7xl">
              $167<span className="text-2xl text-muted"> / mo</span>
            </p>
            <p className="mt-4 max-w-sm text-sm text-muted">
              Not an offer to sell a security. The figure exists so the equation is visible before a real allocation opens.
            </p>
          </div>
          <a href="/fleet" className="press inline-flex h-12 items-center bg-gold px-7 text-sm font-medium tracking-wide text-bg">
            VIEW THE ALLOCATION
          </a>
        </div>
      </main>
    </Shell>
  );
}
