import Link from "next/link";
export const metadata = {
  title:
    "Next.js In Production: Streaming, Server Actions And The Art Of Shipping Less JavaScript | Haseeb Maqsood",
  description:
    "The App Router changed how we ship. Here is how I use streaming, Server Actions and caching in real products without turning the codebase into a maze of revalidation rules.",
  openGraph: {
    type: "website",
    title:
      "Next.js In Production: Streaming, Server Actions And The Art Of Shipping Less JavaScript | Haseeb Maqsood",
    description:
      "The App Router changed how we ship. Here is how I use streaming, Server Actions and caching in real products without turning the codebase into a maze of revalidation rules.",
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
          Web Performance · <time dateTime="2026-09-28">Sep 28, 2026</time>
        </p>
        <h1>Next.js In Production: Streaming, Server Actions And The Art Of Shipping Less JavaScript</h1>
        <p className="article-intro">
          The App Router changed how we ship. Here is how I use streaming, Server Actions and caching in
          real products without turning the codebase into a maze of revalidation rules.
        </p>
        <p className="article-author">By Haseeb Maqsood</p>
        <img
          className="article-cover"
          src="/assets/writing/nextjs-performance.svg"
          alt="Illustration representing Next.js App Router streaming, Server Actions, and caching"
          width="1200"
          height="800"
          decoding="async"
        />
        <section>
          <h2>The rendering trade-off nobody mentions</h2>
          <p>
            Every rendering strategy is a trade between how fast the first byte arrives and how much
            JavaScript the browser has to execute before the page is useful. Client components ship code.
            Server components ship data. Mixing them without a rule is how you end up with a bundle that
            is heavy and a page that streams anyway.
          </p>
          <p>
            My default rule is simple: the page shell is a server component, anything interactive is an
            island, and data fetching happens close to where it is rendered. That single rule alone
            removed most of the waterfalls I used to debug.
          </p>
        </section>
        <section>
          <h2>Streaming with Suspense changes the feel</h2>
          <p>
            A blocking page makes the user wait for the slowest query. With Suspense, the shell paints
            immediately and the slow section arrives as a stream. The perceived performance gain is far
            bigger than the actual metric change, because the user sees structure and feedback within a
            few hundred milliseconds.
          </p>
          <p>
            The trick is to put the Suspense boundary around the genuinely slow part — a chart, a feed, a
            search result — and to design a skeleton that matches the final layout. Layout shift is what
            actually hurts, and it is a CSS problem far more often than it is a data problem.
          </p>
          <pre>
            <code>
              // server component — the shell ships instantly export default async function Dashboard()
              &#123; const summary = await getSummary(); // fast, awaited return ( &lt;div
              className="grid gap-6"&gt; &lt;Summary summary=&#123;summary&#125; /&gt; &lt;Suspense
              fallback=&#123;&lt;ChartSkeleton /&gt;&#125;&gt; &lt;RevenueChart /&gt; &#123;/* streamed
              in when ready */&#125; &lt;/Suspense&gt; &lt;/div&gt; ); &#125;
            </code>
          </pre>
        </section>
        <section>
          <h2>Server Actions, and the validation you cannot skip</h2>
          <p>
            Server Actions removed an entire category of API boilerplate. They also removed the
            validation layer that boilerplate used to force you to write. A Server Action is a public,
            authenticated endpoint that anyone can call, so I validate every input with a schema at the
            boundary and I re-check authorisation inside the action — never in the client that calls it.
          </p>
          <p>
            I also keep actions thin. They validate, authorise, run one service function, and call
            revalidatePath or revalidateTag. Anything heavier belongs in a queue, not in a request.
          </p>
          <ul>
            <li>Validate inputs with Zod inside the action itself.</li>
            <li>Re-check permissions server-side; never trust the client.</li>
            <li>Keep actions thin — push slow work to a background queue.</li>
            <li>Re-validate by tag, not by path, so caches stay predictable.</li>
          </ul>
        </section>
        <section>
          <h2>Caching is a contract, not a magic trick</h2>
          <p>
            The App Router gives you several caching layers, and mixing them without a mental model is
            how you end up serving stale data for six hours. I write the cache policy next to the fetch:
            what is static, what is revalidated by tag, what is per-user and therefore never cached.
          </p>
          <p>
            The second half is the important one. Anything that depends on the viewer — role,
            entitlements, drafts — has to be dynamic and has to be fetched after the request starts.
            Marking it static and 'fixing' it later is how you ship a data leak.
          </p>
        </section>
        <section>
          <h2>Measure what users feel</h2>
          <p>
            I track three numbers per route: LCP, the server response time for the slowest query, and the
            JavaScript actually shipped after compression. That last one catches most regressions. A
            route that gains 60 KB of client JavaScript because someone imported a component from the
            wrong place will show up immediately, while Lighthouse alone might still call it green.
          </p>
        </section>
      </article>
    </main>
  );
}
