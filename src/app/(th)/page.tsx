import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { HomePageView } from "@/components/pages/HomePageView";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildFinancialProductSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/",
  title:
    "Blu Green Token โดย DITTO | โทเคนคาร์บอนเครดิตป่าชายเลน (Blue Carbon Token)",
  description:
    "รู้จัก Blu Green Token (BLU) โทเคนคาร์บอนเครดิตป่าชายเลน (Token Carbon Credit) โครงการแรกในไทยภายใต้ ก.ล.ต. จากกลุ่ม DITTO & Siam TC ฟื้นฟูป่าชายเลน 17,531.04 ไร่ (เกือบ 2 หมื่นไร่)",
  keywords: [
    "DITTO",
    "ดิทโต้",
    "ป่าชายเลน token carbon credit",
    "โทเคนคาร์บอนเครดิต ป่าชายเลน",
    "Blu Green Token",
    "BLU",
    "Blue Carbon",
    "คาร์บอนเครดิตป่าชายเลน",
    "TKX Chain",
  ],
});

export default function ThaiHomePage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildWebSiteSchema("th")} />
      <JsonLd data={buildFinancialProductSchema("th")} />
      <HomePageView locale="th" />
    </>
  );
}
