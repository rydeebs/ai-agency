import Link from "next/link";

interface SummaryLink {
  label: string;
  href: string;
}

interface AnswerSummaryProps {
  summary: string;
  label?: string;
  /** Chip groups shown under the summary, each with an optional heading. */
  linkGroups?: Array<{ heading?: string; links: SummaryLink[] }>;
}

/**
 * Server-rendered "In short" block: a self-contained answer that search and
 * answer engines can quote without the surrounding animated sections.
 */
export function AnswerSummary({ summary, label = "In short", linkGroups = [] }: AnswerSummaryProps) {
  return (
    <section
      aria-label={label}
      style={{ backgroundColor: "#EFEFEF", position: "relative" }}
    >
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: "var(--section-y-tight) var(--section-x) 0",
        }}
      >
        <div style={{ maxWidth: "880px", borderLeft: "3px solid #D3F463", paddingLeft: "clamp(16px, 3vw, 28px)" }}>
          <p
            style={{
              fontSize: "12px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#5D616A",
              fontWeight: 600,
              margin: "0 0 12px",
            }}
          >
            {label}
          </p>
          <p
            style={{
              fontSize: "clamp(17px, 2.4vw, 22px)",
              lineHeight: 1.55,
              color: "#17181B",
              margin: 0,
            }}
          >
            {summary}
          </p>
          {linkGroups
            .filter(({ links }) => links.length > 0)
            .map(({ heading: linksHeading, links }) => (
              <nav key={linksHeading ?? "related"} aria-label={linksHeading ?? "Related pages"} style={{ marginTop: "20px" }}>
                {linksHeading ? (
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#5D616A", margin: "0 0 8px" }}>
                    {linksHeading}
                  </p>
                ) : null}
                <ul style={{ display: "flex", flexWrap: "wrap", gap: "8px", listStyle: "none", margin: 0, padding: 0 }}>
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          minHeight: "44px",
                          padding: "6px 14px",
                          borderRadius: "999px",
                          border: "1px solid #D0D0D0",
                          fontSize: "14px",
                          color: "#17181B",
                          textDecoration: "none",
                          backgroundColor: "white",
                        }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
        </div>
      </div>
    </section>
  );
}
