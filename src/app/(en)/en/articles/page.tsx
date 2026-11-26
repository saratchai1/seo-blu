import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ArticlesIndexView } from "@/components/pages/ArticlesIndexView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  thPath: "/articles",
  title: "Blue Carbon & Investment Token Articles | Blu Green Token",
  description:
    "Knowledge hub covering Blue Carbon ecosystems, mangrove carbon credits, T-VER MRV verification, and Blu Green Token (BLU) on TKX Chain.",
});

export default function EnglishArticlesIndexPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", thPath: "/" },
          { name: "Articles", thPath: "/articles" },
        ])}
      />
      <ArticlesIndexView locale="en" />
    </>
  );
}
