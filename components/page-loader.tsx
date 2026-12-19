"use client";
// Spinner by Nawsome, MIT License · https://uiverse.io/Nawsome/slimy-tiger-93
import { useLayoutEffect, useRef, useState } from "react";
export default function PageLoader() {
  const ref = useRef<HTMLDialogElement>(null);
  const [done, setDone] = useState(false);
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    const start = performance.now();
    dialog.showModal();
    dialog.classList.remove("is-leaving");
    let timer: number;
    let animation: Animation | undefined;
    const reveal = () => {
      timer = window.setTimeout(
        () => {
          dialog.classList.add("is-leaving");
          animation = dialog.animate(
            [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
            { duration: 390, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" },
          );
          animation.onfinish = () => setDone(true);
        },
        Math.max(0, 1100 - (performance.now() - start)),
      );
    };
    const deadline = setTimeout(() => setDone(true), 8000);
    if (document.readyState === "complete") reveal();
    else window.addEventListener("load", reveal, { once: true });
    return () => {
      window.removeEventListener("load", reveal);
      clearTimeout(timer);
      clearTimeout(deadline);
      animation?.cancel();
      dialog.close();
    };
  }, [done]);
  return done ? null : (
    <dialog
      className="portfolio-loader"
      ref={ref}
      aria-label="Loading page"
      onCancel={() => setDone(true)}
    >
      <div className="portfolio-spinner" aria-hidden="true">
        <div />
        <div />
        <div />
        <div />
        <div />
      </div>
    </dialog>
  );
}
