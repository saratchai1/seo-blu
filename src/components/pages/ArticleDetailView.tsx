import Link from "next/link";
import { Calendar, ChevronRight, Clock, User } from "lucide-react";
import { ArticleRecord, getRelatedArticles } from "@/data/articles";
import { Locale, assetPath, localizePath } from "@/lib/site-config";
import { TableOfContents } from "@/components/TableOfContents";
import { AuthorBio } from "@/components/AuthorBio";
import { RelatedArticles } from "@/components/RelatedArticles";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SecDisclaimerBanner } from "@/components/SecDisclaimerBanner";

interface ArticleDetailViewProps {
  locale: Locale;
  article: ArticleRecord;
}

export function ArticleDetailView({ locale, article }: ArticleDetailViewProps) {
  const isTh = locale === "th";
  const item = article.content[locale];
  const related = getRelatedArticles(article.relatedSlugs);
  const formattedDate = new Date(article.updatedAt).toLocaleDateString(
    isTh ? "th-TH" : "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <article className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500"
      >
        <Link href={localizePath(locale, "/")} className="hover:text-sky-700">
          {isTh ? "หน้าหลัก" : "Home"}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href={localizePath(locale, "/articles")} className="hover:text-sky-700">
          {isTh ? "บทความ" : "Articles"}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="text-slate-800">{item.category}</span>
      </nav>

      {/* Header */}
      <header className="space-y-5">
        <span className="inline-block rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-800">
          {item.category}
        </span>

        <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
          {item.title}
        </h1>

        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">{item.excerpt}</p>

        <div className="flex flex-wrap items-center gap-4 border-y border-slate-200 py-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
            <User className="h-4 w-4 text-sky-700" aria-hidden="true" />
            {item.authorName}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-sky-700" aria-hidden="true" />
            {isTh ? `อัปเดตล่าสุด: ${formattedDate}` : `Updated: ${formattedDate}`}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-sky-700" aria-hidden="true" />
            {item.readingTime}
          </span>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(article.heroImage)}
            alt={item.heroImageAlt}
            width={800}
            height={520}
            className="h-auto w-full"
          />
        </figure>
      </header>

      {/* TOC */}
      <TableOfContents
        locale={locale}
        items={item.sections.map((s) => ({ id: s.id, heading: s.heading }))}
      />

      {/* Body Sections */}
      <div className="space-y-10">
        {item.sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">{sec.heading}</h2>

            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-slate-700">
                {p}
              </p>
            ))}

            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="list-disc space-y-2 pl-6 text-base text-slate-700">
                {sec.bullets.map((b, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {b}
                  </li>
                ))}
              </ul>
            )}

            {sec.image && (
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(sec.image.src)}
                  alt={sec.image.alt}
                  width={800}
                  height={420}
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
                  {sec.image.caption}
                </figcaption>
              </figure>
            )}

            {sec.table && (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-700"}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Article FAQ Section */}
      {item.faqs.length > 0 && (
        <section className="space-y-4 border-t border-slate-200 pt-8">
          <h2 className="text-2xl font-bold text-slate-900">
            {isTh ? "คำถามที่พบบ่อยเกี่ยวกับบทความนี้ (FAQ)" : "Frequently Asked Questions"}
          </h2>
          <FaqAccordion items={item.faqs} />
        </section>
      )}

      {/* E-E-A-T Author Bio */}
      <AuthorBio
        locale={locale}
        name={item.authorName}
        role={item.authorRole}
        bio={item.authorBio}
      />

      {/* Related Articles */}
      <RelatedArticles locale={locale} articles={related} />

      {/* Regulatory Disclaimer Banner */}
      <SecDisclaimerBanner locale={locale} />
    </article>
  );
}
