import Link from "next/link";
import { IntakeChat } from "./IntakeChat";
import { growthServiceLabels } from "@/content/capabilities";

const industryLinks = [
  { label: "Roofing companies", href: "/roofing" },
  { label: "Contractors & service businesses", href: "/operations" },
];

export function WhatWeDoSection() {
  const services = [
    'AI Strategy & Assessments',
    'Custom AI Agents',
    'AI Concierge',
    'Revenue Automation',
    'Workflow Automation',
    'Systems Integration',
    'Knowledge Intelligence',
    'Document Automation',
    'Analytics & Decision Support',
    ...growthServiceLabels,
    'Human-in-the-Loop Controls',
    'Security & AI Governance',
    'Managed AI Deployment',
  ];

  const tickerItems = [...services, ...services];

  return (
    <section
      id="services"
      style={{ backgroundColor: '#EFEFEF', position: 'relative', overflow: 'hidden' }}
      className="section_what_we_do"
    >
      {/* Grid background with fade */}
      <div className="grid-bg-light" />
      
      <div
        style={{
          padding: 'var(--section-y) var(--section-x)',
          maxWidth: '1440px',
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <div
          className="what-we-do-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
            gap: '16px',
            height: 'clamp(450px, 60vw, 620px)',
          }}
        >
          {/* LEFT — Dark card */}
          <div
            style={{
              backgroundColor: '#2A2B30',
              borderRadius: '16px',
              padding: 'clamp(28px, 4vw, 44px)',
              height: '100%',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gap: 'clamp(14px, 2vw, 22px)',
              boxSizing: 'border-box',
              position: 'relative',
            }}
          >
            {/* Grid background with fade */}
            <div className="grid-bg-dark" style={{ borderRadius: '16px' }} />
            <span
              style={{
                fontSize: 'clamp(10px, 2vw, 12px)',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                color: 'rgba(255,255,255,0.5)',
                fontFamily: 'var(--font-dm-sans, DM Sans, sans-serif)',
                fontWeight: 500,
              }}
            >
              END-TO-END AI CAPABILITIES
            </span>

            <h2
              style={{
                fontSize: 'clamp(32px, 5.5vw, 58px)',
                fontFamily: 'var(--font-darker-grotesque, "Darker Grotesque", sans-serif)',
                fontWeight: 500,
                color: 'white',
                lineHeight: 1.1,
                margin: 0,
                letterSpacing: 'clamp(-0.5px, -0.02em, -1.3px)',
              }}
            >
              Built around how your business{' '}
              <span style={{ color: '#D3F463' }}>
                actually works.
              </span>
            </h2>

            {/* Service list with rotating vertical buttons */}
            <div
              style={{
                overflow: 'hidden',
                height: 'clamp(160px, 25vw, 240px)',
                flex: 1,
                marginTop: 'clamp(4px, 1vw, 8px)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'clamp(6px, 1.5vw, 10px)',
                  animation: 'ticker-scroll 16s linear infinite',
                }}
              >
                {tickerItems.map((service, i) => (
                  <div
                    key={i}
                    style={{
                      border: '1px solid rgba(255,255,255,0.3)',
                      borderRadius: '100px',
                      padding: 'clamp(6px, 1.5vw, 10px) clamp(14px, 2.5vw, 20px)',
                      fontSize: 'clamp(13px, 2.5vw, 18px)',
                      lineHeight: 'clamp(18px, 3vw, 26px)',
                      color: 'rgba(255,255,255,0.8)',
                      fontFamily: 'var(--font-dm-sans, DM Sans, sans-serif)',
                      fontWeight: 400,
                      whiteSpace: 'nowrap',
                      width: 'fit-content',
                    }}
                  >
                    {service}
                  </div>
                ))}
              </div>
            </div>

            <nav
              aria-label="Industry pages"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', position: 'relative' }}
            >
              {industryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    backgroundColor: '#D3F463',
                    color: '#17181B',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '14px',
                    fontWeight: 700,
                    fontFamily: 'var(--font-dm-sans, DM Sans, sans-serif)',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '44px',
                  }}
                >
                  {link.label} ↗
                </Link>
              ))}
            </nav>
          </div>

          {/* RIGHT — talk or type to us */}
          <IntakeChat />
        </div>
      </div>
    </section>
  );
}
