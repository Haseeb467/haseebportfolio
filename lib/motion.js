import Lenis from "lenis";

// Keep scroll-driven animation off the React render path. Each page owns its listeners.
export function mountMotion(page) {
  const controller = new AbortController();
  const { signal } = controller;
  const cleanup = [];
  const listen = (el, event, handler, options = {}) =>
    el?.addEventListener(event, handler, { ...options, signal });
  const watch = (observer) => {
    cleanup.push(() => observer.disconnect());
    return observer;
  };
  const root = document.documentElement;
  const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
  const progress = page.querySelector(".scroll-progress");
  const header = page.querySelector(".site-header");
  const footer = page.querySelector(".footer");
  const main = page.querySelector("main");
  if (!motionPreference.matches && !location.hash && !root.classList.contains("nav-slide"))
    main.classList.add("nav-arrival");
  const hero = page.querySelector(".hero");
  const workspace = page.querySelector(".workspace");
  const workspacePin = workspace?.querySelector(".workspace-pin");
  const offerPreview = page.querySelector(".offer-preview");
  const offers = [...page.querySelectorAll(".offer-list article")];
  const statement = page.querySelector("[data-scroll-text]");
  const movingPanels = [...page.querySelectorAll("[data-parallax]")];
  const clampProgress = (value) => Math.max(0, Math.min(value, 1));

  let smoothScroll;
  function configureScroll() {
    smoothScroll?.destroy();
    smoothScroll = null;
    if (motionPreference.matches || !finePointer.matches) return;
    smoothScroll = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      prevent: (element) =>
        element.closest("dialog, .services-menu, .nav-mobile-open, textarea, select"),
    });
  }

  const statementWords = statement?.querySelectorAll(".scroll-word") || [];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("seen");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.07 },
    );

    for (const target of page.querySelectorAll("[data-reveal]:not(.project), [data-split]")) {
      observer.observe(target);
    }

    watch(observer);
    root.classList.add("motion-enabled");
  }

  function resetArt(panel) {
    panel.style.removeProperty("--art-x");
    panel.style.removeProperty("--art-y");
    panel.style.removeProperty("--art-rotate");
  }

  for (const panel of movingPanels) {
    listen(panel, "pointermove", (event) => {
      if (motionPreference.matches || !finePointer.matches || event.pointerType === "touch") return;
      const bounds = panel.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      panel.style.setProperty("--art-x", `${x * 13}px`);
      panel.style.setProperty("--art-y", `${y * 4}px`);
      panel.style.setProperty("--art-rotate", `${x * 0.6}deg`);
    });
    listen(panel, "pointerleave", () => resetArt(panel));
  }

  const cases = [...page.querySelectorAll(".work-stack .project")];

  for (const card of cases) {
    const button = card.querySelector(".case-open");
    listen(button, "pointermove", (event) => {
      if (!finePointer.matches || motionPreference.matches || event.pointerType === "touch") return;
      const bounds = button.getBoundingClientRect();
      button.style.setProperty("--case-x", `${event.clientX - bounds.left}px`);
      button.style.setProperty("--case-y", `${event.clientY - bounds.top}px`);
    });
  }

  const trailPanel = page.querySelector(".statement");
  const trailImages = cases.map((card) => card.querySelector(".project-photo > img").src);
  const activePreviews = new Set();
  let trailIndex = 0;

  listen(trailPanel, "pointermove", (event) => {
    if (
      !finePointer.matches ||
      motionPreference.matches ||
      event.pointerType === "touch" ||
      event.target.closest("a")
    )
      return;

    const bounds = trailPanel.getBoundingClientRect();
    const width = Math.min(190, Math.max(120, window.innerWidth * 0.11));
    const height = width * 1.25;
    const inset = width * 0.56;
    const x = Math.min(bounds.width - inset, Math.max(inset, event.clientX - bounds.left));
    const y = event.clientY - bounds.top;
    if (y > bounds.height * 0.66) return;
    // Reserve room for the tilt and exit movement, including when the pointer doubles back.
    for (const point of activePreviews) {
      if (Math.abs(x - point.x) < width * 1.1 + 14 && Math.abs(y - point.y) < height + 44) return;
    }

    const point = { x, y };
    activePreviews.add(point);
    const image = document.createElement("img");
    image.className = "work-trail-image";
    image.alt = "";
    image.setAttribute("aria-hidden", "true");
    image.style.width = `${width}px`;
    image.style.rotate = `${[3, -4, 2, 5, -3][trailIndex % 5]}deg`;
    image.src = trailImages[trailIndex++ % trailImages.length];
    image.style.left = `${x}px`;
    image.style.top = `${y}px`;
    trailPanel.append(image);
    image
      .animate(
        [
          { opacity: 0, transform: "scale(.72)", easing: "cubic-bezier(.16,1,.3,1)" },
          { opacity: 1, transform: "scale(1)", offset: 0.26 },
          { opacity: 1, transform: "scale(1)", offset: 0.5, easing: "ease-in" },
          { opacity: 0, transform: "translateY(9%) scale(.88)" },
        ],
        { duration: 1250 },
      )
      .finished.then(() => {
        activePreviews.delete(point);
        image.remove();
      });
  });

  const services = page.querySelector("[data-service-scroll]");
  const serviceOptions = [...page.querySelectorAll("[data-service]")];
  const servicePreview = services?.querySelector("#service-preview");
  const serviceList = services?.querySelector(".service-list");
  const servicePairs = [...page.querySelectorAll(".service-pair")];
  const narrowServices = matchMedia("(max-width: 800px)");
  let selectedService = 0;

  function selectService(index) {
    if (index === selectedService) return;
    serviceOptions[selectedService].removeAttribute("data-active");
    serviceOptions[index].setAttribute("data-active", "");
    serviceList.style.setProperty("--row", index);
    showServicePair(index);
    selectedService = index;
  }

  function showServicePair(index) {
    servicePairs.forEach((pair, i) => {
      pair.setAttribute("aria-hidden", String(i !== index));
      pair.classList.toggle("is-before", i < index);
    });
  }

  const platformFilters = page.querySelector(".platform-filters");
  if (platformFilters) {
    const rows = page.querySelectorAll(".platform-rows a");
    platformFilters.hidden = false;
    listen(platformFilters, "click", (event) => {
      const selected = event.target.closest("button");
      if (!selected) return;
      for (const button of platformFilters.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button === selected));
      }
      const group = selected.dataset.filter;
      for (const row of rows) {
        row.hidden = group !== "all" && !row.dataset.groups.split(" ").includes(group);
      }
      scheduleScroll();
    });
  }

  function updateOfferPreview(viewport) {
    const readingLine = narrowServices.matches
      ? offerPreview.getBoundingClientRect().bottom + viewport * 0.14
      : Math.min(viewport * 0.46, offerPreview.getBoundingClientRect().bottom);
    let index = 0;
    while (index + 1 < offers.length && offers[index + 1].getBoundingClientRect().top <= readingLine)
      index++;
    const active = offers[index];
    if (active.id === offerPreview.dataset.current) return;
    offerPreview.dataset.current = active.id;
    showServicePair(index);
    offerPreview.style.setProperty("--current", index);
    const number = active.querySelector("small").textContent;
    offerPreview.querySelector("figcaption").textContent = `${number} · ${active.dataset.caption}`;
  }

  serviceList?.style.setProperty("--rows", serviceOptions.length);
  serviceOptions.forEach((option, index) => {
    listen(option, "focus", () => selectService(index));
    listen(option, "pointerenter", (event) => {
      if (event.pointerType !== "touch") selectService(index);
    });
  });

  function updateServiceScroll(viewport) {
    const bounds = services.getBoundingClientRect();
    if (bounds.top > viewport || bounds.bottom < 64) return;
    // Keep a stationary pointer or keyboard selection in control during smooth scrolling.
    if (serviceList.querySelector(":focus-visible")) return;
    if (finePointer.matches && serviceList.matches(":hover")) return;
    const readingLine = narrowServices.matches
      ? servicePreview.getBoundingClientRect().bottom + Math.min(88, viewport * 0.12)
      : viewport * 0.39;
    let index = 0;
    while (
      index + 1 < serviceOptions.length &&
      serviceOptions[index + 1].getBoundingClientRect().top <= readingLine
    )
      index++;
    selectService(index);
  }

  let scrollFrame = 0;
  let lastStatementProgress = -1;

  function updateScroll() {
    scrollFrame = 0;
    const viewport = window.innerHeight;
    const scrollableHeight = root.scrollHeight - viewport;
    const fraction =
      scrollableHeight > 0 ? Math.max(0, Math.min(window.scrollY / scrollableHeight, 1)) : 0;
    progress.style.transform = `scaleX(${fraction})`;
    const atFooter = footer.getBoundingClientRect().top < viewport * 0.3;
    page.classList.toggle("at-footer", atFooter && !header.contains(document.activeElement));

    if (hero) {
      const visible = hero.getBoundingClientRect().bottom <= header.offsetHeight;
      if (page.classList.contains("is-visible") !== visible) {
        page.classList.toggle("is-visible", visible);
        if (!visible && header.classList.contains("nav-mobile-open"))
          header.querySelector(".mobile-nav-toggle").click();
      }
    }
    if (workspacePin && !motionPreference.matches) {
      // Measure the unscaled track so growing the photo never shifts its scroll range.
      const pinTop = parseFloat(getComputedStyle(workspacePin).top);
      const track = workspace.getBoundingClientRect();
      const end = window.scrollY + track.bottom - workspacePin.offsetHeight - pinTop;
      const progress = clampProgress(window.scrollY / Math.max(1, end));
      const eased = progress * progress * (3 - 2 * progress);
      workspace.style.setProperty("--photo-reveal", eased);
      workspace.style.setProperty("--facts-opacity", clampProgress(1 - eased * 4));
    }
    if (offerPreview) updateOfferPreview(viewport);
    if (services) updateServiceScroll(viewport);

    if (!statement || motionPreference.matches) return;
    const bounds = statement.getBoundingClientRect();
    const progressThroughStatement = clampProgress((viewport * 0.82 - bounds.top) / (viewport * 0.59));
    const stepped = Math.round(progressThroughStatement * 160);
    if (stepped === lastStatementProgress) return;
    lastStatementProgress = stepped;

    statementWords.forEach((word, index) => {
      const fill = Math.min(1, Math.max(0, (stepped / 160) * (statementWords.length + 2) - index));
      word.style.setProperty("--ink-percent", `${fill * 100}%`);
    });
  }

  function scheduleScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }

  listen(window, "scroll", scheduleScroll, { passive: true });
  listen(window, "resize", scheduleScroll, { passive: true });
  configureScroll();
  listen(finePointer, "change", configureScroll);
  document.fonts.ready.then(() => {
    if (!signal.aborted) scheduleScroll();
  });
  listen(motionPreference, "change", () => {
    configureScroll();
    movingPanels.forEach(resetArt);
    lastStatementProgress = -1;
    scheduleScroll();
  });
  updateScroll();

  const puzzle = page.querySelector(".build-puzzle");
  if (puzzle && "IntersectionObserver" in window) {
    const resetThread = () => {
      puzzle.classList.remove("is-drawing");
      puzzle.classList.add("is-waiting");
    };
    resetThread();
    listen(puzzle, "animationend", () => puzzle.classList.remove("is-drawing"));
    const puzzleObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) resetThread();
        else if (entry.intersectionRatio >= 0.25) puzzle.classList.replace("is-waiting", "is-drawing");
      },
      { threshold: [0, 0.25] },
    );
    watch(puzzleObserver).observe(puzzle);
  }

  for (const video of page.querySelectorAll("details video")) {
    const disclosure = video.closest("details");
    listen(disclosure, "toggle", () => {
      if (!disclosure.open) video.pause();
    });
  }

  const footerName = page.querySelector(".footer-wordmark");
  if (footerName && "IntersectionObserver" in window) {
    const letters = [...footerName.children];
    cleanup.push(() => cancelAnimationFrame(weightFrame));
    let weightFrame = 0;
    let pointerX = 0;

    function resetWeights() {
      cancelAnimationFrame(weightFrame);
      weightFrame = 0;
      letters.forEach((letter) => letter.style.removeProperty("font-weight"));
    }

    function updateWeights() {
      weightFrame = 0;
      // Read actual glyph positions before updating the variable font's weight axis.
      const centers = letters.map((letter) => {
        const bounds = letter.getBoundingClientRect();
        return bounds.left + bounds.width / 2;
      });
      const spacing = footerName.clientWidth / letters.length;
      const x = Math.max(centers[0], Math.min(pointerX, centers.at(-1)));
      letters.forEach((letter, index) => {
        const distance = Math.max(0, Math.abs(centers[index] - x) / spacing - 0.2);
        const weight = Math.round(180 + 720 * Math.exp(-distance * distance));
        letter.style.fontWeight = weight;
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      footerName.classList.toggle("in-view", entry.isIntersecting);
      if (!entry.isIntersecting) resetWeights();
    });
    watch(observer).observe(footerName);
    listen(footerName, "pointermove", (event) => {
      if (motionPreference.matches || !finePointer.matches || event.pointerType === "touch") return;
      pointerX = event.clientX;
      if (!weightFrame) weightFrame = requestAnimationFrame(updateWeights);
    });
    listen(footerName, "pointerleave", resetWeights);
    listen(footerName, "pointercancel", resetWeights);
    listen(window, "blur", resetWeights);
    listen(motionPreference, "change", resetWeights);
    listen(finePointer, "change", resetWeights);
  }

  if (finePointer.matches && !motionPreference.matches) {
    const cursor = document.createElement("div");
    cursor.hidden = true;
    cursor.className = "pointer-dot";
    cursor.setAttribute("aria-hidden", "true");
    page.append(cursor);
    cleanup.push(() => cursor.remove());
    listen(
      document,
      "pointermove",
      (event) => {
        cursor.hidden = Boolean(
          event.target.closest("input, select, textarea, video, .case-open, dialog, .faq"),
        );
        cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
        cursor.classList.toggle(
          "over-link",
          Boolean(event.target.closest('a,button,summary,label,[role="option"]')),
        );
      },
      { passive: true },
    );
    listen(document.documentElement, "pointerleave", () => {
      cursor.hidden = true;
    });
  }

  const timeline = page.querySelector(".contact-timeline");
  if (timeline) {
    const points = [...timeline.children];
    function updateTimeline() {
      const bounds = timeline.getBoundingClientRect();
      const line = innerHeight * 0.68 - bounds.top;
      const lastPoint = points.at(-1).offsetTop;
      const progress = Math.max(0, Math.min(1, line / lastPoint));
      timeline.style.setProperty("--distance", lastPoint + "px");
      timeline.style.setProperty("--progress", progress);
      points.forEach((point) => point.classList.toggle("reached", point.offsetTop <= line));
    }

    listen(window, "scroll", updateTimeline, { passive: true });
    watch(new ResizeObserver(updateTimeline)).observe(timeline);
    updateTimeline();
  }
  listen(page, "click", (event) => {
    if (event.target.closest("[data-privacy]")) page.querySelector("#enquiry-privacy")?.showModal();
  });
  return () => {
    controller.abort();
    cancelAnimationFrame(scrollFrame);
    smoothScroll?.destroy();
    cleanup.forEach((dispose) => dispose());
    root.classList.remove("motion-enabled");
  };
}
