import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Shared defaults for routes that do not provide more specific page metadata.
    // Individual content routes should override title, description and social previews.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Amawi | We Bring Your Dreams to Earth" },
      { name: "description", content: "Amawi is a Rwanda-built technology company turning ambitious ideas into meaningful digital products. We create thoughtful software and technology experiences from Kigali for the world." },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "keywords", content: "Amawi, Rwanda technology company, Kigali software company, software development Rwanda, digital products, technology innovation Africa, Astala, Ikayi Yange" },
      { name: "theme-color", content: "#ffffff" },
      { name: "author", content: "Amawi" },
      { property: "og:title", content: "Amawi | We Bring Your Dreams to Earth" },
      { property: "og:description", content: "A Rwanda-built technology company turning ambitious ideas into meaningful digital products. Built in Kigali, for the world." },
      { property: "og:url", content: "https://amawi.vercel.app/" },
      { property: "og:site_name", content: "Amawi" },
      { property: "og:locale", content: "en_RW" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://amawi.vercel.app/amawi-hero-bg.jpeg" },
      { property: "og:image:alt", content: "Amawi — We bring your dreams to Earth" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Amawi | We Bring Your Dreams to Earth" },
      { name: "twitter:description", content: "A Rwanda-built technology company turning ambitious ideas into meaningful digital products." },
      { name: "twitter:image", content: "https://amawi.vercel.app/amawi-hero-bg.jpeg" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/brand/amawi-logo-light-mode.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/brand/amawi-logo-light-mode.png" },
      { rel: "canonical", href: "https://amawi.vercel.app/" },
      { rel: "preload", as: "image", href: "/amawi-hero-bg.jpeg", fetchPriority: "high" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Bagel+Fat+One&family=Shrikhand&family=Playfair+Display:wght@400;500;600&display=swap" },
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
      <head>
        <HeadContent />
      </head>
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
