import { BRAND, Locale, SITE_URL, canonicalUrl } from "./site-config";

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  thPath: string;
}

export interface ArticleSchemaInput {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  authorRole: string;
  keywords: string[];
  imagePath?: string;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: BRAND.name,
    legalName: BRAND.issuerTh,
    alternateName: ["BLU", "Siam TC", BRAND.issuerEn, "DITTO Blu Green Token"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/blu-logo.svg`,
    },
    knowsAbout: [
      "Blue Carbon",
      "Mangrove Carbon Credit",
      "ป่าชายเลน",
      "Token Carbon Credit",
      "T-VER",
      "TKX Chain",
    ],
    parentOrganization: {
      "@type": "Organization",
      name: BRAND.parentCompanyTh,
      alternateName: ["DITTO", "ดิทโต้", BRAND.parentCompanyEn, "Ditto (Thailand) PCL"],
      url: BRAND.parentWebsite,
      sameAs: [BRAND.parentWebsite],
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "investor relations",
      email: BRAND.email,
      telephone: BRAND.phoneE164,
      areaServed: "TH",
      availableLanguage: ["Thai", "English"],
    },
  };
}

export function buildWebSiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: `${BRAND.name} (${BRAND.parentShort})`,
    inLanguage: locale === "th" ? "th-TH" : "en-US",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildFinancialProductSchema(locale: Locale) {
  const isTh = locale === "th";
  const pageUrl = canonicalUrl(locale, "/");

  return {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    "@id": `${SITE_URL}/#blu-green-token`,
    name: `${BRAND.name} (${BRAND.symbol}) — ${BRAND.parentShort}`,
    url: pageUrl,
    description: isTh
      ? "โทเคนดิจิทัลเพื่อการลงทุน (Investment Token) ที่อ้างอิงคาร์บอนเครดิตป่าชายเลน (Blue Carbon / ป่าชายเลน Token Carbon Credit) แห่งแรกในไทยภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต. โดยกลุ่ม DITTO (บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน)) และ Siam TC ฟื้นฟูป่าชายเลน 17,531.04 ไร่ บนระบบ TKX Chain มูลค่าระดมทุน 480 ล้านบาท จำนวน 400 ล้านโทเคน อายุโครงการ 7 ปี"
      : "SEC Thailand-regulated environmental Investment Token (BLU) by DITTO (Ditto (Thailand) PCL) and Siam TC on TKX Chain supporting 17,531.04 rai of mangrove reforestation and Blue Carbon credit generation in Thailand. THB 480 million offering across 400 million tokens over a 7-year project term.",
    category: isTh
      ? "โทเคนดิจิทัลเพื่อการลงทุน (Investment Token)"
      : "Digital Investment Token",
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "Thailand",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "THB",
      availability: "https://schema.org/InStock",
      url: canonicalUrl(locale, "/prospectus"),
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Parent Group",
        value: `${BRAND.parentShort} — ${BRAND.parentCompanyTh}`,
      },
      {
        "@type": "PropertyValue",
        name: "Token Symbol",
        value: BRAND.symbol,
      },
      {
        "@type": "PropertyValue",
        name: "Regulator",
        value: isTh ? BRAND.regulatorTh : BRAND.regulatorEn,
      },
      {
        "@type": "PropertyValue",
        name: "Blockchain Network",
        value: BRAND.blockchain,
      },
      {
        "@type": "PropertyValue",
        name: "Total Offering Size",
        value: isTh ? BRAND.raiseAmountTh : BRAND.raiseAmountEn,
      },
      {
        "@type": "PropertyValue",
        name: "Total Token Supply",
        value: isTh ? BRAND.totalSupplyTh : BRAND.totalSupplyEn,
      },
      {
        "@type": "PropertyValue",
        name: "Project Term",
        value: isTh ? "7 ปี" : "7 years",
      },
      {
        "@type": "PropertyValue",
        name: "Mangrove Reference Area",
        value: isTh ? BRAND.mangroveAreaTh : BRAND.mangroveAreaEn,
      },
      {
        "@type": "PropertyValue",
        name: "Return Distribution Window",
        value: isTh ? BRAND.returnWindowTh : BRAND.returnWindowEn,
      },
      {
        "@type": "PropertyValue",
        name: "Unsold Credit Protection Rate",
        value: isTh ? BRAND.fallbackRateTh : BRAND.fallbackRateEn,
      },
    ],
  };
}

export function buildFaqSchema(items: FaqSchemaItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(locale: Locale, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(locale, item.thPath),
    })),
  };
}

export function buildArticleSchema(article: ArticleSchemaInput, locale: Locale) {
  const url = canonicalUrl(locale, `/articles/${article.slug}`);
  const imageUrl = article.imagePath
    ? `${SITE_URL}${article.imagePath}`
    : `${SITE_URL}/opengraph-image`;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: article.title,
    description: article.description,
    image: [imageUrl],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: locale === "th" ? "th-TH" : "en-US",
    keywords: article.keywords.join(", "),
    author: {
      "@type": "Person",
      name: article.authorName,
      jobTitle: article.authorRole,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}
