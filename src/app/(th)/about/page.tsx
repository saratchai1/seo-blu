import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { AboutPageView } from "@/components/pages/AboutPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/about",
  title: "เกี่ยวกับเรา (กลุ่ม DITTO & Siam TC) | Blu Green Token",
  description:
    "รู้จักกลุ่ม DITTO (บมจ. ดิทโต้ (ประเทศไทย)) และบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ผู้ออกโทเคนคาร์บอนเครดิตป่าชายเลน Blu Green Token ติดต่อ ir@siamtc.co.th",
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
