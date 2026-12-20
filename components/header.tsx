"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
const services = [
  {
    href: "/services#service-websites",
    title: "Websites",
    copy: "Responsive business websites, service pages and WordPress builds.",
    mobile: "/assets/work/auto-skin-wraps.webp",
    mobileW: 1260,
    mobileH: 1613,
    desktop: "/assets/work/auto-skin-wraps-detail-1.webp",
    desktopW: 486,
    desktopH: 3100,
    caption: "Auto Skin Wraps website",
    color: "#afc2bb",
  },
  {
    href: "/services#service-frontend",
    title: "Frontend development",
    copy: "Accessible interfaces built with React, Next.js and Tailwind CSS.",
    mobile: "/assets/work/clean-slate.webp",
    mobileW: 1260,
    mobileH: 1260,
    desktop: "/assets/work/clean-slate-detail-1.webp",
    desktopW: 752,
    desktopH: 3100,
    caption: "Clean Slate Co. website",
    color: "#b6d9d5",
  },
  {
    href: "/services#service-backend",
    title: "Backend development",
    copy: "Application logic, data models and custom WordPress plugins.",
    mobile: "/assets/work/wombat-post.webp",
    mobileW: 1260,
    mobileH: 630,
    desktop: "/assets/work/wombat-post-detail-2.webp",
    desktopW: 1200,
    desktopH: 1200,
    caption: "The Wombat Post archive interface",
    color: "#a9bedf",
  },
  {
    href: "/services#service-integration",
    title: "AI & API integration",
    copy: "Voice agents, chatbots and workflow integrations using OpenAI and Twilio.",
    mobile: "/assets/work/wispwish.webp",
    mobileW: 1260,
    mobileH: 1166,
    desktop: "/assets/work/wispwish-detail-1.webp",
    desktopW: 1440,
    desktopH: 1487,
    caption: "WispWish AI gifting platform",
    color: "#d4c4ed",
  },
  {
    href: "/services#service-motion",
    title: "E-commerce",
    copy: "Product catalogues, carts and Stripe checkout flows.",
    mobile: "/assets/work/nextjs-commerce.webp",
    mobileW: 1260,
    mobileH: 1276,
    desktop: "/assets/work/nextjs-commerce.webp",
    desktopW: 1260,
    desktopH: 1276,
    caption: "Next.js Commerce storefront",
    color: "#a9c3e4",
  },
];
export default function Header() {
  const path = usePathname();
  const current = (route: string) =>
    path === route || path.startsWith(route + "/") ? "page" : undefined;
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, preview] = useState(0);
  const [ready, setReady] = useState(false);
  const hover = useRef(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const item = services[active];
  const contact = path === "/contact" ? "#brief" : "/contact";
  function show(value: boolean, over = false) {
    clearTimeout(timer.current);
    hover.current = over;
    if (value) preview(0);
    setOpen(value);
  }
  function close() {
    setMobile(false);
    if (!mobile || matchMedia("(prefers-reduced-motion: reduce)").matches) show(false);
  }
  useEffect(() => {
    setReady(true);
    const narrow = matchMedia("(max-width:800px)");
    const controller = new AbortController();
    const { signal } = controller;
    narrow.addEventListener(
      "change",
      () => {
        setMobile(false);
        show(false);
      },
      { signal },
    );
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (!header.current?.contains(e.target as Node)) show(false);
      },
      { signal },
    );
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key !== "Escape") return;
        if (open) {
          show(false);
          toggle.current?.focus();
        } else if (mobile) {
          setMobile(false);
          burger.current?.focus();
        }
      },
      { signal },
    );
    const content = header.current!.parentElement!.querySelectorAll<HTMLElement>("main,footer");
    content.forEach((el) => (el.inert = mobile));
    return () => {
      controller.abort();
      clearTimeout(timer.current);
      content.forEach((el) => (el.inert = false));
    };
  }, [open, mobile]);
  const cta = (
    <>
      Start a project{" "}
      <span className="nav-arrow" aria-hidden="true">
        →
      </span>
    </>
  );
  return (
    <header
      className={["site-header", ready ? "nav-ready" : "", mobile ? "nav-mobile-open" : ""].join(" ")}
      ref={header}
      onClick={(e) => {
        if ((e.target as Element).closest("a:not([target])")) close();
      }}
    >
      <div className="nav-shell">
        <Link className="nav-wordmark" href="/" aria-label="Haseeb Maqsood, home">
          Haseeb<span>.</span>
        </Link>
        <button
          className="mobile-nav-toggle"
          ref={burger}
          type="button"
          aria-controls="nav-content"
          aria-expanded={mobile}
          hidden={!ready}
          onClick={() => {
            if (mobile) close();
            else {
              header.current!.querySelector("#nav-content")!.scrollTop = 0;
              setMobile(true);
            }
          }}
        >
          {mobile ? "Close" : "Menu"}
        </button>
        <div
          className="nav-content"
          id="nav-content"
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && !mobile && matchMedia("(max-width:800px)").matches)
              show(false);
          }}
        >
          <nav className="nav-pill" aria-label="Primary navigation">
            <Link className="nav-label" href="/works" aria-current={current("/works")}>
              Works
              <sup className="nav-count" aria-hidden="true">
                13
              </sup>
            </Link>
            <div
              className="nav-services"
              onPointerEnter={(e) => {
                clearTimeout(timer.current);
                if (
                  !open &&
                  e.pointerType !== "touch" &&
                  matchMedia("(min-width:801px) and (hover:hover)").matches
                )
                  show(true, true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== "touch" && !mobile)
                  timer.current = setTimeout(() => {
                    if (!menu.current?.contains(document.activeElement)) show(false);
                  }, 225);
              }}
              onBlur={(e) => {
                if (!mobile && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
                  show(false);
              }}
            >
              {!ready && (
                <Link className="nav-label services-fallback" href="/services">
                  Services
                </Link>
              )}
              <button
                ref={toggle}
                className="nav-label nav-services-toggle"
                type="button"
                aria-controls="services-menu"
                aria-expanded={open}
                aria-current={current("/services")}
                hidden={!ready}
                onClick={(e) => {
                  if (e.detail && hover.current) hover.current = false;
                  else show(!open);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    show(true);
                    requestAnimationFrame(() => menu.current?.querySelector("a")?.focus());
                  }
                }}
              >
                Services <span className="nav-chevron" aria-hidden="true" />
                <sup className="nav-count" aria-hidden="true">
                  {services.length}
                </sup>
              </button>
              <div className="services-menu" id="services-menu" hidden={!open} ref={menu}>
                <ul className="nav-service-list" aria-label="Services">
                  {services.map((service, i) => (
                    <li key={service.href}>
                      <Link
                        className="nav-service-row"
                        href={service.href}
                        data-preview-active={i === active ? "" : undefined}
                        onPointerEnter={() => preview(i)}
                        onFocus={() => preview(i)}
                      >
                        <span className="nav-service-thumb" style={{ backgroundColor: service.color }}>
                          <img
                            alt={service.caption + " desktop preview"}
                            width={service.desktopW}
                            height={service.desktopH}
                            loading="lazy"
                            decoding="async"
                            src={service.desktop}
                          />
                          <img
                            alt={service.caption + " preview"}
                            className="device-preview"
                            width={service.mobileW}
                            height={service.mobileH}
                            loading="lazy"
                            decoding="async"
                            src={service.mobile}
                          />
                        </span>
                        <span>
                          <strong>{service.title}</strong>
                          <span>{service.copy}</span>
                        </span>
                        <span className="nav-service-arrow" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="nav-service-right">
                  <figure className="nav-service-preview" style={{ backgroundColor: item.color }}>
                    <img
                      key={item.desktop}
                      src={item.desktop}
                      alt={item.caption}
                      width={item.desktopW}
                      height={item.desktopH}
                      loading="lazy"
                      decoding="async"
                    />
                    <img
                      key={"mobile" + item.mobile}
                      className="device-preview"
                      src={item.mobile}
                      alt={item.caption + " mobile preview"}
                      width={item.mobileW}
                      height={item.mobileH}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="nav-service-actions">
                    <Link className="text-link" href="/services">
                      All services
                    </Link>
                    <Link className="nav-project-button" href={contact}>
                      {cta}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <Link className="nav-label" href="/about" aria-current={current("/about")}>
              About
            </Link>
            <Link
              className="nav-label"
              href={contact}
              aria-current={current("/contact") || current("/thank-you")}
            >
              Contact
            </Link>
          </nav>
          <Link className="nav-project-button nav-primary-cta" href={contact}>
            {cta}
          </Link>
          <div className="mobile-nav-info">
            <div>
              <small>Where</small>Working remotely worldwide
            </div>
            <div>
              <small>Say hello</small>
              <a
                href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=haseebdev786%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                haseebdev786@gmail.com
              </a>
            </div>
            <p>Open to project enquiries</p>
          </div>
        </div>
      </div>
    </header>
  );
}
