import Image from "next/image";
import Link from "next/link";

const footerColumns: Array<{ heading: string; links: Array<{ label: string; href: string }> }> = [
  {
    heading: 'Company',
    links: [
      { label: 'Why Us', href: '/#why-us' },
      { label: 'Capabilities', href: '/#services' },
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Industries',
    links: [
      { label: 'Roofing', href: '/roofing' },
      { label: 'Contractors & Service', href: '/operations' },
      { label: 'HVAC', href: '/industries/hvac' },
      { label: 'Plumbing', href: '/industries/plumbing' },
      { label: 'Propane & Fuel', href: '/industries/propane-fuel-delivery' },
      { label: 'Paving', href: '/industries/paving' },
      { label: 'All Industries', href: '/industries' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Guides', href: '/resources' },
      { label: 'Free Assessments', href: '/tools' },
      { label: 'AI 101', href: '/101' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];

export function Footer() {
  return (
    <footer style={{ backgroundColor: '#000000', position: 'relative', overflow: 'hidden' }}>
      {/* Mountain backdrop, anchored right so it sits beside the brand copy */}
      <div className="footer-backdrop" aria-hidden="true" />
      {/* Grid background with fade */}
      <div className="grid-bg-dark" />
      
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: 'clamp(40px, 8vw, 64px) clamp(20px, 5vw, 60px) clamp(24px, 5vw, 40px)',
          position: 'relative',
        }}
      >
        {/* Main grid */}
        <div
          className="footer-grid"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(32px, 6vw, 40px)',
            marginBottom: 'clamp(32px, 6vw, 48px)',
          }}
        >
          {/* Brand logo and slogan */}
          <div>
            <Image
              src="/images/logo.png"
              alt="NewRevGen"
              width={160}
              height={36}
              style={{
                objectFit: 'contain',
                marginBottom: '12px',
                width: 'clamp(120px, 20vw, 160px)',
                height: 'auto',
              }}
            />
            <p
              style={{
                fontSize: 'clamp(12px, 2.5vw, 14px)',
                color: 'rgba(255,255,255,0.45)',
                maxWidth: '280px',
                lineHeight: 1.6,
                margin: 0,
                fontFamily: 'var(--font-dm-sans, DM Sans, sans-serif)',
              }}
            >
              End-to-end AI systems designed, deployed, and managed around how your business actually works.
            </p>
          </div>

          {/* Nav links and CTA row */}
          <div
            className="footer-links-row"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'clamp(24px, 5vw, 40px)',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
            }}
          >
            {/* Nav link columns */}
            <nav aria-label="Footer" className="footer-columns">
              {footerColumns.map((column) => (
                <div key={column.heading}>
                  <p
                    style={{
                      fontSize: '12px',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.35)',
                      fontWeight: 600,
                      margin: '0 0 clamp(10px, 2vw, 14px)',
                      fontFamily: 'var(--font-dm-sans, DM Sans, sans-serif)',
                    }}
                  >
                    {column.heading}
                  </p>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="footer-link">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            {/* Book a Call button */}
            <a
              href="https://calendar.app.google/fvAx1yvcih4jMp346"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#D3F463',
                color: '#17181B',
                borderRadius: '100px',
                padding: 'clamp(10px, 2vw, 14px) clamp(16px, 3vw, 24px)',
                minHeight: '44px',
                fontSize: 'clamp(14px, 2.5vw, 16px)',
                fontWeight: 700,
                textDecoration: 'none',
                fontFamily: 'var(--font-dm-sans, DM Sans, sans-serif)',
                whiteSpace: 'nowrap',
              }}
            >
              Book a call ↗
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 'clamp(16px, 3vw, 24px)',
          }}
        >
          <p
            style={{
              fontSize: 'clamp(12px, 2vw, 14px)',
              color: 'rgba(255,255,255,0.35)',
              textAlign: 'center',
              margin: 0,
              fontFamily: 'var(--font-dm-sans, DM Sans, sans-serif)',
            }}
          >
            © 2026 NewRevGen. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
