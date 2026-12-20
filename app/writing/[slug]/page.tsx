import Link from "next/link";
import { notFound } from "next/navigation";
import SitePage from "@/components/site-page";
import JsonLd from "@/components/json-ld";
import { articleGraph } from "@/lib/seo";
import { ARTICLES, pageMetadata } from "@/lib/site";
import * as article0 from "@/components/writing/building-ai-agents-that-actually-ship";
import * as article1 from "@/components/writing/designing-a-mern-backend-that-scales";
import * as article2 from "@/components/writing/nextjs-in-production-streaming-and-server-actions";

const articles = new Map([
  ["building-ai-agents-that-actually-ship", article0],
  ["designing-a-mern-backend-that-scales", article1],
  ["nextjs-in-production-streaming-and-server-actions", article2],
]);

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...articles.keys()].map((slug) => ({ slug }));
}

async function getArticle({ params }: Props) {
  const { slug } = await params;
  const article = articles.get(slug);
  const meta = ARTICLES.find((a) => a.slug === slug);
  if (!article || !meta) notFound();
  return { article, meta };
}

export async function generateMetadata(props: Props) {
  const { meta } = await getArticle(props);
  return pageMetadata({
    title: `${meta.title} | Haseeb Maqsood`,
    description: meta.description,
    path: `/writing/${meta.slug}`,
    type: "article",
    image: { url: meta.cover, width: 1200, height: 800, alt: meta.coverAlt },
  });
}

export default async function Page(props: Props) {
  const {
    article: { default: Article },
    meta,
  } = await getArticle(props);
  const related = ARTICLES.filter((a) => a.slug !== meta.slug);
  return (
    <SitePage className="writing-page">
      <JsonLd data={articleGraph(meta)} />
      <div id="main" style={{ paddingTop: "var(--nav-height)" }}>
        <Article />
        <aside
          className="section-wrap"
          aria-label="Related reading and links"
          style={{ maxWidth: "54rem", paddingBottom: "4rem" }}
        >
          <nav aria-label="Continue reading">
            <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              Continue reading
            </p>
            <ul style={{ display: "grid", gap: "0.5rem", listStyle: "none", padding: 0, margin: 0 }}>
              {related.map((item) => (
                <li key={item.slug}>
                  <Link className="text-link" href={`/writing/${item.slug}`}>
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="text-link" href="/works">
                  Browse all 13 portfolio projects
                </Link>
              </li>
              <li>
                <Link className="text-link" href="/services">
                  Explore development &amp; AI services
                </Link>
              </li>
              <li>
                <Link className="text-link" href="/contact">
                  Discuss a project
                </Link>
              </li>
            </ul>
          </nav>
        </aside>
      </div>
    </SitePage>
  );
}
