import Link from "next/link";
export default function NotFound() {
  return (
    <main className="article-page section-wrap">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>
        <Link href="/" className="text-link">
          Go home
        </Link>{" "}
        ·{" "}
        <Link href="/works" className="text-link">
          Browse all projects
        </Link>{" "}
        ·{" "}
        <Link href="/services" className="text-link">
          View services
        </Link>{" "}
        ·{" "}
        <Link href="/contact" className="text-link">
          Contact
        </Link>
      </p>
    </main>
  );
}
