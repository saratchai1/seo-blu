import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import { Locale, assetPath, localizePath } from "@/lib/site-config";
import { SecDisclaimerBanner } from "@/components/SecDisclaimerBanner";

interface ArticlesIndexViewProps {
  locale: Locale;
}

export function ArticlesIndexView({ locale }: ArticlesIndexViewProps) {
  const isTh = locale === "th";
  const pillar = ARTICLES.find((a) => a.isPillar) ?? ARTICLES[0];
  const clusters = ARTICLES.filter((a) => a.slug !== pillar.slug);
  const pillarItem = pillar.content[locale];

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
      <header className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          {isTh ? "คลังความรู้ Blue Carbon & Investment Token" : "Blue Carbon & Investment Token Knowledge Hub"}
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          {isTh
            ? "บทความเจาะลึก Blue Carbon คาร์บอนเครดิตป่าชายเลน และ Blu Green Token"
            : "Articles & Guides on Blue Carbon, Mangrove Credits, and Blu Green Token"}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">
          {isTh
            ? "รวมองค์ความรู้เชิงลึกด้านระบบนิเวศป่าชายเลน มาตรฐาน T-VER / MRV และโครงสร้างโทเคนดิจิทัลเพื่อการลงทุนภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต."
            : "In-depth guides covering coastal Blue Carbon science, T-VER MRV verification, and SEC-regulated digital investment token structures."}
        </p>
      </header>

      {/* Pillar Article Spotlight */}
      <section className="overflow-hidden rounded-3xl border border-sky-200 bg-white shadow-md">
        <div className="grid items-center lg:grid-cols-12">
          <div className="lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath(pillar.heroImage)}
              alt={pillarItem.heroImageAlt}
              width={800}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-4 p-6 sm:p-8 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {pillarItem.category}
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {pillarItem.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {pillarItem.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span>{pillarItem.authorName}</span>
              <span>•</span>
              <span>{pillarItem.readingTime}</span>
            </div>
            <div>
              <Link
                href={localizePath(locale, `/articles/${pillar.slug}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-800"
              >
                {isTh ? "อ่านบทความเสาหลัก" : "Read Pillar Article"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cluster Articles */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-slate-900">
          {isTh ? "บทความสนับสนุนใน Topic Cluster" : "Supporting Topic Cluster Articles"}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {clusters.map((article) => {
            const item = article.content[locale];
            return (
              <article
                key={article.slug}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-sky-300 hover:shadow-md"
              >
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(article.heroImage)}
                    alt={item.heroImageAlt}
                    width={800}
                    height={340}
                    className="h-48 w-full object-cover border-b border-slate-100"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-full bg-sky-50 px-3 py-1 font-semibold text-sky-700">
                        {item.category}
                      </span>
                      <span className="text-slate-500">{item.readingTime}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.excerpt}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href={localizePath(locale, `/articles/${article.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-700 hover:underline"
                  >
                    {isTh ? "อ่านต่อ" : "Read more"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <SecDisclaimerBanner locale={locale} />
    </div>
  );
}
