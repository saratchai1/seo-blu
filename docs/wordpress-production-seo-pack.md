# WordPress Production SEO Pack for `blufinance.co`

> **วัตถุประสงค์:** ชุดโค้ดและเช็กลิสต์พร้อม Copy-Paste สำหรับทีมผู้ดูแลเว็บไซต์จริง `https://blufinance.co` (WordPress + Yoast SEO + Polylang + Elementor) เพื่อแก้ไขปัญหา P0/P1 จาก [seo-audit-report.md](file:///Users/kong/seo-blu/seo-audit-report.md) และดันชื่อ **DITTO** + **Blu Green Token** ให้ติดอันดับคำค้นหา **`ป่าชายเลน token carbon credit`** โดยคุมตัวเลขและคำเตือนความเสี่ยงตาม [blu-green-token-reference.md](file:///Users/kong/seo-blu/docs/blu-green-token-reference.md)

---

## 1. แก้ไข P0: `robots.txt`, Sitemap และปิด Index Bloat ใน Yoast SEO

### 1.1 แทนที่ `robots.txt` (ปัจจุบันว่าง 0 bytes)
อัปโหลดไฟล์ `robots.txt` ที่ Root หรือตั้งค่าผ่าน **Yoast SEO -> Tools -> File editor**:

```text
User-agent: *
Allow: /

Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php

Sitemap: https://blufinance.co/sitemap_index.xml
```

### 1.2 ลบไฟล์ Static `/sitemap.xml` เดิมที่ Root
* ปัจจุบัน `https://blufinance.co/sitemap.xml` เป็นไฟล์ static ที่มีเพียง 1 URL (`https://blufinance.co/`) ทำให้ชนกับ `/sitemap_index.xml` ของ Yoast SEO
* **วิธีแก้:** ลบ/ย้ายไฟล์ `sitemap.xml` ออกจาก `public_html/` (หรือทำ Redirect 301 จาก `/sitemap.xml` -> `/sitemap_index.xml`)

### 1.3 ปิด Index Bloat ใน Yoast SEO (`Settings -> Content types / Taxonomies / Archives`)
ตั้งค่า **"Show ... in search results" = OFF (`noindex`)** สำหรับรายการต่อไปนี้เพื่อกำจัด 29+ Demo/Layout URLs ออกจาก Sitemap และ Google Index:
* `wdt_headers` (`wdt_headers-sitemap.xml`) -> **OFF (`noindex`)**
* `wdt_footers` (`wdt_footers-sitemap.xml`) -> **OFF (`noindex`)**
* `wdt_listings` / Portfolios (`wdt_listings-sitemap.xml` เช่น `/listings/human-recourse/`) -> **OFF (`noindex`)** และลบหน้า Demo ของธีมออก
* `listing-category` & `listing-tag` (`wdt_listings_category-sitemap.xml`, `wdt_listings_amenity-sitemap.xml`) -> **OFF (`noindex`)**
* `Author archives` (`author-sitemap.xml`) -> **OFF (`noindex`)**

---

## 2. แก้ไข P0/P1: ตาราง Yoast SEO Title & Meta Description (TH & EN)

| เส้นทางบน `blufinance.co` | Yoast SEO Title (Copy-Paste) | Yoast Meta Description (Copy-Paste) |
| :--- | :--- | :--- |
| `/` (TH Home) | `Blu Green Token โดย DITTO \| โทเคนคาร์บอนเครดิตป่าชายเลน (Blue Carbon)` | `รู้จัก Blu Green Token (BLU) โทเคนคาร์บอนเครดิตป่าชายเลน (Token Carbon Credit) ภายใต้ ก.ล.ต. จากกลุ่ม DITTO & Siam TC ฟื้นฟูป่าชายเลน 17,531.04 ไร่ บนระบบ TKX Chain` |
| `/en/` (EN Home — ควรแก้ไม่ให้ redirect ไป `/en/main-en/`) | `Blu Green Token by DITTO \| Mangrove Blue Carbon Investment Token Thailand` | `Explore Blu Green Token (BLU) by DITTO & Siam TC—Thailand's SEC-regulated mangrove Blue Carbon Investment Token on TKX Chain backed by 17,531.04 rai of mangroves.` |
| `/project-goals/` | `วัตถุประสงค์โครงการ \| Blu Green Token โดยกลุ่ม DITTO & Siam TC` | `วัตถุประสงค์ของ Blu Green Token ในการแก้ไขปัญหาโลกร้อนด้วย Blue Carbon ป่าชายเลน 17,531.04 ไร่ และเทคโนโลยี Green Technology โดยกลุ่ม DITTO & Siam TC` |
| `/en/project-goals-en/` | `Project Objectives \| Blu Green Token by DITTO & Siam TC` | `How Blu Green Token combines DITTO & Siam TC's green technology with 17,531.04 rai of mangrove Blue Carbon restoration under SEC Thailand oversight.` |
| `/underlying-assets/` | `โครงการอ้างอิงป่าชายเลน 17,531.04 ไร่ โดยกลุ่ม DITTO \| Blu Green Token` | `รายละเอียดพื้นที่ป่าชายเลนอ้างอิง 17,531.04 ไร่ ภายใต้โครงการปลูกป่าชายเลนฯ ปี 2565 แหล่งสร้าง Blue Carbon Credit สำหรับผู้ถือโทเคน Blu Green Token` |
| `/en/underlying-assets-en/` | `17,531.04 Rai Mangrove Reference Project by DITTO \| Blu Green Token` | `Explore the 17,531.04 rai mangrove reforestation project operated by Siam TC (DITTO Group) generating verified Blue Carbon credits for Blu Green Token.` |
| `/whitepaper/` | `หนังสือชี้ชวนและ Filing \| Blu Green Token (BLU) ภายใต้ ก.ล.ต.` | `สรุปแบบแสดงรายการข้อมูล (Filing) และหนังสือชี้ชวนของ Blu Green Token มูลค่า 480 ล้านบาท 400 ล้านโทเคน อายุ 7 ปี บน TKX Chain พร้อมกลไกคุ้มครองร้อยละ 3.00 ต่อปี` |
| `/en/whitepaper-en/` | `Prospectus & Whitepaper \| Blu Green Token (BLU) SEC Thailand` | `Official overview of Blu Green Token (BLU): THB 480M offering, 400M tokens, 7-year term on TKX Chain, Years 5–7 Blue Carbon returns, and 3.00% p.a. protection.` |
| `/about-us/` | `เกี่ยวกับเรา (กลุ่ม DITTO & Siam TC) \| Blu Green Token` | `รู้จักกลุ่มบริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) และบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ผู้ออกโทเคน Blu Green Token ติดต่อ ir@siamtc.co.th` |
| `/en/about-us-en/` | `About Us (DITTO & Siam TC) \| Blu Green Token` | `Learn about Ditto (Thailand) PCL (DITTO) and Siam TC Technology Co., Ltd. (Siam TC), issuer of Thailand's mangrove Blue Carbon token (BLU). Contact ir@siamtc.co.th.` |
| `/faq/` | `คำถามที่พบบ่อย (FAQ) \| DITTO & Blu Green Token คาร์บอนเครดิตป่าชายเลน` | `รวมคำตอบเกี่ยวกับ DITTO, Siam TC และ Blu Green Token (BLU) พื้นที่ป่าชายเลน 17,531.04 ไร่ ระบบ TKX Chain ผลตอบแทนปีที่ 5–7 และคำเตือน ก.ล.ต.` |
| `/en/faq-en/` | `FAQ \| DITTO & Blu Green Token (BLU) Mangrove Carbon Credit Token` | `Frequently asked questions on DITTO, Siam TC, Blu Green Token (BLU), SEC Thailand oversight, TKX Chain, and the 17,531.04 rai mangrove Blue Carbon project.` |

---

## 3. แก้ไข P0/P1: Elementor Headings & Image `alt` Checklist

1. **เพิ่ม `<h1>` เพียง 1 จุดบนหน้าแรกทั้ง TH (`/`) และ EN (`/en/main-en/`):**
   * ปัจจุบันหน้าแรกทั้งสองภาษามี `<h1> = 0` และใช้ `<h5>` / `<h4>` แทน
   * **วิธีแก้ใน Elementor:** เปลี่ยน Headline หลักใน Hero Section ของหน้าแรก TH เป็น tag **`H1`**:
     > `Blu Green Token (BLU) โดย DITTO: โทเคนคาร์บอนเครดิตป่าชายเลน (Blue Carbon)`
   * หน้า `/what-is-blu-green-token/` ปัจจุบันมี `<h1>` ซ้ำ 2 จุด ให้คงไว้เฉพาะหัวข้อบทความ 1 จุด (อีกจุดเปลี่ยนเป็น `<p>` หรือ `<h2>`)
2. **เติม Image `alt` ที่หน้าโครงการอ้างอิง (`/underlying-assets/`) และหน้าแรก:**
   * หน้า `/underlying-assets/` ขาด `alt` 17 รูป และว่าง 5 รูป ให้เติม `alt` เชิงบรรยายทุกภาพ เช่น `"พื้นที่ฟื้นฟูป่าชายเลนอ้างอิง 17,531.04 ไร่ สร้าง Blue Carbon Credit ของ Blu Green Token โดย DITTO และ Siam TC"`
   * ลบรูป `https://blufinance.co/wp-content/uploads/2024/12/green-tech.jpeg` ที่คืน `404` ออกจากโพสต์เพื่อให้หายจาก `post-sitemap.xml`

---

## 4. Ready-to-Paste JSON-LD Structured Data

### 4.1 `Organization` (Siam TC + `parentOrganization: DITTO`) + `FinancialProduct` (วางในหน้าหลัก `/`)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://blufinance.co/#siamtc-ditto-org",
      "name": "Blu Green Token",
      "legalName": "บริษัท สยาม ทีซี เทคโนโลยี จำกัด",
      "alternateName": ["BLU", "Siam TC", "Siam TC Technology Co., Ltd.", "DITTO Blu Green Token"],
      "url": "https://blufinance.co/",
      "knowsAbout": ["Blue Carbon", "Mangrove Carbon Credit", "ป่าชายเลน", "Token Carbon Credit", "T-VER", "TKX Chain"],
      "parentOrganization": {
        "@type": "Organization",
        "name": "บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO)",
        "alternateName": ["DITTO", "ดิทโต้", "Ditto (Thailand) Public Company Limited"],
        "url": "https://www.dittothailand.com",
        "sameAs": ["https://www.dittothailand.com"]
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "investor relations",
        "email": "ir@siamtc.co.th",
        "telephone": "+66-2-517-5555",
        "areaServed": "TH",
        "availableLanguage": ["Thai", "English"]
      }
    },
    {
      "@type": "FinancialProduct",
      "@id": "https://blufinance.co/#blu-green-token",
      "name": "Blu Green Token (BLU) — DITTO",
      "url": "https://blufinance.co/",
      "description": "โทเคนดิจิทัลเพื่อการลงทุน (Investment Token) ที่อ้างอิงคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit) แห่งแรกในไทยภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต. โดยกลุ่ม DITTO และบริษัท สยาม ทีซี เทคโนโลยี จำกัด ฟื้นฟูป่าชายเลน 17,531.04 ไร่ บนระบบ TKX Chain มูลค่าระดมทุน 480 ล้านบาท 400 ล้านโทเคน อายุโครงการ 7 ปี",
      "category": "โทเคนดิจิทัลเพื่อการลงทุน (Investment Token)",
      "provider": {
        "@id": "https://blufinance.co/#siamtc-ditto-org"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Thailand"
      },
      "additionalProperty": [
        { "@type": "PropertyValue", "name": "Parent Group", "value": "DITTO — บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน)" },
        { "@type": "PropertyValue", "name": "Token Symbol", "value": "BLU" },
        { "@type": "PropertyValue", "name": "Regulator", "value": "สำนักงาน ก.ล.ต. (SEC Thailand)" },
        { "@type": "PropertyValue", "name": "Blockchain Network", "value": "TKX Chain" },
        { "@type": "PropertyValue", "name": "Total Offering Size", "value": "480 ล้านบาท (480,000,000 บาท)" },
        { "@type": "PropertyValue", "name": "Total Token Supply", "value": "400 ล้านโทเคน (400,000,000 โทเคน)" },
        { "@type": "PropertyValue", "name": "Project Term", "value": "7 ปี" },
        { "@type": "PropertyValue", "name": "Mangrove Reference Area", "value": "17,531.04 ไร่" },
        { "@type": "PropertyValue", "name": "Return Window", "value": "ปีที่ 5 ถึงปีที่ 7" },
        { "@type": "PropertyValue", "name": "Unsold Credit Protection Rate", "value": "ร้อยละ 3.00 ต่อปี" }
      ]
    }
  ]
}
</script>
```

### 4.2 `FAQPage` JSON-LD (วางในหน้า `/faq/`)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "DITTO เกี่ยวข้องกับ Blu Green Token และโครงการโทเคนคาร์บอนเครดิตป่าชายเลนในไทยอย่างไร?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) เป็นบริษัทแม่ของบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ผู้ออกโทเคนดิจิทัลเพื่อการลงทุน Blu Green Token (BLU) ภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต. โดยนำโครงการฟื้นฟูป่าชายเลน 17,531.04 ไร่ มาสร้างคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit)"
      }
    },
    {
      "@type": "Question",
      "name": "Blu Green Token (BLU) ทำงานบนบล็อกเชนใด และระดมทุนเท่าไร?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ดำเนินการธุรกรรมผ่านสัญญาอัจฉริยะบนระบบ TKX Chain มูลค่าระดมทุน 480 ล้านบาท จำนวน 400 ล้านโทเคน อายุโครงการ 7 ปี นับตั้งแต่วันสิ้นสุดการเสนอขายต่อประชาชนเป็นครั้งแรก (ICO)"
      }
    },
    {
      "@type": "Question",
      "name": "ผู้ถือโทเคน BLU ได้รับผลตอบแทนช่วงใด และกรณีขายคาร์บอนเครดิตได้ไม่ตามแผนงานมีกลไกคุ้มครองอย่างไร?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ผู้ถือโทเคนมีสิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิในช่วงปีที่ 5 ถึงปีที่ 7 และกรณีขายคาร์บอนเครดิตได้ไม่ตามแผนงาน ผู้ลงทุนมีสิทธิได้รับผลตอบแทนทบต้นสะสมในอัตราร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนตามสัดส่วนของคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผนงาน"
      }
    }
  ]
}
</script>
```

---

## 5. แก้ไข `hreflang` และเชื่อมโยง Cross-Domain (`dittothailand.com` ↔ `blufinance.co`)

1. **Polylang:**
   * ยกเลิกการ Redirect `/en/` -> `/en/main-en/` โดยตั้งหน้า `/en/` เป็น Static Front Page ภาษาอังกฤษ
   * ลบโพสต์ภาษาไทยที่หลุดไปอยู่ใต้ `/en/%e0%b9%82%e0%b8%97%e0%b9%80%e0%b8%84%e0%b8%99.../` และจับคู่ Polylang `th <-> en` ให้ครบทุกโพสต์ (`/what-is-blu-green-token/`, `/carbon-credits/`, `/sustainability-token-thailand/`)
   * เพิ่ม `hreflang="x-default"` ชี้กลับมาที่ URL ภาษาไทยของหน้านั้น
2. **Cross-Domain Entity Signal (`dittothailand.com` ↔ `blufinance.co`):**
   * บน `dittothailand.com`: ใส่ลิงก์เชื่อมมายัง `https://blufinance.co/` และบทความ `Blue Carbon` ด้วย Anchor Text ที่มีคำว่า `Blu Green Token` และ `คาร์บอนเครดิตป่าชายเลน (Blue Carbon)`
   * บน `blufinance.co`: ใส่ลิงก์อ้างอิงกลับไปยัง `https://www.dittothailand.com` ในหน้า `/about-us/` และ Footer พร้อมคำเตือนความเสี่ยงมาตรฐาน ก.ล.ต. ท้ายบทความการลงทุนทุกหน้า:
     > *"คำเตือน: การลงทุนในสินทรัพย์ดิจิทัลมีความเสี่ยง ผู้ลงทุนต้องทำความเข้าใจลักษณะสินค้า เงื่อนไขผลตอบแทน และความเสี่ยงก่อนตัดสินใจลงทุน"*
