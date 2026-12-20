import SitePage from "@/components/site-page";
import JsonLd from "@/components/json-ld";
import Link from "next/link";
import { aboutGraph } from "@/lib/seo";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata({
  title: "About | Haseeb Maqsood",
  description:
    "Meet Haseeb Maqsood, a full-stack developer and AI engineer building web apps, APIs, voice agents and chat assistants.",
  path: "/about",
  type: "profile",
});
export default function Page() {
  return (
    <SitePage className="about-page">
      <JsonLd data={aboutGraph()} />
      <main id="main" className="inner-page section-wrap">
        <section className="about-lead" aria-labelledby="about-title">
          <h1 id="about-title">
            I build web apps
            <br />
            and AI agents.
          </h1>
          <div>
            <p>
              I’m Haseeb Maqsood, a full-stack developer and AI engineer. I build the screens people use,
              the APIs behind them and the AI agents that act on their requests.
            </p>
            <Link className="nav-project-button" href="/contact">
              Start a project{" "}
              <span className="nav-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </section>
        <figure className="workspace">
          <figcaption>
            <strong>Haseeb Maqsood</strong>
            <br />
            Full-Stack Developer &amp; AI Engineer
            <br />
            Working remotely worldwide
            <br />
            <br />
            13 projects in the portfolio
            <br />8 technologies
          </figcaption>
          <div className="workspace-pin">
            <img
              src="/assets/about-sample-2.webp"
              width="1672"
              height="941"
              fetchPriority="high"
              alt="Haseeb reviewing an n8n AI workflow on a wide monitor and TypeScript code on a vertical monitor"
            />
          </div>
        </figure>
        <section className="about-story" id="profile" aria-labelledby="story-title">
          <h2 id="story-title" data-reveal="">
            One person,
            <br />
            start to finish
          </h2>
          <div>
            <p>
              I work with you from the first sketch through launch. I build the interface, write the
              backend and connect AI agents to the tools your team uses.
            </p>
            <p>
              For The Wombat Post, I built two WordPress plugins. One moves older stories into an archive
              automatically. The other lets readers search those stories without leaving the main site.
            </p>
            <p>
              For SmartLedger, I built a chat assistant that turns a message into an expense or a task.
              You can log a payment and set a reminder in the same conversation.
            </p>
            <nav className="about-stack" aria-label="Explore projects by technology">
              <Link href="/works?tech=nextdotjs">
                Next.js <small>5</small>
              </Link>
              <Link href="/works?tech=react">
                React <small>3</small>
              </Link>
              <Link href="/works?tech=mongodb">
                MongoDB <small>3</small>
              </Link>
              <Link href="/works?tech=wordpress">
                WordPress <small>2</small>
              </Link>
              <Link href="/works?tech=python">
                Python <small>2</small>
              </Link>
              <Link href="/works?tech=nodedotjs">
                Node.js <small>1</small>
              </Link>
              <Link href="/works?tech=langgraph">
                LangGraph <small aria-label="Related projects">↗</small>
              </Link>
              <Link href="/works?tech=shopify">
                Shopify <small aria-label="Related projects">↗</small>
              </Link>
            </nav>
            <div className="about-links">
              <Link href="/#profile">Developer profile</Link>
              <a href="/assets/profile/Haseeb-Maqsood-CV.pdf?v=a7675e3c20" download>
                Download CV
              </a>
              <a href="/assets/profile/intro.mp4">Watch my intro</a>
            </div>
          </div>
        </section>
        <section className="standards" aria-labelledby="standards-title">
          <div className="about-heading">
            <h2 id="standards-title" data-reveal="">
              What I hold to
            </h2>
            <p>Four things I check before a project goes live.</p>
          </div>
          <ol>
            <li>
              <small>01 / 04</small>
              <h3 data-reveal="">Can people finish the task?</h3>
              <p>
                I try the main flow on a phone and with a keyboard, including what happens when a form
                has an error.
              </p>
            </li>
            <li>
              <small>02 / 04</small>
              <h3 data-reveal="">
                Does the backend handle <br />
                the edge cases?
              </h3>
              <p>
                I check how each API handles missing data, duplicate requests and users with different
                permissions.
              </p>
            </li>
            <li>
              <small>03 / 04</small>
              <h3 data-reveal="">
                Does the AI agent know <br />
                when to ask?
              </h3>
              <p>
                If a request is missing a date or amount, I check that the agent asks for it before
                saving anything.
              </p>
            </li>
            <li>
              <small>04 / 04</small>
              <h3 data-reveal="">What if a service goes down?</h3>
              <p>
                I test timeouts and failed tool calls so the app can explain what happened and offer a
                way to retry.
              </p>
            </li>
          </ol>
        </section>
        <section className="about-gallery" aria-labelledby="gallery-title">
          <div className="about-heading">
            <h2 id="gallery-title" data-reveal="">
              Behind the work
            </h2>
            <div>
              <p>From sketching the user flow to testing the code behind it.</p>
              <Link className="text-link" href="/works">
                See the work
              </Link>
            </div>
          </div>
          <div className="about-shots">
            <figure data-reveal="">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/contact-notes.webp"
                width="1122"
                height="1402"
                alt="Sketching ideas in a notebook"
              />
              <figcaption>Mapping out the first screens on paper</figcaption>
            </figure>
            <figure data-reveal="">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/about-backend.webp"
                width="1122"
                height="1402"
                alt="Haseeb reviewing Python API code and test results for an AI agent"
              />
              <figcaption>Checking all backend logic and running API tests</figcaption>
            </figure>
            <figure data-reveal="">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/process-discover.webp"
                width="1672"
                height="941"
                alt="Reviewing a project together at a desk"
              />
              <figcaption>Walking through the working app together</figcaption>
            </figure>
          </div>
        </section>
        <section className="about-contact" id="contact" aria-labelledby="closing-title">
          <div data-reveal="">
            <h2 id="closing-title">
              What would you
              <br />
              like to <em>build?</em>
            </h2>
            <div className="about-invite">
              <Link className="nav-project-button" href="/contact">
                Start a project{" "}
                <span className="nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
              <p>
                <span className="available-dot"></span>Open to project enquiries
                <br />
                <a
                  href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=haseebdev786%40gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  haseebdev786@gmail.com
                </a>
              </p>
            </div>
          </div>
          <img
            src="/assets/profile/haseeb-tan-jacket.webp"
            width="1122"
            height="1402"
            alt="Haseeb Maqsood in a tan jacket"
            loading="lazy"
            data-reveal=""
          />
        </section>
      </main>
    </SitePage>
  );
}
