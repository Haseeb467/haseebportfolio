import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { ARTICLES, absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticDate = new Date("2026-12-20");
  const coreRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: staticDate, changeFrequency: "weekly", priority: 1.0 },
    { url: absoluteUrl("/works"), lastModified: staticDate, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/services"), lastModified: staticDate, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/about"), lastModified: staticDate, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/contact"), lastModified: staticDate, changeFrequency: "monthly", priority: 0.8 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/works/${project.id}`),
    lastModified: staticDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: absoluteUrl(`/writing/${article.slug}`),
    lastModified: new Date(article.datePublished),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...coreRoutes, ...projectRoutes, ...articleRoutes];
}
