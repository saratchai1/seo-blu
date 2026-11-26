import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ArticleDetailView } from "@/components/pages/ArticleDetailView";
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { buildPageMetadata } from "@/lib/seo";
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const item = article.content.en;

  return buildPageMetadata({
    locale: "en",
    thPath: `/articles/${article.slug}`,
    title: item.metaTitle,
    description: item.metaDescription,
    keywords: item.keywords,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: [item.authorName],
  });
}

export default async function EnglishArticleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const item = article.content.en;

  return (
    <>
      <JsonLd
        data={buildArticleSchema(
          {
            slug: article.slug,
            title: item.title,
            description: item.metaDescription,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            authorName: item.authorName,
            authorRole: item.authorRole,
            keywords: item.keywords,
          },
          "en"
        )}
      />
      <JsonLd
        data={buildBreadcrumbSchema("en", [
          { name: "Home", thPath: "/" },
          { name: "Articles", thPath: "/articles" },
          { name: item.title, thPath: `/articles/${article.slug}` },
        ])}
      />
      {item.faqs.length > 0 && <JsonLd data={buildFaqSchema(item.faqs)} />}
      <ArticleDetailView locale="en" article={article} />
    </>
  );
}
