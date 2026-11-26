export type Locale = "th" | "en";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://blufinance.co";

export const TRAILING_SLASH = process.env.NEXT_PUBLIC_TRAILING_SLASH === "true";

export const BRAND = {
  name: "Blu Green Token",
  symbol: "BLU",
  domain: "blufinance.co",
  parentShort: "DITTO",
  parentCompanyTh: "บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO)",
  parentCompanyEn: "Ditto (Thailand) Public Company Limited (DITTO)",
  parentWebsite: "https://www.dittothailand.com",
  issuerTh: "บริษัท สยาม ทีซี เทคโนโลยี จำกัด",
  issuerEn: "Siam TC Technology Co., Ltd. (Siam TC)",
  regulatorTh:
    "สำนักงานคณะกรรมการกำกับหลักทรัพย์และตลาดหลักทรัพย์ (สำนักงาน ก.ล.ต. / SEC Thailand)",
  regulatorEn: "Securities and Exchange Commission, Thailand (SEC Thailand)",
  blockchain: "TKX Chain",
  raiseAmountTh: "480 ล้านบาท (480,000,000 บาท)",
  raiseAmountEn: "THB 480 Million (THB 480,000,000)",
  totalSupplyTh: "400 ล้านโทเคน (400,000,000 โทเคน)",
  totalSupplyEn: "400 Million Tokens (400,000,000 BLU)",
  projectTermTh: "7 ปี นับตั้งแต่วันสิ้นสุดการเสนอขายโทเคนดิจิทัลต่อประชาชนเป็นครั้งแรก (ICO) (เว้นแต่มีการต่ออายุโครงการ)",
  projectTermEn: "7 years from the end of the Initial Coin Offering (ICO) period (unless extended)",
  mangroveAreaTh: "17,531.04 ไร่",
  mangroveAreaEn: "17,531.04 rai",
  mangroveAreaNumber: 17531.04,
  returnWindowTh: "ปีที่ 5 ถึงปีที่ 7",
  returnWindowEn: "Years 5 to 7",
  fallbackRateTh: "ร้อยละ 3.00 ต่อปี",
  fallbackRateEn: "3.00% per annum",
  email: "ir@siamtc.co.th",
  phoneDisplay: "02-517-5555",
  phoneIntl: "+66 2517 5555",
  phoneE164: "+66-2-517-5555",
  projectFrameworkTh:
    "โครงการฟื้นฟูป่าชายเลนเพื่อระบบนิเวศที่ยั่งยืนของประเทศไทย ภายใต้โครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ประจำปี พ.ศ. 2565",
  projectFrameworkEn:
    "Thailand Sustainable Mangrove Ecosystem Restoration Project under the 2022 Mangrove Reforestation for Carbon Credit Benefits Program (B.E. 2565)",
} as const;

export const SEC_DISCLAIMER = {
  th: "คำเตือน: การลงทุนในสินทรัพย์ดิจิทัลมีความเสี่ยง ผู้ลงทุนต้องทำความเข้าใจลักษณะสินค้า เงื่อนไขผลตอบแทน และความเสี่ยงก่อนตัดสินใจลงทุน",
  en: "Disclaimer: Investing in digital assets involves high risk. Investors must thoroughly understand the product characteristics, return conditions, and associated risks before making an investment decision.",
} as const;

export interface NavItem {
  key: string;
  thPath: string;
  enPath: string;
  thLabel: string;
  enLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "home", thPath: "/", enPath: "/en", thLabel: "หน้าหลัก", enLabel: "Home" },
  {
    key: "objectives",
    thPath: "/objectives",
    enPath: "/en/objectives",
    thLabel: "วัตถุประสงค์",
    enLabel: "Objectives",
  },
  {
    key: "projects",
    thPath: "/projects",
    enPath: "/en/projects",
    thLabel: "โครงการอ้างอิง",
    enLabel: "Reference Projects",
  },
  {
    key: "prospectus",
    thPath: "/prospectus",
    enPath: "/en/prospectus",
    thLabel: "หนังสือชี้ชวน",
    enLabel: "Prospectus",
  },
  {
    key: "articles",
    thPath: "/articles",
    enPath: "/en/articles",
    thLabel: "บทความ",
    enLabel: "Articles",
  },
  {
    key: "about",
    thPath: "/about",
    enPath: "/en/about",
    thLabel: "เกี่ยวกับเรา",
    enLabel: "About Us",
  },
  {
    key: "faq",
    thPath: "/faq",
    enPath: "/en/faq",
    thLabel: "คำถามที่พบบ่อย",
    enLabel: "FAQ",
  },
];

export function localizePath(locale: Locale, thPath: string): string {
  const normalized = thPath === "/" ? "" : thPath.startsWith("/") ? thPath : `/${thPath}`;
  if (locale === "th") {
    return normalized || "/";
  }
  return normalized ? `/en${normalized}` : "/en";
}

export function getSwitchLocalePath(currentPathname: string, targetLocale: Locale): string {
  const clean = currentPathname === "/" ? "/" : currentPathname.replace(/\/+$/, "");
  const isCurrentlyEn = clean === "/en" || clean.startsWith("/en/");
  const baseTh = isCurrentlyEn ? clean.slice(3) || "/" : clean;
  return localizePath(targetLocale, baseTh);
}

export function canonicalUrl(locale: Locale, thPath: string): string {
  const localized = localizePath(locale, thPath);
  if (localized === "/") {
    return `${SITE_URL}/`;
  }
  const suffix = TRAILING_SLASH && !localized.endsWith("/") ? "/" : "";
  return `${SITE_URL}${localized}${suffix}`;
}
