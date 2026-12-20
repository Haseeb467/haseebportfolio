import type { Project } from "@/lib/projects";
import {
  type ArticleMeta,
  type FaqItem,
  KNOWS_ABOUT,
  PERSON_ID,
  PROCESS_STEPS,
  SERVICE_OFFERS,
  SITE_ALIASES,
  SITE_COUNTRY,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_ROLE,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_LINKS,
  WEBSITE_ID,
  absoluteUrl,
} from "@/lib/site";

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    alternateName: ["Haseeb Dev", "haseebdev", "Haseeb", "Maqsood"],
    givenName: "Haseeb",
    familyName: "Maqsood",
    url: `${SITE_URL}/`,
    image: absoluteUrl("/assets/profile/haseeb-tan-jacket.webp"),
    jobTitle: SITE_ROLE,
    description: SITE_DESCRIPTION,
    email: `mailto:${SITE_EMAIL}`,
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE_COUNTRY,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Virtual University of Pakistan",
    },
    knowsAbout: KNOWS_ABOUT,
    sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: "Haseeb Maqsood Portfolio",
    alternateName: SITE_ALIASES,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function homeGraph(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      websiteSchema(),
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        mainEntity: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "HowTo",
        name: "From idea to launch: six-week web app project process",
        description:
          "How Haseeb Maqsood takes a web application or AI agent project from initial scope to launch in six weeks.",
        totalTime: "P6W",
        step: PROCESS_STEPS.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: `${s.name} (${s.timing})`,
          text: s.text,
        })),
      },
      faqSchema(faqs),
    ],
  };
}

export function aboutGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      {
        "@type": "AboutPage",
        url: absoluteUrl("/about"),
        name: `About | ${SITE_NAME}`,
        description:
          "Meet Haseeb Maqsood, a full-stack developer and AI engineer building web apps, APIs, voice agents and chat assistants.",
        mainEntity: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };
}

export function servicesGraph(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      {
        "@type": "CollectionPage",
        url: absoluteUrl("/services"),
        name: `Services | ${SITE_NAME}`,
        description:
          "Full-stack development and AI engineering by Haseeb Maqsood. Explore web apps, backend APIs, voice agents and online stores.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "OfferCatalog",
          name: "Development and AI Engineering Services",
          itemListElement: SERVICE_OFFERS.map((offer, i) => ({
            "@type": "Offer",
            position: i + 1,
            itemOffered: {
              "@type": "Service",
              name: offer.name,
              serviceType: offer.serviceType,
              description: offer.description,
              url: absoluteUrl(`/services#${offer.id}`),
              provider: { "@id": PERSON_ID },
              areaServed: "Worldwide",
            },
          })),
        },
      },
      faqSchema(faqs),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    ],
  };
}

export function worksGraph(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        url: absoluteUrl("/works"),
        name: `Work | ${SITE_NAME}`,
        description:
          "Explore full-stack web applications, backend systems and AI agents by Haseeb Maqsood.",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: project.title,
            url: absoluteUrl(`/works/${project.id}`),
          })),
        },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/works" },
      ]),
    ],
  };
}

export function projectGraph(project: Project, imagePath: string) {
  const pageUrl = absoluteUrl(`/works/${project.id}`);
  const isRepo = Boolean(project.repo && project.url);
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      {
        "@type": isRepo ? "SoftwareSourceCode" : "CreativeWork",
        name: project.title,
        description: project.intro,
        url: pageUrl,
        image: absoluteUrl(imagePath),
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
        keywords: project.stack.join(", "),
        genre: project.category,
        ...(isRepo ? { codeRepository: project.url } : {}),
        ...(project.url ? { sameAs: [project.url] } : {}),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Work", path: "/works" },
        { name: project.title, path: `/works/${project.id}` },
      ]),
    ],
  };
}

export function articleGraph(article: ArticleMeta) {
  const pageUrl = absoluteUrl(`/writing/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      {
        "@type": "TechArticle",
        headline: article.title,
        description: article.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        image: absoluteUrl(article.cover),
        datePublished: article.datePublished,
        dateModified: article.datePublished,
        articleSection: article.category,
        keywords: article.keywords.join(", "),
        inLanguage: "en",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Writing", path: "/#writing" },
        { name: article.shortTitle, path: `/writing/${article.slug}` },
      ]),
    ],
  };
}

export function contactGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema(),
      {
        "@type": "ContactPage",
        url: absoluteUrl("/contact"),
        name: `Contact | ${SITE_NAME}`,
        description:
          "Contact Haseeb Maqsood about full-stack development, backend APIs or AI engineering.",
        mainEntity: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };
}
