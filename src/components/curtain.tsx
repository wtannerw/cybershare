import { useEffect } from "react";

export function Curtain() {
  useEffect(() => {
    const curtain = document.querySelector<HTMLElement>("[data-curtain]");
    if (!curtain) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function shut() {
      curtain!.classList.add("is-shut");
    }

    function onClick(event: MouseEvent) {
      if (reduced || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      event.preventDefault();
      shut();
      window.setTimeout(() => {
        window.location.assign(url.pathname + url.search + url.hash);
      }, 200);
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return <div data-curtain aria-hidden className="curtain" />;
}
