import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/about",
  title: "เกี่ยวกับเรา (Siam TC) & นักลงทุนสัมพันธ์ | Blu Green Token",
  description:
    "รู้จักบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ผู้ออกโทเคน Blu Green Token ผู้เชี่ยวชาญด้านเทคโนโลยีสิ่งแวดล้อมและ Green Technology พร้อมช่องทางติดต่อ ir@siamtc.co.th",
});

export default function ThaiAboutPage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd
        data={buildBreadcrumbSchema("th", [
          { name: "หน้าหลัก", thPath: "/" },
          { name: "เกี่ยวกับเรา", thPath: "/about" },
        ])}
      />
      <AboutPageView locale="th" />
    </>
  );
}
