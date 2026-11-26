import { ShieldAlert } from "lucide-react";
import { Locale, SEC_DISCLAIMER } from "@/lib/site-config";

interface SecDisclaimerBannerProps {
  locale: Locale;
}

export function SecDisclaimerBanner({ locale }: SecDisclaimerBannerProps) {
  return (
    <aside
      aria-label={locale === "th" ? "คำเตือนความเสี่ยงการลงทุน" : "Investment Risk Disclaimer"}
      className="rounded-2xl border border-amber-300 bg-amber-50/90 p-5 text-amber-950 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
            {locale === "th" ? "ข้อกำหนดด้านการสื่อสารการลงทุน (SEC Compliance)" : "SEC Investment Risk Disclaimer"}
          </p>
          <p className="text-sm font-medium leading-relaxed">{SEC_DISCLAIMER[locale]}</p>
        </div>
      </div>
    </aside>
  );
}
