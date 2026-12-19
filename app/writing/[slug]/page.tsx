import { notFound } from "next/navigation";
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
  if (!article) notFound();
  return article;
}
export async function generateMetadata(props: Props) {
  return (await getArticle(props)).metadata;
}
export default async function Page(props: Props) {
  const { default: Article } = await getArticle(props);
  return <Article />;
}
