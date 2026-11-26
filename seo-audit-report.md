# Technical SEO Audit Report: `blufinance.co` (Blu Green Token)

> **Audit Scope Note:** เนื่องจากใน workspace ปัจจุบัน (`/Users/kong/seo-blu`) ยังไม่มีโค้ดเบสเดิมของ `blufinance.co` เอกสารฉบับนี้จึงเป็นการตรวจสอบแบบ **Read-Only Live Technical SEO Audit** จากเว็บไซต์จริง `https://blufinance.co` (เก็บข้อมูลเมื่อ 2026-11-27 จากหน้าและบทความทั้งหมดที่เผยแพร่ รวม 34 HTML URLs และ 9 Sub-sitemaps) พร้อมเทียบกับข้อมูลอ้างอิงกลางใน [blu-green-token-reference.md](file:///Users/kong/seo-blu/docs/blu-green-token-reference.md) เพื่อใช้เป็นฐานในการปรับปรุงและสร้างต้นแบบเว็บ Next.js ใน Repository นี้

---

## Executive Summary & Critical Fixes Needed First

เว็บไซต์จริง `https://blufinance.co` ปัจจุบันทำงานบน **WordPress + Elementor + Polylang + Yoast SEO** และแม้จะมีหน้าหลักทั้งภาษาไทย/อังกฤษครบพอสมควร แต่พบปัญหาเชิงเทคนิคและ SEO สำคัญที่กระทบทั้งการไต่เก็บข้อมูล (Crawlability), การจัดอันดับคำค้นหาแบรนด์/Blue Carbon, และความสอดคล้องด้านข้อมูลการลงทุน:

### ลำดับความสำคัญของการแก้ไข (Prioritized Action Plan)

| ระดับ | ปัญหาที่พบ (Critical Issue) | ผลกระทบ (SEO & Compliance Impact) | แนวทางแก้ไข (Remediation) |
| :--- | :--- | :--- | :--- |
| **P0** | **`/robots.txt` ว่างเปล่า (0 bytes)** และ **`/sitemap.xml` มีเพียง 1 URL** ขัดแย้งกับ Yoast `/sitemap_index.xml` | Crawler ที่เรียก `/sitemap.xml` โดยตรงจะเห็นแค่หน้าแรกหน้าเดียว และไม่มี `Sitemap:` directive ใน `robots.txt` | ลบ/แทนที่ไฟล์ static `/sitemap.xml` ให้ redirect/รวมเป็น Sitemap เดียวที่สมบูรณ์ และเพิ่ม `robots.txt` ที่ระบุ `Sitemap:` ชัดเจน |
| **P0** | **Index Bloat จาก CPT และ Demo Theme** (`wdt_headers`, `wdt_footers`, `wdt_listings`, `author`, `listing-tag`) | URLs ของ Elementor header/footer และ demo portfolio (`human-recourse`, `app-development`) เปิดให้ Google Index (`index, follow`) กว่า 29 URLs ทำให้เสีย Crawl Budget และความน่าเชื่อถือ | ปิดการแสดงผลใน Search / ตั้ง `noindex` และนำออกจาก Sitemap สำหรับ `wdt_headers`, `wdt_footers`, `wdt_listings`, `listing-category`, `listing-tag`, `author` |
| **P0** | **หน้าแรกทั้ง TH (`/`) และ EN (`/en/main-en/`) ไม่มี `<h1>` เลย (`h1_count = 0`)** และลำดับหัวข้อกระโดด (`h5 -> h4 -> h2`) | Search Engine ขาดสัญญาณหัวข้อหลัก (Primary Topic Signal) ของหน้าสำคัญที่สุด | กำหนดให้มี `<h1>` เพียง 1 จุดต่อหน้า และจัดลำดับ `<h1> -> <h2> -> <h3>` ตามหลัก Semantic HTML |
| **P0** | **หน้าแรก TH และ EN ใช้ `<title>` ภาษาอังกฤษเหมือนกันเป๊ะ** (`Blu Green Token \| Investment Token Carbon Credit Thailand`) และขาดคำว่า **"Blue Carbon"** บนหน้าแรก | หน้าแรกภาษาไทยเสียโอกาสติดอันดับคีย์เวิร์ดไทย (`โทเคนดิจิทัลเพื่อการลงทุน`, `คาร์บอนเครดิตป่าชายเลน`, `Blue Carbon`) | แยก Title/Description ภาษาไทยและภาษาอังกฤษให้ตรงตามเป้าหมาย SEO พร้อมเชื่อมโยง `Blu Green Token` และ `Blue Carbon` |
| **P1** | **ขาด `<meta name="description">` ถึง 27 จาก 32 หน้า/บทความ** (คิดเป็น 84%) | Google จะสุ่มตัดข้อความในหน้ามาแสดงแทน ทำให้อัตราคลิก (CTR) ลดลง | เขียน Meta Description เฉพาะหน้าให้ครบทุกหน้าและทุกบทความ (120–160 ตัวอักษร) |
| **P1** | **`hreflang` ไม่สมบูรณ์**: ขาด `x-default` ทุกหน้า, `/en/` redirect 301 ไป `/en/main-en/`, และบทความคู่ TH/EN มี `hreflang` ขาดช่วงหรือไม่สมมาตร | สัญญาณภาษาสับสน (เช่น `/en/โทเคนดิจิทัลกลุ่มความย.../` มีเนื้อหาไทยแต่ `lang="en-US"`) | จัดทำ URL `/en` สะอาด (ไม่ใช้ `-en` suffix), เพิ่ม `hreflang="x-default"`, และผูกคู่ `th <-> en` แบบ bidirectional |
| **P1** | **ขาด `FinancialProduct` และ `FAQPage` JSON-LD Schema** และ `Organization` ยังไม่มีข้อมูลบริษัท สยาม ทีซี เทคโนโลยี จำกัด (`ir@siamtc.co.th`, `02-517-5555`) | พลาด Rich Results (FAQ snippets) และ Knowledge Graph entity สำหรับ Investment Token ที่กำกับโดย ก.ล.ต. | เพิ่ม `FinancialProduct`, `Organization` (ฉบับสมบูรณ์), `FAQPage` (dynamic จาก Q&A), `Article` และ `BreadcrumbList` |
| **P1** | **รูปภาพไม่มี `alt` หรือมี `alt=""` จำนวนมาก** (หน้าโครงการอ้างอิงขาด/ว่าง 22 จาก 23 รูป, หน้าแรกว่าง 11 จาก 21 รูป) และพบรูป 404 ใน `post-sitemap.xml` (`green-tech.jpeg`) | เสียโอกาส Image Search และลด Accessibility รวมถึงเกิด Crawl Error จากรูป 404 | เติม `alt` ที่สื่อความหมายครบทุกรูป (สอดแทรก `Blue Carbon`, `ป่าชายเลน`, `Blu Green Token`) และลบรูปที่ 404 ออกจากเนื้อหา/sitemap |
| **P2** | **หน้าแรกและบทความยังไม่แสดงคำเตือนความเสี่ยงมาตรฐาน ก.ล.ต.** ในตำแหน่งท้ายบทความ/หน้าผลิตภัณฑ์ลงทุน | ไม่สอดคล้องกับแนวทาง SEC Compliance ใน `docs/blu-green-token-reference.md` | ฝัง Regulatory Disclaimer Banner มาตรฐานท้ายบทความการลงทุนและหน้าข้อมูลโทเคนทุกหน้า |

---

## 1. Framework, Tech Stack & Routing

จากการตรวจสอบ HTTP Headers, HTML source, และ WordPress REST API (`/wp-json/wp/v2/`):

* **Web Server:** `nginx` (HTTP/2)
* **CMS & Core:** **WordPress** (REST API เปิดสาธารณะ มี Pages เผยแพร่ 20 หน้า และ Posts เผยแพร่ 12 บทความ)
* **Active Theme:** `blutoken` (`/wp-content/themes/blutoken/`)
* **Page Builder & Add-ons:** `elementor`, `wedesigntech-elementor-addon`, `wedesigntech-portfolio`
* **SEO & Analytics Plugins:** `wordpress-seo` (**Yoast SEO**), `google-site-kit`
* **Multilingual Plugin:** **Polylang** (ภาษาหลัก `th` ที่ `/`, ภาษาอังกฤษ `en-US` ที่ `/en/`)
* **Other Detected Plugins:** `contact-form-7`, `wpforms-lite`, `foobox-image-lightbox`, `foogallery`, `goat-plus`, `goat-pro`

### Redirects & URL Routing Findings

| URL ที่ทดสอบ | Redirect Chain / HTTP Status | ข้อสังเกต |
| :--- | :--- | :--- |
| `http://blufinance.co/` | `301 -> https://blufinance.co/` (`200`) | ถูกต้อง (1 hop) |
| `https://www.blufinance.co/` | `301 -> https://blufinance.co/` (`200`) | ถูกต้อง (1 hop) |
| `http://www.blufinance.co/` | `301 -> https://www.blufinance.co/ -> 301 -> https://blufinance.co/` (`200`) | Redirect 2 ต่อ (ควรรวมเป็น 1 hop ไป non-www HTTPS) |
| `https://blufinance.co/en/` | `301 -> https://blufinance.co/en/main-en/` (`200`) | **ปัญหา:** `/en/` ควรเป็น Canonical English Homepage เอง ไม่ควร redirect ไป `/en/main-en/` |
| `https://blufinance.co/en/main-en/` | `200` (Canonical: `/en/main-en/`) | Slug `-en` ซ้ำซ้อนกับ prefix `/en/` ทุกหน้าย่อย (เช่น `/en/faq-en/`, `/en/about-us-en/`) |
| `https://blufinance.co/en/%e0%b9%82%e0%b8%97%e0%b9%80%e0%b8%84%e0%b8%99.../` | `200` (`lang="en-US"`, เนื้อหาเป็นภาษาไทย) | **ปัญหา:** บทความภาษาไทย ("โทเคนดิจิทัลกลุ่มความยั่งยืน") หลุดไปอยู่ใต้ `/en/` และซ้ำกับ `/sustainability-token-thailand/` |

---

## 2. Meta Tags & Heading Hierarchy (Page-by-Page Audit)

### 2.1 Pages Audit (TH & EN)

| URL | Title (ความยาว) | Meta Description (ความยาว) | H1 (จำนวน) | H2 / H3 | สถานะ & ปัญหาที่พบ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` (TH Home) | `Blu Green Token \| Investment Token Carbon Credit Thailand` (57) | 136 chars (TH) | **0** (`[]`) | 10 / 2 | **Critical:** ไม่มี `<h1>`, Title เป็น EN ซ้ำกับหน้า EN, ไม่มีคำว่า `Blue Carbon` บนหน้า |
| `/en/main-en/` (EN Home) | `Blu Green Token \| Investment Token Carbon Credit Thailand` (57) | 116 chars (EN) | **0** (`[]`) | 10 / 2 | **Critical:** ไม่มี `<h1>`, ลำดับเริ่มต้นที่ `h5`, Title ซ้ำกับหน้า TH, ไม่มี `Blue Carbon` |
| `/project-goals/` | `วัตถุประสงค์โครงการ - Blu Green Token` (37) | **ไม่มี (0)** | 1 | 4 / 2 | ขาด Meta Description |
| `/en/project-goals-en/` | `Project Objectives - Blu Green Token` (36) | **ไม่มี (0)** | 1 | 3 / 1 | ขาด Meta Description |
| `/underlying-assets/` | `โครงการอ้างอิง` (14) | 152 chars (TH) | 1 | 1 / 0 | Title สั้นเกินไป (ขาดชื่อแบรนด์), รูปขาด/ว่าง `alt` 22/23 รูป |
| `/en/underlying-assets-en/` | `Underlying Projects - Blu Green Token` (37) | **ไม่มี (0)** | 1 | 1 / 0 | ขาด Meta Description, รูปขาด/ว่าง `alt` 22/23 รูป |
| `/whitepaper/` | `Whitepaper - Blu Green Token` (28) | **ไม่มี (0)** | 1 | 2 / 0 | ขาด Meta Description, Title ใช้ภาษาอังกฤษซ้ำกับ EN |
| `/en/whitepaper-en/` | `Whitepaper - Blu Green Token` (28) | **ไม่มี (0)** | 1 | 2 / 0 | ขาด Meta Description, Title ซ้ำกับ TH |
| `/investor/` | `นักลงทุนสัมพันธ์ - Blu Green Token` (34) | **ไม่มี (0)** | 1 | 2 / 0 | ขาด Meta Description |
| `/en/investor-en/` | `Investor - Blu Green Token` (26) | **ไม่มี (0)** | 1 | 2 / 0 | ขาด Meta Description |
| `/about-us/` | `เกี่ยวกับเรา - Blu Green Token` (30) | **ไม่มี (0)** | 1 | 4 / 0 | ขาด Meta Description |
| `/en/about-us-en/` | `About Us - Blu Green Token` (26) | **ไม่มี (0)** | 1 | 4 / 0 | ขาด Meta Description |
| `/faq/` | `คำถามที่พบบ่อย (FAQ)` (20) | 136 chars (TH) | 1 | 2 / 0 | Title ขาดชื่อแบรนด์, ไม่มี `FAQPage` Schema |
| `/en/faq-en/` | `FAQ - Blu Green Token` (21) | **ไม่มี (0)** | 1 | 2 / 0 | ขาด Meta Description, ไม่มี `FAQPage` Schema |
| `/privacy-policy/` | `Privacy Policy - Blu Green Token` (32) | **ไม่มี (0)** | 1 | 1 / 0 | ขาด Meta Description, Title ซ้ำกับ EN |
| `/en/privacy-policy-en/` | `Privacy Policy - Blu Green Token` (32) | **ไม่มี (0)** | 1 | 1 / 0 | ขาด Meta Description |
| `/about-us/green-climate-technology/` | `Green & Climate Technology - Blu Green Token` (44) | **ไม่มี (0)** | 1 | 1 / 0 | ขาด Meta Description, ไม่มี `hreflang` |
| `/about-us/structural-design/` | `วิศวกรรมโครงสร้าง และงานออกแบบ - Blu Green Token` (48) | **ไม่มี (0)** | 1 | 1 / 0 | ขาด Meta Description, ไม่มี `hreflang` |
| `/about-us/telematics-engineering/` | `วิศวกรรม ระบบโทรมาตร - Blu Green Token` (38) | **ไม่มี (0)** | 1 | 1 / 0 | ขาด Meta Description, ไม่มี `hreflang` |
| `/about-us/planetarium/` | `ท้องฟ้าจำลองและนิทรรศการ - Blu Green Token` (42) | **ไม่มี (0)** | 1 | 6 / 0 | ขาด Meta Description, ไม่มี `hreflang` |

### 2.2 Blog Posts Audit (12 Published Posts)

| URL | Title (ความยาว) | Meta Desc | H1 (จำนวน) | `Blue Carbon` | ปัญหาที่พบ |
| :--- | :--- | :---: | :---: | :---: | :--- |
| `/what-is-blu-green-token/` | `BLU Green Token คืออะไร ? - Blu Green Token` (43) | 140 chars | **2** (`BLU Green Token...`) | 0 | **มี H1 ซ้ำ 2 อัน**, `hreflang` ชี้ไปหน้า Carbon Credits, ไม่มี SEC disclaimer |
| `/en/what-are-carbon-credits/` | `What are Carbon Credits? - Blu Green Token` (42) | **ไม่มี** | 1 | 1 | ขาด Meta Description, `hreflang` ว่าง (`[]`) |
| `/carbon-credits/` | `Carbon Credits คืออะไร ? - Blu Green Token` (42) | **ไม่มี** | 1 | 1 | ขาด Meta Description, `hreflang` ว่าง (`[]`) |
| `/blu-green-token-thailand/` | `บทวิเคราะห์ InnovestX - Blu Green Token` (39) | **ไม่มี** | 1 | 0 | ขาด Meta Description |
| `/en/innovestx-research/` | `InnovestX Research - Blu Green Token` (36) | **ไม่มี** | 1 | 0 | ขาด Meta Description |
| `/sustainability-token-thailand/` | `โทเคนดิจิทัลกลุ่มความยั่งยืน - Blu Green Token` (46) | **ไม่มี** | 1 | 0 | ขาด Meta Description, `hreflang` ว่าง (`[]`) |
| `/en/sustainability-tokens/` | `Sustainability Tokens - Blu Green Token` (39) | **ไม่มี** | 1 | 0 | ขาด Meta Description, `hreflang` ว่าง (`[]`) |
| `/en/โทเคนดิจิทัลกลุ่มความย.../` | `โทเคนดิจิทัลกลุ่มความยั่งยืน - Blu Green Token` (46) | **ไม่มี** | 1 | 0 | บทความไทยอยู่ใต้ `/en/` (`lang="en-US"`), ซ้ำกับบทความ TH |
| `/icma-standard-esg-net-zero/` | `รู้จัก ICMA Standard - Blu Green Token` (38) | **ไม่มี** | 1 | 0 | ขาด Meta Description |
| `/en/understanding-the-icma-standard/` | `Understanding the ICMA Standard - Blu Green Token` (49) | **ไม่มี** | 1 | 0 | ขาด Meta Description |
| `/green-tech-sustainability/` | `GREEN & CLIMATE TECHNOLOGY - Blu Green Token` (44) | **ไม่มี** | 1 | 0 | ขาด Meta Description, Title ซ้ำกับ EN |
| `/en/green-climate-technology/` | `GREEN & CLIMATE TECHNOLOGY - Blu Green Token` (44) | **ไม่มี** | 1 | 0 | ขาด Meta Description, Title ซ้ำกับ TH |

---

## 3. International SEO (`hreflang` & Localization)

1. **ขาด `hreflang="x-default"` ทุกหน้าทั้งเว็บไซต์ (0 จาก 34 URLs)**
2. **การจับคู่ `hreflang` ไม่สมมาตร (Non-reciprocal) ในบทความ:**
   * `/what-is-blu-green-token/` ชี้ `hreflang="en"` ไปยัง `/en/what-are-carbon-credits/` แต่หน้าปลายทาง `/en/what-are-carbon-credits/` **ไม่มี tag `hreflang` กลับมา** (`hreflangs: []`) และหัวข้อก็ไม่ตรงกัน
   * `/carbon-credits/` (TH) และ `/en/what-are-carbon-credits/` (EN) ไม่ได้เชื่อม `hreflang` หากัน
   * `/sustainability-token-thailand/` (TH) และ `/en/sustainability-tokens/` (EN) ไม่ได้เชื่อม `hreflang` หากัน แถมมีโพสต์ไทยหลงไปอยู่ใต้ `/en/` อีก 1 โพสต์
3. **`html lang` และ `og:locale`:** หน้า TH ใช้ `lang="th"` / `og:locale="th_TH"` และหน้า EN ใช้ `lang="en-US"` / `og:locale="en_US"` ยกเว้นโพสต์ไทยที่อยู่ใต้ `/en/` ซึ่งแสดง `lang="en-US"` ผิดภาษา

---

## 4. Crawlability, Indexing, Sitemaps & Image `alt` Audit

### 4.1 `robots.txt` & Conflicting Sitemaps

* **`https://blufinance.co/robots.txt`**: HTTP `200` แต่ **ขนาด 0 bytes (ว่างเปล่า)** ไม่มีกฎคุม bot และไม่มี `Sitemap:` ชี้ไปที่ Sitemap index
* **`https://blufinance.co/sitemap.xml`**: เป็นไฟล์ static ที่มี URL เดียวคือ `https://blufinance.co/` (`lastmod: 2026-07-01`) ซึ่งขัดแย้งกับ **`/sitemap_index.xml`** ของ Yoast SEO
* **Yoast `/sitemap_index.xml` มี Sitemap ย่อย 9 ไฟล์ โดย 6 ไฟล์เป็น Index Bloat:**

| Sub-sitemap | จำนวน URL หน้า/Archive | Image URLs | Spot-check สถานะ & Robots | การประเมิน |
| :--- | :---: | :---: | :--- | :--- |
| `page-sitemap.xml` | 20 | 80 | `200` / `index, follow` | เก็บไว้ (ปรับปรุง slug & meta) |
| `post-sitemap.xml` | 12 | 17 | `200` / `index, follow` (**พบรูป 404: `green-tech.jpeg`**) | เก็บไว้และลบรูป 404 |
| `category-sitemap.xml` | 2 | 0 | `200` / `index, follow` | พิจารณา `index` เฉพาะหมวดหมู่ที่มีเนื้อหาครบ |
| `wdt_headers-sitemap.xml` | 2 | 4 | `200` / `index, follow` (`/wdt_headers/header-side-navigation/`) | **Bloat — ต้องตั้ง `noindex` & ปิดใน Sitemap** |
| `wdt_footers-sitemap.xml` | 3 | 3 | `200` / `index, follow` (`/wdt_footers/career-footer/`) | **Bloat — ต้องตั้ง `noindex` & ปิดใน Sitemap** |
| `wdt_listings-sitemap.xml` | 13 | 12 | `200` / `index, follow` (`/listings/human-recourse/`) | **Theme Demo Bloat — ต้องลบ/ปิด `noindex`** |
| `wdt_listings_category-sitemap.xml` | 3 | 0 | Theme demo taxonomy | **Theme Demo Bloat — ปิด `noindex`** |
| `wdt_listings_amenity-sitemap.xml` | 5 | 0 | Theme demo tags (สะกดผิด `acesss`) | **Theme Demo Bloat — ปิด `noindex`** |
| `author-sitemap.xml` | 3 | 0 | `200` / `index, follow` (`/author/cm0056/` ฯลฯ) | **Bloat — ปิด Author Archive หรือตั้ง `noindex`** |

### 4.2 Image `alt` Audit

* **หน้าแรก TH (`/`)**: จาก 21 รูป มี `alt=""` ว่างถึง **11 รูป** (52%) รวมถึงโลโก้ `Blu-Green-Token_Logo-01-scaled.png` และภาพ `amazon-rainforest.jpg`
* **หน้าแรก EN (`/en/main-en/`)**: จาก 20 รูป มี `alt=""` ว่าง **11 รูป** (55%)
* **หน้าโครงการอ้างอิง (`/underlying-assets/` และ `/en/underlying-assets-en/`)**: จาก 23 รูปต่อหน้า **ขาด attribute `alt` โดยสิ้นเชิง 17 รูป** และ **`alt=""` ว่าง 5 รูป** (มีรูปที่มีคำอธิบายเพียง 1 จาก 23 รูป = ขาดคำอธิบาย 95.7%)
* **หน้าภายในและบทความอื่น ๆ**: เฉลี่ยมีรูป `alt=""` ว่าง 5–12 รูปต่อหน้า (ส่วนใหญ่มาจาก header/footer และภาพประกอบบทความ)

---

## 5. Structured Data (JSON-LD Schema)

ปัจจุบัน Yoast SEO สร้าง JSON-LD `@graph` อัตโนมัติประกอบด้วย `WebPage`, `BreadcrumbList`, `WebSite` (พร้อม `SearchAction`), `Organization` (ข้อมูลพื้นฐาน) และ `Article` + `Person` บนหน้าบทความ แต่ยังขาดโครงสร้างสำคัญสำหรับธุรกิจโทเคนดิจิทัลเพื่อการลงทุน:

1. **ไม่มี `FinancialProduct` Schema ในทุกหน้าของเว็บไซต์** — ขาดรายละเอียดสินค้าการลงทุน (Blu Green Token / BLU, กำกับดูแลโดยสำนักงาน ก.ล.ต., TKX Chain, มูลค่าระดมทุน 480 ล้านบาท, 400 ล้านโทเคน, อายุโครงการ 7 ปี, สิทธิผลตอบแทนปีที่ 5–7 และกลไกคุ้มครองร้อยละ 3.00 ต่อปี)
2. **ไม่มี `FAQPage` Schema บนหน้า `/faq/` และ `/en/faq-en/`** — ทำให้ไม่เกิด FAQ Rich Results ในหน้าค้นหา
3. **`Organization` Schema ยังไม่ครบถ้วน** — ระบุเพียง `name: "Blu Green Token"` และ `logo` โดยยังไม่มีชื่อนิติบุคคลผู้ออกโทเคน (**บริษัท สยาม ทีซี เทคโนโลยี จำกัด / Siam TC Technology Co., Ltd.**), อีเมลนักลงทุนสัมพันธ์ (`ir@siamtc.co.th`), และโทรศัพท์ (`+66 2517 5555`)
4. **`Article` Schema บนบทความยังมีข้อมูลน้อย** — เช่น `/what-is-blu-green-token/` แสดง `"wordCount": 70` และไม่มีเนื้อหา E-E-A-T ของผู้เขียน/ทีมผู้เชี่ยวชาญ

---

## 6. การปรับใช้ในโปรโตไทป์ Next.js (`seo-blu`)

ต้นแบบเว็บไซต์ Next.js App Router (Bilingual TH/EN) ที่สร้างใน Repository นี้ ได้ออกแบบเพื่อแก้ปัญหาจาก Audit ข้างต้นครบทุกจุด:

* **Routing & Localization สะอาด:** ใช้ Dual Root Layout (`<html lang="th">` ที่ `/` และ `<html lang="en">` ที่ `/en`) ปราศจาก redirect 301 ไป `/en/main-en/` และไม่มี `-en` suffix ที่ซ้ำซ้อน
* **Metadata & International SEO ครบถ้วน:** ทุกหน้ามี `<title>` และ `<meta name="description">` เฉพาะภาษา ไม่ซ้ำกัน, Self-referencing `canonical`, `hreflang` สมมาตรทั้ง `th`, `en`, `x-default`, และคำหลัก `Blu Green Token` + `Blue Carbon` ตาม [blu-green-token-reference.md](file:///Users/kong/seo-blu/docs/blu-green-token-reference.md)
* **Semantic HTML & Image Alt:** บังคับโครงสร้าง `<h1>` เพียง 1 จุดต่อหน้า (`h1 -> h2 -> h3`) และกำหนด `alt` เชิงบรรยายให้ภาพทุกรูป 100%
* **JSON-LD ครบชุด:** `Organization` (Siam TC), `WebSite`, `FinancialProduct` บนหน้าหลักและหน้าหนังสือชี้ชวน, `FAQPage` (Dynamic จาก Q&A), และ `Article` + `BreadcrumbList` บนบทความทุกชิ้น
* **Clean Crawlability:** `robots.ts` และ `sitemap.ts` สร้างอัตโนมัติเฉพาะหน้า/บทความจริงทั้ง TH และ EN โดยไม่มี CPT/Demo bloat และไม่มีรูป 404
* **Blue Carbon Topic Cluster & SEC Compliance:** ระบบ `/articles` พร้อม Pillar Article หลัก (`what-is-blue-carbon-mangrove-carbon-credit`), สารบัญ (TOC), กล่องข้อมูลผู้เขียน (E-E-A-T), บทความที่เกี่ยวข้อง (Internal Linking), และแถบคำเตือนความเสี่ยงมาตรฐาน ก.ล.ต.
