import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsPageView } from "@/components/pages/ProjectsPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/projects",
  title: "โครงการอ้างอิงป่าชายเลน 17,531.04 ไร่ | Blu Green Token (Blue Carbon)",
  description:
    "รายละเอียดโครงการอ้างอิงฟื้นฟูป่าชายเลน 17,531.04 ไร่ ภายใต้โครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ปี พ.ศ. 2565 แหล่งสร้าง Blue Carbon Credit ของ Blu Green Token",
});

export default function ThaiProjectsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema("th", [
          { name: "หน้าหลัก", thPath: "/" },
          { name: "โครงการอ้างอิง", thPath: "/projects" },
        ])}
      />
      <ProjectsPageView locale="th" />
    </>
  );
}
