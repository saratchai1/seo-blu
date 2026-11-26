import { List } from "lucide-react";
import type { Locale } from "@/lib/site-config";

interface TocItem {
  id: string;
  heading: string;
}

interface TableOfContentsProps {
  locale: Locale;
  items: TocItem[];
}

export function TableOfContents({ locale, items }: TableOfContentsProps) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label={locale === "th" ? "สารบัญบทความ" : "Table of Contents"}
      className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5"
    >
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
        <List className="h-4 w-4 text-sky-700" aria-hidden="true" />
        <span>{locale === "th" ? "สารบัญเนื้อหา" : "Table of Contents"}</span>
      </div>
      <ol className="space-y-2 text-sm text-slate-700">
        {items.map((item, idx) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex items-baseline gap-2 transition hover:text-sky-700 hover:underline"
            >
              <span className="font-semibold text-sky-700">{idx + 1}.</span>
              <span>{item.heading}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
