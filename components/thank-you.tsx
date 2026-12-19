"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
type Summary = { firstName: string; services: string; project: string; timeline: string };
export default function ThankYou() {
  const [summary, setSummary] = useState<Summary>();
  useEffect(() => {
    try {
      const data = JSON.parse(sessionStorage.getItem("portfolio:enquiry") || "null");
      sessionStorage.removeItem("portfolio:enquiry");
      if (data?.expires > Date.now()) {
        history.replaceState({ ...history.state, enquirySummary: data.summary }, "");
        setSummary(data.summary);
      } else if (history.state?.enquirySummary) setSummary(history.state.enquirySummary);
    } catch {}
  }, []);
  return (
    <div className="thanks-copy">
      <h1 id="thanks-title">
        Thank you
        <span data-first-name="">
          {summary && (
            <>
              ,<br />
              {summary.firstName}
            </>
          )}
        </span>
        <span className="thanks-dot">.</span>
      </h1>
      <p>
        {summary
          ? "Your enquiry has been submitted. I’ll reply by email."
          : "Here’s what happens after you send an enquiry."}
      </p>
      <dl className="thanks-summary" hidden={!summary}>
        <div>
          <dt>Services</dt>
          <dd data-summary="services">{summary?.services}</dd>
        </div>
        <div>
          <dt>Project</dt>
          <dd data-summary="project">{summary?.project}</dd>
        </div>
        <div>
          <dt>Launch</dt>
          <dd data-summary="timeline">{summary?.timeline}</dd>
        </div>
      </dl>
      <ol className="thanks-next" aria-label="What happens next">
        <li>
          <small>After your enquiry</small>
          <strong>A reply from me</strong>
        </li>
        <li>
          <small>When you’re ready</small>
          <strong>A short call</strong>
        </li>
        <li>
          <small>After the call</small>
          <strong>A written quote</strong>
        </li>
      </ol>
      <nav className="thanks-actions" aria-label="Explore the portfolio">
        <Link className="nav-project-button" href="/works">
          See recent work{" "}
          <span className="nav-arrow" aria-hidden="true">
            →
          </span>
        </Link>
        <Link className="text-link" href="/about">
          About me
        </Link>
        <Link className="text-link" href="/">
          Back to home
        </Link>
      </nav>
    </div>
  );
}
