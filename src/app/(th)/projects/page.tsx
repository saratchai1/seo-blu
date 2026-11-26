import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProjectsPageView } from "@/components/pages/ProjectsPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/projects",
  title: "โครงการอ้างอิงป่าชายเลน 17,531.04 ไร่ โดยกลุ่ม DITTO | Blu Green Token",
  description:
    "รายละเอียดโครงการอ้างอิงฟื้นฟูป่าชายเลน 17,531.04 ไร่ (เกือบ 2 หมื่นไร่) โดยกลุ่ม DITTO และ Siam TC เพื่อสร้าง Blue Carbon Credit สำหรับโทเคน Blu Green Token",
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
