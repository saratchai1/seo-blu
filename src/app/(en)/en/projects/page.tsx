import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsPageView } from "@/components/pages/ProjectsPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/projects",
  title: "17,531.04 Rai Mangrove Reference Project by DITTO | Blu Green Token",
  description:
    "Explore the 17,531.04 rai mangrove reforestation project operated by Siam TC (DITTO Group) powering Thailand's mangrove Blue Carbon credit token.",
});

export default function EnglishProjectsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", thPath: "/" },
          { name: "Reference Projects", thPath: "/projects" },
        ])}
      />
      <ProjectsPageView locale="en" />
    </>
  );
}
