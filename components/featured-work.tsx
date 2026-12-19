import Link from "next/link";
import SmoothScroll from "@/components/ui/smooth-scroll";
export default function FeaturedWork() {
  return (
    <div className="work-stack">
      <SmoothScroll
        slides={[
          {
            id: "work-clean-slate",
            content: (
              <article className="project imported-project">
                <div className="project-copy">
                  <div className="project-meta">
                    <span
                      className="project-position"
                      style={{ "--step": "20%" } as React.CSSProperties}
                    >
                      01 / 5
                    </span>
                    <p className="eyebrow">Cleaning services</p>
                    <span>Demo</span>
                  </div>
                  <div className="project-description">
                    <h3>Clean Slate Co.</h3>
                    <p>
                      A premium cleaning services website for homes and offices, covering deep, move-in,
                      move-out, carpet, and post-construction cleaning. Built with a calm, modern
                      interface featuring service cards, a before-and-after gallery, client reviews, and
                      a quote request flow.
                    </p>
                    <ul className="tags" aria-label="Project technologies">
                      <li>React</li>
                      <li>Vite</li>
                      <li>Tailwind CSS</li>
                      <li>Responsive UI</li>
                    </ul>
                  </div>
                  <Link className="case-trigger" href="/works/clean-slate">
                    View case study
                  </Link>
                </div>
                <div className="project-media project-photo">
                  <img
                    src="/assets/work/clean-slate.webp"
                    width="1260"
                    height="1260"
                    alt="Clean Slate Co. project preview"
                    loading="lazy"
                    decoding="async"
                  />
                  <Link
                    className="case-open"
                    href="/works/clean-slate"
                    aria-label="View case: Clean Slate Co."
                  >
                    <span aria-hidden="true">View case</span>
                  </Link>
                </div>
              </article>
            ),
          },
          {
            id: "work-auto-skin-wraps",
            content: (
              <article className="project imported-project project-dark">
                <div className="project-copy">
                  <div className="project-meta">
                    <span
                      className="project-position"
                      style={{ "--step": "40%" } as React.CSSProperties}
                    >
                      02 / 5
                    </span>
                    <p className="eyebrow">Automotive styling</p>
                  </div>
                  <div className="project-description">
                    <h3>Auto Skin Wraps</h3>
                    <p>
                      A custom-coded automotive styling website for wraps, PPF, window tint, headliners,
                      ceramic coatings, and premium vehicle finish services. Designed with a bold dark
                      interface, green accents, service cards, gallery sections, testimonials, and a
                      conversion-focused quote flow.
                    </p>
                    <ul className="tags" aria-label="Project technologies">
                      <li>Custom Code</li>
                      <li>Next.js</li>
                      <li>Tailwind CSS</li>
                      <li>Responsive UI</li>
                    </ul>
                  </div>
                  <Link className="case-trigger" href="/works/auto-skin-wraps">
                    View case study
                  </Link>
                </div>
                <div className="project-media project-photo">
                  <img
                    src="/assets/work/auto-skin-wraps.webp"
                    width="1260"
                    height="1613"
                    alt="Auto Skin Wraps project preview"
                    loading="lazy"
                    decoding="async"
                  />
                  <Link
                    className="case-open"
                    href="/works/auto-skin-wraps"
                    aria-label="View case: Auto Skin Wraps"
                  >
                    <span aria-hidden="true">View case</span>
                  </Link>
                </div>
              </article>
            ),
          },
          {
            id: "work-doctor-website",
            content: (
              <article className="project imported-project">
                <div className="project-copy">
                  <div className="project-meta">
                    <span
                      className="project-position"
                      style={{ "--step": "60%" } as React.CSSProperties}
                    >
                      03 / 5
                    </span>
                    <p className="eyebrow">Healthcare website</p>
                    <span>Demo</span>
                  </div>
                  <div className="project-description">
                    <h3>Doctor Website</h3>
                    <p>
                      A healthcare website for family medicine, preventive care, occupational health,
                      lifestyle management, and patient wellness services. Designed with a clean
                      professional interface, trust-focused branding, service cards, patient
                      testimonials, and appointment booking experience.
                    </p>
                    <ul className="tags" aria-label="Project technologies">
                      <li>Next.js</li>
                      <li>Tailwind CSS</li>
                      <li>Responsive UI</li>
                    </ul>
                  </div>
                  <Link className="case-trigger" href="/works/doctor-website">
                    View case study
                  </Link>
                </div>
                <div className="project-media project-photo">
                  <img
                    src="/assets/work/doctor-website.webp"
                    width="1260"
                    height="1613"
                    alt="Doctor Website project preview"
                    loading="lazy"
                    decoding="async"
                  />
                  <Link
                    className="case-open"
                    href="/works/doctor-website"
                    aria-label="View case: Doctor Website"
                  >
                    <span aria-hidden="true">View case</span>
                  </Link>
                </div>
              </article>
            ),
          },
          {
            id: "work-wispwish",
            content: (
              <article className="project imported-project">
                <div className="project-copy">
                  <div className="project-meta">
                    <span
                      className="project-position"
                      style={{ "--step": "80%" } as React.CSSProperties}
                    >
                      04 / 5
                    </span>
                    <p className="eyebrow">AI gifting platform</p>
                  </div>
                  <div className="project-description">
                    <h3>WispWish AI</h3>
                    <p>
                      An AI-powered gifting platform where users can generate personalized gifts such as
                      poems, images, voices, and songs. Built with full-stack technologies to provide a
                      seamless and creative gift experience.
                    </p>
                    <ul className="tags" aria-label="Project technologies">
                      <li>Node.js</li>
                      <li>OpenAI</li>
                      <li>React</li>
                      <li>MongoDB</li>
                    </ul>
                  </div>
                  <Link className="case-trigger" href="/works/wispwish">
                    View case study
                  </Link>
                </div>
                <div className="project-media project-photo">
                  <img
                    src="/assets/work/wispwish.webp"
                    width="1260"
                    height="1166"
                    alt="WispWish AI project preview"
                    loading="lazy"
                    decoding="async"
                  />
                  <Link className="case-open" href="/works/wispwish" aria-label="View case: WispWish AI">
                    <span aria-hidden="true">View case</span>
                  </Link>
                </div>
              </article>
            ),
          },
          {
            id: "work-service-business",
            content: (
              <article className="project imported-project">
                <div className="project-copy">
                  <div className="project-meta">
                    <span
                      className="project-position"
                      style={{ "--step": "100%" } as React.CSSProperties}
                    >
                      05 / 5
                    </span>
                    <p className="eyebrow">WordPress website</p>
                  </div>
                  <div className="project-description">
                    <h3>Service Business</h3>
                    <p>
                      A professional service-oriented website built with WordPress and Elementor. It
                      features a modern design, responsive layout, and customizable sections to showcase
                      services and portfolio effectively.
                    </p>
                    <ul className="tags" aria-label="Project technologies">
                      <li>WordPress</li>
                      <li>Elementor</li>
                      <li>SEO Friendly</li>
                    </ul>
                  </div>
                  <Link className="case-trigger" href="/works/service-business">
                    View case study
                  </Link>
                </div>
                <div className="project-media project-photo">
                  <img
                    src="/assets/work/service-business.webp"
                    width="1260"
                    height="1613"
                    alt="Service Business project preview"
                    loading="lazy"
                    decoding="async"
                  />
                  <Link
                    className="case-open"
                    href="/works/service-business"
                    aria-label="View case: Service Business"
                  >
                    <span aria-hidden="true">View case</span>
                  </Link>
                </div>
              </article>
            ),
          },
        ]}
      />
    </div>
  );
}
