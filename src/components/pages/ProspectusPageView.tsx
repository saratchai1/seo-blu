import Link from "next/link";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { BRAND, Locale, assetPath, localizePath } from "@/lib/site-config";
import { SecDisclaimerBanner } from "@/components/SecDisclaimerBanner";

interface ProspectusPageViewProps {
  locale: Locale;
}

export function ProspectusPageView({ locale }: ProspectusPageViewProps) {
  const isTh = locale === "th";

  const rows = isTh
    ? [
        ["ชื่อโทเคน", `${BRAND.name} (สัญลักษณ์: ${BRAND.symbol})`],
        ["ประเภทสินทรัพย์", "โทเคนดิจิทัลเพื่อการลงทุน (Investment Token) / โทเคนดิจิทัลเพื่ออนุรักษ์สิ่งแวดล้อมสินทรัพย์ป่าสมบูรณ์"],
        ["หน่วยงานกำกับดูแล", BRAND.regulatorTh],
        ["เทคโนโลยีบล็อกเชน", `สัญญาอัจฉริยะ (Smart Contract) บนระบบ ${BRAND.blockchain}`],
        ["มูลค่าการระดมทุน", BRAND.raiseAmountTh],
        ["จำนวนโทเคนทั้งหมด", BRAND.totalSupplyTh],
        ["อายุโครงการ", BRAND.projectTermTh],
        ["ขนาดพื้นที่ป่าชายเลนอ้างอิง", BRAND.mangroveAreaTh],
        ["แหล่งที่มาของผลตอบแทน", `สิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิ ในช่วง${BRAND.returnWindowTh}`],
        ["กรณีขายคาร์บอนเครดิตได้ไม่ตามแผนงาน", `ผลตอบแทนทบต้นสะสมในอัตรา${BRAND.fallbackRateTh} พร้อมเงินลงทุนเริ่มต้นคืนตามสัดส่วนของคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผนงาน`],
        ["ผู้ออกโทเคน / นักลงทุนสัมพันธ์", `${BRAND.issuerTh} (${BRAND.email} | ${BRAND.phoneDisplay})`],
      ]
    : [
        ["Token Name", `${BRAND.name} (Symbol: ${BRAND.symbol})`],
        ["Asset Type", "Digital Investment Token / Environmental Forest Conservation Digital Token"],
        ["Regulator", BRAND.regulatorEn],
        ["Blockchain Infrastructure", `Smart Contract on ${BRAND.blockchain}`],
        ["Total Offering Value", BRAND.raiseAmountEn],
        ["Total Token Supply", BRAND.totalSupplyEn],
        ["Project Term", BRAND.projectTermEn],
        ["Mangrove Reference Area", BRAND.mangroveAreaEn],
        ["Return Source", `Net proceeds from reference Blue Carbon credit sales during ${BRAND.returnWindowEn}`],
        ["Unsold Credit Protection", `Accumulated compound return of ${BRAND.fallbackRateEn} plus proportional return of initial principal for unsold reference credits`],
        ["Issuer / Investor Relations", `${BRAND.issuerEn} (${BRAND.email} | ${BRAND.phoneIntl})`],
      ];

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
          <FileCheck2 className="h-4 w-4" aria-hidden="true" />
          {isTh ? "แบบแสดงรายการข้อมูล (Filing) และหนังสือชี้ชวน" : "Filing & Prospectus Overview"}
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {isTh
            ? "หนังสือชี้ชวนและข้อมูลสำคัญทางการเงินของ Blu Green Token (BLU)"
            : "Blu Green Token (BLU) Prospectus & Key Offering Parameters"}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {isTh
            ? "สรุปสาระสำคัญของโครงการโทเคนดิจิทัลเพื่อการลงทุน Blu Green Token อ้างอิงตามแบบแสดงรายการข้อมูลการเสนอขายโทเคนดิจิทัล (Filing) และร่างหนังสือชี้ชวน"
            : "Official summary of key parameters for Blu Green Token (BLU) based on the digital token offering filing and prospectus."}
        </p>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
          <h2 className="text-lg font-bold text-slate-900">
            {isTh ? "ตารางสรุปข้อมูลโทเคนดิจิทัล (Tokenomics & Terms)" : "Tokenomics & Terms Summary"}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-slate-200">
              {rows.map(([k, v]) => (
                <tr key={k} className="hover:bg-slate-50/70">
                  <th className="w-1/3 px-6 py-4 font-semibold text-slate-900">{k}</th>
                  <td className="px-6 py-4 text-slate-700">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/images/tkx-tokenomics.svg")}
          alt={
            isTh
              ? "แผนภาพโครงสร้างโทเคน Blu Green Token 480 ล้านบาท 400 ล้านโทเคน บน TKX Chain"
              : "Blu Green Token (BLU) TKX Chain tokenomics diagram showing THB 480M offering and 400M tokens"
          }
          width={800}
          height={340}
          className="h-auto w-full rounded-xl"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href={localizePath(locale, "/faq")}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-800"
        >
          {isTh ? "ดูคำถามที่พบบ่อยเกี่ยวกับการลงทุน" : "Read Investor FAQ"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <SecDisclaimerBanner locale={locale} />
    </div>
  );
}
