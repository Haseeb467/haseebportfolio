import RouteEffects from "@/components/route-effects";
import type { Metadata, Viewport } from "next";
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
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
    default: `${SITE_NAME} | Full-Stack Developer & AI Engineer`,
    template: `%s`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SOCIAL_LINKS.linkedin }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  keywords: [
    "Haseeb Maqsood",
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
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Full-Stack Developer & AI Engineer`,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Full-Stack Developer & AI Engineer`,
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
