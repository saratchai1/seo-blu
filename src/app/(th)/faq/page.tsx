import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { FaqPageView } from "@/components/pages/FaqPageView";
import { getLocalizedFaqs } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  locale: "th",
  thPath: "/faq",
  title: "คำถามที่พบบ่อย (FAQ) | Blu Green Token (BLU) & Blue Carbon",
  description:
    "รวมคำถามที่พบบ่อยเกี่ยวกับ Blu Green Token (BLU) การกำกับดูแลโดยสำนักงาน ก.ล.ต. TKX Chain พื้นที่ป่าชายเลน 17,531.04 ไร่ ผลตอบแทนปีที่ 5–7 และกลไกคุ้มครองร้อยละ 3.00 ต่อปี",
});

export default function ThaiFaqPage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(getLocalizedFaqs("th"))} />
      <JsonLd
        data={buildBreadcrumbSchema("th", [
          { name: "หน้าหลัก", thPath: "/" },
          { name: "คำถามที่พบบ่อย", thPath: "/faq" },
        ])}
      />
      <FaqPageView locale="th" />
    </>
  );
}
