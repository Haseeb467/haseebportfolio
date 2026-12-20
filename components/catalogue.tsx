"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { mountPreview } from "@/lib/index-preview";
import { IMAGE_DIMENSIONS } from "@/lib/site";
const tiles = [
  {
    slug: "clean-slate",
    tech: ["react"],
    platform: "React",
    title: "Clean Slate Co.",
    caption: "Cleaning services",
    scene: "tile-scene scene-1 frame-1",
    image: "/assets/work/clean-slate.webp",
  },
  {
    slug: "auto-skin-wraps",
    tech: ["nextdotjs"],
    platform: "Next.js",
    title: "Auto Skin Wraps",
    caption: "Automotive styling",
    scene: "tile-scene scene-1 frame-2",
    image: "/assets/work/auto-skin-wraps.webp",
  },
  {
    slug: "doctor-website",
    tech: ["nextdotjs"],
    platform: "Next.js",
    title: "Doctor Website",
    caption: "Healthcare website",
    scene: "tile-scene scene-1 frame-3",
    image: "/assets/work/doctor-website.webp",
  },
  {
    slug: "wispwish",
    tech: ["nodedotjs", "react", "mongodb"],
    platform: "Node.js",
    title: "WispWish AI",
    caption: "AI gifting platform",
    scene: "tile-scene scene-1 frame-4",
    image: "/assets/work/wispwish.webp",
  },
  {
    slug: "service-business",
    tech: ["wordpress"],
    platform: "WordPress",
    title: "Service Business",
    caption: "WordPress website",
    scene: "tile-scene scene-2 frame-1",
    image: "/assets/work/service-business.webp",
  },
  {
    slug: "ai-voice-agent",
    tech: ["nextdotjs", "mongodb", "langgraph"],
    platform: "Next.js",
    title: "AI Voice Agent",
    caption: "Voice automation",
    scene: "tile-scene scene-2 frame-2",
    image: "/assets/work/ai-voice-agent.webp",
  },
  {
    slug: "smartledger",
    tech: ["nextdotjs", "mongodb", "langgraph"],
    platform: "Next.js",
    title: "SmartLedger",
    caption: "AI expense and task assistant",
    scene: "tile-scene scene-2 frame-3",
    image: "/assets/work/smartledger.webp",
  },
  {
    slug: "rudan-roofing",
    tech: ["react"],
    platform: "React",
    title: "Rudan Roofing",
    caption: "Roofing website",
    scene: "tile-scene scene-2 frame-4",
    image: "/assets/work/rudan-roofing.webp",
  },
  {
    slug: "nextjs-commerce",
    tech: ["nextdotjs", "shopify"],
    platform: "Next.js",
    title: "Next.js Commerce",
    caption: "E-commerce platform",
    scene: "tile-scene scene-3 frame-1",
    image: "/assets/work/nextjs-commerce.webp",
  },
  {
    slug: "stone-and-frame",
    tech: ["other"],
    platform: "Responsive UI",
    title: "Stone & Frame",
    caption: "Construction website",
    scene: "tile-scene scene-3 frame-2",
    image: "/assets/work/stone-and-frame.webp",
  },
  {
    slug: "wombat-post",
    tech: ["wordpress"],
    platform: "WordPress",
    title: "The Wombat Post",
    caption: "WordPress migration",
    scene: "tile-scene scene-3 frame-3",
    image: "/assets/work/wombat-post.webp",
  },
  {
    slug: "chatbot-saas",
    tech: ["other", "langgraph"],
    platform: "SaaS",
    title: "Embeddable Chatbot SaaS",
    caption: "Embeddable chatbot",
    scene: "tile-scene scene-3 frame-4",
    image: "/assets/work/chatbot-saas.svg",
  },
  {
    slug: "web3-platform",
    tech: ["other"],
    platform: "Web3",
    title: "Web3 Crypto Platform",
    caption: "Web3 platform",
    scene: "tile-scene scene-4 frame-1",
    image: "/assets/work/web3-platform.svg",
  },
];
const filters = [
  { id: "", title: "All", image: "" },
  { id: "nextdotjs", title: "Next.js", image: "/assets/nextdotjs.svg" },
  { id: "react", title: "React", image: "/assets/react.svg" },
  { id: "wordpress", title: "WordPress", image: "/assets/wordpress.svg" },
  { id: "python", title: "Python", image: "/assets/python.svg" },
  { id: "langgraph", title: "LangGraph", image: "/assets/langgraph.svg" },
  { id: "shopify", title: "Shopify", image: "/assets/shopify.svg" },
  { id: "nodedotjs", title: "Node.js", image: "/assets/nodedotjs.svg" },
  { id: "mongodb", title: "MongoDB", image: "/assets/mongodb.svg" },
  { id: "other", title: "Other", image: "" },
];
const descriptions: Record<string, string> = {
  langgraph:
    "Related work in AI agents and chatbots, including voice calls, expense tracking and an embeddable assistant.",
  shopify:
    "Related e-commerce work. This storefront uses Next.js and Stripe for the catalogue, cart and checkout.",
  python:
    "Two Python projects on GitHub, a real estate matching engine and a chatbot built with FastAPI and Streamlit.",
};
function matching(id: string) {
  return tiles.filter((t) => !id || t.tech.includes(id));
}
function url(tech: string, view: string) {
  const params = new URLSearchParams();
  if (tech) params.set("tech", tech);
  if (view === "index") params.set("view", view);
  return "/works" + (params.size ? "?" + params : "");
}
function choose(tech: string, view: string) {
  const next = url(tech, view);
  if (location.pathname + location.search !== next) history.pushState(null, "", next);
}
export default function Catalogue() {
  const params = useSearchParams();
  const tech = filters.find((f) => f.id === params.get("tech"))?.id || "";
  const python = tech === "python";
  const view = params.get("view") === "index" ? "index" : "grid";
  const visible = matching(tech);
  const results = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const list = results.current!;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      list.querySelectorAll(".work-tile:not([hidden])").forEach((tile, i) =>
        tile.animate(
          [
            { opacity: 0.15, transform: "translateY(20px)" },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: 480,
            easing: "cubic-bezier(.2,.76,.22,1)",
            delay: Math.min(i, 6) * 38,
            fill: "backwards",
          },
        ),
      );
    return mountPreview(list);
  }, [view, tech]);
  return (
    <main id="main" className="inner-page">
      <section className="section-wrap catalogue">
        <div className="work-intro">
          <div className="work-title">
            <h1>Work</h1>
            <span role="status" id="result-count" aria-atomic="true">
              ({python ? 2 : visible.length})
            </span>
          </div>
          <div className="work-summary">
            <p>
              {descriptions[tech] ||
                "Web apps, online stores and AI agents I’ve built, from a searchable newspaper archive to a voice assistant that handles calls."}
            </p>
            <Link className="text-link" href="/contact">
              Talk about your project
            </Link>
          </div>
        </div>
        <div className="work-tools">
          <nav className="tech-list" aria-label="Projects by technology">
            <span className="filter-label">Platform</span>
            {filters.map((f) => (
              <a
                key={f.id}
                className="tech-chip"
                href={url(f.id, view)}
                aria-current={tech === f.id ? "true" : undefined}
                onClick={(e) => {
                  if (e.metaKey || e.altKey || e.shiftKey || e.ctrlKey) return;
                  e.preventDefault();
                  choose(f.id, view);
                }}
              >
                {f.image && (
                  <img
                    src={f.image}
                    width="21"
                    height="21"
                    alt={f.title + " icon"}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                {f.title} <small>{f.id === "python" ? 2 : matching(f.id).length}</small>
              </a>
            ))}
          </nav>
          <div className="layout-switch" role="group" aria-label="Work layout" hidden={python}>
            <button
              type="button"
              data-view="grid"
              aria-pressed={view === "grid"}
              onClick={() => choose(tech, "grid")}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" />
              </svg>
              Grid
            </button>
            <button
              type="button"
              data-view="index"
              aria-pressed={view === "index"}
              onClick={() => choose(tech, "index")}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z" />
              </svg>
              Index
            </button>
          </div>
        </div>
        <section className="python-projects" hidden={!python}>
          <h2>Python projects on GitHub</h2>
          <Link href="/works/realstateback">
            <div className="tile-copy">
              <h3>Real estate matching engine</h3>
              <span>
                Compare homes for sale with rental listings using photos, descriptions and property
                details.
              </span>
            </div>
            <span className="tile-action" aria-hidden="true">
              ↗
            </span>
          </Link>
          <Link href="/works/class8agent">
            <div className="tile-copy">
              <h3>AI chatbot</h3>
              <span>A Python chatbot with a FastAPI backend and a Streamlit interface.</span>
            </div>
            <span className="tile-action" aria-hidden="true">
              ↗
            </span>
          </Link>
        </section>

        <div className="work-results" ref={results} data-layout={view} hidden={python}>
          {tiles.map((t, i) => (
            <Link
              key={t.slug}
              className="work-tile"
              href={"/works/" + t.slug}
              hidden={!visible.includes(t)}
            >
              <div className="tile-cover">
                <div className={t.scene}>
                  <img
                    src={t.image}
                    width={IMAGE_DIMENSIONS[t.image]?.[0]}
                    height={IMAGE_DIMENSIONS[t.image]?.[1]}
                    alt={t.title + " project preview"}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </div>
              </div>
              <div className="tile-copy">
                <h2>{t.title}</h2>
                <small>{t.platform}</small>
                <span>
                  <b>{String(i + 1).padStart(2, "0")}</b> · {t.caption}
                </span>
              </div>
              <span className="tile-action" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
