import { ImageResponse } from "next/og"

import { brandColors, monogram } from "@/components/brand/monogram"
import { profile, site } from "@/content/profile"

export const alt = `${profile.name} — ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0b0b",
          color: "#f5f5f5",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <svg width="146" height="88" viewBox={`0 0 ${monogram.width} ${monogram.height}`}>
            <path d={monogram.stem} fill={brandColors.offwhite} />
            <path d={monogram.body} fill={brandColors.offwhite} />
            <path d={monogram.cap} fill={brandColors.lime} />
          </svg>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: "#6b7280" }}>
            {profile.coordinates}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
            <div style={{ display: "flex", fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
              NICOLAS DAVID
            </div>
            <div style={{ display: "flex", width: 72, height: 12, marginBottom: 12, background: brandColors.lime }} />
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 30, color: "#a1a5ad" }}>{profile.role}</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #202522",
            paddingTop: 24,
            fontSize: 22,
            letterSpacing: 4,
            color: "#6b7280",
          }}
        >
          <div style={{ display: "flex" }}>{site.tagline.join(" · ").toUpperCase()}</div>
          <div style={{ display: "flex" }}>{site.url.replace("https://", "")}</div>
        </div>
      </div>
    ),
    size
  )
}
