import type { Locale } from "@/lib/site-config";
import type { FaqSchemaItem } from "@/lib/schema";

export interface FaqEntry {
  id: string;
  category: { th: string; en: string };
  question: { th: string; en: string };
  answer: { th: string; en: string };
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "what-is-blu",
    category: { th: "ภาพรวมโทเคน", en: "Token Overview" },
    question: {
      th: "Blu Green Token (BLU) คืออะไร?",
      en: "What is Blu Green Token (BLU)?",
    },
    answer: {
      th: "Blu Green Token (สัญลักษณ์: BLU) คือโทเคนดิจิทัลเพื่อการลงทุน (Investment Token) และโทเคนดิจิทัลเพื่ออนุรักษ์สิ่งแวดล้อมสินทรัพย์ป่าสมบูรณ์ ภายใต้การกำกับดูแลของสำนักงานคณะกรรมการกำกับหลักทรัพย์และตลาดหลักทรัพย์ (สำนักงาน ก.ล.ต. / SEC Thailand) โดยระดมทุนรวม 480 ล้านบาท จำนวน 400 ล้านโทเคน เพื่อสนับสนุนโครงการฟื้นฟูป่าชายเลน 17,531.04 ไร่ และสร้างคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit)",
      en: "Blu Green Token (Symbol: BLU) is a digital Investment Token regulated by the Securities and Exchange Commission, Thailand (SEC Thailand). It raises THB 480 million across 400 million tokens to support the restoration and maintenance of 17,531.04 rai of mangrove forests in Thailand, generating Blue Carbon credits as the underlying source of returns.",
    },
  },
  {
    id: "blockchain-network",
    category: { th: "โครงสร้างและเทคโนโลยี", en: "Structure & Technology" },
    question: {
      th: "Blu Green Token ทำงานบนบล็อกเชนใด และมีอายุโครงการกี่ปี?",
      en: "Which blockchain network does Blu Green Token use and what is the project term?",
    },
    answer: {
      th: "Blu Green Token ดำเนินการธุรกรรมผ่านสัญญาอัจฉริยะ (Smart Contract) บนระบบ TKX Chain โดยมีอายุโครงการ 7 ปี นับตั้งแต่วันสิ้นสุดการเสนอขายโทเคนดิจิทัลต่อประชาชนเป็นครั้งแรก (ICO) เว้นแต่มีการต่ออายุโครงการตามเงื่อนไขที่ระบุในหนังสือชี้ชวน",
      en: "Blu Green Token executes transactions via smart contracts on TKX Chain. The project has a 7-year term starting from the end of the Initial Coin Offering (ICO) period, unless extended in accordance with the prospectus terms.",
    },
  },
  {
    id: "underlying-mangrove",
    category: { th: "โครงการอ้างอิง & Blue Carbon", en: "Reference Project & Blue Carbon" },
    question: {
      th: "โครงการอ้างอิงด้านสิ่งแวดล้อมของ BLU คือโครงการใด และมีพื้นที่เท่าไร?",
      en: "What is the environmental reference project behind BLU and how large is the area?",
    },
    answer: {
      th: "โครงการอ้างอิงอยู่ภายใต้กรอบโครงการฟื้นฟูป่าชายเลนเพื่อระบบนิเวศที่ยั่งยืนของประเทศไทย (โครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ประจำปี พ.ศ. 2565) ครอบคลุมขนาดพื้นที่รวมทั้งหมด 17,531.04 ไร่ เพื่อฟื้นฟูและบำรุงรักษาป่าชายเลนให้เป็นแหล่งกักเก็บคาร์บอน (Blue Carbon) ควบคู่กับการสร้างผลกระทบเชิงบวกต่อสิ่งแวดล้อม สังคม และชุมชนท้องถิ่น",
      en: "The reference project operates under Thailand's Sustainable Mangrove Ecosystem Restoration framework (2022 Mangrove Reforestation for Carbon Credit Benefits Program, B.E. 2565), covering a total area of 17,531.04 rai. It restores and maintains mangrove forests as long-term Blue Carbon sinks while supporting local communities and biodiversity.",
    },
  },
  {
    id: "returns-and-protection",
    category: { th: "ผลตอบแทนและการคุ้มครองผู้ลงทุน", en: "Returns & Investor Protection" },
    question: {
      th: "ผู้ถือโทเคน BLU ได้รับผลตอบแทนในช่วงเวลาใด และมีกลไกคุ้มครองอย่างไรหากขายคาร์บอนเครดิตได้ไม่ตามแผน?",
      en: "When do BLU token holders receive returns, and what protection applies if carbon credit sales fall short of plan?",
    },
    answer: {
      th: "ผู้ถือโทเคนมีสิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิ ในช่วงปีที่ 5 ถึงปีที่ 7 ของโครงการโทเคนดิจิทัล และในกรณีที่ขายคาร์บอนเครดิตได้ไม่ตามแผนงาน ผู้ลงทุนมีสิทธิได้รับผลตอบแทนทบต้นสะสมในอัตราร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนให้แก่ผู้ถือโทเคนดิจิทัล ตามสัดส่วนของคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผนงาน",
      en: "Token holders are entitled to returns from the net sale of reference Blue Carbon credits during Years 5 to 7 of the digital token project. If carbon credit sales fall below plan, investors are entitled to an accumulated compound return at 3.00% per annum together with the return of initial principal in proportion to the unsold reference carbon credits.",
    },
  },
  {
    id: "blue-carbon-vs-green",
    category: { th: "ความรู้เรื่อง Blue Carbon", en: "Blue Carbon Knowledge" },
    question: {
      th: "Blue Carbon ต่างจากคาร์บอนเครดิตป่าบก (Green Carbon) อย่างไร?",
      en: "How does Blue Carbon differ from terrestrial Green Carbon?",
    },
    answer: {
      th: "Blue Carbon คือคาร์บอนที่ถูกดูดซับและกักเก็บไว้ในระบบนิเวศทางทะเลและชายฝั่ง ได้แก่ ป่าชายเลน หญ้าทะเล และพื้นที่ชุ่มน้ำชายฝั่ง (Salt Marshes) ซึ่งดินตะกอนใต้น้ำที่มีออกซิเจนต่ำช่วยชะลอการย่อยสลายของอินทรียวัตถุ ทำให้ป่าชายเลนสามารถกักเก็บคาร์บอนในชั้นดินได้มากกว่าป่าบกเขตร้อนประมาณ 3 ถึง 5 เท่าต่อหน่วยพื้นที่",
      en: "Blue Carbon refers to carbon captured and stored by coastal and marine ecosystems—mangroves, seagrasses, and tidal salt marshes. Because waterlogged, oxygen-poor coastal sediments slow organic decomposition, mangrove ecosystems store roughly 3 to 5 times more carbon per unit area in their soil than terrestrial tropical forests.",
    },
  },
  {
    id: "ditto-mangrove-token",
    category: { th: "กลุ่ม DITTO & คาร์บอนเครดิตป่าชายเลน", en: "DITTO & Mangrove Token" },
    question: {
      th: "DITTO เกี่ยวข้องกับ Blu Green Token และโครงการโทเคนคาร์บอนเครดิตป่าชายเลนในไทยอย่างไร?",
      en: "How is DITTO connected to Blu Green Token and Thailand’s mangrove carbon credit token?",
    },
    answer: {
      th: "บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) เป็นบริษัทแม่ของบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ซึ่งเป็นผู้ออกโทเคนดิจิทัลเพื่อการลงทุน Blu Green Token (BLU) ภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต. โดยนำโครงการฟื้นฟูป่าชายเลนขนาดใหญ่ 17,531.04 ไร่ (เกือบ 2 หมื่นไร่) มาเป็นโครงการอ้างอิงในการสร้างคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit) นับเป็นโทเคนดิจิทัลเพื่อการลงทุนที่อ้างอิงคาร์บอนเครดิตป่าชายเลนโครงการแรกในไทยภายใต้ ก.ล.ต.",
      en: "Ditto (Thailand) Public Company Limited (DITTO) is the parent company of Siam TC Technology Co., Ltd. (Siam TC), the issuer of Blu Green Token (BLU). Regulated by SEC Thailand, the project backs the digital investment token with 17,531.04 rai of mangrove restoration in Thailand to generate Blue Carbon credits.",
    },
  },
  {
    id: "issuer-contact",
    category: { th: "ผู้ออกโทเคนและนักลงทุนสัมพันธ์", en: "Issuer & Investor Relations" },
    question: {
      th: "ผู้ออกโทเคน Blu Green Token คือบริษัทใด และสามารถติดต่อสอบถามข้อมูลเพิ่มเติมได้ที่ช่องทางไหน?",
      en: "Who is the issuer of Blu Green Token and how can investors contact Investor Relations?",
    },
    answer: {
      th: "ผู้ออกโทเคนคือ บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ในกลุ่มบริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) สามารถติดต่อฝ่ายนักลงทุนสัมพันธ์ได้ทางอีเมล ir@siamtc.co.th หรือโทรศัพท์ 02-517-5555 (+66 2517 5555)",
      en: "The token issuer is Siam TC Technology Co., Ltd. (Siam TC), a subsidiary of Ditto (Thailand) Public Company Limited (DITTO). Investor Relations can be reached via email at ir@siamtc.co.th or by telephone at 02-517-5555 (+66 2517 5555).",
    },
  },
];

export function getLocalizedFaqs(locale: Locale): FaqSchemaItem[] {
  return FAQ_ENTRIES.map((entry) => ({
    question: entry.question[locale],
    answer: entry.answer[locale],
  }));
}
