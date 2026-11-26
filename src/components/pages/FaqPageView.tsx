import { FAQ_ENTRIES } from "@/data/faqs";
import { Locale } from "@/lib/site-config";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SecDisclaimerBanner } from "@/components/SecDisclaimerBanner";

interface FaqPageViewProps {
  locale: Locale;
}

export function FaqPageView({ locale }: FaqPageViewProps) {
  const isTh = locale === "th";
  const items = FAQ_ENTRIES.map((e) => ({
    question: e.question[locale],
    answer: e.answer[locale],
  }));

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
          {isTh ? "คำถามที่พบบ่อย (FAQ)" : "Frequently Asked Questions"}
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {isTh
            ? "คำถามที่พบบ่อยเกี่ยวกับ Blu Green Token (BLU) และ Blue Carbon"
            : "Frequently Asked Questions: Blu Green Token (BLU) & Blue Carbon"}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {isTh
            ? "รวมคำตอบสำหรับผู้ลงทุนเกี่ยวกับโครงสร้างโทเคน บนระบบ TKX Chain โครงการป่าชายเลน 17,531.04 ไร่ สิทธิผลตอบแทน และช่องทางติดต่อ Siam TC"
            : "Key investor questions covering TKX Chain tokenomics, the 17,531.04 rai mangrove reference project, Years 5–7 returns, and Siam TC Investor Relations."}
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          {isTh ? "ข้อมูลสำคัญสำหรับผู้ลงทุน" : "Key Investor Questions"}
        </h2>
        <FaqAccordion items={items} />
      </section>

      <SecDisclaimerBanner locale={locale} />
    </div>
  );
}
