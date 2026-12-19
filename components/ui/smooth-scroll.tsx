"use client";

import { forwardRef, Fragment, useLayoutEffect, useRef, type ReactNode } from "react";

type Slide = { id: string; content: ReactNode };
type Props = {
  slides: Slide[];
};

// Measure flow anchors, since the sticky panels themselves stop moving.
function trackStack(stack: HTMLElement) {
  const panels = Array.from(stack.querySelectorAll<HTMLElement>(":scope > .scroll-panel"));
  const anchors = panels.map((panel) => panel.previousElementSibling!);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let inset = 0;

  function paint() {
    frame = 0;
    if (reduced.matches) return;
    const height = window.innerHeight;
    const bounds = stack.getBoundingClientRect();
    if (bounds.top > height || bounds.bottom < 0) return;
    const entry = anchors.map((anchor) => {
      const distance = anchor.getBoundingClientRect().top - inset;
      return distance < 1 ? 0 : Math.min(1, distance / Math.max(1, height - inset));
    });
    panels.forEach((panel, i) => {
      const incoming = entry[i].toFixed(4);
      const outgoing = (1 - (entry[i + 1] ?? 1)).toFixed(4);
      if (panel.style.getPropertyValue("--enter") !== incoming)
        panel.style.setProperty("--enter", incoming);
      if (panel.style.getPropertyValue("--leave") !== outgoing) {
        panel.style.setProperty("--leave", outgoing);
        panel.toggleAttribute("data-covered", outgoing === "1.0000");
      }
    });
  }

  function schedule() {
    if (!frame && !reduced.matches) frame = requestAnimationFrame(paint);
  }

  function measure() {
    inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const heights = panels.map((panel) => panel.offsetHeight);
    panels.forEach((panel, i) => panel.style.setProperty("--panel-height", heights[i] + "px"));
    schedule();
  }

  // Tabbing backwards can focus a card hidden behind the current one.
  function revealFocus(event: FocusEvent) {
    const target = event.target as HTMLElement;
    if (reduced.matches || !target.matches(":focus-visible")) return;
    const panel = target.closest(".scroll-panel");
    const rect = target.getBoundingClientRect();
    if (!panel) return;
    const covered = panel.nextElementSibling?.getBoundingClientRect().top ?? Infinity;
    if (rect.bottom > covered || rect.top < inset || rect.bottom > innerHeight) {
      panel.previousElementSibling?.scrollIntoView({ behavior: "instant" });
      if (target.getBoundingClientRect().bottom > innerHeight)
        target.scrollIntoView({ behavior: "instant", block: "nearest" });
    }
  }

  const observer = new ResizeObserver(measure);
  panels.forEach((panel) => observer.observe(panel));
  window.addEventListener("resize", measure);
  window.addEventListener("scroll", schedule, { passive: true });
  stack.addEventListener("focusin", revealFocus);
  reduced.addEventListener("change", measure);
  measure();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", measure);
    window.removeEventListener("scroll", schedule);
    stack.removeEventListener("focusin", revealFocus);
    reduced.removeEventListener("change", measure);
  };
}

const SmoothScroll = forwardRef<HTMLElement, Props>(({ slides }, ref) => {
  const stack = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => trackStack(stack.current!), [slides]);

  return (
    <article ref={ref}>
      <div className="scroll-stack relative isolate" ref={stack}>
        {slides.map(({ id, content }) => (
          <Fragment key={id}>
            <div id={id} className="project-anchor" aria-hidden="true" />
            <section className="scroll-panel sticky top-0 grid w-full motion-reduce:static">
              <div className="scroll-face relative grid min-w-0">{content}</div>
            </section>
          </Fragment>
        ))}
      </div>
    </article>
  );
});

SmoothScroll.displayName = "SmoothScroll";
export default SmoothScroll;
