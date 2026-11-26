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
    "Blu Green Token | โทเคนดิจิทัลเพื่อการลงทุน คาร์บอนเครดิตป่าชายเลน (Blue Carbon)",
  description:
    "ร่วมฟื้นฟูป่าชายเลน 17,531.04 ไร่ กับ Blu Green Token โทเคนดิจิทัลเพื่อการลงทุนด้านสิ่งแวดล้อมและ Blue Carbon ภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต.",
  keywords: [
    "Blu Green Token",
    "BLU",
    "Blue Carbon",
    "บลูคาร์บอน",
    "คาร์บอนเครดิตป่าชายเลน",
    "โทเคนดิจิทัลเพื่อการลงทุน",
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
