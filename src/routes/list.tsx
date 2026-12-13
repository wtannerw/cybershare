import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Parallax } from "@/components/parallax";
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
        <Parallax>
          <Photo path="/fleet/cabin.jpg" alt="" className="h-full w-full object-cover object-center" />
        </Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/55" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col justify-end px-5 pt-40 pb-12 md:px-8 md:pt-32">
          <p className="eyebrow">The list</p>
          <h1 className="mt-4 font-display text-6xl leading-[0.88] md:text-8xl">
            Noted<span className="text-champagne">.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-fg/80">
            {email ? `We’ll write to ${email} when the first vehicles open.` : "We’ll write when the first vehicles open."} No cadence. No newsletter.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="/fleet" className="press flex h-12 w-full items-center justify-center bg-gold px-7 text-sm font-medium text-bg sm:inline-flex sm:w-auto">
              VIEW THE ALLOCATION
            </a>
            <a href="/" className="press flex h-12 w-full items-center justify-center border border-white/25 px-7 text-sm text-fg sm:inline-flex sm:w-auto">
              BACK TO THE ATELIER
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
