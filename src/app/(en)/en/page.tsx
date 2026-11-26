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
  title: "Blu Green Token | Mangrove Blue Carbon Investment Token Thailand",
  description:
    "Support 17,531.04 rai of mangrove reforestation in Thailand with Blu Green Token (BLU)—an SEC Thailand-regulated Blue Carbon Investment Token on TKX Chain.",
  keywords: [
    "Blu Green Token",
    "BLU",
    "Mangrove Blue Carbon Investment Token Thailand",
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
