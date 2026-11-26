import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleRecord } from "@/data/articles";
import { Locale, localizePath } from "@/lib/site-config";

interface RelatedArticlesProps {
  locale: Locale;
  articles: ArticleRecord[];
}

export function RelatedArticles({ locale, articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-slate-900">
        {locale === "th" ? "บทความที่เกี่ยวข้องใน Blue Carbon Cluster" : "Related Articles in the Blue Carbon Cluster"}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {articles.map((article) => {
          const item = article.content[locale];
          return (
            <Link
              key={article.slug}
              href={localizePath(locale, `/articles/${article.slug}`)}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-300 hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                  {item.category}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-sky-700">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-600">{item.excerpt}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700">
                {locale === "th" ? "อ่านบทความ" : "Read article"}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
