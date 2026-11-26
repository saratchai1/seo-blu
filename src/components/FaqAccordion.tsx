import { HelpCircle } from "lucide-react";
import type { FaqSchemaItem } from "@/lib/schema";

interface FaqAccordionProps {
  items: FaqSchemaItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <details
          key={item.question}
          open={idx === 0}
          className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition open:border-sky-200 open:bg-sky-50/30"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-slate-900">
            <span className="flex items-start gap-2.5 text-base">
              <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" aria-hidden="true" />
              <span>{item.question}</span>
            </span>
            <span className="text-lg font-bold text-slate-400 group-open:rotate-45 transition">+</span>
          </summary>
          <p className="mt-3 pl-7 text-sm leading-relaxed text-slate-700">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
