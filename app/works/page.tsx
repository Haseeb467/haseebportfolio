import SitePage from "@/components/site-page";
import Catalogue from "@/components/catalogue";
import { connection } from "next/server";
export const metadata = {
  title: "Work | Haseeb Maqsood",
  description: "Explore full-stack web applications, backend systems and AI agents by Haseeb Maqsood.",
  openGraph: {
    type: "website",
    title: "Work | Haseeb Maqsood",
    description: "Explore full-stack web applications, backend systems and AI agents by Haseeb Maqsood.",
  },
};
export default async function Page() {
  await connection();
  return (
    <SitePage className="work-page">
      <Catalogue />
    </SitePage>
  );
}
