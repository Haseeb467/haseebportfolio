"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const posts = [
    {
        id: 1,
        slug: "building-ai-agents-that-actually-ship",
        title: "Building AI Agents That Actually Ship",
        excerpt:
            "Agent demos are easy. Production agents are an architecture problem. A practical breakdown of the loop, the tooling, and the guardrails that keep an LLM from becoming an expensive liability.",
        category: "AI ENGINEERING",
        date: "OCT 12, 2026",
        readTime: "9 MIN READ",
        tags: ["AI AGENTS", "LANGCHAIN", "NODE.JS", "LLM OPS"],
        cover: "/blogs/ai-agents.svg",
        accentBg: "bg-brutalist-yellow",
        accentText: "text-brutalist-yellow",
        content: [
            {
                heading: "Most agent demos die in production",
                paragraphs: [
                    "A demo works because somebody is watching the prompt. In production nobody is watching, so every assumption you made about the model has to be defended in code. The moment your agent can write to a database or call a payment API, \"the model usually does the right thing\" stops being an architecture and becomes a liability.",
                    "The shift I made early was to stop treating the agent as a brain and start treating it as a state machine with a very capable, very expensive, occasionally hallucinating step inside it. Everything around that step — the tools, the state, the retries, the approvals — is what actually makes it shippable.",
                ],
            },
            {
                heading: "The loop: plan, act, observe, reflect",
                paragraphs: [
                    "Every agent I have kept in production reduces to the same four phases. The planner turns a goal into a bounded list of steps. The actor executes exactly one step using one tool. The observer inspects the real result — not what the model hoped the result would be. The reflector decides whether to continue, revise the plan, or hand back to a human.",
                    "The important detail is that the actor only ever executes one tool call at a time and the observer reads the actual system output. It is unglamorous, and it is the reason the thing does not loop until it burns your budget.",
                ],
                code: {
                    lang: "javascript",
                    snippet: `// one step, one tool, real output — never the model's guess
async function runStep(plan, context) {
  const step = plan.steps[context.cursor];
  const tool = registry.get(step.tool);            // throws if not allow-listed

  const result = await tool.execute(step.input, {
    timeout: 8000,
    retries: 2,
    userId: context.userId,                        // every tool is tenant-scoped
  });

  return {
    ok: result.ok,
    observation: result.data,                      // ground truth, not a hallucination
    cost: result.usage?.totalTokens ?? 0,
  };
}`,
                },
            },
            {
                heading: "Your tools are the product, not the model",
                paragraphs: [
                    "Clients do not care whether you used GPT or a local Llama. They care that the workflow completed. So the leverage is in the tool layer: tight schemas, narrow inputs, explicit error messages that the model can act on, and idempotency keys so a retried call does not double-charge someone.",
                    "I also keep a hard rule that destructive tools require a human approval token. The agent can request the action, render a diff of what will happen, and wait. It makes the demo slightly less magical and the product enormously safer to sell.",
                ],
                list: [
                    "Give every tool a strict Zod schema — no free-form arguments.",
                    "Return actionable errors the model can recover from.",
                    "Make writes idempotent; retries are not optional.",
                    "Scope every tool by user and tenant before it touches data.",
                ],
            },
            {
                heading: "Guardrails, evals and the boring observability",
                paragraphs: [
                    "Guardrails are not a separate layer bolted on at the end. I put them inside the tool executor, so no matter which path the agent takes, the same checks run: input length caps, output schemas, rate limits per tenant, and a hard spend ceiling per job.",
                    "Evals are the part teams skip and then regret. I keep a small set of twenty real user transcripts and replay them against the agent on every prompt or model change. It is not science, but it catches regressions in minutes instead of weeks, and it is far cheaper than a support inbox full of edge cases.",
                ],
            },
            {
                heading: "What I would build differently",
                paragraphs: [
                    "I would ship a lot less autonomy than I did the first time. The best-performing agents I have run are the ones that are allowed to do exactly one category of thing without asking, and everything else needs a checkpoint. Autonomy is a pricing decision, not a technical achievement, and the cheapest agent is the one that never needed a rollback.",
                ],
            },
        ],
    },
    {
        id: 2,
        slug: "nextjs-in-production-streaming-and-server-actions",
        title: "Next.js In Production: Streaming, Server Actions And The Art Of Shipping Less JavaScript",
        excerpt:
            "The App Router changed how we ship. Here is how I use streaming, Server Actions and caching in real products without turning the codebase into a maze of revalidation rules.",
        category: "WEB PERFORMANCE",
        date: "SEP 28, 2026",
        readTime: "8 MIN READ",
        tags: ["NEXT.JS", "REACT", "PERFORMANCE", "EDGE"],
        cover: "/blogs/nextjs-performance.svg",
        accentBg: "bg-brutalist-cyan",
        accentText: "text-brutalist-cyan",
        content: [
            {
                heading: "The rendering trade-off nobody mentions",
                paragraphs: [
                    "Every rendering strategy is a trade between how fast the first byte arrives and how much JavaScript the browser has to execute before the page is useful. Client components ship code. Server components ship data. Mixing them without a rule is how you end up with a bundle that is heavy and a page that streams anyway.",
                    "My default rule is simple: the page shell is a server component, anything interactive is an island, and data fetching happens close to where it is rendered. That single rule alone removed most of the waterfalls I used to debug.",
                ],
            },
            {
                heading: "Streaming with Suspense changes the feel",
                paragraphs: [
                    "A blocking page makes the user wait for the slowest query. With Suspense, the shell paints immediately and the slow section arrives as a stream. The perceived performance gain is far bigger than the actual metric change, because the user sees structure and feedback within a few hundred milliseconds.",
                    "The trick is to put the Suspense boundary around the genuinely slow part — a chart, a feed, a search result — and to design a skeleton that matches the final layout. Layout shift is what actually hurts, and it is a CSS problem far more often than it is a data problem.",
                ],
                code: {
                    lang: "jsx",
                    snippet: `// server component — the shell ships instantly
export default async function Dashboard() {
  const summary = await getSummary();        // fast, awaited

  return (
    <div className="grid gap-6">
      <Summary summary={summary} />
      <Suspense fallback={<ChartSkeleton />}>
        <RevenueChart />                       {/* streamed in when ready */}
      </Suspense>
    </div>
  );
}`,
                },
            },
            {
                heading: "Server Actions, and the validation you cannot skip",
                paragraphs: [
                    "Server Actions removed an entire category of API boilerplate. They also removed the validation layer that boilerplate used to force you to write. A Server Action is a public, authenticated endpoint that anyone can call, so I validate every input with a schema at the boundary and I re-check authorisation inside the action — never in the client that calls it.",
                    "I also keep actions thin. They validate, authorise, run one service function, and call revalidatePath or revalidateTag. Anything heavier belongs in a queue, not in a request.",
                ],
                list: [
                    "Validate inputs with Zod inside the action itself.",
                    "Re-check permissions server-side; never trust the client.",
                    "Keep actions thin — push slow work to a background queue.",
                    "Re-validate by tag, not by path, so caches stay predictable.",
                ],
            },
            {
                heading: "Caching is a contract, not a magic trick",
                paragraphs: [
                    "The App Router gives you several caching layers, and mixing them without a mental model is how you end up serving stale data for six hours. I write the cache policy next to the fetch: what is static, what is revalidated by tag, what is per-user and therefore never cached.",
                    "The second half is the important one. Anything that depends on the viewer — role, entitlements, drafts — has to be dynamic and has to be fetched after the request starts. Marking it static and 'fixing' it later is how you ship a data leak.",
                ],
            },
            {
                heading: "Measure what users feel",
                paragraphs: [
                    "I track three numbers per route: LCP, the server response time for the slowest query, and the JavaScript actually shipped after compression. That last one catches most regressions. A route that gains 60 KB of client JavaScript because someone imported a component from the wrong place will show up immediately, while Lighthouse alone might still call it green.",
                ],
            },
        ],
    },
    {
        id: 3,
        slug: "designing-a-mern-backend-that-scales",
        title: "Designing A MERN Backend That Scales Without Surprise",
        excerpt:
            "The MERN stack is not the problem — unstructured code is. How I layer services, model data, cache aggressively and keep failures visible across a growing codebase.",
        category: "BACKEND ENGINEERING",
        date: "SEP 05, 2026",
        readTime: "7 MIN READ",
        tags: ["NODE.JS", "MONGODB", "REDIS", "ARCHITECTURE"],
        cover: "/blogs/mern-backend.svg",
        accentBg: "bg-brutalist-pink",
        accentText: "text-brutalist-pink",
        content: [
            {
                heading: "The stack is not the problem",
                paragraphs: [
                    "MERN gets blamed for its own accidents. In practice almost every disaster I have debugged came from missing boundaries: route handlers doing business logic, queries inside components, and a single collection holding four different shapes of document because nobody agreed on a schema.",
                    "The fix is not to change frameworks. It is to give every layer one job and make it obvious in the folder structure when a layer is doing someone else's job.",
                ],
            },
            {
                heading: "Layering: routes, services, data access",
                paragraphs: [
                    "Routes parse and validate input, call a service, and shape the response. Services own the business rules and are the only place that knows what a workflow means. Data access owns the query, the index, and the shape of the document. Nothing skips a layer, and nothing in a service writes raw query code.",
                    "The payoff shows up the first time you need to reuse a rule from a background job, a CLI script and an HTTP endpoint. If the rule lives in the service, all three callers get it for free and stay consistent.",
                ],
                code: {
                    lang: "javascript",
                    snippet: `// route: thin
router.post("/orders", requireAuth, async (req, res) => {
  const input = createOrderSchema.parse(req.body);
  const order = await orderService.create(req.user, input);
  res.status(201).json(order);
});

// service: the rule lives here, reused by jobs + CLI
export const orderService = {
  async create(user, input) {
    const stock = await inventoryRepo.reserve(input.sku, input.qty);
    if (!stock.ok) throw new ConflictError("OUT_OF_STOCK");

    return orderRepo.create({
      userId: user.id,
      items: input.items,
      total: stock.total,
      status: "PENDING",
    });
  },
};`,
                },
            },
            {
                heading: "Model the data before you model the endpoint",
                paragraphs: [
                    "MongoDB gives you freedom, which is exactly why you need constraints written down. I design the document shape first, list the queries the product will actually run, and only then decide on indexes and whether a document should be embedded or referenced.",
                    "The rule of thumb I use: embed data that is read together and bounded in size, reference data that is shared or grows without limit. An order embeds its line items because they are always read together and capped by a maximum basket size. A product is referenced because it is shared across every order and changes independently.",
                ],
                list: [
                    "Design the document before the endpoint — always.",
                    "Index the queries the product really runs, not the ones you guess.",
                    "Embed what is read together and bounded; reference what is shared.",
                    "Version the document shape so old records still deserialize.",
                ],
            },
            {
                heading: "Cache, and know how it goes stale",
                paragraphs: [
                    "Redis in front of the database buys you latency headroom, but an invalidation bug will cost you more trust than the cache ever bought in performance. My rule is that every cached value has a documented TTL and a documented invalidation trigger, and the trigger lives next to the write that causes it.",
                    "If you cannot explain in one sentence when a cached value stops being true, do not cache it. A slightly slow correct answer beats a fast wrong one every single time.",
                ],
            },
            {
                heading: "Background jobs and the things that must not block a request",
                paragraphs: [
                    "Anything a user should not wait for — email, PDF generation, third-party sync, image processing — belongs in a queue with retries, a dead-letter list and a visible failure count. The API returns immediately, the worker does the work, and when something breaks at 2am there is a record of it instead of a silent gap.",
                    "Observability is the last piece: structured logs with a request id, error tracking with the same id attached, and a health endpoint that actually checks the things your app depends on. If you cannot answer \"what was happening at 14:02 for this user\" in one query, the backend is not finished.",
                ],
            },
        ],
    },
];

const BlogPage = () => {
    const [openPost, setOpenPost] = useState(null);
    const gridRef = useRef(null);
    const isGridInView = useInView(gridRef, { margin: "-100px" });
    const ctaRef = useRef(null);
    const isCtaInView = useInView(ctaRef, { margin: "-100px" });

    return (
        <div className="bg-brutalist-white min-h-screen pt-40 pb-24 overflow-x-hidden selection:bg-brutalist-yellow">
            {/* HERO */}
            <section className="max-w-7xl mx-auto px-6 md:px-12">
                <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                >
                    <div className="flex items-center gap-6 flex-wrap">
                        <h1 className="text-7xl md:text-9xl font-heading font-black text-brutalist-black uppercase leading-[0.8] tracking-tighter">
                            FIELD<br />NOTES
                        </h1>
                        <div className="bg-brutalist-black text-brutalist-white px-4 py-2 font-heading font-black text-xl uppercase self-start">
                            DIRECTORY_05
                        </div>
                    </div>

                    <p className="text-2xl md:text-3xl font-bold text-brutalist-black uppercase leading-tight max-w-4xl">
                        Writing about the things I actually build — <span className="text-brutalist-pink">AI agents</span>, <span className="text-brutalist-cyan">production Next.js</span> and <span className="text-brutalist-yellow">backend systems</span> that survive real traffic.
                    </p>

                    <div className="flex flex-wrap gap-3">
                        {["AI ENGINEERING", "WEB PERFORMANCE", "BACKEND ARCHITECTURE", "MERN", "AGENTIC AI"].map((t) => (
                            <span key={t} className="px-3 py-1 border-3 border-brutalist-black bg-brutalist-white font-heading font-black text-sm uppercase shadow-brutalist-sm">
                                {t}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* MARQUEE STRIP */}
                <div className="mt-16 border-y-8 border-brutalist-black bg-brutalist-black py-4 overflow-hidden">
                    <div className="flex gap-12 whitespace-nowrap font-heading font-black text-3xl uppercase text-brutalist-white">
                        {["THREE POSTS", "ZERO FLUFF", "FULL STACK NOTES", "READ TIME ~24 MIN", "THREE POSTS", "ZERO FLUFF", "FULL STACK NOTES", "READ TIME ~24 MIN"].map((t, i) => (
                            <span key={i} className="flex items-center gap-12">
                                {t}<span className="text-brutalist-yellow">◆</span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* POSTS */}
            <section ref={gridRef} className="max-w-7xl mx-auto px-6 md:px-12 mt-24 flex flex-col gap-24">
                {posts.map((post, i) => {
                    const isOpen = openPost === post.id;

                    return (
                        <motion.article
                            key={post.id}
                            initial={{ y: 60, opacity: 0 }}
                            animate={isGridInView ? { y: 0, opacity: 1 } : {}}
                            transition={{ delay: i * 0.15, duration: 0.6 }}
                            className="flex flex-col gap-8"
                        >
                            {/* CARD */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 border-8 border-brutalist-black shadow-brutalist-lg bg-brutalist-white overflow-hidden">
                                {/* COVER */}
                                <div className={`lg:col-span-5 relative aspect-video lg:aspect-auto lg:min-h-[420px] border-b-8 lg:border-b-0 lg:border-r-8 border-brutalist-black ${post.accentBg}`}>
                                    <Image
                                        src={post.cover}
                                        alt={post.title}
                                        fill
                                        unoptimized
                                        className="object-cover"
                                    />
                                    <div className="absolute top-0 left-0 bg-brutalist-black text-brutalist-white px-4 py-2 font-heading font-black text-sm uppercase">
                                        {String(post.id).padStart(2, "0")} / {post.category}
                                    </div>
                                </div>

                                {/* META */}
                                <div className="lg:col-span-7 p-8 md:p-12 flex flex-col gap-6">
                                    <div className="flex flex-wrap items-center gap-4 text-sm font-black uppercase">
                                        <span className="bg-brutalist-black text-brutalist-white px-3 py-1">{post.date}</span>
                                        <span className="border-3 border-brutalist-black px-3 py-1">{post.readTime}</span>
                                        <span className="border-3 border-brutalist-black px-3 py-1">AUTHOR — HASEEB MAQSOOD</span>
                                    </div>

                                    <h2 className="text-3xl md:text-5xl font-heading font-black text-brutalist-black uppercase leading-[0.95] tracking-tighter">
                                        {post.title}
                                    </h2>

                                    <p className="text-lg md:text-xl font-bold text-brutalist-black/75 uppercase leading-tight">
                                        {post.excerpt}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {post.tags.map((t) => (
                                            <span key={t} className="px-3 py-1 bg-brutalist-white border-2 border-brutalist-black font-heading font-bold text-xs uppercase">
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => setOpenPost(isOpen ? null : post.id)}
                                        className="brutalist-btn text-lg self-start flex items-center gap-3"
                                    >
                                        {isOpen ? "CLOSE ARTICLE" : "READ ARTICLE"}
                                        <span aria-hidden>{isOpen ? "▲" : "▼"}</span>
                                    </button>
                                </div>
                            </div>

                            {/* EXPANDED CONTENT */}
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        key="content"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <div className="border-8 border-brutalist-black shadow-brutalist bg-brutalist-white p-8 md:p-12 flex flex-col gap-10">
                                            {post.content.map((block) => (
                                                <div key={block.heading} className="flex flex-col gap-4">
                                                    <h3 className="text-2xl md:text-3xl font-heading font-black uppercase tracking-tighter border-l-8 border-brutalist-black pl-4">
                                                        {block.heading}
                                                    </h3>

                                                    {block.paragraphs?.map((p) => (
                                                        <p key={p.slice(0, 32)} className="text-lg font-bold text-brutalist-black/80 uppercase leading-snug">
                                                            {p}
                                                        </p>
                                                    ))}

                                                    {block.list && (
                                                        <ul className="flex flex-col gap-3">
                                                            {block.list.map((li) => (
                                                                <li key={li} className="flex gap-3 items-start text-lg font-bold uppercase text-brutalist-black/80 leading-snug">
                                                                    <span className="mt-1 w-4 h-4 bg-brutalist-black shrink-0" />
                                                                    {li}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}

                                                    {block.code && (
                                                        <div className="border-4 border-brutalist-black bg-brutalist-black shadow-brutalist overflow-hidden">
                                                            <div className="flex items-center justify-between px-4 py-2 border-b-4 border-brutalist-black bg-brutalist-yellow">
                                                                <span className="font-heading font-black text-sm uppercase text-brutalist-black">
                                                                    {block.code.lang}
                                                                </span>
                                                                <span className="font-heading font-black text-xs uppercase text-brutalist-black">SNIPPET</span>
                                                            </div>
                                                            <pre className="p-5 overflow-x-auto text-brutalist-white font-mono text-xs md:text-sm leading-relaxed">
                                                                <code>{block.code.snippet}</code>
                                                            </pre>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}

                                            <div className="flex flex-wrap items-center justify-between gap-6 border-t-8 border-brutalist-black pt-8">
                                                <span className="font-heading font-black text-xl uppercase">
                                                    END OF FILE // {String(post.id).padStart(2, "0")}
                                                </span>
                                                <Link href="/#contact" className="brutalist-btn text-lg">
                                                    DISCUSS THIS TOPIC
                                                </Link>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.article>
                    );
                })}
            </section>

            {/* CTA */}
            <section id="contact" ref={ctaRef} className="max-w-7xl mx-auto px-6 md:px-12 mt-32">
                <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={isCtaInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.6 }}
                    className="border-8 border-brutalist-black shadow-brutalist-lg bg-brutalist-yellow p-10 md:p-16 flex flex-col items-start gap-6 relative overflow-hidden"
                >
                    <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-brutalist-black opacity-10 rotate-12" />
                    <h2 className="text-5xl md:text-8xl font-heading font-black uppercase leading-[0.85] tracking-tighter relative">
                        GOT A<br />HARD PROBLEM?
                    </h2>
                    <p className="text-xl md:text-2xl font-bold uppercase leading-tight max-w-3xl relative">
                        I build full stack products that stay fast under load — and I am always up for a conversation about the interesting ones.
                    </p>
                    <div className="flex flex-wrap gap-4 relative">
                        <Link href="/contact" className="brutalist-btn text-xl bg-brutalist-black text-brutalist-white">
                            HIRE ME
                        </Link>
                        <a href="https://github.com/haseeb467" target="_blank" rel="noopener noreferrer" className="brutalist-btn text-xl">
                            GITHUB
                        </a>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default BlogPage;
