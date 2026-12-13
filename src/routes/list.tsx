import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Photo } from "@/lib/photo";

export const Route = createFileRoute("/list")({
  validateSearch: (search: Record<string, unknown>) => ({
    email: typeof search.email === "string" ? search.email : "",
  }),
  component: List,
});

function List() {
  const { email } = Route.useSearch();
  return (
    <Shell tone="hero">
      <section className="relative min-h-dvh overflow-hidden bg-black">
        <Photo path="/fleet/cabin.jpg" alt="" className="hero-still absolute inset-0 h-full w-full object-cover object-center" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col justify-end px-5 pt-32 pb-12 md:px-8">
          <p className="eyebrow">The list</p>
          <h1 className="mt-4 font-display text-7xl leading-[0.88] md:text-8xl">
            Noted<span className="text-champagne">.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-fg/80">
            {email ? `We’ll write to ${email} when the first vehicles open.` : "We’ll write when the first vehicles open."} No cadence. No newsletter.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/fleet" className="press inline-flex h-12 items-center bg-gold px-7 text-sm font-medium text-bg">
              VIEW THE ALLOCATION
            </a>
            <a href="/" className="press inline-flex h-12 items-center border border-white/25 px-7 text-sm text-fg">
              BACK TO THE ATELIER
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
