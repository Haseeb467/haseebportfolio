export function mountPreview(results) {
  const controller = new AbortController();
  const listen = (el, event, handler) =>
    el.addEventListener(event, handler, { signal: controller.signal });
  const finePointer = matchMedia("(hover:hover) and (pointer:fine)");
  const motionPreference = matchMedia("(prefers-reduced-motion:reduce)");
  const preview = document.createElement("img");
  preview.className = "index-preview";
  preview.alt = "";
  preview.hidden = true;
  document.body.append(preview);

  listen(results, "pointermove", (event) => {
    const tile = event.target.closest(".work-tile");
    if (
      !tile ||
      results.dataset.layout !== "index" ||
      !finePointer.matches ||
      motionPreference.matches
    ) {
      preview.hidden = true;
      return;
    }
    const image = tile.querySelector("img");
    if (preview.src !== image.src) {
      preview.src = image.src;
      preview.animate(
        [
          { opacity: 0.25, scale: 0.93 },
          { opacity: 1, scale: 1 },
        ],
        { duration: 280, easing: "ease-out" },
      );
    }
    preview.hidden = false;
    const x =
      event.clientX + preview.offsetWidth + 50 > innerWidth
        ? event.clientX - preview.offsetWidth - 32
        : event.clientX + 32;
    const y = Math.max(
      16,
      Math.min(event.clientY - preview.offsetHeight / 2, innerHeight - preview.offsetHeight - 16),
    );
    preview.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
  listen(results, "pointerleave", () => {
    preview.hidden = true;
  });
  listen(
    window,
    "scroll",
    () => {
      preview.hidden = true;
    },
    { passive: true },
  );

  return () => {
    controller.abort();
    preview.remove();
  };
}
