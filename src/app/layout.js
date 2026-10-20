import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import TransitionProvider from "@/components/transitionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata = {
  title: "Haseeb Portfolio App",
  description: "Haseeb Maqsood Portfolio website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-body text-brutalist-black bg-brutalist-white antialiased`}>
        <TransitionProvider>{children}</TransitionProvider>
        {/* <Script
          src="http://localhost:3000/widget.js"
          data-site-key="gGFQFaRCN57bn9eTnnDagEXDm44tfTTT"
          data-api-base="http://localhost:8000"
          strategy="afterInteractive"
        /> */}
        <Script
          src="http://localhost:3000/widget.js" data-site-key="gGFQFaRCN57bn9eTnnDagEXDm44tfTTT" data-api-base="http://localhost:8000" data-button-icon-name="robot" data-button-gradient="#FC466B,#5F5D9F"
        />
      </body>
    </html>
  );
}
