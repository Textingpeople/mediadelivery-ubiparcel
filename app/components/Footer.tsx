import Link from 'next/link';
import { colors, siteConfig, disclaimer } from '@/lib/siteConfig';
import Logo from './Logo';

const SITE_LINKS = [
  { href: '/product', label: 'Product' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/consultation', label: 'For Employers' },
  { href: '/signup', label: 'Get Started' },
];

const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/sms-policy', label: 'SMS Policy' },
];

export default function Footer() {
  const soft = `${colors.ivory}CC`; // ivory at ~80% on PRIMARY
  const faint = `${colors.ivory}B3`; // ivory at ~70% on PRIMARY
  const year = new Date().getFullYear();

  const headingClass = 'font-semibold mb-3 text-sm';
  const linkClass = 'transition-colors hover:text-white';

  return (
    <footer style={{ background: colors.primary, color: soft }} className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="mb-3">
              <Logo dark />
            </div>
            <p className="text-sm leading-relaxed">Personal concierge and virtual assistance for employees.</p>
          </div>

          <div>
            <h4 className={headingClass} style={{ color: colors.amber }}>Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="block">{siteConfig.addressLine1}</span>
                <span className="block">{siteConfig.addressLine2}</span>
              </li>
              <li>
                <a href={siteConfig.phoneHref} className={linkClass}>{siteConfig.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className={linkClass}>{siteConfig.email}</a>
              </li>
              <li>{siteConfig.hours}</li>
            </ul>
          </div>

          <div>
            <h4 className={headingClass} style={{ color: colors.amber }}>Explore</h4>
            <ul className="space-y-2 text-sm">
              {SITE_LINKS.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={headingClass} style={{ color: colors.amber }}>Legal</h4>
            <ul className="space-y-2 text-sm">
              {LEGAL_LINKS.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-xs leading-relaxed mb-6 max-w-4xl" style={{ color: faint }}>
          {disclaimer}
        </p>

        <div className="pt-6 text-xs" style={{ borderTop: '1px solid rgba(255,255,255,0.15)', color: faint }}>
          &copy; {year} {siteConfig.dba}. All rights reserved.
          <p className="mt-1">
            <span className="whitespace-nowrap">{siteConfig.address}</span>
            {' · '}
            <a href={siteConfig.phoneHref} className={`${linkClass} whitespace-nowrap`}>{siteConfig.phoneDisplay}</a>
            {' · '}
            <a href={`mailto:${siteConfig.email}`} className={`${linkClass} whitespace-nowrap`}>{siteConfig.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
