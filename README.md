# Blu Green Token (`blufinance.co`) — DITTO & Siam TC Mangrove Blue Carbon Token

โปรโตไทป์เว็บไซต์ Next.js (App Router + TypeScript + Tailwind CSS v4) แบบสองภาษา (**TH / EN**) สำหรับโครงการ **Blu Green Token (BLU)** โดยกลุ่ม **DITTO (บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน))** และ **บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC)** พร้อมรายงานผลตรวจ **Technical SEO Audit** ของเว็บไซต์จริง (`https://blufinance.co`)

## Live Website (GitHub Pages)

- **หน้าหลักภาษาไทย (TH):** https://saratchai1.github.io/seo-blu/ — *Blu Green Token โดย DITTO | โทเคนคาร์บอนเครดิตป่าชายเลน (Blue Carbon Token)*
- **หน้าหลักภาษาอังกฤษ (EN):** https://saratchai1.github.io/seo-blu/en/ — *Blu Green Token by DITTO | Thailand Mangrove Carbon Credit Token*
- **DITTO ป่าชายเลน Token Carbon Credit (17,531.04 ไร่):** https://saratchai1.github.io/seo-blu/articles/ditto-mangrove-token-carbon-credit-thailand/
- **บทความเสาหลัก Blue Carbon คืออะไร:** https://saratchai1.github.io/seo-blu/articles/what-is-blue-carbon-mangrove-carbon-credit/
- **คำถามที่พบบ่อย (FAQ):** https://saratchai1.github.io/seo-blu/faq/
- **XML Sitemap:** https://saratchai1.github.io/seo-blu/sitemap.xml

## เอกสารอ้างอิงและรายงานสำคัญ

- **[docs/blu-green-token-reference.md](docs/blu-green-token-reference.md)** — Single Source of Truth สำหรับตัวเลขทางการเงิน (480 ล้านบาท / 400 ล้านโทเคน / อายุ 7 ปี), พื้นที่ป่าชายเลน 17,531.04 ไร่, กลไกผลตอบแทนปีที่ 5–7 / ร้อยละ 3.00 ต่อปี, ช่องทางติดต่อ Siam TC และคำเตือนความเสี่ยงมาตรฐาน ก.ล.ต.
- **[seo-audit-report.md](seo-audit-report.md)** — รายงาน Technical SEO Audit จากเว็บไซต์จริง `https://blufinance.co` (34 HTML URLs และ 9 Sub-sitemaps)

## จุดเด่นด้าน Technical SEO & Compliance

1. **Native Dual Root Layout (`<html lang="th">` และ `<html lang="en">`):**
   - เส้นทางภาษาไทยอยู่ที่ `/` (`/`, `/objectives`, `/projects`, `/prospectus`, `/articles`, `/about`, `/faq`)
   - เส้นทางภาษาอังกฤษอยู่ที่ `/en` (`/en`, `/en/objectives`, `/en/projects`, `/en/prospectus`, `/en/articles`, `/en/about`, `/en/faq`)
2. **Bilingual Metadata, Canonical & `hreflang`:**
   - ทุกหน้ามี `<title>`, `<meta name="description">`, `rel="canonical"`, Open Graph และ `hreflang` แบบสมมาตร (`th`, `en`, `x-default`)
3. **Structured Data (JSON-LD):**
   - `Organization` (บริษัท สยาม ทีซี เทคโนโลยี จำกัด / `ir@siamtc.co.th`), `WebSite`, `FinancialProduct` (BLU), `FAQPage` (Dynamic จาก `src/data/faqs.ts`), `Article` และ `BreadcrumbList`
4. **Blue Carbon Topic Cluster & Pillar Article:**
   - เทมเพลต `/articles/[slug]` พร้อมสารบัญ (TOC), กล่องข้อมูลผู้เขียน (E-E-A-T), Related Articles และแถบคำเตือนความเสี่ยง ก.ล.ต.
   - บทความเสาหลัก: `/articles/what-is-blue-carbon-mangrove-carbon-credit` (TH & EN)
5. **Clean Crawlability:**
   - `src/app/robots.ts` และ `src/app/sitemap.ts` ปราศจาก CPT / Theme Demo bloat

## การรันและทดสอบในเครื่อง

```bash
npm install
npm run dev      # http://localhost:3000 (TH) และ http://localhost:3000/en (EN)
npm run lint
npm run build
```
