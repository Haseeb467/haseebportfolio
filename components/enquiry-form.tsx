"use client";
import { useEffect, useLayoutEffect, useState, useRef, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { bindPicker } from "@/lib/project-picker";
const codes =
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW";
const errors: Record<number, string> = {
  400: "Check your name and email address in Details, then try again.",
  404: "The contact service is unavailable on this site.",
  405: "This preview cannot send enquiries.",
  429: "Too many attempts. Please wait ten minutes before trying again.",
  501: "This preview cannot send enquiries.",
  502: "The mail service could not confirm delivery.",
  503: "Email delivery is temporarily unavailable.",
};
export default function EnquiryForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState(0);
  const [edit, setEdit] = useState("");
  const previous = useRef(0);
  const [status, setStatus] = useState("");
  const [fallback, setFallback] = useState(false);
  const [retry, setRetry] = useState(false);
  const [sending, setSending] = useState(false);
  const [complete, setComplete] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [countries, setCountries] = useState<string[]>([]);
  const request = useRef<AbortController | null>(null);
  useEffect(() => {
    const form = formRef.current!;
    const selected = new URLSearchParams(location.search).get("service");
    for (const input of form.querySelectorAll<HTMLInputElement>("[name=services]"))
      if (input.id === selected) input.checked = true;
    const names = new Intl.DisplayNames("en", { type: "region" });
    setCountries(
      codes
        .split(" ")
        .map((code) => names.of(code) || code)
        .sort((a, b) => a.localeCompare(b)),
    );
    return () => request.current?.abort();
  }, []);
  useLayoutEffect(() => {
    if (step === 1) return bindPicker(formRef.current);
  }, [step]);
  useLayoutEffect(() => {
    if (previous.current === step) return;
    const form = formRef.current!;
    const stage = form.querySelectorAll("fieldset.brief-stage")[step];
    const target =
      stage.querySelector<HTMLElement>(
        edit === "project" ? "#project-picker" : edit ? '[name="' + edit + '"]:checked' : "legend",
      ) || stage.querySelector<HTMLElement>('[name="' + edit + '"]')!;
    target.focus({ preventScroll: true });
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const y = form.getBoundingClientRect().top;
    const bottom = target.getBoundingClientRect().bottom;
    if (y < inset - 2 || bottom > innerHeight - 20) {
      window.scrollTo({
        top: scrollY + Math.max(y - inset, bottom - innerHeight + 40),
        behavior: reduced ? "instant" : "smooth",
      });
    }
    const direction = step < previous.current ? -1 : 1;
    previous.current = step;
    if (!reduced)
      stage.animate(
        [
          { opacity: 0.25, transform: "translateX(" + direction * 18 + "px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 340, easing: "cubic-bezier(.22,.75,.22,1)" },
      );
  }, [step, edit]);
  const rows: [string, string, string, number][] = [
    ["Services", "services", answers.services, 0],
    ["Project", "project", answers.project, 1],
    ["Budget", "budget", answers.budget, 1],
    ["Launch", "timeline", answers.timeline, 1],
    [
      "From",
      "name",
      [answers.name, [answers.email, answers.country, answers.website].filter(Boolean).join(" · ")].join(
        "\n",
      ),
      2,
    ],
    ["Message", "message", answers.message || "No message added", 2],
  ];
  const body = rows.map(([label, , value]) => label + ": " + (value || "")).join("\n\n");
  const gmail =
    "https://mail.google.com/mail/?" +
    new URLSearchParams({
      view: "cm",
      fs: "1",
      to: "haseebdev786@gmail.com",
      su: "Portfolio enquiry",
      body,
    });
  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setStatus("Brief copied.");
    } catch {
      setFallback(true);
      setStatus("Copy the highlighted brief and paste it into your email.");
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLTextAreaElement>("[data-copy-fallback]")?.focus(),
      );
    }
  }
  function go(index: number, key = "") {
    if (index === 3) {
      const data = new FormData(formRef.current!);
      data.set("services", data.getAll("services").join(", "));
      setAnswers(Object.fromEntries([...data].map(([k, v]) => [k, String(v).trim()])));
    }
    setStatus("");
    setFallback(false);
    setRetry(false);
    setStep(index);
    setEdit(key);
  }
  function clearError(e: FormEvent<HTMLFormElement>) {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      e.target.setCustomValidity("");
    setStatus("");
  }
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (request.current) return;
    const form = e.currentTarget;
    if (step !== 3) {
      if (step === 0 && !form.querySelector("[name=services]:checked")) {
        setStatus("Choose at least one service to continue.");
        form.querySelector<HTMLInputElement>("[name=services]")?.focus();
        return;
      }
      for (const input of form.querySelectorAll<HTMLInputElement>(".brief-stage:not([hidden]) input")) {
        if (input.required && !input.value.trim()) input.setCustomValidity("Please fill in this field.");
        if (!input.reportValidity()) return;
      }
      return go(edit ? 3 : step + 1);
    }
    const controller = new AbortController();
    request.current = controller;
    setRetry(false);
    setSending(true);
    setStatus("");
    const timer = setTimeout(() => controller.abort(), 45000);
    let error = "Could not reach the contact service. Check your connection and try again.";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(answers),
        signal: controller.signal,
      });
      error = errors[response.status] || "The contact service could not confirm delivery.";
      if (!response.ok || !(await response.json()).success) throw new Error();
    } catch {
      if (controller.signal.aborted) error = "The request timed out. Delivery is unconfirmed.";
      setStatus(error + " Your answers are still here. You can also use “Send by email” above.");
      setSending(false);
      setRetry(true);
      request.current = null;
      return;
    } finally {
      clearTimeout(timer);
    }
    setComplete(true);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await Promise.allSettled(
      form
        .querySelector(".brief-track span")!
        .getAnimations()
        .map((a) => a.finished),
    );
    await new Promise((resolve) => setTimeout(resolve, 160));
    if (controller.signal.aborted) return;
    const { services, project, timeline, name } = answers;
    const summary = { services, project, timeline, firstName: name.split(/\s+/)[0] };
    try {
      sessionStorage.setItem(
        "portfolio:enquiry",
        JSON.stringify({ summary, expires: Date.now() + 60000 }),
      );
    } catch {}
    router.replace("/thank-you");
  }
  return (
    <form
      className={step === 3 ? "brief reviewing" : "brief"}
      id="brief"
      aria-label="Project enquiry"
      method="post"
      action="/api/contact"
      noValidate
      ref={formRef}
      onSubmit={handleSubmit}
      onInput={clearError}
      inert={sending}
      aria-busy={sending}
      style={{ "--complete": (complete ? 100 : (step + 0.5) * 25) + "%" } as React.CSSProperties}
    >
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden />
      <ol className="steps" aria-label="Enquiry steps">
        {["Services", "Scope", "Details", "Review"].map((title, i) => (
          <li key={title}>
            <button
              type="button"
              disabled={i >= step}
              aria-current={i === step ? "step" : undefined}
              onClick={() => go(i)}
            >
              <span>0{i + 1}</span> {title}
            </button>
          </li>
        ))}
      </ol>
      <div className="brief-track" aria-hidden="true">
        <span></span>
      </div>
      <fieldset className="brief-stage" hidden={step !== 0}>
        <legend tabIndex={-1}>What do you need?</legend>
        <p>Choose as many as apply.</p>
        <div className="choices">
          <label className="service-choice">
            <input type="checkbox" name="services" id="service-websites" value="Web design" />
            <span>
              <strong>Web design</strong>A business website with clear service pages and a simple way to
              get in touch.
            </span>
          </label>
          <label className="service-choice">
            <input type="checkbox" name="services" id="service-frontend" value="Frontend development" />
            <span>
              <strong>Frontend development</strong>Responsive React and Next.js interfaces for mobile and
              desktop.
            </span>
          </label>
          <label className="service-choice">
            <input type="checkbox" name="services" id="service-backend" value="Backend development" />
            <span>
              <strong>Backend development</strong>APIs, databases, user accounts and custom WordPress
              plugins.
            </span>
          </label>
          <label className="service-choice">
            <input type="checkbox" name="services" id="service-integration" value="AI &amp; APIs" />
            <span>
              <strong>AI &amp; APIs</strong>Voice agents and chatbots that connect to the tools you
              already use.
            </span>
          </label>
          <label className="service-choice">
            <input type="checkbox" name="services" id="service-motion" value="E-commerce" />
            <span>
              <strong>E-commerce</strong>An online store with product pages, a shopping cart and secure
              checkout.
            </span>
          </label>
        </div>
      </fieldset>
      <fieldset className="brief-stage" hidden={step !== 1}>
        <legend tabIndex={-1}>Scope and timing</legend>
        <p>A rough idea is fine. We’ll agree on the scope before I send a quote.</p>
        <div className="brief-field project-kind">
          <label id="project-label" htmlFor="project-picker">
            Project
          </label>
          <div className="project-select">
            <select name="project" hidden>
              <option data-hint="I’ll suggest a scope">Not sure yet</option>
              <option data-hint="A single page for one offer">Landing page</option>
              <option data-hint="A multi-page site for your business">Business website</option>
              <option data-hint="An interactive product or dashboard">Web application</option>
              <option data-hint="A product catalogue and checkout">Online store</option>
              <option data-hint="An assistant, agent or automated workflow">AI integration</option>
              <option data-hint="Improvements to an existing website">Update an existing site</option>
            </select>
            <button
              type="button"
              id="project-picker"
              role="combobox"
              aria-expanded="false"
              aria-controls="project-options"
              aria-labelledby="project-label"
              aria-describedby="scope-hint"
            >
              <strong></strong>
              <small id="scope-hint"></small>
            </button>
            <div
              id="project-options"
              role="listbox"
              aria-labelledby="project-label"
              data-lenis-prevent=""
              hidden
            ></div>
          </div>
        </div>
        <fieldset className="pill-group">
          <legend>Budget</legend>
          <div>
            <label>
              <input type="radio" name="budget" value="$350 – $800" required />
              $350 – $800
            </label>
            <label>
              <input type="radio" name="budget" value="$800 – $1,500" required />
              $800 – $1,500
            </label>
            <label>
              <input type="radio" name="budget" value="$1,500 – $3,000" required />
              $1,500 – $3,000
            </label>
            <label>
              <input type="radio" name="budget" value="Above $3,000" required />
              Above $3,000
            </label>
          </div>
        </fieldset>
        <fieldset className="pill-group">
          <legend>Launch</legend>
          <div>
            <label>
              <input type="radio" name="timeline" value="As soon as possible" required />
              As soon as possible
            </label>
            <label>
              <input type="radio" name="timeline" value="In 1 to 3 months" required />
              In 1 to 3 months
            </label>
            <label>
              <input type="radio" name="timeline" value="In 3 to 6 months" required />
              In 3 to 6 months
            </label>
            <label>
              <input type="radio" name="timeline" value="Just planning ahead" required />
              Just planning ahead
            </label>
          </div>
        </fieldset>
      </fieldset>
      <fieldset className="brief-stage" hidden={step !== 2}>
        <legend tabIndex={-1}>About you</legend>
        <p>So I know who to reply to. Fields marked optional can be left blank.</p>
        <div className="detail-fields">
          <label className="brief-field">
            Name
            <input name="name" autoComplete="name" maxLength={80} required />
          </label>
          <label className="brief-field">
            Email
            <input type="email" name="email" autoComplete="email" maxLength={150} required />
          </label>
          <label className="brief-field">
            <span>
              Location <small>optional</small>
            </span>
            <span className="select-shell">
              <select name="country" autoComplete="country-name">
                <option value="">Select your country</option>
                {countries.map((country) => (
                  <option key={country}>{country}</option>
                ))}
              </select>
            </span>
          </label>
          <label className="brief-field">
            <span>
              Current website <small>optional</small>
            </span>
            <input
              name="website"
              autoComplete="url"
              inputMode="url"
              maxLength={180}
              placeholder="yourcompany.com"
            />
          </label>
          <label className="brief-field">
            <span>
              What’s prompting the project? <small>optional</small>
            </span>
            <textarea
              name="message"
              rows={5}
              maxLength={1000}
              placeholder="What’s not working today, and what would a good result look like?"
            ></textarea>
          </label>
        </div>
      </fieldset>
      <fieldset className="brief-stage" hidden={step !== 3}>
        <legend tabIndex={-1}>Check and send</legend>
        <p>Here’s what I’ll receive. Change anything before you send it.</p>
        <dl className="review-list">
          {rows.map(([label, key, value, stage]) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>
                <span data-value={key}>{value}</span>
                <button
                  type="button"
                  data-edit={key}
                  aria-label={"Edit " + label.toLowerCase()}
                  onClick={() => go(stage, key)}
                >
                  Edit
                </button>
              </dd>
            </div>
          ))}
        </dl>
        <p className="send-note">
          I’ll use your details to reply to this enquiry.
          <a
            data-email-fallback=""
            href={gmail}
            target="_blank"
            rel="noopener noreferrer"
            title="Open this brief in Gmail"
          >
            Send by email
          </a>{" "}
          ·{" "}
          <button type="button" data-copy="" onClick={copy}>
            Copy brief
          </button>{" "}
          ·{" "}
          <button type="button" data-privacy="">
            Privacy
          </button>
        </p>
        <textarea
          aria-label="Copy your enquiry"
          data-copy-fallback=""
          readOnly
          hidden={!fallback}
          value={body}
          onFocus={(e) => e.currentTarget.select()}
        ></textarea>
      </fieldset>
      <p role="status">{status}</p>
      <div className="brief-controls">
        <button type="button" data-back="" hidden={step === 0} onClick={() => go(step - 1)}>
          <span className="nav-arrow" aria-hidden="true">
            ←
          </span>{" "}
          Back
        </button>
        <span className="step-count" aria-live="polite">
          Step {step + 1} of 4
        </span>
        <button className="nav-project-button" type="submit">
          <span data-next="">
            {complete
              ? "Submitted"
              : sending
                ? "Sending…"
                : retry
                  ? "Try again"
                  : step === 3
                    ? "Send enquiry"
                    : edit
                      ? "Save changes"
                      : "Continue"}
          </span>
          <span className="nav-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </form>
  );
}
