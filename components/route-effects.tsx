"use client";
import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import PageLoader from "./page-loader";

// Take a snapshot before the mobile menu closes. Release it once Next has committed the destination.
export default function RouteEffects() {
  const pathname = usePathname();
  const router = useRouter();
  const ready = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    ready.current?.();
    if (typeof document.startViewTransition !== "function") return;
    function navigate(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element) ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const link = event.target.closest<HTMLAnchorElement>(
        ".site-header a,.hero-links a,.work-tile,.case-trigger,.case-open,.study-next,.study-back,.python-projects a",
      );
      if (
        !link ||
        link.target ||
        link.hasAttribute("download") ||
        link.origin !== location.origin ||
        link.pathname === location.pathname
      )
        return;
      event.preventDefault();
      ready.current?.();
      const html = document.documentElement;
      html.classList.add("nav-slide");
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            // A stalled request should never leave the old page frozen.
            const timer = window.setTimeout(finish, 1400);
            function finish() {
              clearTimeout(timer);
              if (ready.current === finish) ready.current = null;
              resolve();
            }
            ready.current = finish;
            router.push(link.pathname + link.search + link.hash);
          }),
      );
      const cleanup = () => html.classList.remove("nav-slide");
      transition.finished.then(cleanup, cleanup);
    }
    document.addEventListener("click", navigate, true);
    return () => document.removeEventListener("click", navigate, true);
  }, [pathname, router]);
  return <PageLoader key={pathname} />;
}
