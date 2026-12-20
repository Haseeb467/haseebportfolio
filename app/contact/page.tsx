import SitePage from "@/components/site-page";
import EnquiryForm from "@/components/enquiry-form";
import JsonLd from "@/components/json-ld";
import { Words } from "@/components/words";
import { contactGraph } from "@/lib/seo";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata({
  title: "Contact | Haseeb Maqsood",
  description: "Contact Haseeb Maqsood about full-stack development, backend APIs or AI engineering.",
  path: "/contact",
});
export default function Page() {
  return (
    <SitePage className="contact-page">
      <JsonLd data={contactGraph()} />
      <main id="main" className="inner-page">
        <section className="section-wrap enquiry" aria-labelledby="enquiry-heading">
          <div className="contact-copy">
            <div>
              <h1 id="enquiry-heading">
                <span data-split="" aria-label="Tell me about">
                  <Words>{"Tell me about"}</Words>
                </span>{" "}
                <span data-split="" aria-label="the project">
                  <Words>{"the project"}</Words>
                </span>
              </h1>
              <p>
                Four short steps, about two minutes. I’ll read your enquiry and reply by email with any
                questions.
              </p>
            </div>
            <dl className="contact-facts">
              <div className="email-fact">
                <dt>Email</dt>
                <dd>
                  <a
                    href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=haseebdev786%40gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    haseebdev786@gmail.com
                  </a>
                </dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>Working remotely across time zones</dd>
              </div>
              <div>
                <dt>Reply</dt>
                <dd>By email, directly from me</dd>
              </div>
              <div>
                <dt>Now</dt>
                <dd>
                  <span className="available-dot"></span>Open to project enquiries
                </dd>
              </div>
            </dl>
          </div>
          <EnquiryForm />
          <noscript>
            <p>
              Please email your project details to{" "}
              <a
                href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=haseebdev786%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                haseebdev786@gmail.com
              </a>
              .
            </p>
          </noscript>
        </section>
        <section className="section-wrap next-steps" aria-labelledby="after-enquiry">
          <img
            src="/assets/contact-notes.webp"
            width="1122"
            height="1402"
            loading="lazy"
            decoding="async"
            alt="Haseeb taking notes at his desk"
            data-reveal=""
          />
          <div>
            <h2 id="after-enquiry" data-split="" aria-label="What happens next">
              <Words>{"What happens next"}</Words>
            </h2>
            <ol className="contact-timeline">
              <li>
                <small>After your enquiry</small>
                <h3>A reply from me</h3>
                <p>
                  I’ll read your brief and email you with any questions about your goals, budget or
                  timing.
                </p>
              </li>
              <li>
                <small>When you’re ready</small>
                <h3>A short call</h3>
                <p>
                  We’ll walk through your current site, what needs to change and the features that matter
                  most.
                </p>
              </li>
              <li>
                <small>After the call</small>
                <h3>A written quote</h3>
                <p>You’ll get a clear scope, timeline and price to review before we start.</p>
              </li>
            </ol>
          </div>
        </section>
      </main>
    </SitePage>
  );
}
