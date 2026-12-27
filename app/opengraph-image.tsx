import { ImageResponse } from "next/og";

export const alt = "Jardinero en Sabadell, Alexandro";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#24331B", padding: 72, color: "#fff" }}>
        <div style={{ fontSize: 44, fontWeight: 700, color: "#E2A93B" }}>Alexandro</div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02 }}>Jardinero en Sabadell</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 40 }}>
          <div style={{ background: "#E2A93B", color: "#24331B", padding: "14px 28px", borderRadius: 999, fontWeight: 800 }}>931 22 38 83</div>
          <div>Mantenimiento, poda y diseño de jardines</div>
        </div>
      </div>
    ),
    size,
  );
}
