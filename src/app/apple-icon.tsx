import { ImageResponse } from "next/og"

import { brandColors, monogram } from "@/components/brand/monogram"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: brandColors.graphite,
        }}
      >
        <svg width="132" height="79.4" viewBox={`0 0 ${monogram.width} ${monogram.height}`}>
          <path d={monogram.stem} fill={brandColors.offwhite} />
          <path d={monogram.body} fill={brandColors.offwhite} />
          <path d={monogram.cap} fill={brandColors.lime} />
        </svg>
      </div>
    ),
    size
  )
}
