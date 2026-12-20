import SitePage from "@/components/site-page";
import JsonLd from "@/components/json-ld";
import Link from "next/link";
import { Words } from "@/components/words";
import { servicesGraph } from "@/lib/seo";
import { SERVICE_FAQS, pageMetadata } from "@/lib/site";
export const metadata = pageMetadata({
  title: "Services | Haseeb Maqsood",
  description:
    "Full-stack development and AI engineering by Haseeb Maqsood. Explore web apps, backend APIs, voice agents and online stores.",
  path: "/services",
});
export default function Page() {
  return (
    <SitePage className="services-page">
      <JsonLd data={servicesGraph(SERVICE_FAQS)} />
      <main id="main" className="inner-page section-wrap">
        <section className="service-lead" aria-labelledby="services-title">
          <h1 id="services-title" data-reveal="">
            Five services,
            <br />
            one person.
          </h1>
          <div data-reveal="">
            <p>
              I’m Haseeb, a full-stack developer and AI engineer. I design your site, build the systems
              behind it and support you after launch.
            </p>
            <Link className="nav-project-button" href="/contact">
              Start a project{" "}
              <span className="nav-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </section>
        <nav className="service-jumps" aria-label="Explore services">
          <a href="#service-websites">
            <small>01</small>
            <strong>Web design</strong>
            <small>Weeks 2 to 3</small>
          </a>
          <a href="#service-frontend">
            <small>02</small>
            <strong>Frontend</strong>
            <small>Weeks 3 to 5</small>
          </a>
          <a href="#service-backend">
            <small>03</small>
            <strong>Backend</strong>
            <small>Planned in week 1</small>
          </a>
          <a href="#service-integration">
            <small>04</small>
            <strong>AI &amp; APIs</strong>
            <small>Prototype in week 2</small>
          </a>
          <a href="#service-motion">
            <small>05</small>
            <strong>E-commerce</strong>
            <small>Scoped in week 1</small>
          </a>
        </nav>
        <section className="offers" aria-label="Service details">
          <figure className="offer-preview">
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
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <img
                className="service-desktop"
                src="/assets/work/auto-skin-wraps-detail-1.webp"
                width="486"
                height="3100"
                alt="Auto Skin Wraps on mobile and desktop"
                fetchPriority="high"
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
            <div className="offer-meter" aria-hidden="true">
              <i></i>
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
            <figcaption>01 / 05 · Auto Skin Wraps</figcaption>
          </figure>
          <div className="offer-list">
            <article id="service-websites" data-caption="Auto Skin Wraps">
              <small>01 / 05</small>
              <h2 data-split="" aria-label="Web design">
                <Words>{"Web design"}</Words>
              </h2>
              <p>
                I design sites that show your work and make it easy to book a service or request a quote.
              </p>
              <dl>
                <div>
                  <dt>Timing</dt>
                  <dd>Weeks 2 to 3, after discovery</dd>
                </div>
                <div>
                  <dt>Built on</dt>
                  <dd>Figma for design, then WordPress or Next.js</dd>
                </div>
              </dl>
              <ul>
                <li>Page structure and navigation</li>
                <li>Mobile and desktop layouts</li>
                <li>Service pages and work samples</li>
                <li>Forms and confirmation screens</li>
                <li>Type, colour and button styles</li>
                <li>A clickable prototype for review</li>
              </ul>
              <Link className="nav-project-button" href="/contact?service=service-websites">
                Ask about web design{" "}
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article id="service-frontend" data-caption="Rudan Roofing">
              <small>02 / 05</small>
              <h2 data-split="" aria-label="Frontend">
                <Words>{"Frontend"}</Words>
              </h2>
              <p>
                I turn your designs into pages people can use on a phone, at a desk or with a keyboard.
              </p>
              <dl>
                <div>
                  <dt>Timing</dt>
                  <dd>Weeks 3 to 5, once layouts are ready</dd>
                </div>
                <div>
                  <dt>Built on</dt>
                  <dd>React, Next.js and Tailwind CSS</dd>
                </div>
              </dl>
              <ul>
                <li>Reusable forms, menus and controls</li>
                <li>Layouts that adapt to screen size</li>
                <li>Live data from your API</li>
                <li>Loading, empty and error states</li>
                <li>Keyboard and screen reader checks</li>
                <li>Browser and performance testing</li>
              </ul>
              <Link className="nav-project-button" href="/contact?service=service-frontend">
                Ask about frontend{" "}
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article id="service-backend" data-caption="The Wombat Post">
              <small>03 / 05</small>
              <h2 data-split="" aria-label="Backend">
                <Words>{"Backend"}</Words>
              </h2>
              <p>
                I build the logic behind your app, from who can edit a record to how a search finds the
                right result.
              </p>
              <dl>
                <div>
                  <dt>Timing</dt>
                  <dd>Data model in week 1, build in weeks 3 to 5</dd>
                </div>
                <div>
                  <dt>Built on</dt>
                  <dd>Node.js, Python, MongoDB and WordPress</dd>
                </div>
              </dl>
              <ul>
                <li>Database structure and data imports</li>
                <li>API endpoints with input validation</li>
                <li>Sign-in and user permissions</li>
                <li>Search, filters and pagination</li>
                <li>Custom plugins and scheduled tasks</li>
                <li>API documentation and automated tests</li>
              </ul>
              <Link className="nav-project-button" href="/contact?service=service-backend">
                Ask about backend{" "}
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article id="service-integration" data-caption="AI Voice Agent">
              <small>04 / 05</small>
              <h2 data-split="" aria-label="AI &amp; APIs">
                <Words>{"AI & APIs"}</Words>
              </h2>
              <p>
                I build voice and chat assistants that answer questions and take action in the tools your
                team already uses.
              </p>
              <dl>
                <div>
                  <dt>Timing</dt>
                  <dd>First test in week 2, then live integrations</dd>
                </div>
                <div>
                  <dt>Built on</dt>
                  <dd>Python, LangGraph, OpenAI and Twilio</dd>
                </div>
              </dl>
              <ul>
                <li>Call and chat conversation flows</li>
                <li>Answers grounded in your documents</li>
                <li>Calendar and booking integrations</li>
                <li>Confirmation before taking action</li>
                <li>Handoff to a person when needed</li>
                <li>Tests with real customer questions</li>
              </ul>
              <Link className="nav-project-button" href="/contact?service=service-integration">
                Ask about AI &amp; APIs{" "}
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
            <article id="service-motion" data-caption="Next.js Commerce">
              <small>05 / 05</small>
              <h2 data-split="" aria-label="E-commerce">
                <Words>{"E-commerce"}</Words>
              </h2>
              <p>
                I connect the storefront to payments so customers can find a product, choose a variant
                and check out.
              </p>
              <dl>
                <div>
                  <dt>Timing</dt>
                  <dd>Catalogue in week 1, checkout tests by week 5</dd>
                </div>
                <div>
                  <dt>Built on</dt>
                  <dd>Next.js and Stripe, or Shopify</dd>
                </div>
              </dl>
              <ul>
                <li>Product collections and search</li>
                <li>Size, colour and stock options</li>
                <li>Cart and quantity controls</li>
                <li>Checkout and payment integration</li>
                <li>Order confirmations and receipts</li>
                <li>Test orders, declined payments and refunds</li>
              </ul>
              <Link className="nav-project-button" href="/contact?service=service-motion">
                Ask about e-commerce{" "}
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </article>
          </div>
        </section>
        <section className="platforms" aria-labelledby="platform-title">
          <div className="service-heading">
            <h2 id="platform-title" data-split="" aria-label="Built on what you can run">
              <Words>{"Built on what you can run"}</Words>
            </h2>
            <div>
              <p>I choose tools your team can manage after launch.</p>
              <div
                className="platform-filters"
                role="group"
                aria-label="Filter technologies by project type"
                hidden
              >
                <button type="button" data-filter="all" aria-pressed="true">
                  All
                </button>
                <button type="button" data-filter="sites" aria-pressed="false">
                  Marketing site
                </button>
                <button type="button" data-filter="stores" aria-pressed="false">
                  Online store
                </button>
                <button type="button" data-filter="custom" aria-pressed="false">
                  Custom
                </button>
              </div>
            </div>
          </div>
          <nav className="platform-rows" aria-label="View work by technology">
            <Link href="/works?tech=nextdotjs" data-groups="sites stores custom">
              <img
                src="/assets/nextdotjs.svg"
                width="32"
                height="32"
                alt="Next.js icon"
                loading="lazy"
                decoding="async"
              />
              <strong>Next.js</strong>
              <span>Fast business sites, product catalogues and apps with live data.</span>
              <small>5 in the portfolio</small>
            </Link>
            <Link href="/works?tech=react" data-groups="sites custom">
              <img
                src="/assets/react.svg"
                width="32"
                height="32"
                alt="React icon"
                loading="lazy"
                decoding="async"
              />
              <strong>React</strong>
              <span>Interactive forms and dashboards that update as you work.</span>
              <small>3 in the portfolio</small>
            </Link>
            <Link href="/works?tech=wordpress" data-groups="sites">
              <img
                src="/assets/wordpress.svg"
                width="32"
                height="32"
                alt="WordPress icon"
                loading="lazy"
                decoding="async"
              />
              <strong>WordPress</strong>
              <span>Service pages and searchable archives your team can edit.</span>
              <small>2 in the portfolio</small>
            </Link>
            <Link href="/works?tech=python" data-groups="custom">
              <img
                src="/assets/python.svg"
                width="32"
                height="32"
                alt="Python icon"
                loading="lazy"
                decoding="async"
              />
              <strong>Python</strong>
              <span>APIs, data processing and assistants that automate repetitive tasks.</span>
              <small>2 on GitHub</small>
            </Link>
            <Link href="/works?tech=langgraph" data-groups="custom">
              <img
                src="/assets/langgraph.svg"
                width="32"
                height="32"
                alt="LangGraph icon"
                loading="lazy"
                decoding="async"
              />
              <strong>LangGraph</strong>
              <span>AI workflows that keep track of a conversation across several steps.</span>
              <small>3 related projects</small>
            </Link>
            <Link href="/works?tech=shopify" data-groups="stores">
              <img
                src="/assets/shopify.svg"
                width="32"
                height="32"
                alt="Shopify icon"
                loading="lazy"
                decoding="async"
              />
              <strong>Shopify</strong>
              <span>An online store with one place to manage products, orders and payments.</span>
              <small>1 related project</small>
            </Link>
            <Link href="/works?tech=nodedotjs" data-groups="stores custom">
              <img
                src="/assets/nodedotjs.svg"
                width="32"
                height="32"
                alt="Node.js icon"
                loading="lazy"
                decoding="async"
              />
              <strong>Node.js</strong>
              <span>Server-side logic for accounts, payments and webhooks.</span>
              <small>1 in the portfolio</small>
            </Link>
            <Link href="/works?tech=mongodb" data-groups="custom">
              <img
                src="/assets/mongodb.svg"
                width="32"
                height="32"
                alt="MongoDB icon"
                loading="lazy"
                decoding="async"
              />
              <strong>MongoDB</strong>
              <span>Storage for customer profiles, chat history and app records.</span>
              <small>3 in the portfolio</small>
            </Link>
          </nav>
        </section>
        <section className="service-plan" aria-labelledby="plan-title">
          <div className="service-heading">
            <h2 id="plan-title" data-split="" aria-label="How a project runs">
              <Words>{"How a project runs"}</Words>
            </h2>
            <p>Here’s a sample six-week plan. The timing depends on the features you need.</p>
          </div>
          <ol>
            <li>
              <small>01 · Week 1</small>
              <h3>Discover</h3>
              <p>
                We choose the first task a customer should be able to complete and identify the tools and
                data it needs.
              </p>
            </li>
            <li>
              <small>02 · Weeks 2 to 3</small>
              <h3>Design</h3>
              <p>
                I map the screens and actions. You try the main journey in a prototype before I build it.
              </p>
            </li>
            <li>
              <small>03 · Weeks 3 to 5</small>
              <h3>Build</h3>
              <p>I connect the interface, database and APIs, then test each step with realistic data.</p>
            </li>
            <li>
              <small>04 · Week 6</small>
              <h3>Launch &amp; grow</h3>
              <p>
                I deploy the site, check the live forms and show your team how to manage it. We plan
                updates together.
              </p>
            </li>
          </ol>
        </section>
        <section className="service-quote" id="contact" aria-labelledby="quote-title">
          <div>
            <h2 id="quote-title" data-reveal="">
              A clear quote,
              <br />
              <span>agreed up front.</span>
            </h2>
            <div className="quote-links">
              <Link className="nav-project-button" href="/contact">
                Tell me about your project{" "}
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <a
                className="text-link"
                href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=haseebdev786%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                haseebdev786@gmail.com
              </a>
            </div>
          </div>
          <div>
            <div className="quote-answer">
              <h3>What goes into the quote?</h3>
              <p>
                I list the features, milestones, costs and handover details. Hosting and usage fees for
                tools like Twilio are listed separately.
              </p>
            </div>
            <div className="quote-answer">
              <h3>How much time will you need from me?</h3>
              <p>
                We start with a short call. I’ll ask you to review the prototype and try the working
                version before launch.
              </p>
            </div>
            <div className="quote-answer">
              <h3>Can you work with my existing site?</h3>
              <p>
                Yes. I can connect a booking form to your calendar, add an AI assistant or build a new
                API for your current app.
              </p>
            </div>
            <div className="quote-answer">
              <h3>What happens after launch?</h3>
              <p>
                I walk you through the live project and hand over access and documentation. We can agree
                on ongoing updates and support.
              </p>
            </div>
            <p className="quote-status">
              <span className="available-dot"></span>Open to project enquiries
            </p>
          </div>
        </section>
      </main>
    </SitePage>
  );
}
