import RouteEffects from "@/components/route-effects";
import type { Metadata, Viewport } from "next";
import "@/styles/styles.css";
import "@/styles/loader.css";
import "@/styles/contact.css";
import "@/styles/works.css";
import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/project.css";
import "@/styles/work-scroll.css";
export const metadata: Metadata = { icons: { icon: "/assets/favicon.png" } };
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
