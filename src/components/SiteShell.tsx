import Link from "next/link";
import type { ReactNode } from "react";
import { Mail, Phone } from "lucide-react";
import { HeaderNav } from "./HeaderNav";
import { BRAND, Locale, NAV_ITEMS, SEC_DISCLAIMER } from "@/lib/site-config";

interface SiteShellProps {
  locale: Locale;
  children: ReactNode;
}

export function SiteShell({ locale, children }: SiteShellProps) {
  const isTh = locale === "th";

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <HeaderNav locale={locale} />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-3">
              <p className="text-lg font-bold text-white">
                {BRAND.name} ({BRAND.symbol})
              </p>
              <p className="text-sm leading-relaxed text-slate-400">
                {isTh
                  ? "โทเคนดิจิทัลเพื่อการลงทุนที่อ้างอิงคาร์บอนเครดิตป่าชายเลน (Blue Carbon Token) แห่งแรกในไทยภายใต้ ก.ล.ต. โดยกลุ่ม DITTO และบริษัท สยาม ทีซี เทคโนโลยี จำกัด พื้นที่อ้างอิง 17,531.04 ไร่ บนระบบ TKX Chain"
                  : "Thailand's SEC-regulated mangrove Blue Carbon Investment Token on TKX Chain by DITTO Group and Siam TC Technology, backed by 17,531.04 rai of mangrove reforestation."}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-bold uppercase tracking-wider text-white">
                {isTh ? "โครงสร้างเว็บไซต์" : "Site Navigation"}
              </p>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={isTh ? item.thPath : item.enPath}
                      className="text-slate-400 transition hover:text-sky-300"
                    >
                      {isTh ? item.thLabel : item.enLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-bold uppercase tracking-wider text-white">
                {isTh ? "ผู้ออกโทเคน / นักลงทุนสัมพันธ์" : "Issuer & Investor Relations"}
              </p>
              <p className="text-sm font-medium text-white">
                {isTh ? BRAND.issuerTh : BRAND.issuerEn}
              </p>
              <p className="text-xs text-sky-300">
                {isTh ? `กลุ่มบริษัท ${BRAND.parentCompanyTh}` : `Parent Group: ${BRAND.parentCompanyEn}`}
              </p>
              <div className="space-y-1.5 text-sm text-slate-400">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <a href={`mailto:${BRAND.email}`} className="hover:text-sky-300">
                    {BRAND.email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>
                    {BRAND.phoneDisplay} / {BRAND.phoneIntl}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-xs leading-relaxed text-slate-400">
            <p className="font-medium text-amber-300">{SEC_DISCLAIMER[locale]}</p>
            <p className="mt-3 text-slate-500">
              © 2026 {BRAND.name} ({BRAND.domain}) · {isTh ? BRAND.issuerTh : BRAND.issuerEn}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
