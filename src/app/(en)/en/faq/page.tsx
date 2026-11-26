import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { FaqPageView } from "@/components/pages/FaqPageView";
import { getLocalizedFaqs } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/faq",
  title: "FAQ | DITTO & Blu Green Token (BLU) Mangrove Carbon Credit Token",
  description:
    "Investor answers about DITTO, Siam TC, and Blu Green Token (BLU): SEC Thailand oversight, TKX Chain, 17,531.04 rai mangrove project, and Years 5–7 returns.",
});

export default function EnglishFaqPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(getLocalizedFaqs("en"))} />
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", thPath: "/" },
          { name: "FAQ", thPath: "/faq" },
        ])}
      />
      <FaqPageView locale="en" />
    </>
  );
}
