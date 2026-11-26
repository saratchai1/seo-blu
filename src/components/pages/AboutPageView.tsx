import { Building2, Mail, Phone, ShieldCheck } from "lucide-react";
import { BRAND, Locale } from "@/lib/site-config";
import { SecDisclaimerBanner } from "@/components/SecDisclaimerBanner";

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const isTh = locale === "th";

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
      <header className="space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
          {isTh ? "เกี่ยวกับเรา" : "About Us"}
        </p>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {isTh
            ? `เกี่ยวกับกลุ่ม ${BRAND.parentShort} และ ${BRAND.issuerTh} (Siam TC) ผู้ออกโทเคน Blu Green Token`
            : `About ${BRAND.parentShort} Group & ${BRAND.issuerEn} — Issuer of Blu Green Token`}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {isTh
            ? `ความร่วมมือด้านเทคโนโลยีสิ่งแวดล้อมของกลุ่ม ${BRAND.parentCompanyTh} และ ${BRAND.issuerTh} (Siam TC) เพื่อพัฒนาโครงการฟื้นฟูป่าชายเลน 17,531.04 ไร่ และออกโทเคนดิจิทัลคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit) ภายใต้สำนักงาน ก.ล.ต.`
            : `Environmental and Green Technology leadership by ${BRAND.parentCompanyEn} and ${BRAND.issuerEn} powering 17,531.04 rai of mangrove restoration and Thailand's SEC-regulated Blue Carbon Investment Token.`}
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
          <Building2 className="h-6 w-6 text-sky-700" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">
            {isTh ? "ผู้ออกโทเคนและกลุ่มบริษัทแม่ (DITTO & Siam TC)" : "Issuer & Parent Group (DITTO & Siam TC)"}
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">
            {isTh
              ? `${BRAND.issuerTh} (Siam TC) ในกลุ่ม ${BRAND.parentCompanyTh} เป็นผู้พัฒนาโครงการ Blu Green Token (BLU) โทเคนดิจิทัลเพื่อการลงทุนและอนุรักษ์สิ่งแวดล้อมสินทรัพย์ป่าสมบูรณ์ บนระบบสัญญาอัจฉริยะ TKX Chain`
              : `${BRAND.issuerEn} (Siam TC), part of ${BRAND.parentCompanyEn}, is the developer and issuer of Blu Green Token (BLU), a digital Investment Token built on TKX Chain smart contracts.`}
          </p>
          <p className="text-xs text-slate-500">
            <a
              href={BRAND.parentWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sky-700 hover:underline"
            >
              {BRAND.parentWebsite}
            </a>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
          <ShieldCheck className="h-6 w-6 text-emerald-600" aria-hidden="true" />
          <h2 className="text-xl font-bold text-slate-900">
            {isTh ? "ติดต่อฝ่ายนักลงทุนสัมพันธ์ (IR)" : "Investor Relations Contact"}
          </h2>
          <div className="space-y-2 text-sm text-slate-700">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-sky-700 hover:underline">
                {BRAND.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span>
                {BRAND.phoneDisplay} / {BRAND.phoneIntl}
              </span>
            </p>
          </div>
        </div>
      </section>

      <SecDisclaimerBanner locale={locale} />
    </div>
  );
}
