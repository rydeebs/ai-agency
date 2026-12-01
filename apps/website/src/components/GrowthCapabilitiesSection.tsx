import Link from "next/link";
import { growthCapabilities, growthCapabilitiesIntro } from "@/content/capabilities";

const headingFont = 'var(--font-darker-grotesque, "Darker Grotesque", sans-serif)';
const bodyFont = "var(--font-dm-sans, DM Sans, sans-serif)";

export function GrowthCapabilitiesSection() {
  const intro = growthCapabilitiesIntro;
  const lastIndex = growthCapabilities.length - 1;

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      style={{ backgroundColor: "#17181B", position: "relative", overflow: "hidden" }}
    >
      <div className="grid-bg-dark" />
      <div
        style={{
          padding: "clamp(64px, 10vw, 100px) clamp(20px, 5vw, 60px)",
          maxWidth: "1440px",
          margin: "0 auto",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(32px, 5vw, 48px)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "clamp(14px, 2vw, 20px)", maxWidth: "820px" }}>
          <span
            style={{
              fontSize: "clamp(10px, 2vw, 12px)",
              textTransform: "uppercase",
              letterSpacing: "2px",
              color: "rgba(255,255,255,0.5)",
              fontFamily: bodyFont,
              fontWeight: 500,
            }}
          >
            {intro.eyebrow}
          </span>
          <h2
            id="capabilities-heading"
            style={{
              fontSize: "clamp(36px, 7vw, 76px)",
              fontFamily: headingFont,
              fontWeight: 500,
              color: "white",
              lineHeight: 0.95,
              margin: 0,
              letterSpacing: "clamp(-0.5px, -0.02em, -1.5px)",
            }}
          >
            {intro.headline} <span style={{ color: "#D3F463" }}>{intro.highlight}</span>
          </h2>
          <p
            style={{
              fontSize: "clamp(15px, 2.5vw, 18px)",
              fontFamily: bodyFont,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            {intro.description}
          </p>
        </div>

        <ul
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "16px",
          }}
        >
          {growthCapabilities.map((capability, index) => {
            const featured = index === lastIndex;
            return (
              <li
                key={capability.title}
                style={{
                  backgroundColor: featured ? "#D3F463" : "#2A2B30",
                  color: featured ? "#17181B" : "white",
                  borderRadius: "16px",
                  padding: "clamp(22px, 3vw, 32px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <h3
                  style={{
                    fontSize: "clamp(26px, 3.5vw, 34px)",
                    fontFamily: headingFont,
                    fontWeight: 600,
                    lineHeight: 1,
                    margin: 0,
                    letterSpacing: "-0.5px",
                    color: featured ? "#17181B" : "white",
                  }}
                >
                  {capability.title}
                </h3>
                <p
                  style={{
                    fontSize: "clamp(14px, 2vw, 16px)",
                    fontFamily: bodyFont,
                    lineHeight: 1.55,
                    margin: 0,
                    color: featured ? "rgba(23,24,27,0.8)" : "rgba(255,255,255,0.72)",
                    flex: 1,
                  }}
                >
                  {capability.text}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "4px" }}>
                  {capability.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        border: featured ? "1px solid rgba(23,24,27,0.35)" : "1px solid rgba(255,255,255,0.25)",
                        borderRadius: "100px",
                        padding: "4px 12px",
                        fontSize: "13px",
                        fontFamily: bodyFont,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        <div>
          <Link
            href={intro.ctaHref}
            style={{
              display: "inline-block",
              backgroundColor: "#D3F463",
              color: "#17181B",
              borderRadius: "8px",
              padding: "14px 20px",
              fontSize: "15px",
              fontWeight: 700,
              fontFamily: bodyFont,
              textDecoration: "none",
            }}
          >
            {intro.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
