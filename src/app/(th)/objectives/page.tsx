import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ObjectivesPageView } from "@/components/pages/ObjectivesPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/objectives",
  title: "วัตถุประสงค์โครงการ | Blu Green Token (BLU) & Green Technology",
  description:
    "เจตนารมณ์และวัตถุประสงค์ของ Blu Green Token ในการแก้ไขปัญหาการเปลี่ยนแปลงสภาพภูมิอากาศ ฟื้นฟูป่าชายเลน Blue Carbon และขับเคลื่อนธุรกิจ Green Technology โดย Siam TC",
});

export default function ThaiObjectivesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema("th", [
          { name: "หน้าหลัก", thPath: "/" },
          { name: "วัตถุประสงค์", thPath: "/objectives" },
        ])}
      />
      <ObjectivesPageView locale="th" />
    </>
  );
}
