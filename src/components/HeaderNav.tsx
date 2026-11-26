"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { Locale, NAV_ITEMS, assetPath, getSwitchLocalePath } from "@/lib/site-config";

interface HeaderNavProps {
  locale: Locale;
}

export function HeaderNav({ locale }: HeaderNavProps) {
  const pathname = usePathname() || (locale === "th" ? "/" : "/en");
  const [open, setOpen] = useState(false);
  const targetLocale: Locale = locale === "th" ? "en" : "th";
  const switchHref = getSwitchLocalePath(pathname, targetLocale);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={locale === "th" ? "/" : "/en"} className="flex items-center gap-2 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/blu-logo.svg")}
            alt="Blu Green Token (BLU) — Blue Carbon Mangrove Investment Token Logo"
            width={180}
            height={44}
            className="h-9 w-auto"
          />
        </Link>

        <nav
          aria-label={locale === "th" ? "เมนูหลัก" : "Main Navigation"}
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const href = locale === "th" ? item.thPath : item.enPath;
            const label = locale === "th" ? item.thLabel : item.enLabel;
            const isActive =
              href === "/" || href === "/en"
                ? pathname === href
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={item.key}
                href={href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-sky-50 text-sky-700 font-semibold"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={targetLocale}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === "th" ? "EN" : "TH"}</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={locale === "th" ? "เปิดเมนู" : "Toggle menu"}
            aria-expanded={open}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label={locale === "th" ? "เมนูมือถือ" : "Mobile Navigation"}
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const href = locale === "th" ? item.thPath : item.enPath;
              const label = locale === "th" ? item.thLabel : item.enLabel;
              return (
                <Link
                  key={item.key}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-700"
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
