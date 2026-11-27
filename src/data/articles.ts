import { Locale } from "@/lib/site-config";
import type { FaqSchemaItem } from "@/lib/schema";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LocalizedArticleContent {
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  readingTime: string;
  authorName: string;
  authorRole: string;
  authorBio: string;
  keywords: string[];
  heroImageAlt: string;
  sections: ArticleSection[];
  faqs: FaqSchemaItem[];
}

export interface ArticleRecord {
  slug: string;
  isPillar: boolean;
  publishedAt: string;
  updatedAt: string;
  heroImage: string;
  relatedSlugs: string[];
  content: Record<Locale, LocalizedArticleContent>;
}

export const ARTICLES: ArticleRecord[] = [
  {
    slug: "what-is-blue-carbon-mangrove-carbon-credit",
    isPillar: true,
    publishedAt: "2026-07-10T09:00:00+07:00",
    updatedAt: "2026-11-27T00:00:00+07:00",
    heroImage: "/images/mangrove-ecosystem-hero.svg",
    relatedSlugs: [
      "ditto-mangrove-token-carbon-credit-thailand",
      "blu-green-token-structure-tkx-chain-sec-thailand",
      "mangrove-carbon-credit-tver-mrv-thailand",
    ],
    content: {
      th: {
        title:
          "Blue Carbon คืออะไร? เจาะลึกขุมทรัพย์คาร์บอนเครดิตจากป่าชายเลนและระบบนิเวศทางทะเล",
        metaTitle:
          "Blue Carbon คืออะไร? คาร์บอนเครดิตป่าชายเลนและ Blu Green Token | blufinance.co",
        metaDescription:
          "ทำความรู้จัก Blue Carbon คาร์บอนเครดิตจากป่าชายเลน เทียบ Blue vs Green Carbon มาตรฐาน T-VER และกลไกของ Blu Green Token บนพื้นที่ 17,531.04 ไร่ ภายใต้ ก.ล.ต.",
        excerpt:
          "เจาะลึกกลไกการดูดซับคาร์บอนของระบบนิเวศชายฝั่ง เหตุใดดินป่าชายเลนจึงกักเก็บคาร์บอนได้มากกว่าป่าบก 3–5 เท่า มาตรฐาน T-VER / MRV และความเชื่อมโยงกับ Blu Green Token",
        category: "Blue Carbon Pillar Guide",
        readingTime: "อ่าน 8 นาที",
        authorName: "ทีมวิจัยเทคโนโลยีสิ่งแวดล้อม Siam TC",
        authorRole: "ผู้เชี่ยวชาญด้าน Green Technology, MRV และคาร์บอนเครดิตป่าชายเลน",
        authorBio:
          "ทีมวิจัยและวิศวกรรมสิ่งแวดล้อม บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ผู้ดำเนินโครงการฟื้นฟูป่าชายเลน 17,531.04 ไร่ และพัฒนาโครงสร้างพื้นฐานข้อมูลสำหรับโทเคนดิจิทัล Blu Green Token (BLU)",
        keywords: [
          "Blue Carbon",
          "บลูคาร์บอน",
          "คาร์บอนเครดิตป่าชายเลน",
          "Blu Green Token",
          "BLU",
          "T-VER",
          "MRV",
          "Investment Token",
        ],
        heroImageAlt:
          "ภาพประกอบระบบนิเวศป่าชายเลนแหล่งกักเก็บ Blue Carbon ขนาดพื้นที่อ้างอิง 17,531.04 ไร่ ของ Blu Green Token",
        sections: [
          {
            id: "what-is-blue-carbon",
            heading: "Blue Carbon (บลูคาร์บอน) คืออะไร?",
            paragraphs: [
              "Blue Carbon (บลูคาร์บอน) คือคาร์บอนอินทรีย์ที่ถูกดูดซับและกักเก็บไว้โดยระบบนิเวศทางทะเลและชายฝั่งของโลก ทั้งในส่วนของมวลชีวภาพเหนือพื้นดิน (ลำต้น กิ่ง ใบ) มวลชีวภาพใต้ดิน (ระบบราก) และที่สำคัญที่สุดคือในชั้นดินตะกอนใต้น้ำชายฝั่ง",
              "แม้ระบบนิเวศชายฝั่งจะมีสัดส่วนพื้นที่น้อยกว่าผืนป่าบกบนโลก แต่กลับมีบทบาทสำคัญอย่างยิ่งต่อการชะลอการเปลี่ยนแปลงสภาพภูมิอากาศ เพราะสามารถดึงก๊าซคาร์บอนไดออกไซด์ออกจากชั้นบรรยากาศได้อย่างต่อเนื่องและกักเก็บไว้ในชั้นดินได้ยาวนานหลายร้อยถึงหลายพันปีหากไม่ถูกรบกวน",
            ],
            bullets: [
              "ช่วยลดความเข้มข้นของก๊าซเรือนกระจกในชั้นบรรยากาศอย่างเป็นรูปธรรม",
              "สร้างแนวป้องกันการกัดเซาะชายฝั่งและลดความรุนแรงของคลื่นลมตามธรรมชาติ",
              "เป็นแหล่งอนุบาลสัตว์น้ำวัยอ่อน ฟื้นฟูความหลากหลายทางชีวภาพและรายได้ของชุมชนประมงพื้นบ้าน",
            ],
          },
          {
            id: "three-coastal-ecosystems",
            heading: "3 ระบบนิเวศชายฝั่งหลักที่เป็นแหล่งกักเก็บ Blue Carbon",
            paragraphs: [
              "ในทางวิชาการสิ่งแวดล้อมและกรอบการประเมินคาร์บอนเครดิตสากล ระบบนิเวศที่จัดเป็นแหล่ง Blue Carbon ที่ได้รับการรับรองและพัฒนาโครงการอย่างแพร่หลายประกอบด้วย 3 ระบบนิเวศหลัก ได้แก่:",
            ],
            bullets: [
              "ป่าชายเลน (Mangroves): แนวป่าเขตร้อนและกึ่งเขตร้อนบริเวณปากแม่น้ำและชายฝั่งน้ำขึ้นน้ำลง มีระบบรากค้ำจุนที่หนาแน่น ช่วยดักจับตะกอนอินทรีย์จากทั้งบนบกและในทะเล",
              "แหล่งหญ้าทะเล (Seagrass Meadows): พืชดอกใต้ทะเลที่เจริญเติบโตในเขตน้ำตื้น ช่วยกักเก็บคาร์บอนในตะกอนพื้นทะเลและรักษาความใสสะอาดของน้ำ",
              "พื้นที่ชุ่มน้ำชายฝั่ง / ป่าพรุน้ำเค็ม (Tidal Salt Marshes): เขตชุ่มน้ำที่มีพืชทนเค็มขึ้นปกคลุมบริเวณชายฝั่งเขตอบอุ่นถึงเขตกึ่งร้อน กักเก็บตะกอนคาร์บอนได้ดีในชั้นดินลึก",
            ],
          },
          {
            id: "blue-vs-green-carbon",
            heading: "เปรียบเทียบ Blue Carbon กับ Green Carbon (ป่าบก)",
            paragraphs: [
              "หลายคนคุ้นเคยกับคาร์บอนเครดิตจากป่าไม้บนบกหรือ Green Carbon ซึ่งกักเก็บคาร์บอนส่วนใหญ่ไว้ในเนื้อไม้และใบพืช เมื่อเทียบกันในเชิงนิเวศวิทยา ดินป่าชายเลนของระบบนิเวศ Blue Carbon สามารถกักเก็บคาร์บอนต่อหน่วยพื้นที่ได้สูงกว่าป่าบกเขตร้อนถึง 3–5 เท่า",
              "สาเหตุสำคัญเกิดจากสภาพดินตะกอนใต้น้ำทะเลที่มีภาวะไร้ออกซิเจน (Anaerobic Condition) ทำให้อัตราการย่อยสลายของซากพืชและอินทรียวัตถุโดยจุลินทรีย์เกิดขึ้นช้ามาก คาร์บอนจึงถูกตรึงสะสมเป็นชั้นดินตะกอนหนาแน่นอย่างต่อเนื่อง แทนที่จะถูกย่อยสลายกลับคืนสู่บรรยากาศเหมือนในดินป่าบกที่มีออกซิเจนสูง",
            ],
            image: {
              src: "/images/blue-vs-green-carbon.svg",
              alt: "แผนภาพเปรียบเทียบการกักเก็บคาร์บอนในชั้นดินระหว่าง Blue Carbon ป่าชายเลน กับ Green Carbon ป่าบก",
              caption:
                "ป่าชายเลน (Blue Carbon) กักเก็บคาร์บอนในชั้นดินตะกอนแบบไร้ออกซิเจนได้หนาแน่นกว่าป่าบก 3–5 เท่า",
            },
            table: {
              headers: [
                "มิติเปรียบเทียบ",
                "Blue Carbon (ป่าชายเลน / ชายฝั่ง)",
                "Green Carbon (ป่าบก)",
              ],
              rows: [
                [
                  "แหล่งกักเก็บหลัก",
                  "ชั้นดินตะกอนใต้น้ำลึก + ราก + ลำต้น",
                  "ลำต้น กิ่ง ใบ และชั้นดินผิวหน้า",
                ],
                [
                  "ความหนาแน่นคาร์บอนในดิน",
                  "สูงกว่าป่าบกประมาณ 3–5 เท่าต่อหน่วยพื้นที่",
                  "ปานกลาง ขึ้นอยู่กับชนิดป่าและความชื้นดิน",
                ],
                [
                  "ภาวะการย่อยสลาย",
                  "ช้ามาก (ดินน้ำท่วมขังและออกซิเจนต่ำ)",
                  "เร็วกว่า (ดินสัมผัสออกซิเจนโดยตรง)",
                ],
                [
                  "ผลประโยชน์ร่วม (Co-benefits)",
                  "กันกัดเซาะชายฝั่ง อนุบาลสัตว์น้ำ ประมงพื้นบ้าน",
                  "รักษาความชุ่มชื้น ความหลากหลายทางชีวภาพบนบก",
                ],
              ],
            },
          },
          {
            id: "tver-mrv-standard",
            heading: "มาตรฐานคาร์บอนเครดิตป่าชายเลน T-VER และกระบวนการ MRV ในประเทศไทย",
            paragraphs: [
              "ในประเทศไทย โครงการปลูกและฟื้นฟูป่าชายเลนเพื่อสร้างคาร์บอนเครดิตดำเนินการภายใต้โครงการลดก๊าซเรือนกระจกภาคสมัครใจตามมาตรฐานของประเทศไทย (T-VER: Thailand Voluntary Emission Reduction Program) ซึ่งกำกับและรับรองโดยองค์การบริหารจัดการก๊าซเรือนกระจก (องค์การมหาชน) หรือ อบก. (TGO)",
              "หัวใจสำคัญที่ทำให้คาร์บอนเครดิตป่าชายเลนมีความน่าเชื่อถือและตรวจสอบย้อนหลังได้คือกระบวนการ MRV (Measurement, Reporting, and Verification) ตั้งแต่การกำหนดแปลงอ้างอิง การวัดขนาดเส้นผ่านศูนย์กลางลำต้น ความสูง และปริมาณคาร์บอนในดิน ไปจนถึงการตรวจประเมินโดยผู้ประเมินภายนอก (VVB) ก่อนรับรองและออกคาร์บอนเครดิต",
            ],
            image: {
              src: "/images/tver-mrv-process.svg",
              alt: "ขั้นตอนการตรวจวัด รายงาน และทวนสอบคาร์บอนเครดิตป่าชายเลน (MRV) ภายใต้มาตรฐาน T-VER",
              caption:
                "กระบวนการ MRV ภายใต้มาตรฐาน T-VER ช่วยให้ปริมาณ Blue Carbon จากพื้นที่ 17,531.04 ไร่ ตรวจสอบได้อย่างโปร่งใส",
            },
            bullets: [
              "Measurement (การตรวจวัด): เก็บข้อมูลภาคสนามทั้งมวลชีวภาพเหนือดิน ใต้ดิน และตัวอย่างดินตะกอนร่วมกับเทคโนโลยีสำรวจและโทรมาตร",
              "Reporting (การรายงาน): จัดทำรายงานการติดตามประเมินผลการกักเก็บก๊าซเรือนกระจกสุทธิ (tCO2e) ตามรอบระยะเวลา",
              "Verification (การทวนสอบ): ตรวจสอบรับรองโดยผู้ประเมินภายนอกที่ขึ้นทะเบียน เพื่อออกใบรับรองคาร์บอนเครดิตอย่างเป็นทางการ",
            ],
          },
          {
            id: "blu-green-token-connection",
            heading: "Blu Green Token เชื่อมโยงการลงทุนกับโครงการป่าชายเลน 17,531.04 ไร่อย่างไร",
            paragraphs: [
              "Blu Green Token (สัญลักษณ์: BLU) พัฒนาขึ้นในรูปแบบโทเคนดิจิทัลเพื่อการลงทุน (Investment Token) เพื่ออนุรักษ์สิ่งแวดล้อมสินทรัพย์ป่าสมบูรณ์ ภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต. (SEC Thailand) โดยดำเนินการธุรกรรมผ่านสัญญาอัจฉริยะบนระบบ TKX Chain มีมูลค่าการระดมทุน 480 ล้านบาท จำนวน 400 ล้านโทเคน และมีอายุโครงการ 7 ปี นับตั้งแต่วันสิ้นสุดการเสนอขายต่อประชาชนเป็นครั้งแรก (ICO)",
              "เงินทุนและโครงสร้างโครงการเชื่อมโยงโดยตรงกับโครงการฟื้นฟูป่าชายเลนเพื่อระบบนิเวศที่ยั่งยืนของประเทศไทย ภายใต้โครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ประจำปี พ.ศ. 2565 ขนาดพื้นที่รวมทั้งหมด 17,531.04 ไร่ ที่บริหารจัดการโดยบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) เพื่อฟื้นฟูและบำรุงรักษาป่าชายเลนให้สร้าง Blue Carbon Credit ที่เป็นแหล่งที่มาของผลตอบแทนแก่ผู้ถือโทเคนในช่วงปีที่ 5 ถึงปีที่ 7",
              "นอกจากนี้ โครงสร้างโทเคนยังกำหนดกลไกคุ้มครองผู้ลงทุนในกรณีที่ขายคาร์บอนเครดิตได้ไม่ตามแผนงาน โดยผู้ลงทุนมีสิทธิได้รับผลตอบแทนทบต้นสะสมในอัตราร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนให้แก่ผู้ถือโทเคนดิจิทัล ตามสัดส่วนของคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผนงาน",
            ],
            bullets: [
              "ชื่อโทเคน: Blu Green Token (BLU) — ระดมทุน 480 ล้านบาท (400 ล้านโทเคน) บน TKX Chain",
              "พื้นที่อ้างอิง: ป่าชายเลน 17,531.04 ไร่ ภายใต้กรอบโครงการปลูกป่าชายเลนฯ ปี พ.ศ. 2565",
              "โครงสร้างผลตอบแทน: จากการขายคาร์บอนเครดิตอ้างอิงสุทธิในช่วงปีที่ 5 ถึงปีที่ 7 (พร้อมกลไกคุ้มครองร้อยละ 3.00 ต่อปีในส่วนที่ขายไม่ตามแผน)",
            ],
          },
        ],
        faqs: [
          {
            question: "ทำไม Blue Carbon ในป่าชายเลนจึงกักเก็บคาร์บอนได้มากกว่าป่าบก 3–5 เท่า?",
            answer:
              "เพราะระบบนิเวศป่าชายเลนมีชั้นดินตะกอนที่น้ำท่วมขังและมีออกซิเจนต่ำ (Anaerobic) ทำให้จุลินทรีย์ย่อยสลายซากพืชได้ช้ามาก คาร์บอนจึงถูกกักเก็บสะสมไว้ในชั้นดินลึกได้อย่างยาวนานกว่าดินป่าบก",
          },
          {
            question: "Blu Green Token (BLU) ใช้ระบบบล็อกเชนใด และอยู่ภายใต้การกำกับดูแลของใคร?",
            answer:
              "Blu Green Token ดำเนินการผ่านสัญญาอัจฉริยะบนระบบ TKX Chain และอยู่ภายใต้การกำกับดูแลของสำนักงานคณะกรรมการกำกับหลักทรัพย์และตลาดหลักทรัพย์ (สำนักงาน ก.ล.ต. / SEC Thailand)",
          },
          {
            question: "พื้นที่ป่าชายเลนอ้างอิงของ Blu Green Token มีขนาดเท่าไร และให้ผลตอบแทนช่วงปีใด?",
            answer:
              "ขนาดพื้นที่ป่าชายเลนอ้างอิงรวมทั้งหมด 17,531.04 ไร่ โดยผู้ถือโทเคนมีสิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิในช่วงปีที่ 5 ถึงปีที่ 7 ของโครงการอายุ 7 ปี",
          },
        ],
      },
      en: {
        title:
          "What Is Blue Carbon? A Deep Dive into Mangrove Carbon Credits and Coastal Ecosystems",
        metaTitle:
          "What Is Blue Carbon? Mangrove Carbon Credits & Blu Green Token | blufinance.co",
        metaDescription:
          "Explore Blue Carbon vs. Green Carbon, why mangrove soils store 3–5x more carbon, Thailand's T-VER MRV process, and Blu Green Token's 17,531.04 rai mangrove project.",
        excerpt:
          "Understand coastal Blue Carbon ecosystems, why waterlogged mangrove sediments sequester 3–5x more carbon than terrestrial forests, T-VER MRV standards, and how Blu Green Token links to 17,531.04 rai of mangroves.",
        category: "Blue Carbon Pillar Guide",
        readingTime: "8 min read",
        authorName: "Siam TC Environmental Research Team",
        authorRole: "Green Technology, MRV & Mangrove Blue Carbon Specialists",
        authorBio:
          "Environmental research and engineering team at Siam TC Technology Co., Ltd. (Siam TC), supporting the 17,531.04 rai mangrove restoration project and Blu Green Token (BLU) infrastructure.",
        keywords: [
          "Blue Carbon",
          "Mangrove Carbon Credit",
          "Blu Green Token",
          "BLU",
          "T-VER",
          "MRV",
          "Investment Token Thailand",
        ],
        heroImageAlt:
          "Illustration of Thailand mangrove Blue Carbon ecosystem across the 17,531.04 rai Blu Green Token reference area",
        sections: [
          {
            id: "what-is-blue-carbon",
            heading: "What Is Blue Carbon?",
            paragraphs: [
              "Blue Carbon refers to organic carbon captured and stored by coastal and marine ecosystems—both in living biomass (trunks, branches, leaves, and roots) and, most critically, in deep underwater coastal sediments.",
              "Although coastal ecosystems occupy a fraction of the Earth's land area compared to terrestrial forests, they serve as highly efficient carbon sinks capable of locking atmospheric CO2 in sediment layers for centuries to millennia when left undisturbed.",
            ],
            bullets: [
              "Delivers measurable long-term carbon sequestration in deep tidal soils.",
              "Protects coastlines from erosion and storm surges naturally.",
              "Sustains juvenile fisheries, biodiversity, and coastal community livelihoods.",
            ],
          },
          {
            id: "three-coastal-ecosystems",
            heading: "The Three Core Coastal Blue Carbon Ecosystems",
            paragraphs: [
              "Under international climate science and carbon accounting methodologies, three primary coastal ecosystems form the foundation of Blue Carbon projects:",
            ],
            bullets: [
              "Mangroves: Intertidal tropical and subtropical forests with dense prop roots that trap organic sediment from rivers and tides.",
              "Seagrass Meadows: Underwater flowering plants in shallow coastal waters that stabilize seabed sediments and trap organic carbon.",
              "Tidal Salt Marshes: Salt-tolerant coastal wetlands that accumulate peat and rich organic soils over long timescales.",
            ],
          },
          {
            id: "blue-vs-green-carbon",
            heading: "Blue Carbon vs. Green Carbon (Terrestrial Forests)",
            paragraphs: [
              "Terrestrial forests—often called Green Carbon—store most of their carbon in aboveground wood and foliage. By contrast, mangrove ecosystems store roughly 3 to 5 times more carbon per unit area, primarily within deep soil sediments.",
              "Because mangrove soils are waterlogged and anaerobic (low oxygen), microbial decomposition slows dramatically. Instead of quickly oxidizing back into the atmosphere, organic carbon continuously accumulates beneath the mud.",
            ],
            image: {
              src: "/images/blue-vs-green-carbon.svg",
              alt: "Comparison diagram showing Blue Carbon mangrove soil storing 3 to 5 times more carbon than terrestrial Green Carbon",
              caption:
                "Mangrove Blue Carbon locks carbon in anaerobic tidal sediments at 3–5x the density of terrestrial forests.",
            },
            table: {
              headers: [
                "Dimension",
                "Blue Carbon (Mangroves & Coastal)",
                "Green Carbon (Terrestrial Forest)",
              ],
              rows: [
                [
                  "Primary Carbon Pool",
                  "Deep anaerobic sediment + roots + biomass",
                  "Aboveground trunks, canopy, and topsoil",
                ],
                [
                  "Soil Carbon Density",
                  "Approx. 3–5x higher per unit area",
                  "Moderate, varies with climate and soil",
                ],
                [
                  "Decomposition Rate",
                  "Very slow (waterlogged, oxygen-poor)",
                  "Faster (oxygen-exposed soil)",
                ],
                [
                  "Co-benefits",
                  "Coastal defense, marine nurseries, fisheries",
                  "Watershed stability, terrestrial biodiversity",
                ],
              ],
            },
          },
          {
            id: "tver-mrv-standard",
            heading: "Thailand's T-VER Mangrove Standard & MRV Process",
            paragraphs: [
              "In Thailand, mangrove carbon credit projects operate under the Thailand Voluntary Emission Reduction Program (T-VER), overseen by the Thailand Greenhouse Gas Management Organization (TGO).",
              "Credibility relies on rigorous MRV (Measurement, Reporting, and Verification)—combining field plots, biomass and sediment sampling, GIS/telematics monitoring, and third-party validation and verification body (VVB) audits before credit issuance.",
            ],
            image: {
              src: "/images/tver-mrv-process.svg",
              alt: "Diagram of Thailand T-VER mangrove carbon credit MRV verification pipeline for Blue Carbon",
              caption:
                "Transparent T-VER MRV verification governs Blue Carbon credit issuance across the 17,531.04 rai mangrove area.",
            },
          },
          {
            id: "blu-green-token-connection",
            heading: "How Blu Green Token Connects Sustainable Investment to 17,531.04 Rai of Mangroves",
            paragraphs: [
              "Blu Green Token (BLU) is a digital Investment Token regulated by SEC Thailand and issued via smart contracts on TKX Chain. With a total offering of THB 480 million across 400 million tokens and a 7-year term from the close of the ICO, BLU links investor participation to real environmental restoration.",
              "Its reference project covers 17,531.04 rai under Thailand's 2022 Mangrove Reforestation for Carbon Credit Benefits Program (B.E. 2565), operated by Siam TC Technology Co., Ltd. (Siam TC). Token holders are entitled to net proceeds from reference carbon credit sales in Years 5 to 7—and if sales fall short of plan, to a 3.00% per annum compound return plus proportional initial principal repayment on unsold reference credits.",
            ],
          },
        ],
        faqs: [
          {
            question: "Why do mangrove soils store 3–5x more carbon than terrestrial forests?",
            answer:
              "Tidal waterlogging creates anaerobic (oxygen-poor) soil conditions that slow organic decay, allowing carbon-rich sediment to accumulate safely underground for centuries.",
          },
          {
            question: "Which blockchain and regulator oversee Blu Green Token (BLU)?",
            answer:
              "Blu Green Token operates on TKX Chain smart contracts and is regulated by the Securities and Exchange Commission, Thailand (SEC Thailand).",
          },
          {
            question: "How large is the reference mangrove project and when are returns distributed?",
            answer:
              "The project covers 17,531.04 rai of mangrove restoration, with return distributions derived from net reference carbon credit sales during Years 5 to 7 of the 7-year project.",
          },
        ],
      },
    },
  },
  {
    slug: "blu-green-token-structure-tkx-chain-sec-thailand",
    isPillar: false,
    publishedAt: "2026-07-14T09:00:00+07:00",
    updatedAt: "2026-11-27T00:00:00+07:00",
    heroImage: "/images/tkx-tokenomics.svg",
    relatedSlugs: [
      "what-is-blue-carbon-mangrove-carbon-credit",
      "ditto-mangrove-token-carbon-credit-thailand",
      "how-to-evaluate-investment-token-carbon-credit-sec-thailand",
      "mangrove-carbon-credit-tver-mrv-thailand",
    ],
    content: {
      th: {
        title:
          "โครงสร้าง Blu Green Token (BLU) บน TKX Chain: กลไกผลตอบแทนและการคุ้มครองผู้ลงทุนภายใต้ ก.ล.ต.",
        metaTitle:
          "โครงสร้าง Blu Green Token (BLU) บน TKX Chain และกลไกคุ้มครองผู้ลงทุน | blufinance.co",
        metaDescription:
          "สรุปโครงสร้างโทเคนดิจิทัลเพื่อการลงทุน Blu Green Token มูลค่า 480 ล้านบาท 400 ล้านโทเคน อายุ 7 ปี บน TKX Chain และสิทธิผลตอบแทนปีที่ 5–7",
        excerpt:
          "ทำความเข้าใจข้อมูล Tokenomics ฉบับทางการของ Blu Green Token (BLU) ภายใต้สำนักงาน ก.ล.ต. รวมถึงกลไกรับผลตอบแทนช่วงปีที่ 5–7 และอัตราคุ้มครองร้อยละ 3.00 ต่อปี",
        category: "Tokenomics & Regulation",
        readingTime: "5 นาที",
        authorName: "ฝ่ายนักลงทุนสัมพันธ์ Siam TC",
        authorRole: "ผู้จัดทำข้อมูลผลิตภัณฑ์ดิจิทัลและการกำกับดูแล",
        authorBio:
          "ทีมนักลงทุนสัมพันธ์ บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ให้ข้อมูลที่อ้างอิงตามแบบแสดงรายการข้อมูล (Filing) และหลักเกณฑ์สำนักงาน ก.ล.ต.",
        keywords: [
          "Blu Green Token",
          "BLU",
          "TKX Chain",
          "Investment Token",
          "SEC Thailand",
          "Blue Carbon",
        ],
        heroImageAlt:
          "แผนภาพโครงสร้าง Blu Green Token (BLU) มูลค่า 480 ล้านบาท บนระบบ TKX Chain และสิทธิผลตอบแทนปีที่ 5 ถึง 7",
        sections: [
          {
            id: "token-overview",
            heading: "ข้อมูลหลักของโทเคนดิจิทัลเพื่อการลงทุน Blu Green Token (BLU)",
            paragraphs: [
              "Blu Green Token (BLU) เป็นโทเคนดิจิทัลเพื่อการลงทุน (Investment Token) และโทเคนดิจิทัลเพื่ออนุรักษ์สิ่งแวดล้อมสินทรัพย์ป่าสมบูรณ์ อยู่ภายใต้การกำกับดูแลของสำนักงานคณะกรรมการกำกับหลักทรัพย์และตลาดหลักทรัพย์ (สำนักงาน ก.ล.ต. / SEC Thailand)",
              "การทำธุรกรรมดำเนินการผ่านสัญญาอัจฉริยะ (Smart Contract) บนระบบ TKX Chain โดยมีมูลค่าการระดมทุน 480 ล้านบาท จำนวนโทเคนทั้งหมด 400 ล้านโทเคน และมีอายุโครงการ 7 ปี นับตั้งแต่วันสิ้นสุดการเสนอขายโทเคนดิจิทัลต่อประชาชนเป็นครั้งแรก (ICO) เว้นแต่มีการต่ออายุโครงการ",
            ],
            image: {
              src: "/images/tkx-tokenomics.svg",
              alt: "สรุปโครงสร้างโทเคน Blu Green Token 480 ล้านบาท 400 ล้านโทเคน บน TKX Chain",
              caption: "โครงสร้างโทเคนดิจิทัล Blu Green Token บนระบบ TKX Chain",
            },
          },
          {
            id: "roi-protection",
            heading: "สิทธิผลตอบแทนช่วงปีที่ 5–7 และกลไกคุ้มครองร้อยละ 3.00 ต่อปี",
            paragraphs: [
              "แหล่งที่มาของผลตอบแทนสำหรับผู้ถือโทเคน BLU มาจากสิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิ (Blue Carbon Credit) จากโครงการฟื้นฟูป่าชายเลน 17,531.04 ไร่ ในช่วงปีที่ 5 ถึงปีที่ 7 ของโครงการโทเคนดิจิทัล",
              "ในกรณีที่ขายคาร์บอนเครดิตได้ไม่ตามแผนงาน ผู้ลงทุนมีสิทธิได้รับผลตอบแทนทบต้นสะสมในอัตราร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนให้แก่ผู้ถือโทเคนดิจิทัล ตามสัดส่วนของคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผนงาน",
            ],
          },
        ],
        faqs: [
          {
            question: "มูลค่าการระดมทุนและจำนวนโทเคนทั้งหมดของ BLU คือเท่าไร?",
            answer: "มูลค่าการระดมทุน 480 ล้านบาท (480,000,000 บาท) และจำนวนโทเคนทั้งหมด 400 ล้านโทเคน (400,000,000 โทเคน)",
          },
        ],
      },
      en: {
        title:
          "Blu Green Token (BLU) Architecture on TKX Chain: Returns & SEC-Regulated Investor Protection",
        metaTitle:
          "Blu Green Token (BLU) Tokenomics on TKX Chain & Investor Protection | blufinance.co",
        metaDescription:
          "Official overview of Blu Green Token (BLU): THB 480M offering, 400M tokens, 7-year term on TKX Chain, Years 5–7 Blue Carbon returns, and 3.00% p.a. protection.",
        excerpt:
          "A structured breakdown of Blu Green Token (BLU) tokenomics under SEC Thailand supervision, including TKX Chain smart contracts and the 3.00% p.a. unsold credit protection mechanism.",
        category: "Tokenomics & Regulation",
        readingTime: "5 min read",
        authorName: "Siam TC Investor Relations",
        authorRole: "Digital Asset Structuring & Compliance Team",
        authorBio:
          "Investor Relations team at Siam TC Technology Co., Ltd. (Siam TC), aligning investor disclosures with SEC Thailand requirements.",
        keywords: [
          "Blu Green Token",
          "BLU",
          "TKX Chain",
          "Investment Token",
          "SEC Thailand",
          "Blue Carbon",
        ],
        heroImageAlt:
          "Blu Green Token (BLU) tokenomics diagram showing THB 480M offering and 400M tokens on TKX Chain",
        sections: [
          {
            id: "token-overview",
            heading: "Core Parameters of Blu Green Token (BLU)",
            paragraphs: [
              "Blu Green Token (BLU) is a digital Investment Token regulated by SEC Thailand and issued via smart contracts on TKX Chain. Total offering size is THB 480 million across 400 million tokens over a 7-year term from the end of the ICO period (unless extended).",
            ],
            image: {
              src: "/images/tkx-tokenomics.svg",
              alt: "Blu Green Token (BLU) TKX Chain architecture and THB 480M offering summary",
              caption: "Blu Green Token (BLU) core offering structure on TKX Chain.",
            },
          },
          {
            id: "roi-protection",
            heading: "Years 5–7 Return Window & 3.00% p.a. Protection Mechanism",
            paragraphs: [
              "Returns originate from net sales of reference Blue Carbon credits from the 17,531.04 rai mangrove project during Years 5 to 7. If credits are not sold according to plan, investors are entitled to an accumulated compound return of 3.00% per annum plus proportional return of initial investment for the unsold credit share.",
            ],
          },
        ],
        faqs: [
          {
            question: "What is the total offering size and token supply of BLU?",
            answer: "THB 480 million (THB 480,000,000) across 400 million BLU tokens (400,000,000 tokens).",
          },
        ],
      },
    },
  },
  {
    slug: "mangrove-carbon-credit-tver-mrv-thailand",
    isPillar: false,
    publishedAt: "2026-07-18T09:00:00+07:00",
    updatedAt: "2026-11-27T00:00:00+07:00",
    heroImage: "/images/tver-mrv-process.svg",
    relatedSlugs: [
      "what-is-blue-carbon-mangrove-carbon-credit",
      "blu-green-token-structure-tkx-chain-sec-thailand",
    ],
    content: {
      th: {
        title:
          "เจาะลึกกระบวนการ MRV และมาตรฐาน T-VER ในการตรวจวัดคาร์บอนเครดิตป่าชายเลน (Blue Carbon)",
        metaTitle:
          "กระบวนการ MRV และมาตรฐาน T-VER สำหรับคาร์บอนเครดิตป่าชายเลน | blufinance.co",
        metaDescription:
          "ทำความเข้าใจขั้นตอน Measurement, Reporting, Verification (MRV) และมาตรฐาน T-VER สำหรับการประเมินและรับรองคาร์บอนเครดิตป่าชายเลน (Blue Carbon) ในไทย",
        excerpt:
          "เบื้องหลังความน่าเชื่อถือของคาร์บอนเครดิตป่าชายเลนไทย ตั้งแต่การวางแปลงตัวอย่าง ตรวจวัดชีวมวล ดินตะกอน ไปจนถึงการทวนสอบโดยผู้ประเมินภายนอก",
        category: "MRV & Standards",
        readingTime: "6 นาที",
        authorName: "ทีมวิศวกรรมสิ่งแวดล้อมและโทรมาตร Siam TC",
        authorRole: "ผู้เชี่ยวชาญด้านระบบโทรมาตร GIS และ MRV ป่าชายเลน",
        authorBio:
          "ทีมวิศวกรรมสิ่งแวดล้อมและโทรมาตรของ Siam TC ที่นำเทคโนโลยีสำรวจและข้อมูลภาคสนามมาติดตามผลโครงการฟื้นฟูป่าชายเลน",
        keywords: [
          "MRV",
          "T-VER",
          "Blue Carbon",
          "บลูคาร์บอน",
          "คาร์บอนเครดิตป่าชายเลน",
          "Blu Green Token",
        ],
        heroImageAlt:
          "แผนภาพขั้นตอน MRV และมาตรฐาน T-VER สำหรับโครงการคาร์บอนเครดิตป่าชายเลน Blue Carbon",
        sections: [
          {
            id: "why-mrv-matters",
            heading: "เหตุใดกระบวนการ MRV จึงเป็นหัวใจของ Blue Carbon Credit",
            paragraphs: [
              "คาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit) จะมีมูลค่าและความน่าเชื่อถือในตลาดคาร์บอนได้ก็ต่อเมื่อปริมาณการดูดซับก๊าซเรือนกระจกสามารถตรวจวัดและพิสูจน์ได้จริงตามหลักวิทยาศาสตร์ กระบวนการ MRV (Measurement, Reporting, Verification) ภายใต้มาตรฐาน T-VER จึงเป็นกลไกสำคัญที่ทำให้โครงการฟื้นฟูป่าชายเลนขนาด 17,531.04 ไร่ มีความโปร่งใสและตรวจสอบได้",
            ],
            image: {
              src: "/images/tver-mrv-process.svg",
              alt: "กระบวนการตรวจวัด รายงาน และทวนสอบคาร์บอนเครดิตป่าชายเลน T-VER MRV",
              caption: "กรอบการทำงาน MRV สำหรับการประเมินคาร์บอนเครดิตป่าชายเลน",
            },
          },
          {
            id: "field-and-telematics",
            heading: "การผสานงานภาคสนามกับเทคโนโลยี Green Technology",
            paragraphs: [
              "บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ผสานความเชี่ยวชาญด้านวิศวกรรมระบบโทรมาตร (Telematics), ข้อมูลภูมิสารสนเทศ และการสำรวจภาคสนาม เพื่อติดตามการเติบโตของกล้าไม้ชายเลน การอยู่รอดของระบบนิเวศ และการกักเก็บคาร์บอนอย่างต่อเนื่องตลอดอายุโครงการ 7 ปีของ Blu Green Token",
            ],
          },
        ],
        faqs: [
          {
            question: "MRV ย่อมาจากอะไรในโครงการคาร์บอนเครดิตป่าชายเลน?",
            answer:
              "MRV ย่อมาจาก Measurement (การตรวจวัด), Reporting (การรายงาน) และ Verification (การทวนสอบโดยผู้ประเมินอิสระ) เพื่อยืนยันปริมาณคาร์บอนเครดิตที่เกิดขึ้นจริง",
          },
        ],
      },
      en: {
        title:
          "Inside T-VER & MRV: How Thailand Verifies Mangrove Blue Carbon Credits",
        metaTitle:
          "T-VER & MRV Process for Mangrove Blue Carbon Credits in Thailand | blufinance.co",
        metaDescription:
          "Learn how Measurement, Reporting, and Verification (MRV) under Thailand's T-VER standard validates mangrove Blue Carbon credits across 17,531.04 rai.",
        excerpt:
          "How field biomass measurements, soil carbon sampling, telematics, and third-party verification turn mangrove restoration into auditable Blue Carbon credits.",
        category: "MRV & Standards",
        readingTime: "6 min read",
        authorName: "Siam TC Environmental & Telematics Engineering",
        authorRole: "GIS, Telematics & Mangrove MRV Team",
        authorBio:
          "Engineering and environmental monitoring team at Siam TC Technology Co., Ltd. applying telematics and field validation to mangrove restoration.",
        keywords: [
          "MRV",
          "T-VER",
          "Blue Carbon",
          "Mangrove Carbon Credit",
          "Blu Green Token",
        ],
        heroImageAlt:
          "Diagram of Thailand T-VER MRV workflow for mangrove Blue Carbon verification",
        sections: [
          {
            id: "why-mrv-matters",
            heading: "Why MRV Is the Backbone of Credible Blue Carbon Credits",
            paragraphs: [
              "Mangrove Blue Carbon credits rely on scientific traceability under Thailand's T-VER standard. Through Measurement, Reporting, and Verification (MRV), carbon sequestration across the 17,531.04 rai mangrove reference project can be audited independently.",
            ],
            image: {
              src: "/images/tver-mrv-process.svg",
              alt: "T-VER MRV 4-step workflow for Blue Carbon mangrove credits",
              caption: "MRV framework supporting transparent Blue Carbon credit verification.",
            },
          },
          {
            id: "field-and-telematics",
            heading: "Combining Field Surveys with Green & Telematics Technology",
            paragraphs: [
              "Siam TC integrates telematics engineering, spatial monitoring, and forestry field measurements to track mangrove survival and carbon accumulation across Blu Green Token's 7-year project lifecycle.",
            ],
          },
        ],
        faqs: [
          {
            question: "What does MRV stand for in Blue Carbon projects?",
            answer:
              "MRV stands for Measurement, Reporting, and Verification—the standardized auditing pipeline used to certify real greenhouse gas removals.",
          },
        ],
      },
    },
  },
  {
    slug: "ditto-mangrove-token-carbon-credit-thailand",
    isPillar: false,
    publishedAt: "2026-07-20T09:00:00+07:00",
    updatedAt: "2026-11-27T00:00:00+07:00",
    heroImage: "/images/tkx-tokenomics.svg",
    relatedSlugs: [
      "what-is-blue-carbon-mangrove-carbon-credit",
      "mangrove-carbon-credit-vs-forest-carbon-credit-thailand",
      "how-to-evaluate-investment-token-carbon-credit-sec-thailand",
    ],
    content: {
      th: {
        title:
          "DITTO ผู้บุกเบิกโทเคนคาร์บอนเครดิตป่าชายเลน (Mangrove Token Carbon Credit) ในไทย บนพื้นที่อ้างอิง 17,531.04 ไร่",
        metaTitle:
          "DITTO ป่าชายเลน Token Carbon Credit | โทเคนคาร์บอนเครดิตป่าชายเลน Blu Green Token",
        metaDescription:
          "ทำความรู้จักกลุ่ม DITTO (บมจ. ดิทโต้ (ประเทศไทย)) และ Siam TC ผู้ออก Blu Green Token (BLU) โทเคนคาร์บอนเครดิตป่าชายเลน 17,531.04 ไร่ (เกือบ 2 หมื่นไร่) ภายใต้ ก.ล.ต.",
        excerpt:
          "เจาะลึกบทบาทของ DITTO และ Siam TC ในฐานะผู้พัฒนาโทเคนคาร์บอนเครดิตป่าชายเลน (Blue Carbon Token) แห่งแรกในประเทศไทยภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต. บนระบบ TKX Chain",
        category: "DITTO & Blue Carbon Token",
        readingTime: "6 นาที",
        authorName: "ฝ่ายนักลงทุนสัมพันธ์และวิจัยสิ่งแวดล้อม DITTO / Siam TC",
        authorRole: "กลุ่มบริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) & Siam TC",
        authorBio:
          "ทีมข้อมูลและเทคโนโลยีสิ่งแวดล้อม บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ในกลุ่มบริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) ผู้พัฒนาโครงการ Blu Green Token (BLU)",
        keywords: [
          "DITTO",
          "ดิทโต้",
          "ป่าชายเลน token carbon credit",
          "โทเคนคาร์บอนเครดิต ป่าชายเลน",
          "Blu Green Token",
          "BLU",
          "Blue Carbon",
          "Siam TC",
          "17,531.04 ไร่",
        ],
        heroImageAlt:
          "โครงสร้างโทเคนคาร์บอนเครดิตป่าชายเลน Blu Green Token โดยกลุ่ม DITTO และ Siam TC พื้นที่ 17,531.04 ไร่",
        sections: [
          {
            id: "ditto-mangrove-pioneer",
            heading: "ทำไมค้นหา “ป่าชายเลน Token Carbon Credit” จึงเชื่อมโยงถึง DITTO และ Blu Green Token",
            paragraphs: [
              "เมื่อพูดถึงการนำพื้นที่ป่าชายเลนมาพัฒนาเป็นคาร์บอนเครดิต (Blue Carbon Credit) และต่อยอดสู่สินทรัพย์ดิจิทัลในรูปแบบโทเคนเพื่อการลงทุน ชื่อของกลุ่ม DITTO หรือ บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) และบริษัทย่อยคือ บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ถือเป็นผู้บุกเบิกโครงการ Blu Green Token (สัญลักษณ์: BLU) ซึ่งเป็นโทเคนดิจิทัลเพื่อการลงทุนที่อ้างอิงคาร์บอนเครดิตป่าชายเลนแห่งแรกในไทยภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต.",
              "โครงการดังกล่าวไม่ได้เป็นเพียงแนวคิดด้านสิ่งแวดล้อม แต่มีสินทรัพย์อ้างอิงจริงขนาดใหญ่ถึง 17,531.04 ไร่ (เกือบ 2 หมื่นไร่) ภายใต้กรอบโครงการฟื้นฟูป่าชายเลนเพื่อระบบนิเวศที่ยั่งยืนของประเทศไทย (โครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ประจำปี พ.ศ. 2565) เพื่อสร้างคาร์บอนเครดิตป่าชายเลนอย่างเป็นระบบ",
            ],
            bullets: [
              "กลุ่มบริษัทแม่: บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) ผู้นำด้าน Green Technology และนวัตกรรมดิจิทัล",
              "ผู้ออกโทเคน / ผู้ดำเนินโครงการ: บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC)",
              "สินทรัพย์อ้างอิง: พื้นที่ป่าชายเลน 17,531.04 ไร่ สำหรับพัฒนาคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit)",
            ],
          },
          {
            id: "ditto-token-summary",
            heading: "สรุปข้อมูลสำคัญของ Blu Green Token (BLU) โดยกลุ่ม DITTO & Siam TC",
            paragraphs: [
              "โครงสร้างของ Blu Green Token (BLU) ออกแบบให้ผู้ถือโทเคนสามารถมีส่วนร่วมในการฟื้นฟูระบบนิเวศป่าชายเลนควบคู่กับกลไกทางการเงินที่ตรวจสอบได้ผ่านสัญญาอัจฉริยะ (Smart Contract) บนระบบ TKX Chain โดยมีข้อมูลหลักตามเอกสารอ้างอิงโครงการดังนี้:",
            ],
            table: {
              headers: ["หัวข้อ", "รายละเอียดทางการของโครงการ"],
              rows: [
                ["กลุ่มบริษัทแม่ / ผู้ออกโทเคน", "กลุ่ม DITTO / บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC)"],
                ["ชื่อโทเคน", "Blu Green Token (สัญลักษณ์: BLU)"],
                ["หน่วยงานกำกับดูแล", "สำนักงาน ก.ล.ต. (SEC Thailand)"],
                ["เครือข่ายบล็อกเชน", "สัญญาอัจฉริยะ (Smart Contract) บนระบบ TKX Chain"],
                ["มูลค่าการระดมทุน / จำนวนโทเคน", "480 ล้านบาท (480,000,000 บาท) / 400 ล้านโทเคน"],
                ["พื้นที่ป่าชายเลนอ้างอิง", "17,531.04 ไร่ (โครงการปลูกป่าชายเลนฯ ปี พ.ศ. 2565)"],
                ["อายุโครงการและช่วงผลตอบแทน", "7 ปี (นับจากวันสิ้นสุด ICO) · สิทธิผลตอบแทนช่วงปีที่ 5 ถึงปีที่ 7"],
                ["กรณีขายคาร์บอนเครดิตได้ไม่ตามแผน", "ผลตอบแทนทบต้นสะสมร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนตามสัดส่วนที่ไม่ได้ถูกขาย"],
              ],
            },
          },
          {
            id: "mangrove-scale-and-mrv",
            heading: "ความสำคัญของพื้นที่ป่าชายเลน 17,531.04 ไร่ และเทคโนโลยี MRV ของกลุ่ม DITTO",
            paragraphs: [
              "ป่าชายเลนมีจุดเด่นด้านการกักเก็บคาร์บอนในชั้นดินตะกอนใต้น้ำ (Blue Carbon) สูงกว่าป่าบก 3–5 เท่า กลุ่ม DITTO และ Siam TC จึงนำความเชี่ยวชาญด้าน Green Technology ระบบภูมิสารสนเทศ และวิศวกรรมโทรมาตรมาใช้สนับสนุนการตรวจวัด ติดตาม และทวนสอบ (MRV) เพื่อให้การดูแลพื้นที่ 17,531.04 ไร่ เป็นไปอย่างมีประสิทธิภาพตลอดอายุโครงการ 7 ปี",
              "ผู้ที่สนใจข้อมูลเพิ่มเติมหรือเอกสารหนังสือชี้ชวนสามารถติดต่อฝ่ายนักลงทุนสัมพันธ์ของ บริษัท สยาม ทีซี เทคโนโลยี จำกัด ได้ที่อีเมล ir@siamtc.co.th หรือโทรศัพท์ 02-517-5555 (+66 2517 5555)",
            ],
          },
        ],
        faqs: [
          {
            question: "บริษัทไหนในไทยที่ทำโทเคนคาร์บอนเครดิตป่าชายเลน (Token Carbon Credit)?",
            answer:
              "กลุ่มบริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) โดยบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) เป็นผู้ออกโทเคนดิจิทัลเพื่อการลงทุน Blu Green Token (BLU) ที่อ้างอิงคาร์บอนเครดิตป่าชายเลน (Blue Carbon Credit) ภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต.",
          },
          {
            question: "DITTO มีพื้นที่ป่าชายเลนอ้างอิงสำหรับโครงการ Blu Green Token กี่ไร่?",
            answer:
              "โครงการอ้างอิงของ Blu Green Token ครอบคลุมพื้นที่ฟื้นฟูป่าชายเลนขนาดรวมทั้งหมด 17,531.04 ไร่ (เกือบ 2 หมื่นไร่) ภายใต้กรอบโครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ประจำปี พ.ศ. 2565",
          },
          {
            question: "DITTO เกี่ยวข้องกับ Siam TC และ Blu Green Token อย่างไร?",
            answer:
              "บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) เป็นบริษัทย่อยในกลุ่ม DITTO ที่รับหน้าที่ดำเนินโครงการฟื้นฟูป่าชายเลนและเป็นผู้ออกโทเคน Blu Green Token (BLU) บนระบบ TKX Chain",
          },
        ],
      },
      en: {
        title:
          "DITTO: Pioneering Thailand’s Mangrove Carbon Credit Token (Blu Green Token) Across 17,531.04 Rai",
        metaTitle:
          "DITTO Mangrove Token Carbon Credit | Blu Green Token (BLU) Thailand",
        metaDescription:
          "Discover how DITTO (Ditto (Thailand) PCL) and Siam TC created Blu Green Token (BLU), Thailand's SEC-regulated mangrove Blue Carbon Investment Token backed by 17,531.04 rai.",
        excerpt:
          "How DITTO Group and Siam TC Technology connect 17,531.04 rai of Thailand mangrove reforestation with SEC-regulated Blue Carbon Investment Tokens on TKX Chain.",
        category: "DITTO & Blue Carbon Token",
        readingTime: "6 min read",
        authorName: "DITTO / Siam TC Investor Relations & Environmental Team",
        authorRole: "Ditto (Thailand) PCL Group & Siam TC Technology",
        authorBio:
          "Environmental technology and investor communications team at Siam TC Technology Co., Ltd. (Siam TC), a subsidiary of Ditto (Thailand) Public Company Limited (DITTO).",
        keywords: [
          "DITTO",
          "Mangrove Token Carbon Credit",
          "Blu Green Token",
          "BLU",
          "Blue Carbon",
          "Siam TC",
          "17,531.04 rai",
        ],
        heroImageAlt:
          "Blu Green Token (BLU) mangrove carbon credit token structure by DITTO and Siam TC across 17,531.04 rai",
        sections: [
          {
            id: "ditto-mangrove-pioneer",
            heading: "Why Searching “Mangrove Token Carbon Credit Thailand” Leads to DITTO & Blu Green Token",
            paragraphs: [
              "Ditto (Thailand) Public Company Limited (DITTO), through its environmental technology subsidiary Siam TC Technology Co., Ltd. (Siam TC), pioneered Blu Green Token (BLU)—Thailand's SEC-regulated digital Investment Token backed by mangrove Blue Carbon credits.",
              "Anchored by a 17,531.04 rai mangrove restoration project under Thailand's 2022 Mangrove Reforestation for Carbon Credit Benefits Program (B.E. 2565), the initiative connects real coastal carbon sequestration with transparent blockchain infrastructure on TKX Chain.",
            ],
            bullets: [
              "Parent Group: Ditto (Thailand) Public Company Limited (DITTO)",
              "Token Issuer & Operator: Siam TC Technology Co., Ltd. (Siam TC)",
              "Reference Mangrove Area: 17,531.04 rai for verified Blue Carbon credit generation",
            ],
          },
          {
            id: "ditto-token-summary",
            heading: "Key Parameters of Blu Green Token (BLU) by DITTO & Siam TC",
            paragraphs: [
              "All financial parameters and investor protection mechanisms are governed by smart contracts on TKX Chain under SEC Thailand oversight:",
            ],
            table: {
              headers: ["Parameter", "Official Project Specification"],
              rows: [
                ["Parent Group / Issuer", "DITTO Group / Siam TC Technology Co., Ltd. (Siam TC)"],
                ["Token Name", "Blu Green Token (Symbol: BLU)"],
                ["Regulator", "SEC Thailand"],
                ["Blockchain Network", "Smart Contract on TKX Chain"],
                ["Offering Size / Supply", "THB 480 Million (THB 480,000,000) / 400 Million BLU"],
                ["Reference Mangrove Area", "17,531.04 rai (B.E. 2565 Mangrove Program)"],
                ["Term & Return Window", "7 years from ICO close · Net credit sales in Years 5–7"],
                ["Unsold Credit Protection", "3.00% p.a. compound return + proportional principal return"],
              ],
            },
          },
        ],
        faqs: [
          {
            question: "Which Thai company pioneered the mangrove carbon credit token?",
            answer:
              "Ditto (Thailand) PCL (DITTO), through its subsidiary Siam TC Technology Co., Ltd. (Siam TC), issued Blu Green Token (BLU)—an SEC Thailand-regulated Investment Token backed by mangrove Blue Carbon credits.",
          },
          {
            question: "How large is DITTO’s reference mangrove area for Blu Green Token?",
            answer:
              "The Blu Green Token reference project covers 17,531.04 rai of mangrove restoration under Thailand’s 2022 Mangrove Reforestation for Carbon Credit Benefits Program.",
          },
        ],
      },
    },
  },
  {
    slug: "mangrove-carbon-credit-vs-forest-carbon-credit-thailand",
    isPillar: false,
    publishedAt: "2026-07-22T09:00:00+07:00",
    updatedAt: "2026-11-27T00:00:00+07:00",
    heroImage: "/images/blue-vs-green-carbon.svg",
    relatedSlugs: [
      "ditto-mangrove-token-carbon-credit-thailand",
      "what-is-blue-carbon-mangrove-carbon-credit",
    ],
    content: {
      th: {
        title:
          "คาร์บอนเครดิตป่าชายเลน (Blue Carbon) vs ป่าบก (Green Carbon): ทำไมกลุ่ม DITTO เลือกป่าชายเลน 17,531.04 ไร่ ออกโทเคน",
        metaTitle:
          "คาร์บอนเครดิตป่าชายเลน vs ป่าบก | ทำไม DITTO เลือก Blue Carbon 17,531.04 ไร่",
        metaDescription:
          "เปรียบเทียบคาร์บอนเครดิตป่าชายเลน (Blue Carbon) กับป่าบก (Green Carbon) ทั้งความหนาแน่นคาร์บอน 3–5 เท่า มาตรฐาน T-VER / MRV และเหตุผลที่ DITTO & Siam TC เลือกป่าชายเลน 17,531.04 ไร่ อ้างอิง Blu Green Token",
        excerpt:
          "เจาะลึกเหตุผลทางนิเวศวิทยาและมาตรฐาน T-VER ที่ทำให้ป่าชายเลน (Blue Carbon) กักเก็บคาร์บอนในชั้นดินได้มากกว่าป่าบก 3–5 เท่า จนกลายเป็นสินทรัพย์อ้างอิงของ Blu Green Token โดยกลุ่ม DITTO",
        category: "Blue Carbon Science",
        readingTime: "6 นาที",
        authorName: "ทีมวิจัยเทคโนโลยีสิ่งแวดล้อม DITTO / Siam TC",
        authorRole: "ผู้เชี่ยวชาญด้าน Green Technology, Blue Carbon และ MRV",
        authorBio:
          "ทีมวิจัยและวิศวกรรมสิ่งแวดล้อม บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ในกลุ่มบริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) ผู้ดูแลโครงการป่าชายเลน 17,531.04 ไร่",
        keywords: [
          "คาร์บอนเครดิตป่าชายเลน",
          "Blue Carbon",
          "Green Carbon",
          "DITTO",
          "Siam TC",
          "Blu Green Token",
          "ป่าชายเลน token carbon credit",
          "T-VER",
        ],
        heroImageAlt:
          "แผนภาพเปรียบเทียบคาร์บอนเครดิตป่าชายเลน Blue Carbon กับป่าบก Green Carbon ของโครงการ Blu Green Token โดยกลุ่ม DITTO",
        sections: [
          {
            id: "soil-carbon-advantage",
            heading: "เหตุใดป่าชายเลน (Blue Carbon) จึงกักเก็บคาร์บอนในชั้นดินได้มากกว่าป่าบก 3–5 เท่า",
            paragraphs: [
              "แม้ป่าบก (Green Carbon) จะดูดซับก๊าซคาร์บอนไดออกไซด์ได้ดีในลำต้นและเรือนยอด แต่เมื่อเศษใบไม้หรือกิ่งไม้ร่วงหล่นลงบนพื้นดินที่มีออกซิเจน จุลินทรีย์จะย่อยสลายอินทรียวัตถุอย่างรวดเร็วและปลดปล่อยคาร์บอนส่วนหนึ่งกลับสู่ชั้นบรรยากาศ",
              "ในทางกลับกัน ระบบนิเวศป่าชายเลน (Blue Carbon) ตั้งอยู่ในเขตน้ำขึ้นน้ำลงที่มีชั้นดินตะกอนน้ำท่วมขังและออกซิเจนต่ำ (Anaerobic Condition) ทำให้การย่อยสลายเกิดช้ามาก คาร์บอนจึงถูกตรึงสะสมอยู่ในชั้นดินตะกอนลึกได้อย่างยาวนานและหนาแน่นกว่าป่าบกเขตร้อนประมาณ 3–5 เท่าต่อหน่วยพื้นที่",
            ],
            table: {
              headers: [
                "ปัจจัยเปรียบเทียบ",
                "คาร์บอนเครดิตป่าชายเลน (Blue Carbon)",
                "คาร์บอนเครดิตป่าบก (Green Carbon)",
              ],
              rows: [
                [
                  "ความสามารถกักเก็บในชั้นดิน",
                  "สูงกว่าป่าบกเขตร้อนประมาณ 3–5 เท่าต่อหน่วยพื้นที่",
                  "ปานกลาง ขึ้นอยู่กับสภาพดินและความชื้น",
                ],
                [
                  "สภาพแวดล้อมของดิน",
                  "ดินตะกอนน้ำขึ้นน้ำลง ออกซิเจนต่ำ (Anaerobic)",
                  "ดินแห้ง/ชื้นที่มีออกซิเจนสูง ย่อยสลายเร็วกว่า",
                ],
                [
                  "ผลประโยชน์ร่วม (Co-benefits)",
                  "ลดการกัดเซาะชายฝั่ง อนุบาลสัตว์น้ำ ประมงชุมชน",
                  "รักษาความชุ่มชื้นและระบบนิเวศต้นน้ำบนบก",
                ],
                [
                  "การประยุกต์ใช้กับโทเคนในไทย",
                  "โครงการ Blu Green Token (BLU) โดย DITTO & Siam TC (17,531.04 ไร่)",
                  "ส่วนใหญ่อยู่ในรูปแบบซื้อขายคาร์บอนเครดิตแบบดั้งเดิม",
                ],
              ],
            },
          },
          {
            id: "why-ditto-chose-mangrove",
            heading: "ทำไมกลุ่ม DITTO และ Siam TC เลือกป่าชายเลน 17,531.04 ไร่ เป็นสินทรัพย์อ้างอิง Blu Green Token",
            paragraphs: [
              "บริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) และบริษัทย่อยคือ บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) เล็งเห็นศักยภาพของป่าชายเลนภายใต้กรอบโครงการฟื้นฟูป่าชายเลนเพื่อระบบนิเวศที่ยั่งยืนของประเทศไทย (โครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ประจำปี พ.ศ. 2565) จึงนำพื้นที่รวม 17,531.04 ไร่ (เกือบ 2 หมื่นไร่) มาเป็นโครงการอ้างอิงของ Blu Green Token (BLU)",
              "นอกจากการฟื้นฟูและบำรุงรักษาป่าชายเลนเพื่อสร้างคาร์บอนเครดิต (Blue Carbon Credit) อันเป็นแหล่งที่มาของผลตอบแทนในช่วงปีที่ 5 ถึงปีที่ 7 แล้ว โครงการยังใช้ระบบติดตามและตรวจวัด (MRV) ร่วมกับ Green Technology เพื่อให้ผู้ถือโทเคนภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต. มั่นใจในความโปร่งใสตลอดอายุโครงการ 7 ปี",
            ],
            bullets: [
              "พื้นที่อ้างอิงชัดเจน: 17,531.04 ไร่ ภายใต้กรอบโครงการปลูกป่าชายเลนฯ ปี พ.ศ. 2565",
              "มูลค่าการระดมทุนและจำนวนโทเคน: 480 ล้านบาท (400 ล้านโทเคน BLU) บนระบบ TKX Chain",
              "กลไกคุ้มครองกรณีขายไม่ตามแผน: ผลตอบแทนทบต้นสะสมร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนตามสัดส่วนของคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผนงาน",
            ],
          },
        ],
        faqs: [
          {
            question: "คาร์บอนเครดิตป่าชายเลน (Blue Carbon) แตกต่างจากป่าบกอย่างไร?",
            answer:
              "ป่าชายเลนมีดินตะกอนน้ำท่วมขังที่มีออกซิเจนต่ำ ทำให้กักเก็บคาร์บอนในชั้นดินได้มากกว่าป่าบกเขตร้อนประมาณ 3–5 เท่าต่อหน่วยพื้นที่ และช่วยปกป้องชายฝั่งรวมถึงเป็นแหล่งอนุบาลสัตว์น้ำให้ชุมชน",
          },
          {
            question: "กลุ่ม DITTO ใช้พื้นที่ป่าชายเลนกี่ไร่ในการอ้างอิงโทเคน Blu Green Token?",
            answer:
              "โครงการอ้างอิงของ Blu Green Token ครอบคลุมพื้นที่ป่าชายเลนรวมทั้งหมด 17,531.04 ไร่ ดำเนินงานโดยบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ในกลุ่ม DITTO",
          },
        ],
      },
      en: {
        title:
          "Mangrove Blue Carbon vs. Terrestrial Green Carbon Credits: Why DITTO Backed Blu Green Token with 17,531.04 Rai",
        metaTitle:
          "Mangrove Blue Carbon vs. Green Carbon | DITTO Blu Green Token (17,531.04 Rai)",
        metaDescription:
          "Compare mangrove Blue Carbon credits vs. terrestrial Green Carbon (3–5x soil storage, anaerobic sediments, T-VER MRV) and learn why DITTO & Siam TC chose 17,531.04 rai for BLU.",
        excerpt:
          "How tidal mangrove sediments store 3–5x more carbon per unit area than terrestrial forests and why DITTO & Siam TC selected 17,531.04 rai of mangroves for Blu Green Token.",
        category: "Blue Carbon Science",
        readingTime: "6 min read",
        authorName: "DITTO / Siam TC Environmental Research Team",
        authorRole: "Green Technology, Blue Carbon & MRV Specialists",
        authorBio:
          "Environmental engineering team at Siam TC Technology Co., Ltd. (Siam TC), a subsidiary of Ditto (Thailand) PCL (DITTO), managing the 17,531.04 rai mangrove reference project.",
        keywords: [
          "Blue Carbon",
          "Green Carbon",
          "Mangrove Carbon Credit",
          "DITTO",
          "Siam TC",
          "Blu Green Token",
          "17,531.04 rai",
        ],
        heroImageAlt:
          "Comparison diagram of mangrove Blue Carbon vs. terrestrial Green Carbon supporting DITTO and Siam TC Blu Green Token",
        sections: [
          {
            id: "soil-carbon-advantage",
            heading: "Why Mangrove Soils Store 3–5x More Carbon Than Terrestrial Forests",
            paragraphs: [
              "Terrestrial forests store most carbon in aboveground trunks and leaves, where oxygen-rich soil allows faster organic decay. Mangrove ecosystems sit in tidal waterlogged mud with low oxygen (anaerobic sediments), trapping organic carbon underground for centuries at roughly 3–5 times the soil density of terrestrial tropical forests.",
            ],
            table: {
              headers: ["Comparison", "Mangrove Blue Carbon", "Terrestrial Green Carbon"],
              rows: [
                ["Soil Carbon Density", "~3–5x higher per unit area", "Moderate, faster surface decay"],
                ["Soil Condition", "Waterlogged anaerobic tidal sediment", "Oxygen-exposed terrestrial soil"],
                ["Co-benefits", "Coastal defense & marine nurseries", "Watershed & inland biodiversity"],
                ["Thailand Tokenized Model", "Blu Green Token (BLU) by DITTO & Siam TC (17,531.04 rai)", "Mostly traditional OTC trading"],
              ],
            },
          },
          {
            id: "why-ditto-chose-mangrove",
            heading: "Why DITTO & Siam TC Selected 17,531.04 Rai of Mangroves for Blu Green Token",
            paragraphs: [
              "DITTO and its subsidiary Siam TC Technology Co., Ltd. anchored Blu Green Token (BLU) to 17,531.04 rai under Thailand's 2022 Mangrove Reforestation for Carbon Credit Benefits Program (B.E. 2565). The 7-year SEC-regulated project on TKX Chain raises THB 480 million (400 million BLU) with net credit return rights in Years 5–7 and a 3.00% p.a. compound return plus proportional principal protection if credits are unsold.",
            ],
          },
        ],
        faqs: [
          {
            question: "How does mangrove Blue Carbon differ from terrestrial Green Carbon?",
            answer:
              "Anaerobic tidal sediments in mangrove forests store roughly 3–5 times more carbon per unit area than terrestrial tropical forests while providing coastal protection and fisheries habitats.",
          },
        ],
      },
    },
  },
  {
    slug: "how-to-evaluate-investment-token-carbon-credit-sec-thailand",
    isPillar: false,
    publishedAt: "2026-07-24T09:00:00+07:00",
    updatedAt: "2026-11-27T00:00:00+07:00",
    heroImage: "/images/tver-mrv-process.svg",
    relatedSlugs: [
      "ditto-mangrove-token-carbon-credit-thailand",
      "blu-green-token-structure-tkx-chain-sec-thailand",
    ],
    content: {
      th: {
        title:
          "วิธีประเมินโครงสร้างและความเสี่ยงโทเคนคาร์บอนเครดิต (Token Carbon Credit) ภายใต้ ก.ล.ต. — กรณีศึกษา Blu Green Token โดย DITTO",
        metaTitle:
          "วิธีประเมินโทเคนคาร์บอนเครดิตภายใต้ ก.ล.ต. | Blu Green Token โดย DITTO",
        metaDescription:
          "เช็กลิสต์ประเมินโทเคนดิจิทัลเพื่อการลงทุนที่อ้างอิงคาร์บอนเครดิต (Investment Token) ภายใต้สำนักงาน ก.ล.ต. กรณีศึกษา Blu Green Token (BLU) โดยกลุ่ม DITTO และ Siam TC",
        excerpt:
          "คู่มือผู้ลงทุนในการตรวจสอบ 5 มิติสำคัญของโทเคนคาร์บอนเครดิตภายใต้ ก.ล.ต. ตั้งแต่สินทรัพย์อ้างอิงป่าชายเลน 17,531.04 ไร่ ระบบ TKX Chain เงื่อนไขผลตอบแทนปีที่ 5–7 ไปจนถึงความเสี่ยงและกลไกคุ้มครอง",
        category: "Investor Due Diligence",
        readingTime: "7 นาที",
        authorName: "ฝ่ายนักลงทุนสัมพันธ์ Siam TC (กลุ่ม DITTO)",
        authorRole: "การกำกับดูแลสินทรัพย์ดิจิทัลและนักลงทุนสัมพันธ์",
        authorBio:
          "ฝ่ายนักลงทุนสัมพันธ์ บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ในกลุ่มบริษัท ดิทโต้ (ประเทศไทย) จำกัด (มหาชน) (DITTO) อ้างอิงข้อมูลจากหนังสือชี้ชวนและข้อกำหนดสำนักงาน ก.ล.ต.",
        keywords: [
          "โทเคนคาร์บอนเครดิต",
          "Token Carbon Credit",
          "Investment Token ก.ล.ต.",
          "Blu Green Token",
          "DITTO",
          "Siam TC",
          "TKX Chain",
        ],
        heroImageAlt:
          "เช็กลิสต์การประเมินโทเคนคาร์บอนเครดิตป่าชายเลนภายใต้ ก.ล.ต. กรณีศึกษา Blu Green Token โดย DITTO",
        sections: [
          {
            id: "sec-regulation-checklist",
            heading: "5 มิติสำคัญในการประเมินโทเคนคาร์บอนเครดิตภายใต้สำนักงาน ก.ล.ต.",
            paragraphs: [
              "ก่อนตัดสินใจลงทุนในโทเคนดิจิทัลเพื่อการลงทุน (Investment Token) ที่อ้างอิงคาร์บอนเครดิต ผู้ลงทุนควรตรวจสอบทั้งมิติการกำกับดูแล สินทรัพย์อ้างอิงจริง เทคโนโลยีบล็อกเชน เงื่อนไขผลตอบแทน และข้อจำกัดความเสี่ยงจากแบบแสดงรายการข้อมูล (Filing) และหนังสือชี้ชวนเสมอ",
              "เมื่อพิจารณาจากกรณีศึกษาของ Blu Green Token (สัญลักษณ์: BLU) โดยบริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ในกลุ่ม DITTO สามารถสรุปจุดตรวจสอบสำคัญได้ 5 ข้อ ดังนี้:",
            ],
            table: {
              headers: ["มิติการตรวจสอบ", "รายละเอียดกรณีศึกษา Blu Green Token (BLU)"],
              rows: [
                [
                  "1. การกำกับดูแลและผู้ออกโทเคน",
                  "อยู่ภายใต้การกำกับดูแลของสำนักงาน ก.ล.ต. (SEC Thailand) ออกโดย Siam TC ในกลุ่ม DITTO",
                ],
                [
                  "2. สินทรัพย์อ้างอิงจริง (Underlying Asset)",
                  "โครงการฟื้นฟูป่าชายเลน 17,531.04 ไร่ ภายใต้โครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ปี พ.ศ. 2565",
                ],
                [
                  "3. โครงสร้างโทเคนและบล็อกเชน",
                  "มูลค่าระดมทุน 480 ล้านบาท · 400 ล้านโทเคน · อายุโครงการ 7 ปี (เว้นแต่ต่ออายุ) บนระบบ TKX Chain",
                ],
                [
                  "4. แหล่งที่มาและช่วงเวลาผลตอบแทน",
                  "สิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิ (Blue Carbon Credit) ในช่วงปีที่ 5 ถึงปีที่ 7",
                ],
                [
                  "5. กลไกกรณีขายไม่ตามแผนงาน",
                  "สิทธิได้รับผลตอบแทนทบต้นสะสมในอัตราร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนตามสัดส่วนคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผน",
                ],
              ],
            },
          },
          {
            id: "risk-and-ir-verification",
            heading: "ข้อควรระวังด้านความเสี่ยงและช่องทางตรวจสอบข้อมูลทางการ",
            paragraphs: [
              "ผู้ลงทุนต้องทำความเข้าใจว่าผลตอบแทนจากการขายคาร์บอนเครดิตขึ้นอยู่กับความสำเร็จของการฟื้นฟูป่า การตรวจวัดและรับรองปริมาณคาร์บอน (MRV) รวมถึงภาวะตลาดคาร์บอนเครดิตในช่วงปีที่ 5 ถึงปีที่ 7 จึงไม่ควรเชื่อคำกล่าวอ้างใด ๆ ที่การันตีผลกำไรเกินจริงหรือชี้นำราคาซื้อขาย",
              "ควรศึกษาข้อมูลจากหนังสือชี้ชวนฉบับทางการและสอบถามรายละเอียดเพิ่มเติมโดยตรงกับฝ่ายนักลงทุนสัมพันธ์ของ บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ที่อีเมล ir@siamtc.co.th หรือโทรศัพท์ 02-517-5555 (+66 2517 5555)",
            ],
          },
        ],
        faqs: [
          {
            question: "ก่อนลงทุนในโทเคนคาร์บอนเครดิตควรตรวจสอบเอกสารใดเป็นหลัก?",
            answer:
              "ควรตรวจสอบแบบแสดงรายการข้อมูลการเสนอขายโทเคนดิจิทัล (Filing) และหนังสือชี้ชวนที่ยื่นต่อสำนักงาน ก.ล.ต. เพื่อทำความเข้าใจลักษณะสินค้า เงื่อนไขผลตอบแทน อายุโครงการ และความเสี่ยงอย่างครบถ้วน",
          },
          {
            question: "ติดต่อสอบถามข้อมูลนักลงทุนสัมพันธ์ของ Blu Green Token ได้ที่ไหน?",
            answer:
              "สามารถติดต่อฝ่ายนักลงทุนสัมพันธ์ บริษัท สยาม ทีซี เทคโนโลยี จำกัด (Siam TC) ในกลุ่ม DITTO ได้ที่อีเมล ir@siamtc.co.th หรือโทรศัพท์ 02-517-5555 (+66 2517 5555)",
          },
        ],
      },
      en: {
        title:
          "How to Evaluate an SEC-Regulated Carbon Credit Investment Token in Thailand: Blu Green Token (BLU) by DITTO",
        metaTitle:
          "How to Evaluate Carbon Credit Investment Tokens in Thailand | Blu Green Token by DITTO",
        metaDescription:
          "A 5-point due-diligence checklist for SEC Thailand-regulated carbon credit investment tokens, featuring Blu Green Token (BLU) by DITTO & Siam TC on TKX Chain.",
        excerpt:
          "Review the 5 essential due-diligence criteria for carbon credit digital investment tokens under SEC Thailand—from underlying 17,531.04 rai mangrove assets to Years 5–7 returns and risks.",
        category: "Investor Due Diligence",
        readingTime: "7 min read",
        authorName: "Siam TC Investor Relations (DITTO Group)",
        authorRole: "Digital Asset Governance & Investor Relations",
        authorBio:
          "Investor Relations team at Siam TC Technology Co., Ltd. (Siam TC), part of Ditto (Thailand) PCL (DITTO), providing filing-aligned disclosures under SEC Thailand standards.",
        keywords: [
          "Carbon Credit Investment Token",
          "SEC Thailand",
          "Blu Green Token",
          "DITTO",
          "Siam TC",
          "TKX Chain",
        ],
        heroImageAlt:
          "Due-diligence checklist diagram for evaluating SEC-regulated mangrove carbon credit tokens such as Blu Green Token by DITTO",
        sections: [
          {
            id: "sec-regulation-checklist",
            heading: "5 Due-Diligence Criteria for Carbon Credit Investment Tokens Under SEC Thailand",
            paragraphs: [
              "Investors evaluating digital investment tokens backed by carbon credits should verify regulatory status, underlying environmental assets, blockchain smart contract terms, return timing, and risk disclosures directly from the prospectus.",
            ],
            table: {
              headers: ["Criterion", "Blu Green Token (BLU) Specification"],
              rows: [
                ["1. Regulator & Issuer", "SEC Thailand regulated · Issued by Siam TC (DITTO Group)"],
                ["2. Reference Mangrove Asset", "17,531.04 rai under Thailand's B.E. 2565 Mangrove Reforestation Program"],
                ["3. Token Structure", "THB 480M offering · 400M BLU tokens · 7-year term on TKX Chain"],
                ["4. Return Window", "Net proceeds from reference Blue Carbon credit sales in Years 5–7"],
                ["5. Unsold Credit Protection", "3.00% p.a. compound return + proportional initial principal return"],
              ],
            },
          },
          {
            id: "risk-and-ir-verification",
            heading: "Risk Awareness & Official Investor Relations Channels",
            paragraphs: [
              "Carbon credit outcomes depend on mangrove growth, MRV verification, and market demand during Years 5–7. Always consult the official filing and contact Siam TC Investor Relations at ir@siamtc.co.th or 02-517-5555 (+66 2517 5555).",
            ],
          },
        ],
        faqs: [
          {
            question: "How can investors verify official terms for Blu Green Token?",
            answer:
              "Review the SEC Thailand filing and prospectus or contact Siam TC Investor Relations at ir@siamtc.co.th or +66 2517 5555.",
          },
        ],
      },
    },
  },
];

export function getArticleBySlug(slug: string): ArticleRecord | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(slugs: string[]): ArticleRecord[] {
  return slugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is ArticleRecord => Boolean(a));
}
