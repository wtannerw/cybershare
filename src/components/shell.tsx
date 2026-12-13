import type { ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

const LINKS = [
  { href: "/", label: "ATELIER", on: (path: string) => path === "/" },
  { href: "/cut", label: "THE CUT", on: (path: string) => path.startsWith("/cut") },
  { href: "/fleet", label: "ALLOCATION", on: (path: string) => path.startsWith("/fleet") },
];

export function Shell({
  children,
  tone = "page",
}: {
  children: ReactNode;
  tone?: "page" | "hero";
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <div className="min-h-dvh text-fg" data-tone={tone}>
      <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-bg via-bg/85 to-transparent pb-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="/" className="font-display text-2xl tracking-tight text-fg">
            CyberShare
          </a>
          <nav className="flex items-center gap-5 text-[0.68rem] tracking-[0.22em] text-muted uppercase">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className={link.on(pathname) ? "text-fg" : "transition-colors duration-200 hover:text-fg"}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
