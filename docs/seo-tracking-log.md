# Daily BLU & DITTO SEO Tracking Log

> **อ้างอิงข้อมูลกลาง:** [blu-green-token-reference.md](file:///Users/kong/seo-blu/docs/blu-green-token-reference.md) · **รายงาน Audit เว็บจริง:** [seo-audit-report.md](file:///Users/kong/seo-blu/seo-audit-report.md)
> บันทึกผลการตรวจสอบอัตโนมัติประจำวันสำหรับเว็บไซต์ทดลอง (`https://saratchai1.github.io/seo-blu/`) และสถานะ Technical SEO ของเว็บไซต์จริง (`https://blufinance.co/`)

---

## 2026-11-27 08:46 (Asia/Bangkok) — Test Run #1 (Baseline)

### 1. สถานะความพร้อมของ URLs (Live HTTP Health Check)

| URL | HTTP Status | ขนาด (Bytes) | หมายเหตุ |
| :--- | :---: | :---: | :--- |
| `https://saratchai1.github.io/seo-blu/` | `200` | 74,258 | ปกติ (TH Home + DITTO & BLU) |
| `https://saratchai1.github.io/seo-blu/en/` | `200` | 61,619 | ปกติ (EN Home) |
| `https://saratchai1.github.io/seo-blu/articles/ditto-mangrove-token-carbon-credit-thailand/` | `200` | 97,284 | ปกติ (บทความเป้าหมาย DITTO) |
| `https://saratchai1.github.io/seo-blu/articles/what-is-blue-carbon-mangrove-carbon-credit/` | `200` | 120,355 | ปกติ (บทความเสาหลัก Blue Carbon) |
| `https://saratchai1.github.io/seo-blu/faq/` | `200` | 79,155 | ปกติ (FAQ + `FAQPage` Schema) |
| `https://saratchai1.github.io/seo-blu/sitemap.xml` | `200` | 9,392 | ปกติ |
| `https://saratchai1.github.io/seo-blu/robots.txt` | `200` | 159 | ปกติ (`Sitemap:` ครบถ้วน) |
| `https://blufinance.co/robots.txt` | `200` | **0** | **ยังว่างเปล่า (P0 ยังไม่ถูกแก้ไข)** |
| `https://blufinance.co/sitemap.xml` | `200` | **263** | **ยังมีเพียง 1 URL (`lastmod: 2026-07-01`) (P0 ยังไม่ถูกแก้ไข)** |

---

### 2. การตรวจจับใน Google Search (Search Visibility Check)

| คำค้นหา (Query) | ผลการตรวจจับจาก Web Search |
| :--- | :--- |
| `site:saratchai1.github.io/seo-blu` | **พบในผลค้นหาแล้ว (Indexed)** — แสดงผลเนื้อหาเกี่ยวกับ Blu Green Token (BLU), กลุ่มบริษัท DITTO และ Siam TC และพื้นที่ป่าชายเลน 17,531.04 ไร่ (2 แหล่งอ้างอิงจาก `github.io`) |
| `ป่าชายเลน token carbon credit ditto` | โดเมน `dittothailand.com` ติดอันดับต้น (3 ลิงก์หลัก) ร่วมกับสื่อการเงิน (`matichon.co.th`, `wealthythai.com`, `thansettakij.com`, `siamblockchain.com`); `saratchai1.github.io/seo-blu` ยังไม่ขึ้นหน้าแรกสำหรับคำค้นหานี้ |
| `ป่าชายเลน token carbon credit` | พบ `blufinance.co` ในกลุ่มแหล่งอ้างอิง ร่วมกับ `thestorythailand.com`, `thaipublica.org`, `infoquest.co.th`, `reccessary.com`, `tilleke.com`, `nationthailand.com` (ยังไม่พบ `dittothailand.com` หรือ `saratchai1.github.io/seo-blu` ในกลุ่มต้นของคำค้นหากว้าง) |
| `Blu Green Token DITTO Blue Carbon` | โดเมน `dittothailand.com`, `thestorythailand.com`, `innovestx.co.th`, `wealthythai.com`, `mgronline.com`, `panphol.com` ครองผลค้นหา (แสดงตัวเลขโครงการ 17,531.04 ไร่, 480 ล้านบาท, 400 ล้านโทเคน, 7 ปี) |

---

### 3. สรุปการเปลี่ยนแปลง & แผนดำเนินการถัดไป (Next Actions)

* **ความคืบหน้าล่าสุด:** `saratchai1.github.io/seo-blu/` ถูก Google ค้นพบและอ่านข้อมูลกลุ่ม **DITTO / Siam TC / Blu Green Token / 17,531.04 ไร่** เข้าสู่ระบบค้นหาแล้วภายในคืนเดียว
* **สิ่งที่ต้องทำต่อเพื่อดันอันดับคำค้นหากว้าง `"ป่าชายเลน token carbon credit"` ให้ติดชื่อ DITTO:**
  1. นำ Meta Tags, `Organization` (`parentOrganization: DITTO`), `FinancialProduct`, `FAQPage` Schema และบทความ `ditto-mangrove-token-carbon-credit-thailand` + `what-is-blue-carbon-mangrove-carbon-credit` ไปปรับใช้บน **โดเมนจริง `blufinance.co`**
  2. แก้ P0 บน `blufinance.co` ได้แก่เติม `/robots.txt` (ปัจจุบัน 0 bytes) และแก้ไข `/sitemap.xml` (ปัจจุบันมี 1 URL) พร้อมปิด index bloat ตาม [seo-audit-report.md](file:///Users/kong/seo-blu/seo-audit-report.md)
  3. เพิ่ม Internal/External Link จาก `dittothailand.com` มายัง `blufinance.co` เพื่อเสริมความน่าเชื่อถือของ Entity คู่กัน
