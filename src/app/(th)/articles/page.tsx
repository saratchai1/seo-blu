import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ArticlesIndexView } from "@/components/pages/ArticlesIndexView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/articles",
  title: "บทความ Blue Carbon คาร์บอนเครดิตป่าชายเลน & Investment Token | Blu Green Token",
  description:
    "คลังความรู้ด้าน Blue Carbon บลูคาร์บอน คาร์บอนเครดิตป่าชายเลน มาตรฐาน T-VER กระบวนการ MRV และโครงสร้าง Investment Token ของ Blu Green Token (BLU)",
});

export default function ThaiArticlesIndexPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema("th", [
          { name: "หน้าหลัก", thPath: "/" },
          { name: "บทความ", thPath: "/articles" },
        ])}
      />
      <ArticlesIndexView locale="th" />
    </>
  );
}
