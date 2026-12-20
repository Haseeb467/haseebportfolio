export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://haseebmaqsood.com").replace(
  /\/+$/,
  "",
);

export const SITE_NAME = "Haseeb Maqsood";
export const SITE_TITLE = "Haseeb Maqsood Portfolio | Full-Stack Developer & AI Engineer (Haseeb Dev)";
export const SITE_ROLE = "Full-Stack Developer & AI Engineer";
export const SITE_EMAIL = "haseebdev786@gmail.com";
export const SITE_EMAIL_HREF =
  "https://mail.google.com/mail/?view=cm&fs=1&to=haseebdev786%40gmail.com";
export const SITE_COUNTRY = "Pakistan";
export const SITE_LOCATION = "Working remotely worldwide";
export const SITE_DESCRIPTION =
  "Official portfolio of Haseeb Maqsood (Haseeb Dev) — Full-Stack Developer & AI Engineer building React and Next.js web apps, backend APIs, online stores, and AI agents for voice and chat.";
export const SITE_ALIASES = [
  "Haseeb Maqsood Portfolio",
  "Haseeb Maqsood",
  "Haseeb Dev",
  "haseebdev",
  "Haseeb Portfolio",
  "Maqsood Portfolio",
  "Haseeb",
  "Maqsood",
];
export const DEFAULT_OG_IMAGE = {
  url: "/assets/about-sample-2.webp",
  width: 1672,
  height: 941,
  alt: "Haseeb Maqsood reviewing an n8n AI workflow and TypeScript code",
};

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/haseeb-maqsood-48b47244b/",
  github: "https://github.com/Haseeb467",
};

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const KNOWS_ABOUT = [
  "Full-Stack Web Development",
  "AI Agent Development",
  "Voice AI Agents",
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Python",
  "FastAPI",
  "LangChain",
  "LangGraph",
  "OpenAI API",
  "Twilio",
  "WordPress",
  "Stripe",
  "Shopify",
  "REST APIs",
];

export interface ArticleMeta {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  datePublished: string;
  dateLabel: string;
  cover: string;
  coverAlt: string;
  keywords: string[];
}

export const ARTICLES: ArticleMeta[] = [
  {
    slug: "building-ai-agents-that-actually-ship",
    title: "Building AI Agents That Actually Ship",
    shortTitle: "Building AI Agents That Actually Ship",
    description:
      "Agent demos are easy. Production agents are an architecture problem. A practical breakdown of the loop, the tooling, and the guardrails that keep an LLM from becoming an expensive liability.",
    category: "AI Engineering",
    datePublished: "2026-10-12",
    dateLabel: "Oct 12, 2026",
    cover: "/assets/writing/ai-agents.svg",
    coverAlt: "Diagram illustrating the production AI agent loop: plan, act, observe, and reflect",
    keywords: ["AI Agents", "LLM Architecture", "Tool Calling", "Guardrails", "LangGraph", "Evals"],
  },
  {
    slug: "nextjs-in-production-streaming-and-server-actions",
    title: "Next.js In Production: Streaming, Server Actions And The Art Of Shipping Less JavaScript",
    shortTitle: "Next.js In Production: Streaming & Server Actions",
    description:
      "The App Router changed how we ship. Here is how I use streaming, Server Actions and caching in real products without turning the codebase into a maze of revalidation rules.",
    category: "Web Performance",
    datePublished: "2026-09-28",
    dateLabel: "Sep 28, 2026",
    cover: "/assets/writing/nextjs-performance.svg",
    coverAlt: "Illustration representing Next.js App Router streaming, Server Actions, and caching",
    keywords: ["Next.js", "App Router", "React Server Components", "Streaming", "Server Actions", "Web Performance"],
  },
  {
    slug: "designing-a-mern-backend-that-scales",
    title: "Designing A MERN Backend That Scales Without Surprise",
    shortTitle: "Designing A MERN Backend That Scales",
    description:
      "The MERN stack is not the problem — unstructured code is. How I layer services, model data, cache aggressively and keep failures visible across a growing codebase.",
    category: "Backend Engineering",
    datePublished: "2026-09-05",
    dateLabel: "Sep 05, 2026",
    cover: "/assets/writing/mern-backend.svg",
    coverAlt: "Architecture illustration of a layered MERN backend with routes, services, and data access",
    keywords: ["MERN Stack", "Node.js", "MongoDB", "Backend Architecture", "Redis", "Observability"],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What kind of work do you do?",
    answer:
      "I build web applications from the interface to the database. I also develop voice agents and chat assistants that can use APIs to complete tasks.",
  },
  {
    question: "How do you approach a new project?",
    answer:
      "We pick one task a user needs to complete. I map the screens, data and API calls it takes, then we decide where an AI agent could help.",
  },
  {
    question: "Where can I see screenshots and demos?",
    answer:
      "Open a project in Works for screenshots, demos and links. Entries marked Demo are demonstration sites. The embeddable chatbot is still unreleased.",
  },
  {
    question: "What can an AI agent do in my app?",
    answer:
      "An agent can take an enquiry by phone, record an expense or set a reminder. We define which tools it can use and when it should ask for confirmation.",
  },
  {
    question: "How does the site handle animation?",
    answer:
      "Text and project cards reveal as they come into view. On devices set to reduce motion, the content displays without those transitions.",
  },
  {
    question: "What helps define a project’s scope?",
    answer:
      "A few sentences about its purpose, intended audience, essential features and any existing content or design assets are a good starting point.",
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: "What goes into the quote?",
    answer:
      "I list the features, milestones, costs and handover details. Hosting and usage fees for tools like Twilio are listed separately.",
  },
  {
    question: "How much time will you need from me?",
    answer:
      "We start with a short call. I’ll ask you to review the prototype and try the working version before launch.",
  },
  {
    question: "Can you work with my existing site?",
    answer:
      "Yes. I can connect a booking form to your calendar, add an AI assistant or build a new API for your current app.",
  },
  {
    question: "What happens after launch?",
    answer:
      "I walk you through the live project and hand over access and documentation. We can agree on ongoing updates and support.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    timing: "Week 1",
    name: "Discover",
    text: "We choose the first task to build and identify the data and tools it needs.",
  },
  {
    number: "02",
    timing: "Weeks 2 to 3",
    name: "Design",
    text: "I map the screens and API calls, then we review a prototype together.",
  },
  {
    number: "03",
    timing: "Weeks 3 to 5",
    name: "Build",
    text: "I connect the frontend, database and AI tools, then test the full workflow.",
  },
  {
    number: "04",
    timing: "Week 6",
    name: "Launch & grow",
    text: "We deploy the app, check for errors and use feedback to plan the next release.",
  },
];

export const SERVICE_OFFERS = [
  {
    id: "service-websites",
    name: "Web design",
    description:
      "Business websites that show what you offer and make it easy to request a quote. Built with Figma, WordPress or Next.js.",
    serviceType: "Web Design and Development",
  },
  {
    id: "service-frontend",
    name: "Frontend development",
    description:
      "Responsive React, Next.js and Tailwind CSS interfaces that work with a keyboard, a mouse or a tap.",
    serviceType: "Frontend Engineering",
  },
  {
    id: "service-backend",
    name: "Backend development",
    description:
      "APIs, databases, authentication, search and custom WordPress plugins using Node.js, Python, MongoDB and WordPress.",
    serviceType: "Backend Engineering",
  },
  {
    id: "service-integration",
    name: "AI & APIs",
    description:
      "Voice agents, chatbots and tool integrations using Python, LangGraph, OpenAI and Twilio.",
    serviceType: "AI Agent Development and API Integration",
  },
  {
    id: "service-motion",
    name: "E-commerce",
    description:
      "Online stores with searchable catalogues, shopping carts and Stripe or Shopify checkout flows.",
    serviceType: "E-commerce Development",
  },
];

export const IMAGE_DIMENSIONS: Record<string, [number, number]> = {
  "/assets/about-backend.webp": [1122, 1402],
  "/assets/about-sample-1.webp": [1672, 941],
  "/assets/about-sample-2.webp": [1672, 941],
  "/assets/about-workspace.webp": [1672, 941],
  "/assets/contact-notes.webp": [1122, 1402],
  "/assets/process-discover.webp": [1672, 941],
  "/assets/process-launch.webp": [1672, 941],
  "/assets/process-studio.webp": [512, 512],
  "/assets/profile/haseeb-comic-wide.png": [1122, 1402],
  "/assets/profile/haseeb-tan-jacket.webp": [1122, 1402],
  "/assets/services/ai-voice-agent-mobile.jpg": [390, 820],
  "/assets/services/auto-skin-wraps-mobile.jpg": [390, 820],
  "/assets/services/rudan-roofing-mobile.jpg": [390, 820],
  "/assets/services/wombat-post-mobile.jpg": [390, 820],
  "/assets/work/ai-voice-agent-detail-1.webp": [668, 3100],
  "/assets/work/ai-voice-agent.webp": [1260, 1260],
  "/assets/work/auto-skin-wraps-detail-1.webp": [486, 3100],
  "/assets/work/auto-skin-wraps.webp": [1260, 1613],
  "/assets/work/chatbot-saas.svg": [1200, 1000],
  "/assets/work/class8agent.svg": [1200, 760],
  "/assets/work/clean-slate-detail-1.webp": [752, 3100],
  "/assets/work/clean-slate-mobile-detail.jpg": [390, 844],
  "/assets/work/clean-slate-mobile.jpg": [390, 844],
  "/assets/work/clean-slate.webp": [1260, 1260],
  "/assets/work/doctor-website-detail-1.webp": [1440, 2190],
  "/assets/work/doctor-website-mobile-detail.jpg": [390, 844],
  "/assets/work/doctor-website-mobile.jpg": [390, 844],
  "/assets/work/doctor-website.webp": [1260, 1613],
  "/assets/work/nextjs-commerce.webp": [1260, 1276],
  "/assets/work/realstateback.svg": [1200, 760],
  "/assets/work/rudan-roofing-detail-1.webp": [802, 3100],
  "/assets/work/rudan-roofing-detail-2.webp": [1440, 2476],
  "/assets/work/rudan-roofing.webp": [1260, 1260],
  "/assets/work/service-business-detail-1.webp": [602, 3100],
  "/assets/work/service-business.webp": [1260, 1613],
  "/assets/work/smartledger.webp": [1260, 840],
  "/assets/work/stone-and-frame-detail-1.webp": [425, 3100],
  "/assets/work/stone-and-frame-mobile-detail.jpg": [390, 844],
  "/assets/work/stone-and-frame-mobile.jpg": [390, 844],
  "/assets/work/stone-and-frame.webp": [1200, 1200],
  "/assets/work/web3-platform.svg": [1200, 1000],
  "/assets/work/wispwish-detail-1.webp": [1440, 1487],
  "/assets/work/wispwish.webp": [1260, 1166],
  "/assets/work/wombat-post-detail-1.webp": [918, 459],
  "/assets/work/wombat-post-detail-2.webp": [1200, 1200],
  "/assets/work/wombat-post.webp": [1260, 630],
  "/assets/writing/ai-agents.svg": [1200, 800],
  "/assets/writing/mern-backend.svg": [1200, 800],
  "/assets/writing/nextjs-performance.svg": [1200, 800],
};

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "/" : normalized}`;
}

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image = DEFAULT_OG_IMAGE,
  robots,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  image?: { url: string; width?: number; height?: number; alt?: string };
  robots?: { index: boolean; follow: boolean };
}) {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url,
      siteName: "Haseeb Maqsood Portfolio",
      locale: "en_US",
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image.url],
    },
    ...(robots ? { robots } : {}),
  };
}
