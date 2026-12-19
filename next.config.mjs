/** @type {import('next').NextConfig} */
const config = {
  devIndicators: false,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/project.html",
        has: [{ type: "query", key: "work", value: "(?<slug>[a-z0-9-]+)" }],
        destination: "/works/:slug",
        permanent: true,
      },
      { source: "/project.html", destination: "/works", permanent: true },
      { source: "/writing/:slug.html", destination: "/writing/:slug", permanent: true },
      ...["about", "works", "services", "contact", "thank-you"].map((route) => ({
        source: "/" + route + ".html",
        destination: "/" + route,
        permanent: true,
      })),
    ];
  },
};
export default config;
