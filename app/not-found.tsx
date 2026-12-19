import Link from "next/link";
export default function NotFound() {
  return (
    <main className="article-page section-wrap">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <Link href="/works" className="text-link">
        Browse all projects
      </Link>
    </main>
  );
}
