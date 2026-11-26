import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ObjectivesPageView } from "@/components/pages/ObjectivesPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/objectives",
  title: "Project Objectives | Blu Green Token (BLU) & Green Technology",
  description:
    "Discover how Blu Green Token addresses climate change by combining Siam TC's green technology with 17,531.04 rai of mangrove Blue Carbon restoration.",
});

export default function EnglishObjectivesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", thPath: "/" },
          { name: "Objectives", thPath: "/objectives" },
        ])}
      />
      <ObjectivesPageView locale="en" />
    </>
  );
}
