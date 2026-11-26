import { Award } from "lucide-react";
import type { Locale } from "@/lib/site-config";

interface AuthorBioProps {
  locale: Locale;
  name: string;
  role: string;
  bio: string;
}

export function AuthorBio({ locale, name, role, bio }: AuthorBioProps) {
  return (
    <section
      aria-label={locale === "th" ? "ข้อมูลผู้เขียน" : "Author Information"}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <Award className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            {locale === "th" ? "ผู้จัดทำและตรวจสอบข้อมูล (E-E-A-T)" : "Verified Author & Subject Matter Team"}
          </p>
          <h3 className="text-base font-bold text-slate-900">{name}</h3>
          <p className="text-xs font-medium text-sky-700">{role}</p>
          <p className="pt-1 text-sm leading-relaxed text-slate-600">{bio}</p>
        </div>
      </div>
    </section>
  );
}
