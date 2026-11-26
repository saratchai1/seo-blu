import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { FaqPageView } from "@/components/pages/FaqPageView";
import { getLocalizedFaqs } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/faq",
  title: "Frequently Asked Questions (FAQ) | Blu Green Token (BLU)",
  description:
    "Answers to investor questions about Blu Green Token (BLU), SEC Thailand oversight, TKX Chain, the 17,531.04 rai mangrove project, and Years 5–7 returns.",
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
