import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/shell";

export const Route = createFileRoute("/list")({
  validateSearch: (search: Record<string, unknown>) => ({
    email: typeof search.email === "string" ? search.email : "",
  }),
  component: List,
});

function List() {
  const { email } = Route.useSearch();
  return (
    <Shell>
      <main className="mx-auto flex min-h-dvh max-w-6xl flex-col justify-center px-5 pt-28 pb-16 md:px-8">
        <p className="eyebrow">The list</p>
        <h1 className="mt-4 font-display text-6xl md:text-7xl">Noted.</h1>
        <p className="mt-5 max-w-md text-muted">
          {email ? `We’ll write to ${email} when the first vehicles open.` : "We’ll write when the first vehicles open."} No cadence. No newsletter.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="/fleet" className="press inline-flex h-12 items-center bg-gold px-7 text-sm font-medium text-bg">
            VIEW THE ALLOCATION
          </a>
          <a href="/" className="press inline-flex h-12 items-center border border-line px-7 text-sm text-fg">
            BACK TO THE ATELIER
          </a>
        </div>
      </main>
    </Shell>
  );
}
