import type { ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Snow } from "@/components/snow";

const LINKS = [
  { href: "/", label: "ATELIER", on: (path: string) => path === "/" },
  { href: "/share", label: "THE SHARE", on: (path: string) => path.startsWith("/share") },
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
      <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-bg via-bg/92 to-transparent pb-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 pt-4 md:flex-row md:items-center md:justify-between md:px-8 md:py-4">
          <a href="/" className="font-display text-[1.7rem] leading-none tracking-tight text-fg">
            CyberShare
          </a>
          <nav className="flex items-center justify-between text-[0.62rem] tracking-[0.16em] text-muted uppercase md:justify-end md:gap-5 md:text-[0.68rem] md:tracking-[0.22em]">
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className={link.on(pathname) ? "text-fg" : "transition-colors duration-200 hover:text-fg"}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      {children}
      <Snow />
    </div>
  );
}
