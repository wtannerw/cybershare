import { createFileRoute } from "@tanstack/react-router";
import { Figure } from "@/components/figure";
import { Shell } from "@/components/shell";
import { Parallax } from "@/components/parallax";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/cut")({ component: Cut });

const LINES = [
  ["Gross ride revenue", "$6,500/mo"],
  ["Network fee, assumed 30%", "− $1,950/mo"],
  ["Insurance, energy, care", "− $1,200/mo"],
  ["Distributable to holders", "$3,350/mo"],
] as const;

export function Cut() {
  return (
    <Shell tone="hero">
      <section className="shot relative min-h-dvh overflow-hidden bg-black">
        <Parallax>
          <Photo
            path="/fleet/cut.jpg"
            alt="Champagne Cybercab on a wet street at night"
            className="h-full w-full object-cover object-center"
          />
        </Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/5 to-black/25" />

        <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col justify-between px-5 pt-40 pb-8 md:px-8 md:pt-36 md:pb-10">
          <div className="rise max-w-3xl">
            <p className="eyebrow">The cut</p>
            <h1 className="mt-4 font-display text-5xl leading-[0.88] font-medium tracking-tight md:text-8xl">
              What one cab
              <span className="block italic text-champagne">can clear.</span>
            </h1>
          </div>

          <div className="rise d3">
            <p className="max-w-sm text-sm leading-relaxed text-fg/90">
              A demonstration, not a forecast. Network fee and care come out first. Holders split what remains.
            </p>
            <a href="/share" className="hairline mt-4 inline-block text-[0.68rem] tracking-[0.22em] text-fg/80 uppercase">
              What a share is
            </a>
            <dl className="ledger mt-6 divide-y divide-white/20 border-t border-white/20 md:mt-8 md:grid md:grid-cols-4 md:divide-y-0">
              {LINES.map(([label, value], i) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 py-3.5 md:block md:border-l md:border-white/20 md:px-6 md:py-5 md:first:border-l-0 md:first:pl-0"
                >
                  <dt className="text-[0.62rem] tracking-[0.16em] text-champagne/90 uppercase">{label}</dt>
                  <dd className={`font-display text-2xl tabular-nums md:mt-2 md:text-4xl ${i === LINES.length - 1 ? "text-champagne" : ""}`}>
                    <Figure value={value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-bg">
        <div className="mx-auto grid max-w-6xl items-end gap-10 px-5 py-20 md:grid-cols-[1fr_auto] md:px-8 md:py-28">
          <div>
            <p className="eyebrow">Five percent of Aureum 001</p>
            <p className="mt-4 font-display text-7xl leading-none tabular-nums md:text-8xl">
              <Figure value="$167" />
              <span className="text-3xl text-muted"> / mo</span>
            </p>
            <p className="mt-5 max-w-sm text-sm text-muted">
              Not an offer to sell a security. The figure exists so the equation is visible before a real allocation opens.
            </p>
          </div>
          <a href="/fleet" className="press inline-flex h-12 items-center bg-gold px-7 text-sm font-medium tracking-wide text-bg">
            VIEW THE ALLOCATION
          </a>
        </div>
      </section>
    </Shell>
  );
}
