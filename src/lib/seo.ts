import type { Metadata } from "next";
import { BRAND, Locale, SITE_URL, localizePath } from "./site-config";

interface BuildPageMetadataOptions {
  locale: Locale;
  thPath: string;
  title: string;
  description: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  imagePath?: string;
}

export function buildPageMetadata({
  locale,
  thPath,
  title,
  description,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  imagePath = "/opengraph-image",
}: BuildPageMetadataOptions): Metadata {
  const thUrl = `${SITE_URL}${localizePath("th", thPath)}`;
  const enUrl = `${SITE_URL}${localizePath("en", thPath)}`;
  const canonicalUrl = locale === "th" ? thUrl : enUrl;
  const ogImageUrl = imagePath.startsWith("http") ? imagePath : `${SITE_URL}${imagePath}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        th: thUrl,
        en: enUrl,
        "x-default": thUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BRAND.name,
      locale: locale === "th" ? "th_TH" : "en_US",
      alternateLocale: locale === "th" ? ["en_US"] : ["th_TH"],
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      ...(type === "article" && authors ? { authors } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
