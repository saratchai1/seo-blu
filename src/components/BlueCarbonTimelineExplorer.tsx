"use client";

import { useState } from "react";
import { CalendarClock, CheckCircle2, Layers, ShieldCheck, Trees, Waves } from "lucide-react";
import { BRAND, Locale, SEC_DISCLAIMER } from "@/lib/site-config";

interface BlueCarbonTimelineExplorerProps {
  locale: Locale;
}

const REFERENCE_AREA_RAI = BRAND.mangroveAreaNumber; // 17531.04
const PRESET_AREAS = [1000, 5000, 10000, REFERENCE_AREA_RAI];

export function BlueCarbonTimelineExplorer({ locale }: BlueCarbonTimelineExplorerProps) {
  const isTh = locale === "th";
  const [activeTab, setActiveTab] = useState<"mangrove" | "timeline">("mangrove");
  const [selectedRai, setSelectedRai] = useState<number>(REFERENCE_AREA_RAI);
  const [soilMultiplier, setSoilMultiplier] = useState<3 | 4 | 5>(4);
  const [selectedYear, setSelectedYear] = useState<number>(5);
  const [scenario, setScenario] = useState<"on-plan" | "fallback">("on-plan");

  const hectares = (selectedRai * 0.16).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const refSharePct = ((selectedRai / REFERENCE_AREA_RAI) * 100).toFixed(1);
  const formattedRai = selectedRai.toLocaleString("en-US", {
    minimumFractionDigits: selectedRai === REFERENCE_AREA_RAI ? 2 : 0,
    maximumFractionDigits: 2,
  });

  const years = isTh
    ? [
        {
          year: 1,
          phase: "ปีที่ 1–4: ฟื้นฟูป่าชายเลน & MRV",
          title: "ปีที่ 1 — สำรวจพื้นที่และวางแปลงฐาน (Baseline)",
          detail:
            "เตรียมพื้นที่ป่าชายเลน 17,531.04 ไร่ ภายใต้โครงการปลูกป่าชายเลนเพื่อประโยชน์จากคาร์บอนเครดิต ปี พ.ศ. 2565 โดยกลุ่ม DITTO และ Siam TC พร้อมวางระบบติดตามผล (MRV)",
        },
        {
          year: 2,
          phase: "ปีที่ 1–4: ฟื้นฟูป่าชายเลน & MRV",
          title: "ปีที่ 2 — ปลูกเสริมและบำรุงรักษาระบบนิเวศชายฝั่ง",
          detail:
            "ดูแลกล้าไม้ชายเลนและติดตามอัตราการรอดตายด้วยเทคโนโลยี Green Technology และระบบโทรมาตร ควบคู่การมีส่วนร่วมของชุมชนท้องถิ่น",
        },
        {
          year: 3,
          phase: "ปีที่ 1–4: ฟื้นฟูป่าชายเลน & MRV",
          title: "ปีที่ 3 — ตรวจวัดมวลชีวภาพและคาร์บอนในชั้นดิน",
          detail:
            "เก็บข้อมูลภาคสนามและดินตะกอนไร้ออกซิเจน (Blue Carbon) เพื่อจัดทำรายงานการกักเก็บก๊าซเรือนกระจกตามมาตรฐาน T-VER",
        },
        {
          year: 4,
          phase: "ปีที่ 1–4: ฟื้นฟูป่าชายเลน & MRV",
          title: "ปีที่ 4 — ทวนสอบและเตรียมรับรองคาร์บอนเครดิต",
          detail:
            "ดำเนินการทวนสอบโดยผู้ประเมินภายนอก (Verification) และเตรียมความพร้อมของคาร์บอนเครดิตอ้างอิงก่อนเข้าสู่ช่วงจัดสรรผลตอบแทน",
        },
        {
          year: 5,
          phase: "ปีที่ 5–7: ช่วงจำหน่ายคาร์บอนเครดิต & ผลตอบแทน",
          title: "ปีที่ 5 — เริ่มช่วงรับผลตอบแทนจากการขายคาร์บอนเครดิตสุทธิ",
          detail:
            "เข้าสู่กรอบเวลาปีที่ 5–7 ที่ผู้ถือโทเคน BLU มีสิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิ ผ่านสัญญาอัจฉริยะบน TKX Chain",
        },
        {
          year: 6,
          phase: "ปีที่ 5–7: ช่วงจำหน่ายคาร์บอนเครดิต & ผลตอบแทน",
          title: "ปีที่ 6 — ตรวจวัดต่อเนื่องและบริหารสิทธิผู้ถือโทเคน",
          detail:
            "ติดตามผลการขายคาร์บอนเครดิตอ้างอิงสุทธิประจำปี พร้อมดูแลรักษาผืนป่าชายเลน 17,531.04 ไร่ ให้คงความสมบูรณ์ต่อเนื่อง",
        },
        {
          year: 7,
          phase: "ปีที่ 5–7: ช่วงจำหน่ายคาร์บอนเครดิต & ผลตอบแทน",
          title: "ปีที่ 7 — สิ้นสุดอายุโครงการ (เว้นแต่มีการต่ออายุ)",
          detail:
            "สรุปผลการขายคาร์บอนเครดิตอ้างอิงสุทธิและดำเนินการตามกลไกคุ้มครองกรณีขายคาร์บอนเครดิตได้ไม่ตามแผนงาน (ร้อยละ 3.00 ต่อปี + เงินลงทุนเริ่มต้นคืนตามสัดส่วน)",
        },
      ]
    : [
        {
          year: 1,
          phase: "Years 1–4: Reforestation & MRV",
          title: "Year 1 — Baseline Survey & Plot Setup",
          detail:
            "Establish the 17,531.04 rai mangrove reference plots under Thailand's B.E. 2565 program by DITTO & Siam TC with T-VER MRV baseline telemetry.",
        },
        {
          year: 2,
          phase: "Years 1–4: Reforestation & MRV",
          title: "Year 2 — Coastal Planting & Survival Monitoring",
          detail:
            "Maintain mangrove seedlings using Green Technology and remote telematics while supporting coastal community stewardship.",
        },
        {
          year: 3,
          phase: "Years 1–4: Reforestation & MRV",
          title: "Year 3 — Biomass & Anaerobic Soil Carbon Measurement",
          detail:
            "Conduct field measurements of mangrove trunks, roots, and deep tidal soil carbon (Blue Carbon) under T-VER reporting protocols.",
        },
        {
          year: 4,
          phase: "Years 1–4: Reforestation & MRV",
          title: "Year 4 — Third-Party Verification & Credit Readiness",
          detail:
            "Complete independent VVB verification of net greenhouse gas removals ahead of the Years 5–7 distribution window.",
        },
        {
          year: 5,
          phase: "Years 5–7: Credit Sales & Return Window",
          title: "Year 5 — Return Distribution Window Opens",
          detail:
            "BLU token holders are entitled to returns from net sales of reference Blue Carbon credits via smart contracts on TKX Chain.",
        },
        {
          year: 6,
          phase: "Years 5–7: Credit Sales & Return Window",
          title: "Year 6 — Ongoing Verification & Credit Proceeds",
          detail:
            "Continued net carbon credit sales alongside sustained protection of the 17,531.04 rai mangrove ecosystem.",
        },
        {
          year: 7,
          phase: "Years 5–7: Credit Sales & Return Window",
          title: "Year 7 — End of Project Term (Unless Extended)",
          detail:
            "Final settlement of net reference credit sales and application of the 3.00% p.a. + proportional initial principal protection for any unsold plan portion.",
        },
      ];

  const activeYearData = years.find((y) => y.year === selectedYear) ?? years[4];

  return (
    <section
      aria-labelledby="explorer-heading"
      className="rounded-3xl border border-sky-200 bg-gradient-to-br from-slate-900 via-sky-950 to-emerald-950 p-6 text-white shadow-xl sm:p-9"
    >
      <div className="flex flex-col justify-between gap-5 border-b border-white/15 pb-6 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
            <Waves className="h-3.5 w-3.5" aria-hidden="true" />
            {isTh
              ? "เครื่องมือสำรวจข้อมูลโครงการ · อ้างอิงข้อเท็จจริง ก.ล.ต."
              : "Interactive Project Explorer · Filing-Aligned Facts"}
          </span>
          <h2 id="explorer-heading" className="text-2xl font-extrabold sm:text-3xl">
            {isTh
              ? "Mangrove Blue Carbon & 7-Year Timeline Explorer"
              : "Mangrove Blue Carbon & 7-Year Timeline Explorer"}
          </h2>
          <p className="max-w-2xl text-sm text-slate-300">
            {isTh
              ? "เปรียบเทียบขนาดพื้นที่ป่าชายเลนอ้างอิง 17,531.04 ไร่ กับประสิทธิภาพการกักเก็บคาร์บอนในชั้นดิน และสำรวจไทม์ไลน์โครงการ 7 ปีของ Blu Green Token (BLU) โดยกลุ่ม DITTO & Siam TC"
              : "Compare the 17,531.04 rai mangrove reference scale against terrestrial soil carbon density and inspect Blu Green Token's 7-year TKX Chain timeline."}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={isTh ? "โหมดการสำรวจข้อมูล" : "Explorer Mode"}
          className="inline-flex rounded-xl border border-white/15 bg-white/5 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "mangrove"}
            onClick={() => setActiveTab("mangrove")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === "mangrove"
                ? "bg-emerald-500 text-slate-950 shadow"
                : "text-slate-200 hover:bg-white/10"
            }`}
          >
            <Trees className="h-4 w-4" aria-hidden="true" />
            {isTh ? "สำรวจป่าชายเลน Blue Carbon" : "Blue Carbon Visualizer"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "timeline"}
            onClick={() => setActiveTab("timeline")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === "timeline"
                ? "bg-sky-400 text-slate-950 shadow"
                : "text-slate-200 hover:bg-white/10"
            }`}
          >
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
            {isTh ? "ไทม์ไลน์โครงการ 7 ปี" : "7-Year Token Timeline"}
          </button>
        </div>
      </div>

      {activeTab === "mangrove" ? (
        <div role="tabpanel" className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="rai-slider" className="text-sm font-bold text-sky-200">
                  {isTh ? "เลือกขนาดพื้นที่ป่าชายเลน (ไร่)" : "Select Mangrove Area (Rai)"}
                </label>
                <span className="text-xl font-extrabold text-emerald-300">
                  {formattedRai} {isTh ? "ไร่" : "rai"}
                </span>
              </div>

              <input
                id="rai-slider"
                type="range"
                min={100}
                max={REFERENCE_AREA_RAI}
                step={0.04}
                value={selectedRai}
                onChange={(e) => setSelectedRai(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer accent-emerald-400"
              />

              <div className="mt-4 flex flex-wrap gap-2">
                {PRESET_AREAS.map((area) => {
                  const isRef = area === REFERENCE_AREA_RAI;
                  const isCurrent = Math.abs(selectedRai - area) < 1;
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => setSelectedRai(area)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        isCurrent
                          ? "bg-emerald-500 text-slate-950"
                          : isRef
                          ? "border border-emerald-400/50 bg-emerald-400/15 text-emerald-200 hover:bg-emerald-400/25"
                          : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15"
                      }`}
                    >
                      {isRef
                        ? isTh
                          ? "17,531.04 ไร่ (พื้นที่จริง BLU)"
                          : "17,531.04 rai (BLU Reference)"
                        : `${area.toLocaleString("en-US")} ${isTh ? "ไร่" : "rai"}`}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-slate-400">
                  {isTh ? "ขนาดพื้นที่ (ไร่)" : "Selected Area (Rai)"}
                </p>
                <p className="mt-1 text-lg font-extrabold text-white">{formattedRai}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-slate-400">
                  {isTh ? "เทียบเท่า (เฮกตาร์)" : "Equivalent (Hectares)"}
                </p>
                <p className="mt-1 text-lg font-extrabold text-sky-300">{hectares} ha</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs text-slate-400">
                  {isTh ? "สัดส่วนโครงการอ้างอิง BLU" : "Share of BLU Project"}
                </p>
                <p className="mt-1 text-lg font-extrabold text-emerald-300">{refSharePct}%</p>
              </div>
            </div>
          </div>

          <div className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-base font-bold text-white">
                <Layers className="h-4 w-4 text-sky-300" aria-hidden="true" />
                {isTh
                  ? "ความหนาแน่นคาร์บอนในชั้นดิน: Blue Carbon vs Green Carbon"
                  : "Soil Carbon Density: Blue Carbon vs. Green Carbon"}
              </h3>
              <div className="flex items-center gap-1.5">
                {([3, 4, 5] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSoilMultiplier(m)}
                    className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                      soilMultiplier === m
                        ? "bg-sky-400 text-slate-950"
                        : "bg-white/10 text-slate-200 hover:bg-white/20"
                    }`}
                  >
                    {m}x
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex justify-between text-xs font-semibold">
                  <span className="text-slate-300">
                    {isTh ? "ป่าบกทั่วไป (Green Carbon — ฐาน 1x)" : "Terrestrial Forest (Green Carbon — 1x Baseline)"}
                  </span>
                  <span className="text-slate-300">1.0x</span>
                </div>
                <div className="h-4 w-full overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-1/5 rounded-full bg-emerald-400/70 transition-all duration-300" />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex justify-between text-xs font-semibold">
                  <span className="text-sky-200">
                    {isTh
                      ? `ป่าชายเลน (Blue Carbon — สูงกว่า ${soilMultiplier}x จากช่วงอ้างอิง 3–5x)`
                      : `Mangrove Soil (Blue Carbon — ${soilMultiplier}x within 3–5x Range)`}
                  </span>
                  <span className="text-emerald-300">{soilMultiplier}.0x</span>
                </div>
                <div className="h-4 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${(soilMultiplier / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-300">
              {isTh
                ? "เชิงนิเวศวิทยา ดินตะกอนป่าชายเลนที่มีน้ำท่วมขังและออกซิเจนต่ำ (Anaerobic) กักเก็บคาร์บอนได้มากกว่าป่าบกเขตร้อนประมาณ 3–5 เท่าต่อหน่วยพื้นที่ ตัวเลขนี้เป็นค่าความหนาแน่นเชิงเปรียบเทียบ ไม่ใช่การประมาณการปริมาณคาร์บอนเครดิตหรือผลตอบแทนทางการเงิน"
                : "Ecologically, waterlogged anaerobic mangrove sediments store roughly 3–5x more soil carbon per unit area than terrestrial tropical forests. This comparison reflects scientific soil density—not a carbon credit tonnage or financial yield forecast."}
            </p>
          </div>
        </div>
      ) : (
        <div role="tabpanel" className="mt-6 space-y-6">
          <div className="grid grid-cols-7 gap-2">
            {years.map((y) => {
              const isSelected = selectedYear === y.year;
              const isReturnWindow = y.year >= 5;
              return (
                <button
                  key={y.year}
                  type="button"
                  onClick={() => setSelectedYear(y.year)}
                  className={`rounded-xl border p-2.5 text-center transition ${
                    isSelected
                      ? isReturnWindow
                        ? "border-emerald-300 bg-emerald-500 text-slate-950 shadow-lg"
                        : "border-sky-300 bg-sky-400 text-slate-950 shadow-lg"
                      : isReturnWindow
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
                      : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/15"
                  }`}
                >
                  <span className="block text-[11px] font-semibold opacity-80">
                    {isTh ? "ปีที่" : "Year"}
                  </span>
                  <span className="text-base font-extrabold sm:text-lg">{y.year}</span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 lg:col-span-7">
              <span className="inline-block rounded-full bg-sky-400/20 px-3 py-1 text-xs font-bold text-sky-200">
                {activeYearData.phase}
              </span>
              <h3 className="mt-3 text-xl font-bold text-white">{activeYearData.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {activeYearData.detail}
              </p>
              <p className="mt-4 text-xs text-slate-400">
                {isTh ? `อายุโครงการ: ${BRAND.projectTermTh}` : `Project Term: ${BRAND.projectTermEn}`}
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  {isTh ? "เงื่อนไขผลตอบแทน (ปีที่ 5–7)" : "Official Return Conditions (Years 5–7)"}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setScenario("on-plan")}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                    scenario === "on-plan"
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-white/10 text-slate-200 hover:bg-white/20"
                  }`}
                >
                  {isTh ? "ขายได้ตามแผนงาน" : "On-Plan Credit Sales"}
                </button>
                <button
                  type="button"
                  onClick={() => setScenario("fallback")}
                  className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                    scenario === "fallback"
                      ? "bg-amber-400 text-slate-950"
                      : "bg-white/10 text-slate-200 hover:bg-white/20"
                  }`}
                >
                  {isTh ? "ขายได้ไม่ตามแผนงาน" : "Unsold Credits Fallback"}
                </button>
              </div>

              {scenario === "on-plan" ? (
                <div className="space-y-2 rounded-xl bg-slate-950/50 p-4 text-xs leading-relaxed text-slate-200">
                  <p className="flex items-center gap-1.5 font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {isTh ? "สิทธิรับผลตอบแทนช่วงปีที่ 5 ถึงปีที่ 7" : "Years 5–7 Net Credit Proceeds"}
                  </p>
                  <p>
                    {isTh
                      ? "ผู้ถือโทเคน BLU (400 ล้านโทเคน / ระดมทุน 480 ล้านบาท บน TKX Chain) มีสิทธิได้รับผลตอบแทนจากการขายคาร์บอนเครดิตอ้างอิงสุทธิจากพื้นที่ 17,531.04 ไร่ ในช่วงปีที่ 5 ถึงปีที่ 7"
                      : "BLU holders (400M tokens / THB 480M on TKX Chain) are entitled to returns from net sales of reference Blue Carbon credits from the 17,531.04 rai mangrove project during Years 5 to 7."}
                  </p>
                </div>
              ) : (
                <div className="space-y-2 rounded-xl bg-slate-950/50 p-4 text-xs leading-relaxed text-slate-200">
                  <p className="flex items-center gap-1.5 font-bold text-amber-300">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    {isTh ? "กลไกคุ้มครอง: ร้อยละ 3.00 ต่อปี + เงินลงทุนเริ่มต้น" : "Protection: 3.00% p.a. + Proportional Principal"}
                  </p>
                  <p>
                    {isTh
                      ? "กรณีขายคาร์บอนเครดิตได้ไม่ตามแผนงาน ผู้ลงทุนมีสิทธิได้รับผลตอบแทนทบต้นสะสมในอัตราร้อยละ 3.00 ต่อปี พร้อมเงินลงทุนเริ่มต้นคืนให้แก่ผู้ถือโทเคนดิจิทัล ตามสัดส่วนของคาร์บอนเครดิตอ้างอิงที่ไม่ได้ถูกขายตามแผนงาน"
                      : "If carbon credits are not sold according to plan, investors are entitled to a 3.00% p.a. accumulated compound return plus proportional return of initial investment for the unsold credit share."}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <p className="mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-amber-200">
        {SEC_DISCLAIMER[locale]}
      </p>
    </section>
  );
}
