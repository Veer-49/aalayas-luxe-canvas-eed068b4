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
      { title: "Aalayas — Luxury Interior Design & Architecture Studio" },
      { name: "description", content: "Aalayas is a premium interior design studio crafting residential, commercial and hospitality spaces where vision meets timeless design." },
      { name: "author", content: "Aalayas" },
      { name: "theme-color", content: "#F5F1EB" },
      { property: "og:title", content: "Aalayas — Designing Spaces. Creating Experiences." },
      { property: "og:description", content: "A luxury interior design studio for villas, apartments, offices, hotels and restaurants." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap" },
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
  );
}
