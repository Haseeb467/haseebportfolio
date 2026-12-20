import Link from "next/link";
export const metadata = {
  title: "Designing A MERN Backend That Scales Without Surprise | Haseeb Maqsood",
  description:
    "The MERN stack is not the problem — unstructured code is. How I layer services, model data, cache aggressively and keep failures visible across a growing codebase.",
  openGraph: {
    type: "website",
    title: "Designing A MERN Backend That Scales Without Surprise | Haseeb Maqsood",
    description:
      "The MERN stack is not the problem — unstructured code is. How I layer services, model data, cache aggressively and keep failures visible across a growing codebase.",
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
          Backend Engineering · <time dateTime="2026-09-05">Sep 05, 2026</time>
        </p>
        <h1>Designing A MERN Backend That Scales Without Surprise</h1>
        <p className="article-intro">
          The MERN stack is not the problem — unstructured code is. How I layer services, model data,
          cache aggressively and keep failures visible across a growing codebase.
        </p>
        <p className="article-author">By Haseeb Maqsood</p>
        <img
          className="article-cover"
          src="/assets/writing/mern-backend.svg"
          alt="Architecture illustration of a layered MERN backend with routes, services, and data access"
          width="1200"
          height="800"
          decoding="async"
        />
        <section>
          <h2>The stack is not the problem</h2>
          <p>
            MERN gets blamed for its own accidents. In practice almost every disaster I have debugged
            came from missing boundaries: route handlers doing business logic, queries inside components,
            and a single collection holding four different shapes of document because nobody agreed on a
            schema.
          </p>
          <p>
            The fix is not to change frameworks. It is to give every layer one job and make it obvious in
            the folder structure when a layer is doing someone else's job.
          </p>
        </section>
        <section>
          <h2>Layering: routes, services, data access</h2>
          <p>
            Routes parse and validate input, call a service, and shape the response. Services own the
            business rules and are the only place that knows what a workflow means. Data access owns the
            query, the index, and the shape of the document. Nothing skips a layer, and nothing in a
            service writes raw query code.
          </p>
          <p>
            The payoff shows up the first time you need to reuse a rule from a background job, a CLI
            script and an HTTP endpoint. If the rule lives in the service, all three callers get it for
            free and stay consistent.
          </p>
          <pre>
            <code>
              // route: thin router.post("/orders", requireAuth, async (req, res) =&gt; &#123; const
              input = createOrderSchema.parse(req.body); const order = await
              orderService.create(req.user, input); res.status(201).json(order); &#125;); // service: the
              rule lives here, reused by jobs + CLI export const orderService = &#123; async create(user,
              input) &#123; const stock = await inventoryRepo.reserve(input.sku, input.qty); if
              (!stock.ok) throw new ConflictError("OUT_OF_STOCK"); return orderRepo.create(&#123; userId:
              user.id, items: input.items, total: stock.total, status: "PENDING", &#125;); &#125;,
              &#125;;
            </code>
          </pre>
        </section>
        <section>
          <h2>Model the data before you model the endpoint</h2>
          <p>
            MongoDB gives you freedom, which is exactly why you need constraints written down. I design
            the document shape first, list the queries the product will actually run, and only then
            decide on indexes and whether a document should be embedded or referenced.
          </p>
          <p>
            The rule of thumb I use: embed data that is read together and bounded in size, reference data
            that is shared or grows without limit. An order embeds its line items because they are always
            read together and capped by a maximum basket size. A product is referenced because it is
            shared across every order and changes independently.
          </p>
          <ul>
            <li>Design the document before the endpoint — always.</li>
            <li>Index the queries the product really runs, not the ones you guess.</li>
            <li>Embed what is read together and bounded; reference what is shared.</li>
            <li>Version the document shape so old records still deserialize.</li>
          </ul>
        </section>
        <section>
          <h2>Cache, and know how it goes stale</h2>
          <p>
            Redis in front of the database buys you latency headroom, but an invalidation bug will cost
            you more trust than the cache ever bought in performance. My rule is that every cached value
            has a documented TTL and a documented invalidation trigger, and the trigger lives next to the
            write that causes it.
          </p>
          <p>
            If you cannot explain in one sentence when a cached value stops being true, do not cache it.
            A slightly slow correct answer beats a fast wrong one every single time.
          </p>
        </section>
        <section>
          <h2>Background jobs and the things that must not block a request</h2>
          <p>
            Anything a user should not wait for — email, PDF generation, third-party sync, image
            processing — belongs in a queue with retries, a dead-letter list and a visible failure count.
            The API returns immediately, the worker does the work, and when something breaks at 2am there
            is a record of it instead of a silent gap.
          </p>
          <p>
            Observability is the last piece: structured logs with a request id, error tracking with the
            same id attached, and a health endpoint that actually checks the things your app depends on.
            If you cannot answer "what was happening at 14:02 for this user" in one query, the backend is
            not finished.
          </p>
        </section>
      </article>
    </main>
  );
}
