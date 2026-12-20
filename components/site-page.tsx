import Link from "next/link";
import Header from "./header";
import PageMotion from "./page-motion";
function Footer({ home, privacy }: { home: boolean; privacy: boolean }) {
  return home ? (
    <footer className="footer">
      <div className="footer-top section-wrap">
        <Link className="brand" href="/" aria-label="Haseeb Maqsood, back to top">
          <span className="brand-mark" aria-hidden="true">
            hm.
          </span>
          <span>Haseeb Maqsood</span>
        </Link>
        <nav aria-label="Footer navigation">
          <Link href="/works">Work</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/#writing">Writing</Link>
          <Link href="/contact">Contact</Link>
          <a
            href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=haseebdev786%40gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            haseebdev786@gmail.com
          </a>
          <a href="#main">Back to top</a>
        </nav>
      </div>
      <div id="footer-name" className="footer-wordmark section-wrap" aria-hidden="true">
        {Array.from("Haseeb", (letter, i) => (
          <span key={i} style={{ "--index": i } as React.CSSProperties}>
            {letter}
          </span>
        ))}
      </div>
    </footer>
  ) : (
    <footer className="footer contact-footer">
      <div className="section-wrap">
        <div className="contact-links">
          <div>
            <small>Say hello</small>
            <a
              className="footer-email"
              href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=haseebdev786%40gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              haseebdev786@gmail.com{" "}
              <span className="nav-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <p>
              <span>
                <span className="available-dot"></span>Open to project enquiries
              </span>
              <span>Working remotely worldwide</span>
            </p>
          </div>
          <nav aria-label="Site">
            <small>Site</small>
            <Link href="/">Home</Link>
            <Link href="/works">Works</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <nav aria-label="Services">
            <small>Services</small>
            <Link href="/services#service-websites">Web design</Link>
            <Link href="/services#service-frontend">Frontend</Link>
            <Link href="/services#service-backend">Backend</Link>
            <Link href="/services#service-integration">AI &amp; APIs</Link>
            <Link href="/services#service-motion">E-commerce</Link>
          </nav>
          <nav aria-label="Follow">
            <small>Follow</small>
            <a
              href="https://www.linkedin.com/in/haseeb-maqsood-48b47244b/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a href="https://github.com/Haseeb467" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </nav>
        </div>
        <div id="footer-name" className="footer-wordmark" aria-hidden="true">
          {Array.from("Haseeb", (letter, i) => (
            <span key={i} style={{ "--index": i } as React.CSSProperties}>
              {letter}
            </span>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Haseeb Maqsood. Full-Stack Developer &amp; AI Engineer.</span>
          {privacy ? (
            <button type="button" data-privacy="">
              Privacy
            </button>
          ) : (
            <Link href="/#writing">Writing</Link>
          )}
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
export default function SitePage({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  const privacy = className.includes("contact-page");
  return (
    <PageMotion className={className}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <Header />
      {children}
      <Footer home={className === "home"} privacy={privacy} />
      {privacy && (
        <dialog id="enquiry-privacy" aria-labelledby="privacy-heading">
          <h2 id="privacy-heading">Your enquiry</h2>
          <p>
            Your enquiry goes to Haseeb’s Gmail inbox so he can reply. This tab keeps your first name and
            project summary for the thank-you page. Please leave out passwords and other sensitive
            information.
          </p>
          <form method="dialog">
            <button className="nav-project-button">Close</button>
          </form>
        </dialog>
      )}
    </PageMotion>
  );
}
