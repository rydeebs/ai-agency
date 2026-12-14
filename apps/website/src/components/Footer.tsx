import Image from "next/image";
import Link from "next/link";

type FooterLink = { label: string; href: string; external?: boolean };

const footerColumns: Array<{ heading: string; links: FooterLink[] }> = [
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
      { label: 'Remodeling', href: '/industries/remodeling' },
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
  {
    heading: 'Connect',
    links: [
      { label: 'Book a call ↗', href: 'https://calendar.app.google/fvAx1yvcih4jMp346', external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <nav aria-label="Footer" className="footer-columns">
          {footerColumns.map((column) => (
            <div key={column.heading}>
              <p className="footer-heading">{column.heading}</p>
              <ul className="footer-list">
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noreferrer" className="footer-link">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <p className="footer-legal">© 2026 NewRevGen. All rights reserved.</p>
      </div>

      {/* Full-bleed brand wordmark, edge to edge like a sign */}
      <div className="footer-wordmark">
        <Image
          src="/images/newrevgen-wordmark.webp"
          alt="NewRevGen"
          width={2000}
          height={318}
          sizes="100vw"
        />
      </div>
    </footer>
  );
}
