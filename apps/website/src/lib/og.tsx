import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface OgImageInput {
  eyebrow: string;
  title: string;
  footer?: string;
}

/** Branded 1200x630 social card shared by every opengraph-image route. */
export function renderOgImage({ eyebrow, title, footer = "newrevgen.com" }: OgImageInput) {
  const titleSize = title.length > 70 ? 56 : title.length > 45 ? 66 : 78;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#17181B",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 20,
              height: 20,
              borderRadius: 999,
              backgroundColor: "#D3F463",
            }}
          />
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>NewRevGen</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#D3F463",
              fontWeight: 700,
            }}
          >
            {eyebrow}
          </div>
          <div style={{ fontSize: titleSize, lineHeight: 1.05, fontWeight: 700, letterSpacing: -1.5, maxWidth: 1000 }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(255,255,255,0.55)" }}>
          <div>Practical AI systems for service businesses</div>
          <div>{footer}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
