import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/about",
  title: "About Us (DITTO & Siam TC) & Investor Relations | Blu Green Token",
  description:
    "Learn about Siam TC Technology Co., Ltd. (a DITTO Group company), issuer of Thailand's mangrove Blue Carbon Investment Token (BLU), and contact ir@siamtc.co.th.",
});

export default function EnglishAboutPage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", thPath: "/" },
          { name: "About Us", thPath: "/about" },
        ])}
      />
      <AboutPageView locale="en" />
    </>
  );
}
