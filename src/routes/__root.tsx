import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { Curtain } from "@/components/curtain";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Shell } from "@/components/shell";
import { Parallax } from "@/components/parallax";
import { Photo } from "@/lib/photo";
import appCss from "../styles.css?url";

const APP_NAME = "CyberShare";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: "Fractional ownership in individual Cybercabs. Proportional revenue, privately allocated." },
      { name: "theme-color", content: "#080705" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600&family=Outfit:wght@300;400;500&display=swap",
      },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  notFoundComponent: () => (
    <Shell tone="hero">
      <section className="relative flex min-h-dvh items-end overflow-hidden bg-black">
        <Parallax>
          <Photo path="/fleet/gold.jpg" alt="" className="h-full w-full object-cover object-[center_40%]" />
        </Parallax>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/55" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
          <p className="eyebrow">Missing page</p>
          <h1 className="mt-4 font-display text-6xl leading-[0.9] md:text-8xl">Not in the book.</h1>
          <a href="/" className="press mt-8 inline-flex h-12 items-center bg-gold px-7 text-sm font-medium text-bg">ATELIER</a>
        </div>
      </section>
    </Shell>
  ),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <Curtain />
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
