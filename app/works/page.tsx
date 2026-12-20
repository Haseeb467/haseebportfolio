import SitePage from "@/components/site-page";
import Catalogue from "@/components/catalogue";
import JsonLd from "@/components/json-ld";
import { projects } from "@/lib/projects";
import { worksGraph } from "@/lib/seo";
import { pageMetadata } from "@/lib/site";
import { connection } from "next/server";
export const metadata = pageMetadata({
  title: "Work | Haseeb Maqsood",
  description: "Explore full-stack web applications, backend systems and AI agents by Haseeb Maqsood.",
  path: "/works",
});
export default async function Page() {
  await connection();
  return (
    <SitePage className="work-page">
      <JsonLd data={worksGraph(projects)} />
      <Catalogue />
    </SitePage>
  );
}
