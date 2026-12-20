import RouteEffects from "@/components/route-effects";
import type { Metadata, Viewport } from "next";
import {
  DEFAULT_OG_IMAGE,
  SITE_ALIASES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site";
import "@/styles/styles.css";
import "@/styles/loader.css";
import "@/styles/contact.css";
import "@/styles/works.css";
import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/project.css";
import "@/styles/work-scroll.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s`,
  },
  description: SITE_DESCRIPTION,
  applicationName: "Haseeb Maqsood Portfolio",
  authors: [{ name: SITE_NAME, url: SOCIAL_LINKS.linkedin }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    ...SITE_ALIASES,
    "Full-Stack Developer",
    "AI Engineer",
    "AI Agent Developer",
    "Voice AI Agents",
    "Next.js Developer",
    "React Developer",
    "MERN Stack Developer",
    "LangGraph",
    "OpenAI",
    "Twilio",
    "WordPress Developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Haseeb Maqsood Portfolio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/favicon.png",
  },
};

export const viewport: Viewport = { themeColor: "#f5f2eb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <RouteEffects />
        {children}
      </body>
    </html>
  );
}
