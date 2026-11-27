import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Leaf, ShieldCheck, Trees } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { BRAND, Locale, assetPath, localizePath } from "@/lib/site-config";
import { SecDisclaimerBanner } from "@/components/SecDisclaimerBanner";
import { BlueCarbonTimelineExplorer } from "@/components/BlueCarbonTimelineExplorer";

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  const isTh = locale === "th";

  const metrics = isTh
    ? [
        { label: "มูลค่าการระดมทุน", value: "480 ล้านบาท", sub: "480,000,000 บาท" },
        { label: "จำนวนโทเคนทั้งหมด", value: "400 ล้าน BLU", sub: "บนระบบ TKX Chain" },
        { label: "ขนาดพื้นที่ป่าชายเลน", value: "17,531.04 ไร่", sub: "แหล่ง Blue Carbon Credit" },
        { label: "อายุโครงการ", value: "7 ปี", sub: "ผลตอบแทนช่วงปีที่ 5–7" },
      ]
    : [
        { label: "Total Offering", value: "THB 480M", sub: "THB 480,000,000" },
        { label: "Total Supply", value: "400M BLU", sub: "Smart Contract on TKX Chain" },
        { label: "Mangrove Area", value: "17,531.04 Rai", sub: "Blue Carbon Reference Sink" },
        { label: "Project Term", value: "7 Years", sub: "Return Window: Years 5–7" },
      ];

  const pillar = ARTICLES[0];
  const pillarData = pillar.content[locale];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-950 via-slate-900 to-emerald-950 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200">
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              {isTh
                ? "โดยกลุ่ม DITTO & Siam TC · ภายใต้สำนักงาน ก.ล.ต. · TKX Chain"
                : "By DITTO & Siam TC · Regulated by SEC Thailand · TKX Chain"}
            </span>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {isTh
                ? "Blu Green Token (BLU) โดย DITTO: โทเคนคาร์บอนเครดิตป่าชายเลน (Blue Carbon Token)"
                : "Blu Green Token (BLU) by DITTO: Thailand’s Mangrove Blue Carbon Token"}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {isTh
                ? "โทเคนดิจิทัลเพื่อการลงทุนที่อ้างอิงคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit) แห่งแรกในไทยภายใต้สำนักงาน ก.ล.ต. โดยกลุ่ม DITTO และบริษัท สยาม ทีซี เทคโนโลยี จำกัด เชื่อมโยงการลงทุนบน TKX Chain สู่โครงการฟื้นฟูป่าชายเลน 17,531.04 ไร่ (เกือบ 2 หมื่นไร่)"
                : "Thailand’s SEC-regulated digital Investment Token backed by mangrove Blue Carbon credits from DITTO Group and Siam TC, connecting TKX Chain investment to 17,531.04 rai of mangrove reforestation with return rights in Years 5 to 7."}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={localizePath(locale, "/prospectus")}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                {isTh ? "ศึกษาหนังสือชี้ชวน (Prospectus)" : "Read Prospectus & Filing"}
              </Link>
              <Link
                href={localizePath(locale, `/articles/${pillar.slug}`)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                {isTh ? "Blue Carbon คืออะไร?" : "What Is Blue Carbon?"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/images/mangrove-ecosystem-hero.svg")}
              alt={
                isTh
                  ? "ระบบนิเวศป่าชายเลน 17,531.04 ไร่ แหล่งกักเก็บ Blue Carbon ของโครงการ Blu Green Token"
                  : "17,531.04 rai mangrove ecosystem generating Blue Carbon credits for Blu Green Token"
              }
              width={800}
              height={520}
              className="w-full rounded-2xl border border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {m.label}
              </p>
              <p className="mt-1.5 text-2xl font-extrabold text-sky-800">{m.value}</p>
              <p className="mt-1 text-xs text-slate-600">{m.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reference Project & ROI Protection */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
              <Trees className="h-4 w-4" aria-hidden="true" />
              {isTh ? "โครงการอ้างอิงด้านสิ่งแวดล้อม" : "Environmental Reference Project"}
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              {isTh
                ? "ฟื้นฟูป่าชายเลน 17,531.04 ไร่ เพื่อ Blue Carbon Credit"
                : "17,531.04 Rai Mangrove Restoration for Blue Carbon"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isTh ? BRAND.projectFrameworkTh : BRAND.projectFrameworkEn}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  {isTh
                    ? "มุ่งฟื้นฟูและบำรุงรักษาป่าชายเลนเพื่อสร้างคาร์บอนเครดิต (Blue Carbon Credit)"
                    : "Restores and maintains mangrove forests to generate verified Blue Carbon credits"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>
                  {isTh
                    ? "สร้างผลกระทบเชิงบวกต่อสิ่งแวดล้อม ระบบนิเวศชายฝั่ง และชุมชนท้องถิ่น"
                    : "Delivers measurable environmental, coastal ecosystem, and community co-benefits"}
                </span>
              </li>
            </ul>
            <div className="mt-6">
              <Link
                href={localizePath(locale, "/projects")}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
              >
                {isTh ? "ดูรายละเอียดโครงการอ้างอิง" : "Explore Reference Projects"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700">
              <Leaf className="h-4 w-4" aria-hidden="true" />
              {isTh ? "โครงสร้างผลตอบแทนและกลไกคุ้มครอง" : "Returns & Investor Protection"}
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              {isTh
                ? "สิทธิรับผลตอบแทนปีที่ 5–7 และคุ้มครองกรณีขายไม่ตามแผน"
                : "Years 5–7 Return Window & Unsold Credit Protection"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {isTh
                ? "แหล่งที่มาของผลตอบแทนมาจากสิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิ ในช่วงปีที่ 5 ถึงปีที่ 7 ของโครงการโทเคนดิจิทัล"
                : "Returns derive from net sales of reference Blue Carbon credits during Years 5 to 7 of the 7-year digital token project."}
            </p>
            <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              <p className="font-semibold text-slate-900">
                {isTh ? "กรณีขายคาร์บอนเครดิตได้ไม่ตามแผนงาน:" : "If Carbon Credit Sales Fall Below Plan:"}
              </p>
              <p className="mt-1 leading-relaxed">
                {isTh
                  ? "ผู้ลงทุนมีสิทธิได้รับผลตอบแทนทบต้นสะสมในอัตราร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนให้แก่ผู้ถือโทเคนดิจิทัล ตามสัดส่วนของคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผนงาน"
                  : "Investors are entitled to an accumulated compound return of 3.00% per annum together with return of initial principal in proportion to the unsold reference carbon credits."}
              </p>
            </div>
            <div className="mt-6">
              <Link
                href={localizePath(locale, "/faq")}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
              >
                {isTh ? "อ่านคำถามที่พบบ่อย (FAQ)" : "View Investor FAQ"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Blue Carbon & 7-Year Timeline Explorer */}
      <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <BlueCarbonTimelineExplorer locale={locale} />
      </div>

      {/* DITTO & Siam TC Mangrove Token Pioneer Section */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="rounded-3xl border border-emerald-200 bg-white p-7 shadow-sm sm:p-9">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {isTh
                  ? "DITTO × SIAM TC · MANGROVE TOKEN CARBON CREDIT"
                  : "DITTO × SIAM TC · MANGROVE TOKEN CARBON CREDIT"}
              </p>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {isTh
                  ? "DITTO & Siam TC: ผู้บุกเบิกโทเคนคาร์บอนเครดิตป่าชายเลน (Mangrove Token Carbon Credit) ในไทย"
                  : "DITTO & Siam TC: Pioneering Thailand’s Mangrove Carbon Credit Token"}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {isTh
                  ? "กลุ่มบริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) โดยบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) นำโครงการฟื้นฟูป่าชายเลนขนาดใหญ่ 17,531.04 ไร่ (เกือบ 2 หมื่นไร่) มาเป็นสินทรัพย์อ้างอิงในการออก Blu Green Token (BLU) เพื่อเปลี่ยนคาร์บอนเครดิตป่าชายเลน (Blue Carbon) เป็นโทเคนดิจิทัลเพื่อการลงทุนภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต."
                  : "Ditto (Thailand) PCL (DITTO), through its subsidiary Siam TC Technology Co., Ltd. (Siam TC), backs Blu Green Token (BLU) with 17,531.04 rai of mangrove reforestation—bridging coastal Blue Carbon credits and SEC-regulated Investment Tokens on TKX Chain."}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href={localizePath(locale, "/articles/ditto-mangrove-token-carbon-credit-thailand")}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                {isTh ? "อ่านบทความ DITTO ป่าชายเลน Token" : "Read DITTO Mangrove Token Guide"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={localizePath(locale, "/about")}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                {isTh ? "เกี่ยวกับ DITTO & Siam TC" : "About DITTO & Siam TC"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar Article Spotlight */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-3xl border border-sky-200 bg-gradient-to-r from-sky-50 to-emerald-50 p-7 sm:p-10">
          <span className="inline-block rounded-full bg-sky-700 px-3 py-1 text-xs font-bold text-white">
            {pillarData.category}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            {pillarData.title}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
            {pillarData.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={localizePath(locale, `/articles/${pillar.slug}`)}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-800"
            >
              {isTh ? "อ่านบทความเสาหลักฉบับเต็ม" : "Read Full Pillar Guide"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={localizePath(locale, "/articles")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              {isTh ? "คลังบทความ Blue Carbon ทั้งหมด" : "Browse All Articles"}
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <SecDisclaimerBanner locale={locale} />
      </div>
    </div>
  );
}
