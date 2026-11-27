import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Trees } from "lucide-react";
import { BRAND, Locale, assetPath, localizePath } from "@/lib/site-config";
import { SecDisclaimerBanner } from "@/components/SecDisclaimerBanner";
import { BlueCarbonTimelineExplorer } from "@/components/BlueCarbonTimelineExplorer";

interface ProjectsPageViewProps {
  locale: Locale;
}

export function ProjectsPageView({ locale }: ProjectsPageViewProps) {
  const isTh = locale === "th";

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          {isTh ? "โครงการอ้างอิง" : "Reference Projects"}
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {isTh
            ? "โครงการอ้างอิงฟื้นฟูป่าชายเลน 17,531.04 ไร่ เพื่อสร้าง Blue Carbon Credit"
            : "17,531.04 Rai Mangrove Reference Project for Blue Carbon Credits"}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {isTh ? BRAND.projectFrameworkTh : BRAND.projectFrameworkEn}
        </p>
      </header>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/images/mangrove-ecosystem-hero.svg")}
          alt={
            isTh
              ? "พื้นที่โครงการฟื้นฟูป่าชายเลนอ้างอิง 17,531.04 ไร่ แหล่งสร้าง Blue Carbon Credit ของ Blu Green Token"
              : "17,531.04 rai mangrove reforestation reference area for Blu Green Token Blue Carbon credits"
          }
          width={800}
          height={520}
          className="h-auto w-full border-b border-slate-100"
        />
        <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500">
              <MapPin className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              {isTh ? "ขนาดพื้นที่รวม" : "Total Area"}
            </p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">
              {isTh ? BRAND.mangroveAreaTh : BRAND.mangroveAreaEn}
            </p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500">
              <Trees className="h-4 w-4 text-sky-600" aria-hidden="true" />
              {isTh ? "ประเภทคาร์บอนเครดิต" : "Carbon Credit Type"}
            </p>
            <p className="mt-1 text-xl font-bold text-slate-900">Blue Carbon Credit</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500">
              <ShieldCheck className="h-4 w-4 text-sky-600" aria-hidden="true" />
              {isTh ? "ผู้ดำเนินโครงการ (กลุ่ม DITTO)" : "Project Operator (DITTO Group)"}
            </p>
            <p className="mt-1 text-base font-bold text-slate-900">
              {isTh
                ? `${BRAND.issuerTh} (กลุ่ม ${BRAND.parentShort})`
                : `${BRAND.issuerEn} (${BRAND.parentShort} Group)`}
            </p>
          </div>
        </div>
      </div>

      <BlueCarbonTimelineExplorer locale={locale} />

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-slate-900">
          {isTh
            ? "บทบาทของป่าชายเลนต่อการกักเก็บ Blue Carbon และผลตอบแทนผู้ถือโทเคน"
            : "Role of Mangrove Restoration in Blue Carbon & Investor Returns"}
        </h2>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
          {isTh
            ? "เป้าหมายหลักของโครงการคือการฟื้นฟูและบำรุงรักษาป่าชายเลนให้สมบูรณ์อย่างต่อเนื่องตลอดอายุโครงการ 7 ปี เพื่อสร้างคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit) ซึ่งเป็นแหล่งที่มาของผลตอบแทนสำหรับผู้ถือโทเคน Blu Green Token (BLU) ในช่วงปีที่ 5 ถึงปีที่ 7 ควบคู่กับการสร้างผลกระทบเชิงบวกต่อสิ่งแวดล้อม สังคม และชุมชนท้องถิ่น"
            : "The core goal is restoring and maintaining healthy mangrove forests across the 7-year project term to generate verified Blue Carbon credits—the underlying source of token holder returns in Years 5 to 7—while uplifting coastal communities and ecosystems."}
        </p>
        <div className="pt-2">
          <Link
            href={localizePath(locale, "/articles/mangrove-carbon-credit-tver-mrv-thailand")}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
          >
            {isTh ? "อ่านขั้นตอนการตรวจวัด MRV และมาตรฐาน T-VER" : "Read about T-VER & MRV Verification"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <SecDisclaimerBanner locale={locale} />
    </div>
  );
}
