import SitePage from "@/components/site-page";
import FeaturedWork from "@/components/featured-work";
import JsonLd from "@/components/json-ld";
import Link from "next/link";
import { Words } from "@/components/words";
import { homeGraph } from "@/lib/seo";
import { HOME_FAQS, SITE_DESCRIPTION, pageMetadata } from "@/lib/site";
export const metadata = pageMetadata({
  title: "Haseeb Maqsood | Full-Stack Developer & AI Engineer",
  description: SITE_DESCRIPTION,
  path: "/",
});
export default function Page() {
  return (
    <SitePage className="home">
      <JsonLd data={homeGraph(HOME_FAQS)} />
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-stage" data-parallax="">
            <a className="hero-brand" href="#top">
              <span>
                <img
                  src="/assets/profile/haseeb-tan-jacket.webp"
                  width="1122"
                  height="1402"
                  alt="Haseeb Maqsood portrait"
                />
              </span>
              Haseeb
            </a>
            <div className="name-frame">
              <span aria-hidden="true">&lt;h1&gt;</span>
              <h1
                className="hero-title"
                id="hero-title"
                aria-label="Haseeb Maqsood, full-stack developer and AI engineer"
              >
                <span aria-hidden="true">H</span>
                <span aria-hidden="true">A</span>
                <span aria-hidden="true">S</span>
                <span aria-hidden="true">E</span>
                <span aria-hidden="true">E</span>
                <span aria-hidden="true">B</span>
              </h1>
              <span aria-hidden="true">&lt;/h1&gt;</span>
            </div>
            <div className="hero-art">
              <img
                className="moving-art"
                src="/assets/profile/haseeb-comic-wide.png"
                width="1122"
                height="1402"
                alt="Illustration of Haseeb Maqsood in glasses and a tan jacket"
                fetchPriority="high"
              />
            </div>
            <div className="hero-actions">
              <p className="hero-role">
                <span aria-hidden="true"></span> Full-Stack Developer &amp; AI Engineer
              </p>
              <a className="button cream-button" href="#work">
                View my work{" "}
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <Link className="text-link" href="/contact">
                Get in touch
              </Link>
              <Link className="hero-collection" href="/works">
                <span>
                  <img
                    src="/assets/work/clean-slate.webp"
                    width="1260"
                    height="1260"
                    alt="Clean Slate Co. project preview"
                  />
                  <img
                    src="/assets/work/wispwish.webp"
                    width="1260"
                    height="1166"
                    alt="WispWish AI project preview"
                  />
                  <img
                    src="/assets/work/rudan-roofing.webp"
                    width="1260"
                    height="1260"
                    alt="Rudan Roofing project preview"
                  />
                </span>
                Explore all 13 projects
              </Link>
            </div>
          </div>
          <div className="hero-panel">
            <nav className="hero-links" aria-label="Explore">
              <Link href="/works">Work</Link>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
            </nav>
            <div className="hero-intro">
              <p>
                Hi, I’m <strong>Haseeb.</strong> I build <strong>web apps</strong>, backend APIs and{" "}
                <strong>AI agents</strong> for voice and chat.
              </p>
            </div>
            <div className="resume">
              <p className="eyebrow">Résumé</p>
              <a
                className="hero-profile"
                href="/assets/profile/Haseeb-Maqsood-CV.pdf?v=a7675e3c20"
                download
              >
                <strong>Haseeb Maqsood</strong>
                <span>Full-Stack Developer &amp; AI Engineer</span>
                <span className="hero-profile-action">
                  Download CV{" "}
                  <span className="nav-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </a>
              <a
                className="eyebrow pdf-link"
                href="/assets/profile/Haseeb-Maqsood-CV.pdf?v=a7675e3c20"
                target="_blank"
                rel="noopener noreferrer"
              >
                View PDF · 2 pages
              </a>
              <Link className="hero-contact" href="/contact">
                Discuss a project <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
        <section className="statement section-wrap" aria-label="Development approach">
          <div className="statement-pattern" aria-hidden="true"></div>
          <h2
            data-scroll-text=""
            aria-label="I build the app your customers use and the AI agents that help your team get work done."
          >
            <Words scroll>
              {"I build the app your customers use and the AI agents that help your team get work done."}
            </Words>
          </h2>
          <nav className="tech-list" aria-label="Projects by technology">
            <Link className="tech-chip" href="/works?tech=nextdotjs">
              <img
                src="/assets/nextdotjs.svg"
                width="21"
                height="21"
                alt="Next.js icon"
                loading="lazy"
                decoding="async"
              />
              Next.js <small>5 projects</small>
            </Link>
            <Link className="tech-chip" href="/works?tech=react">
              <img
                src="/assets/react.svg"
                width="21"
                height="21"
                alt="React icon"
                loading="lazy"
                decoding="async"
              />
              React <small>3 projects</small>
            </Link>
            <Link className="tech-chip" href="/works?tech=wordpress">
              <img
                src="/assets/wordpress.svg"
                width="21"
                height="21"
                alt="WordPress icon"
                loading="lazy"
                decoding="async"
              />
              WordPress <small>2 projects</small>
            </Link>
            <Link className="tech-chip" href="/works?tech=python">
              <img
                src="/assets/python.svg"
                width="21"
                height="21"
                alt="Python icon"
                loading="lazy"
                decoding="async"
              />
              Python <small>2 projects</small>
            </Link>
            <Link className="tech-chip" href="/works?tech=langgraph">
              <img
                src="/assets/langgraph.svg"
                width="21"
                height="21"
                alt="LangGraph icon"
                loading="lazy"
                decoding="async"
              />
              LangGraph
            </Link>
            <Link className="tech-chip" href="/works?tech=shopify">
              <img
                src="/assets/shopify.svg"
                width="21"
                height="21"
                alt="Shopify icon"
                loading="lazy"
                decoding="async"
              />
              Shopify
            </Link>
            <Link className="tech-chip" href="/works?tech=nodedotjs">
              <img
                src="/assets/nodedotjs.svg"
                width="21"
                height="21"
                alt="Node.js icon"
                loading="lazy"
                decoding="async"
              />
              Node.js <small>1 project</small>
            </Link>
            <Link className="tech-chip" href="/works?tech=mongodb">
              <img
                src="/assets/mongodb.svg"
                width="21"
                height="21"
                alt="MongoDB icon"
                loading="lazy"
                decoding="async"
              />
              MongoDB <small>3 projects</small>
            </Link>
          </nav>
          <div className="statement-detail" data-reveal="">
            <div>
              <h3>What I do</h3>
              <p>
                I build React and Next.js apps, write backend APIs and connect voice agents and chatbots
                to your existing tools.
              </p>
            </div>
            <div>
              <h3>Who it’s for</h3>
              <p>
                I work with founders launching their first product and teams that need to improve an
                existing site or automate a manual task.
              </p>
            </div>
            <div>
              <h3>What you get</h3>
              <p>
                A working app, tested integrations and a walkthrough of how to manage it.{" "}
                <Link className="text-link" href="/about">
                  About me
                </Link>
              </p>
            </div>
          </div>
        </section>
        <section className="work section-wrap" id="work" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title" data-split="" aria-label="Selected work">
              <Words>{"Selected work"}</Words>
            </h2>
            <div className="work-heading-links" data-reveal="">
              <p>Websites, full-stack applications and AI projects.</p>
              <Link className="text-link" href="/works">
                Browse all 13 projects →
              </Link>
            </div>
          </div>
          <FeaturedWork />
        </section>
        <section
          className="development section-wrap"
          id="development"
          aria-labelledby="development-title"
        >
          <div className="section-head">
            <h2 id="development-title" data-split="" aria-label="Five things I do well">
              <Words>{"Five things I do well"}</Words>
            </h2>
            <p data-reveal="">
              <Link className="text-link" href="/services">
                All services ↗
              </Link>
            </p>
          </div>
          <div className="services-layout" data-service-scroll="">
            <ol className="service-list" data-reveal="">
              <li>
                <Link
                  id="service-websites"
                  href="/services#service-websites"
                  data-service=""
                  data-active=""
                >
                  <span className="service-number" aria-hidden="true">
                    01
                  </span>
                  <span className="service-name">Web design</span>
                  <span className="service-summary">
                    Business websites that show what you offer and make it easy to request a quote.
                  </span>
                </Link>
              </li>
              <li>
                <Link id="service-frontend" href="/services#service-frontend" data-service="">
                  <span className="service-number" aria-hidden="true">
                    02
                  </span>
                  <span className="service-name">Frontend</span>
                  <span className="service-summary">
                    Responsive React and Next.js interfaces that work with a keyboard, a mouse or a tap.
                  </span>
                </Link>
              </li>
              <li>
                <Link id="service-backend" href="/services#service-backend" data-service="">
                  <span className="service-number" aria-hidden="true">
                    03
                  </span>
                  <span className="service-name">Backend</span>
                  <span className="service-summary">
                    APIs, databases and custom WordPress plugins that handle your daily tasks.
                  </span>
                </Link>
              </li>
              <li>
                <Link id="service-integration" href="/services#service-integration" data-service="">
                  <span className="service-number" aria-hidden="true">
                    04
                  </span>
                  <span className="service-name">AI &amp; APIs</span>
                  <span className="service-summary">
                    Voice agents and chatbots that answer questions, take bookings and update your tools.
                  </span>
                </Link>
              </li>
              <li>
                <Link id="service-motion" href="/services#service-motion" data-service="">
                  <span className="service-number" aria-hidden="true">
                    05
                  </span>
                  <span className="service-name">E-commerce</span>
                  <span className="service-summary">
                    Online stores with searchable catalogues, shopping carts and Stripe checkout.
                  </span>
                </Link>
              </li>
            </ol>
            <figure className="service-preview" id="service-preview" data-reveal="">
              <div
                className="service-pair"
                style={{ "--tint": "#e8b2a6" } as React.CSSProperties}
                aria-hidden="false"
              >
                <div className="service-phone">
                  <img
                    src="/assets/services/auto-skin-wraps-mobile.jpg"
                    width="390"
                    height="820"
                    alt="Auto Skin Wraps mobile website view"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <img
                  className="service-desktop"
                  src="/assets/work/auto-skin-wraps-detail-1.webp"
                  width="486"
                  height="3100"
                  alt="Auto Skin Wraps on mobile and desktop"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="service-pair"
                style={{ "--tint": "#b0c5e3" } as React.CSSProperties}
                aria-hidden="true"
              >
                <div className="service-phone">
                  <img
                    src="/assets/services/rudan-roofing-mobile.jpg"
                    width="390"
                    height="820"
                    alt="Rudan Roofing mobile website view"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <img
                  className="service-desktop"
                  src="/assets/work/rudan-roofing-detail-1.webp"
                  width="802"
                  height="3100"
                  alt="Rudan Roofing on mobile and desktop"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="service-pair short-preview"
                style={{ "--tint": "#bfd3c6" } as React.CSSProperties}
                aria-hidden="true"
              >
                <div className="service-phone">
                  <img
                    src="/assets/services/wombat-post-mobile.jpg"
                    width="390"
                    height="820"
                    alt="The Wombat Post mobile website view"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <img
                  className="service-desktop"
                  src="/assets/work/wombat-post-detail-2.webp"
                  width="1200"
                  height="1200"
                  alt="The Wombat Post on mobile and desktop"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="service-pair"
                style={{ "--tint": "#ccbbe7" } as React.CSSProperties}
                aria-hidden="true"
              >
                <div className="service-phone">
                  <img
                    src="/assets/services/ai-voice-agent-mobile.jpg"
                    width="390"
                    height="820"
                    alt="Dutch AI Voice Agent mobile website view"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <img
                  className="service-desktop"
                  src="/assets/work/ai-voice-agent-detail-1.webp"
                  width="668"
                  height="3100"
                  alt="Dutch AI Voice Agent on mobile and desktop"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="service-pair short-preview"
                style={{ "--tint": "#abc7ed" } as React.CSSProperties}
                aria-hidden="true"
              >
                <div className="service-phone commerce-phone">
                  <img
                    src="/assets/work/nextjs-commerce.webp"
                    width="1260"
                    height="1276"
                    alt="Next.js Commerce mobile storefront view"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <img
                  className="service-desktop"
                  src="/assets/work/nextjs-commerce.webp"
                  width="1260"
                  height="1276"
                  alt="Next.js Commerce on mobile and desktop"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          </div>
        </section>
        <section className="process section-wrap" id="process" aria-labelledby="process-title">
          <div className="section-head">
            <h2 id="process-title" data-split="" aria-label="From idea to launch">
              <Words>{"From idea to launch"}</Words>
            </h2>
            <p data-reveal="">Here’s how a six-week web app project can take shape.</p>
          </div>
          <div className="process-grid">
            <article className="process-card process-photo" data-reveal="">
              <img
                className="process-image"
                src="/assets/process-discover.webp"
                width="1672"
                height="941"
                alt="Discovery call and project scoping session"
                loading="lazy"
                decoding="async"
              />
              <div className="process-meta">
                <span>01</span>
                <span aria-hidden="true">↗</span>
                <span>Week 1</span>
              </div>
              <h3>Discover</h3>
              <p>We choose the first task to build and identify the data and tools it needs.</p>
            </article>
            <article className="process-card process-design" data-reveal="">
              <div className="process-meta">
                <span>02</span>
                <span aria-hidden="true">↗</span>
                <span>Weeks 2 to 3</span>
              </div>
              <h3>Design</h3>
              <p>I map the screens and API calls, then we review a prototype together.</p>
            </article>
            <article className="process-card process-build" id="build" data-reveal="">
              <div className="process-meta">
                <span>03</span>
                <span aria-hidden="true">↗</span>
                <span>Weeks 3 to 5</span>
              </div>
              <svg className="build-puzzle" viewBox="0 0 240 176" aria-hidden="true" focusable="false">
                <defs>
                  <pattern
                    id="puzzle-dots"
                    x="8"
                    y="8"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="16" cy="16" r="3.4" fill="#857974" />
                  </pattern>

                  <path
                    id="build-thread"
                    pathLength="1"
                    d="M8 24 C8 16 16 8 24 8
                S 35 14 40 24 46 35 56 40 67 46 72 56 78 67 88 72 99 78 104 88 110 99 120 104
                 131 110 136 120 142 131 152 136 163 142 168 152 176 168 184 168 195 162 200 152 206 141 216 136
                 232 128 232 120 226 109 216 104 205 98 200 88 194 77 184 72 173 66 168 56 162 45 152 40
                 141 34 136 24 128 8 120 8 109 14 104 24 98 35 88 40 77 46 72 56 66 67 56 72
                 45 78 40 88 34 99 24 104 8 112 8 120 14 131 24 136 35 142 40 152 48 168 56 168
                 67 162 72 152 78 141 88 136 99 130 104 120 110 109 120 104 131 98 136 88 142 77 152 72
                 163 66 168 56 174 45 184 40 195 34 200 24 208 8 216 8 232 16 232 24 226 35 216 40
                 205 46 200 56 194 67 184 72 173 78 168 88 162 99 152 104 141 110 136 120 130 131 120 136
                 109 142 104 152 96 168 88 168 77 162 72 152 66 141 56 136 45 130 40 120 34 109 24 104
                 8 96 8 88 14 77 24 72 35 66 40 56 46 45 56 40 67 34 72 24 80 8 88 8
                 99 14 104 24 110 35 120 40 131 46 136 56 142 67 152 72 163 78 168 88 174 99 184 104
                 195 110 200 120 206 131 216 136 232 144 232 152 224 168 216 168 205 162 200 152 194 141 184 136
                 173 130 168 120 162 109 152 104 141 98 136 88 130 77 120 72 109 66 104 56 98 45 88 40
                 77 34 72 24 64 8 56 8 45 14 40 24 34 35 24 40 8 48 8 56 14 67 24 72
                 35 78 40 88 46 99 56 104 67 110 72 120 78 131 88 136 99 142 104 152 112 168 120 168
                 131 162 136 152 142 141 152 136 163 130 168 120 174 109 184 104 195 98 200 88 206 77 216 72
                 232 64 232 56 226 45 216 40 205 34 200 24 192 8 184 8 173 14 168 24 162 35 152 40
                 141 46 136 56 130 67 120 72 109 78 104 88 98 99 88 104 77 110 72 120 66 131 56 136
                 45 142 40 152 32 168 24 168 8 160 8 152 14 141 24 136 35 130 40 120 46 109 56 104
                 67 98 72 88 78 77 88 72 99 66 104 56 110 45 120 40 131 34 136 24 144 8 152 8
                 163 14 168 24 174 35 184 40 195 46 200 56 206 67 216 72 232 80 232 88 226 99 216 104
                 205 110 200 120 194 131 184 136 173 142 168 152 160 168 152 168 141 162 136 152 130 141 120 136
                 109 130 104 120 98 109 88 104 77 98 72 88 66 77 56 72 45 66 40 56 34 45 24 40
                 8 32 8 24 Z"
                  />
                </defs>
                <rect x="8" y="8" width="224" height="160" fill="url(#puzzle-dots)" />
                <g className="thread-drawing">
                  <use href="#build-thread" className="thread-line" />
                  <use href="#build-thread" className="thread-tip" />
                </g>
              </svg>
              <h3>Build</h3>
              <p>I connect the frontend, database and AI tools, then test the full workflow.</p>
            </article>
            <article className="process-card process-launch" data-reveal="">
              <img
                className="process-image"
                src="/assets/process-launch.webp"
                width="1672"
                height="941"
                alt="Deploying and monitoring a launched web application"
                loading="lazy"
                decoding="async"
              />
              <div className="process-meta">
                <span>04</span>
                <span aria-hidden="true">↗</span>
                <span>Week 6</span>
              </div>
              <h3>Launch &amp; grow</h3>
              <p>We deploy the app, check for errors and use feedback to plan the next release.</p>
            </article>
          </div>
        </section>
        <section className="section-wrap about" id="about" aria-labelledby="about-title">
          <div className="about-portrait" data-reveal="">
            <img
              src="/assets/profile/haseeb-tan-jacket.webp"
              width="1122"
              height="1402"
              alt="Haseeb Maqsood in a tan jacket"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-copy" data-reveal="">
            <h2 id="about-title">
              <span>I’m Haseeb.</span> I care
              <br /> about the details
              <br /> nobody notices
              <br /> until they’re wrong.
            </h2>
            <p>
              I’m a full-stack developer and AI engineer. I build the screens people use and the systems
              behind them. For The Wombat Post, that meant making old stories easy to find. For
              SmartLedger, it meant turning a chat message into a reminder.
            </p>
          </div>
        </section>
        <section className="profile section-wrap" id="profile" aria-labelledby="profile-title">
          <div className="profile-heading">
            <h2 id="profile-title" data-split="" aria-label="My résumé">
              <Words>{"My résumé"}</Words>
            </h2>
            <p data-reveal="">A two-page summary of my experience, education and the tools I use.</p>
          </div>
          <div className="profile-grid">
            <div className="profile-card" data-reveal="">
              <p>Haseeb Maqsood</p>
              <h3>Full-stack developer and AI engineer building web apps, voice agents and chatbots.</h3>
              <div className="profile-actions">
                <a
                  className="nav-project-button"
                  href="/assets/profile/Haseeb-Maqsood-CV.pdf?v=a7675e3c20"
                  download
                >
                  Download CV{" "}
                  <span className="nav-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a
                  className="text-link"
                  href="/assets/profile/Haseeb-Maqsood-CV.pdf?v=a7675e3c20"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View in browser
                </a>
              </div>
              <p>PDF · 2 pages · Pakistan</p>
            </div>
            <dl className="profile-list" data-reveal="">
              <div>
                <dt>Now</dt>
                <dd>
                  <h3>AI Agent Developer</h3>
                  <p>
                    I build voice agents and WhatsApp chatbots with LangChain and Twilio, and connect
                    them to business tools through APIs.
                  </p>
                </dd>
                <dd className="profile-date">2024 – present</dd>
              </div>
              <div>
                <dt>Before</dt>
                <dd>
                  <h3>Freelance MERN Stack Developer</h3>
                  <p>
                    I built online stores, portfolio sites and dashboards that show live updates based on
                    each user’s role.
                  </p>
                </dd>
                <dd className="profile-date">2023 – 2025</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>
                  <h3>BSSE, Software Engineering</h3>
                  <p>Virtual University of Pakistan</p>
                </dd>
              </div>
              <div>
                <dt>Tools</dt>
                <dd>
                  <ul className="profile-tools">
                    <li>Figma</li>
                    <li>Framer</li>
                    <li>WordPress</li>
                    <li>Wix Studio</li>
                    <li>HTML/CSS</li>
                    <li>Photoshop</li>
                    <li>Illustrator</li>
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
          <div className="profile-extras">
            <Link className="text-link" href="/about">
              More about me
            </Link>
            <details className="intro-video">
              <summary>Watch my 60-second intro</summary>
              <video
                controls
                playsInline
                preload="none"
                poster="/assets/profile/intro-poster.webp"
                aria-label="Introduction from Haseeb Maqsood"
              >
                <source src="/assets/profile/intro.mp4" type="video/mp4" />
              </video>
            </details>
          </div>
        </section>
        <section className="writing section-wrap" id="writing" aria-labelledby="writing-title">
          <div className="section-head">
            <h2 id="writing-title" data-split="" aria-label="Writing">
              <Words>{"Writing"}</Words>
            </h2>
            <p data-reveal="">Notes on AI agents, web performance and backend architecture.</p>
          </div>
          <div className="writing-grid">
            <article data-reveal="">
              <img
                src="/assets/writing/ai-agents.svg"
                width="1200"
                height="800"
                alt="Diagram illustrating the production AI agent loop: plan, act, observe, and reflect"
                loading="lazy"
                decoding="async"
              />
              <p className="eyebrow">
                AI Engineering · <time dateTime="2026-10-12">Oct 12, 2026</time>
              </p>
              <h3>
                <Link href="/writing/building-ai-agents-that-actually-ship">
                  Building AI Agents That Actually Ship
                </Link>
              </h3>
              <p>
                Agent demos are easy. Production agents are an architecture problem. A practical
                breakdown of the loop, the tooling, and the guardrails that keep an LLM from becoming an
                expensive liability.
              </p>
            </article>
            <article data-reveal="">
              <img
                src="/assets/writing/nextjs-performance.svg"
                width="1200"
                height="800"
                alt="Illustration representing Next.js App Router streaming, Server Actions, and caching"
                loading="lazy"
                decoding="async"
              />
              <p className="eyebrow">
                Web Performance · <time dateTime="2026-09-28">Sep 28, 2026</time>
              </p>
              <h3>
                <Link href="/writing/nextjs-in-production-streaming-and-server-actions">
                  Next.js In Production: Streaming, Server Actions And The Art Of Shipping Less
                  JavaScript
                </Link>
              </h3>
              <p>
                The App Router changed how we ship. Here is how I use streaming, Server Actions and
                caching in real products without turning the codebase into a maze of revalidation rules.
              </p>
            </article>
            <article data-reveal="">
              <img
                src="/assets/writing/mern-backend.svg"
                width="1200"
                height="800"
                alt="Architecture illustration of a layered MERN backend with routes, services, and data access"
                loading="lazy"
                decoding="async"
              />
              <p className="eyebrow">
                Backend Engineering · <time dateTime="2026-09-05">Sep 05, 2026</time>
              </p>
              <h3>
                <Link href="/writing/designing-a-mern-backend-that-scales">
                  Designing A MERN Backend That Scales Without Surprise
                </Link>
              </h3>
              <p>
                The MERN stack is not the problem — unstructured code is. How I layer services, model
                data, cache aggressively and keep failures visible across a growing codebase.
              </p>
            </article>
          </div>
        </section>
        <section className="faq section-wrap divider-section" id="faq" aria-labelledby="faq-title">
          <div className="faq-intro">
            <h2 id="faq-title" data-split="" aria-label="Questions, answered">
              <Words>{"Questions, answered"}</Words>
            </h2>
            <p data-reveal="">
              Have another question? <Link href="/contact">Ask me directly <span aria-hidden="true">↗</span></Link>
            </p>
          </div>
          <div className="faq-list" data-reveal="">
            <details name="portfolio-faq" open>
              <summary>What kind of work do you do?<span aria-hidden="true" /></summary>
              <p>
                I build web applications from the interface to the database. I also develop voice agents
                and chat assistants that can use APIs to complete tasks.
              </p>
            </details>
            <details name="portfolio-faq">
              <summary>How do you approach a new project?<span aria-hidden="true" /></summary>
              <p>
                We pick one task a user needs to complete. I map the screens, data and API calls it
                takes, then we decide where an AI agent could help.
              </p>
            </details>
            <details name="portfolio-faq">
              <summary>Where can I see screenshots and demos?<span aria-hidden="true" /></summary>
              <p>
                Open a project in <Link href="/works">Works</Link> for screenshots, demos and links. Entries marked
                Demo are demonstration sites. The embeddable chatbot is still unreleased.
              </p>
            </details>
            <details name="portfolio-faq">
              <summary>What can an AI agent do in my app?<span aria-hidden="true" /></summary>
              <p>
                An agent can take an enquiry by phone, record an expense or set a reminder. We define
                which tools it can use and when it should ask for confirmation.
              </p>
            </details>
            <details name="portfolio-faq">
              <summary>How does the site handle animation?<span aria-hidden="true" /></summary>
              <p>
                Text and project cards reveal as they come into view. On devices set to reduce motion,
                the content displays without those transitions.
              </p>
            </details>
            <details name="portfolio-faq">
              <summary>What helps define a project’s scope?<span aria-hidden="true" /></summary>
              <p>
                A few sentences about its purpose, intended audience, essential features and any existing
                content or design assets are a good starting point.
              </p>
            </details>
          </div>
        </section>
        <section className="closing section-wrap" id="contact" aria-labelledby="closing-title">
          <div className="closing-copy" data-reveal="">
            <p className="eyebrow">Haseeb Maqsood</p>
            <h2 id="closing-title">
              Have a project <em>in mind?</em>
            </h2>
            <div className="closing-links">
              <Link className="button cream-button" href="/contact">
                Start a project
              </Link>
              <a
                className="text-link"
                href="https://www.linkedin.com/in/haseeb-maqsood-48b47244b/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="text-link"
                href="https://github.com/Haseeb467"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="closing-art" data-reveal="">
            <img
              src="/assets/profile/haseeb-tan-jacket.webp"
              width="1122"
              height="1402"
              alt="Haseeb Maqsood in a tan jacket"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>
      </main>
    </SitePage>
  );
}
