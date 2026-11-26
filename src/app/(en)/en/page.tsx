import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HomePageView } from "@/components/pages/HomePageView";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildFinancialProductSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/",
  title: "Blu Green Token by DITTO | Thailand Mangrove Carbon Credit Token (Blue Carbon)",
  description:
    "Explore Blu Green Token (BLU) by DITTO & Siam TC—Thailand's SEC-regulated mangrove Blue Carbon Investment Token on TKX Chain backed by 17,531.04 rai of mangrove restoration.",
  keywords: [
    "DITTO",
    "Blu Green Token",
    "BLU",
    "Mangrove Token Carbon Credit Thailand",
    "Blue Carbon",
    "TKX Chain",
    "SEC Thailand",
  ],
});

export default function EnglishHomePage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildWebSiteSchema("en")} />
      <JsonLd data={buildFinancialProductSchema("en")} />
      <HomePageView locale="en" />
    </>
  );
}
