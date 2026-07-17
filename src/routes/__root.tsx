import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Nav } from "../components/site/Nav";
import { Footer } from "../components/site/Footer";
import { CustomCursor } from "../components/site/CustomCursor";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { FixedContactButtons } from "../components/site/FixedContactButtons";
import { PasswordGate } from "../components/site/PasswordGate";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-accent">Aalayas</p>
        <h1 className="mt-6 font-display text-7xl text-ink">404</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          This space is still being designed. Let's take you home.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-3 border border-ink/20 px-6 py-3 text-xs uppercase tracking-[0.3em] text-ink transition hover:bg-ink hover:text-cream"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div className="max-w-md">
        <h1 className="font-display text-3xl">Something interrupted the composition</h1>
        <p className="mt-3 text-sm text-muted-foreground">Try again or return home.</p>
        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="border border-ink/30 px-5 py-3 text-xs uppercase tracking-[0.3em] hover:bg-ink hover:text-cream transition"
          >Try again</button>
          <a href="/" className="border border-ink/30 px-5 py-3 text-xs uppercase tracking-[0.3em] hover:bg-ink hover:text-cream transition">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Aalayas — Luxury Interior Design Studio" },
      { name: "description", content: "Aalayas designs residences, villas, offices and hospitality interiors. Where vision meets timeless design." },
      { name: "author", content: "Aalayas" },
      { name: "theme-color", content: "#F5F1EB" },
      { property: "og:title", content: "Aalayas — Luxury Interior Design Studio" },
      { property: "og:description", content: "Aalayas designs residences, villas, offices and hospitality interiors. Where vision meets timeless design." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Aalayas — Luxury Interior Design Studio" },
      { name: "twitter:description", content: "Aalayas designs residences, villas, offices and hospitality interiors. Where vision meets timeless design." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/725b9e8e-8cfa-4d98-8ad3-161bc1d4a6d9/id-preview-03d1ecd6--e0129841-b465-48fb-a715-3261bd645227.lovable.app-1784186346425.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/725b9e8e-8cfa-4d98-8ad3-161bc1d4a6d9/id-preview-03d1ecd6--e0129841-b465-48fb-a715-3261bd645227.lovable.app-1784186346425.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap" },
    ],
    scripts: [
      { src: "https://terrific.live/terrific-sdk.js", storeId: "axe5WIxFTUZAAVCAdzWH", async: true },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <PasswordGate>
      <QueryClientProvider client={queryClient}>
        <SmoothScroll />
        <CustomCursor />
        <div className="relative min-h-screen bg-background text-foreground">
          <Nav />
          <main className="relative">
            <Outlet />
          </main>
          <Footer />
          <FixedContactButtons />
        </div>
      </QueryClientProvider>
    </PasswordGate>
  );
}
