import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProspectusPageView } from "@/components/pages/ProspectusPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildFinancialProductSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/prospectus",
  title: "Prospectus & Filing Overview | Blu Green Token (BLU)",
  description:
    "Review official filing parameters for Blu Green Token (BLU): THB 480M offering, 400M tokens, 7-year term on TKX Chain, regulated by SEC Thailand.",
});

export default function EnglishProspectusPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", thPath: "/" },
          { name: "Prospectus", thPath: "/prospectus" },
        ])}
      />
      <JsonLd data={buildFinancialProductSchema("en")} />
      <ProspectusPageView locale="en" />
    </>
  );
}
