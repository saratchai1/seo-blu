import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsPageView } from "@/components/pages/ProjectsPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/projects",
  title: "17,531.04 Rai Mangrove Reference Project | Blu Green Token (Blue Carbon)",
  description:
    "Explore the 17,531.04 rai mangrove reforestation project under Thailand's 2022 Mangrove Reforestation for Carbon Credit Benefits Program powering Blu Green Token.",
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
