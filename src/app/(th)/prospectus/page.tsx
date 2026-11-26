import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ProspectusPageView } from "@/components/pages/ProspectusPageView";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildFinancialProductSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/prospectus",
  title: "หนังสือชี้ชวน (Prospectus) & Filing | Blu Green Token (BLU)",
  description:
    "สรุปแบบแสดงรายการข้อมูล (Filing) และหนังสือชี้ชวนของ Blu Green Token มูลค่าระดมทุน 480 ล้านบาท 400 ล้านโทเคน อายุ 7 ปี บน TKX Chain ภายใต้สำนักงาน ก.ล.ต.",
});

export default function ThaiProspectusPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema("th", [
          { name: "หน้าหลัก", thPath: "/" },
          { name: "หนังสือชี้ชวน", thPath: "/prospectus" },
        ])}
      />
      <JsonLd data={buildFinancialProductSchema("th")} />
      <ProspectusPageView locale="th" />
    </>
  );
}
