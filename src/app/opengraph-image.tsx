import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Blu Green Token (BLU) — Mangrove Blue Carbon Investment Token Thailand";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #082f49 0%, #0f172a 55%, #064e3b 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #0ea5e9, #10b981)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            B
          </div>
          <div style={{ fontSize: "24px", fontWeight: 700, color: "#7dd3fc" }}>
            BLU GREEN TOKEN BY DITTO & SIAM TC · blufinance.co
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "52px", fontWeight: 800, lineHeight: 1.15 }}>
            Mangrove Blue Carbon Token (BLU)
          </div>
          <div style={{ fontSize: "26px", color: "#cbd5e1", lineHeight: 1.4 }}>
            DITTO & Siam TC · 17,531.04 Rai Mangrove Carbon Credit · TKX Chain · SEC Thailand
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            borderTop: "1px solid rgba(148, 163, 184, 0.3)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#a7f3d0",
            fontWeight: 700,
          }}
        >
          <span>THB 480M Offering</span>
          <span>•</span>
          <span>400M BLU Tokens</span>
          <span>•</span>
          <span>7-Year Term</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
