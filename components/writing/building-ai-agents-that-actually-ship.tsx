import Link from "next/link";
export const metadata = {
  title: "Building AI Agents That Actually Ship | Haseeb Maqsood",
  description:
    "Agent demos are easy. Production agents are an architecture problem. A practical breakdown of the loop, the tooling, and the guardrails that keep an LLM from becoming an expensive liability.",
  openGraph: {
    type: "website",
    title: "Building AI Agents That Actually Ship | Haseeb Maqsood",
    description:
      "Agent demos are easy. Production agents are an architecture problem. A practical breakdown of the loop, the tooling, and the guardrails that keep an LLM from becoming an expensive liability.",
  },
};
export default function Article() {
  return (
    <main className="article-page section-wrap">
      <Link className="text-link article-back" href="/#writing">
        Back to writing
      </Link>
      <article>
        <p className="eyebrow">
          AI Engineering · <time dateTime="2026-10-12">Oct 12, 2026</time>
        </p>
        <h1>Building AI Agents That Actually Ship</h1>
        <p className="article-intro">
          Agent demos are easy. Production agents are an architecture problem. A practical breakdown of
          the loop, the tooling, and the guardrails that keep an LLM from becoming an expensive
          liability.
        </p>
        <p className="article-author">By Haseeb Maqsood</p>
        <img
          className="article-cover"
          src="/assets/writing/ai-agents.svg"
          alt="Diagram illustrating the production AI agent loop: plan, act, observe, and reflect"
          width="1200"
          height="800"
          decoding="async"
        />
        <section>
          <h2>Most agent demos die in production</h2>
          <p>
            A demo works because somebody is watching the prompt. In production nobody is watching, so
            every assumption you made about the model has to be defended in code. The moment your agent
            can write to a database or call a payment API, "the model usually does the right thing" stops
            being an architecture and becomes a liability.
          </p>
          <p>
            The shift I made early was to stop treating the agent as a brain and start treating it as a
            state machine with a very capable, very expensive, occasionally hallucinating step inside it.
            Everything around that step — the tools, the state, the retries, the approvals — is what
            actually makes it shippable.
          </p>
        </section>
        <section>
          <h2>The loop: plan, act, observe, reflect</h2>
          <p>
            Every agent I have kept in production reduces to the same four phases. The planner turns a
            goal into a bounded list of steps. The actor executes exactly one step using one tool. The
            observer inspects the real result — not what the model hoped the result would be. The
            reflector decides whether to continue, revise the plan, or hand back to a human.
          </p>
          <p>
            The important detail is that the actor only ever executes one tool call at a time and the
            observer reads the actual system output. It is unglamorous, and it is the reason the thing
            does not loop until it burns your budget.
          </p>
          <pre>
            <code>
              // one step, one tool, real output — never the model's guess async function runStep(plan,
              context) &#123; const step = plan.steps[context.cursor]; const tool =
              registry.get(step.tool); // throws if not allow-listed const result = await
              tool.execute(step.input, &#123; timeout: 8000, retries: 2, userId: context.userId, // every
              tool is tenant-scoped &#125;); return &#123; ok: result.ok, observation: result.data, //
              ground truth, not a hallucination cost: result.usage?.totalTokens ?? 0, &#125;; &#125;
            </code>
          </pre>
        </section>
        <section>
          <h2>Your tools are the product, not the model</h2>
          <p>
            Clients do not care whether you used GPT or a local Llama. They care that the workflow
            completed. So the leverage is in the tool layer: tight schemas, narrow inputs, explicit error
            messages that the model can act on, and idempotency keys so a retried call does not
            double-charge someone.
          </p>
          <p>
            I also keep a hard rule that destructive tools require a human approval token. The agent can
            request the action, render a diff of what will happen, and wait. It makes the demo slightly
            less magical and the product enormously safer to sell.
          </p>
          <ul>
            <li>Give every tool a strict Zod schema — no free-form arguments.</li>
            <li>Return actionable errors the model can recover from.</li>
            <li>Make writes idempotent; retries are not optional.</li>
            <li>Scope every tool by user and tenant before it touches data.</li>
          </ul>
        </section>
        <section>
          <h2>Guardrails, evals and the boring observability</h2>
          <p>
            Guardrails are not a separate layer bolted on at the end. I put them inside the tool
            executor, so no matter which path the agent takes, the same checks run: input length caps,
            output schemas, rate limits per tenant, and a hard spend ceiling per job.
          </p>
          <p>
            Evals are the part teams skip and then regret. I keep a small set of twenty real user
            transcripts and replay them against the agent on every prompt or model change. It is not
            science, but it catches regressions in minutes instead of weeks, and it is far cheaper than a
            support inbox full of edge cases.
          </p>
        </section>
        <section>
          <h2>What I would build differently</h2>
          <p>
            I would ship a lot less autonomy than I did the first time. The best-performing agents I have
            run are the ones that are allowed to do exactly one category of thing without asking, and
            everything else needs a checkpoint. Autonomy is a pricing decision, not a technical
            achievement, and the cheapest agent is the one that never needed a rollback.
          </p>
        </section>
      </article>
    </main>
  );
}
