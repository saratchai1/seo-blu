import Link from "next/link";
import { ArrowRight, Cpu, Globe2, Sprout } from "lucide-react";
import { BRAND, Locale, localizePath } from "@/lib/site-config";
import { SecDisclaimerBanner } from "@/components/SecDisclaimerBanner";

interface ObjectivesPageViewProps {
  locale: Locale;
}

export function ObjectivesPageView({ locale }: ObjectivesPageViewProps) {
  const isTh = locale === "th";

  const pillars = isTh
    ? [
        {
          icon: Globe2,
          title: "แก้ไขปัญหาการเปลี่ยนแปลงสภาพภูมิอากาศอย่างเป็นรูปธรรม",
          desc: "สนับสนุนการดูดซับก๊าซเรือนกระจกผ่านระบบนิเวศป่าชายเลนซึ่งเป็นแหล่งกักเก็บ Blue Carbon ที่มีประสิทธิภาพสูงกว่าป่าบก 3–5 เท่า",
        },
        {
          icon: Sprout,
          title: "ยกระดับการฟื้นฟูระบบนิเวศชายฝั่งและชุมชนท้องถิ่น",
          desc: "ภายใต้กรอบโครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ประจำปี พ.ศ. 2565 พื้นที่รวม 17,531.04 ไร่ ควบคู่การสร้างผลกระทบเชิงบวกต่อสิ่งแวดล้อมและชุมชน",
        },
        {
          icon: Cpu,
          title: "ผสาน Green Technology และสัญญาอัจฉริยะ TKX Chain",
          desc: "นำเทคโนโลยีของบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) มาใช้วัดผล ตรวจสอบ (MRV) และบริหารสิทธิของผู้ถือโทเคนภายใต้กรอบสำนักงาน ก.ล.ต.",
        },
      ]
    : [
        {
          icon: Globe2,
          title: "Measurable Climate Change Mitigation",
          desc: "Supports greenhouse gas sequestration through coastal mangrove ecosystems capable of storing 3–5x more soil carbon than terrestrial forests.",
        },
        {
          icon: Sprout,
          title: "Coastal Ecosystem & Community Co-Benefits",
          desc: "Operates under Thailand's 2022 Mangrove Reforestation for Carbon Credit Benefits Program across 17,531.04 rai with positive local impact.",
        },
        {
          icon: Cpu,
          title: "Green Technology Meets TKX Chain Smart Contracts",
          desc: "Combines Siam TC's environmental engineering and MRV telemetry with SEC Thailand-regulated digital token infrastructure.",
        },
      ];

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
          {isTh ? "วัตถุประสงค์โครงการ" : "Project Objectives"}
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {isTh
            ? "วัตถุประสงค์ของ Blu Green Token: พันธกิจลดโลกร้อนด้วย Blue Carbon และ Green Technology"
            : "Objectives of Blu Green Token: Scaling Mangrove Blue Carbon with Green Technology"}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {isTh
            ? `${BRAND.name} (${BRAND.symbol}) พัฒนาขึ้นโดย ${BRAND.issuerTh} เพื่อเปิดโอกาสให้ผู้ลงทุนมีส่วนร่วมในการฟื้นฟูสิ่งแวดล้อมควบคู่กับโครงสร้างการลงทุนที่โปร่งใสภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต.`
            : `${BRAND.name} (${BRAND.symbol}) was created by ${BRAND.issuerEn} to align SEC-regulated digital investment with verifiable coastal mangrove restoration.`}
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {pillars.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
            </div>
          );
        })}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">
          {isTh ? "ศึกษาข้อมูลเพิ่มเติมที่เกี่ยวข้อง" : "Continue Exploring"}
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={localizePath(locale, "/projects")}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-800"
          >
            {isTh ? "ดูพื้นที่ป่าชายเลน 17,531.04 ไร่" : "View 17,531.04 Rai Reference Project"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href={localizePath(locale, "/articles/what-is-blue-carbon-mangrove-carbon-credit")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {isTh ? "เจาะลึก Blue Carbon คืออะไร?" : "Read What Is Blue Carbon"}
          </Link>
        </div>
      </section>

      <SecDisclaimerBanner locale={locale} />
    </div>
  );
}
