import SitePage from "@/components/site-page";
import ThankYou from "@/components/thank-you";
export const metadata = {
  title: "Thank you | Haseeb Maqsood",
  description: "What happens next after a project enquiry with Haseeb Maqsood.",
  openGraph: {
    type: "website",
    title: "Thank you | Haseeb Maqsood",
    description: "What happens next after a project enquiry with Haseeb Maqsood.",
  },
  robots: { index: false, follow: false },
};
export default function Page() {
  return (
    <SitePage className="contact-page thank-you-page">
      <main id="main" className="inner-page">
        <section className="section-wrap thank-you" aria-labelledby="thanks-title">
          <ThankYou />
          <img
            className="thanks-photo"
            src="/assets/contact-notes.webp"
            width="1122"
            height="1402"
            alt="Haseeb taking notes at his desk"
            fetchPriority="high"
          />
        </section>
      </main>
    </SitePage>
  );
}
