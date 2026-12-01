import type { ReactNode } from 'react';
import { colors, siteConfig, disclaimer } from '@/lib/siteConfig';
import Nav from './Nav';
import Footer from './Footer';

type LegalLayoutProps = {
  title: string;
  updated?: string;
  children: ReactNode;
};

/** Shared page shell for Terms, Privacy and SMS Policy. */
export default function LegalLayout({ title, updated, children }: LegalLayoutProps) {
  return (
    <div className="min-h-screen" style={{ background: colors.ivory, color: colors.text }}>
      <Nav />

      <section className="py-14" style={{ background: colors.primary }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: 'Georgia, serif' }}>{title}</h1>
          {updated && <p className="text-sm" style={{ color: `${colors.ivory}CC` }}>Last Updated: {updated}</p>}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="space-y-8 leading-relaxed" style={{ color: colors.text }}>
          {children}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-3" style={{ color: colors.primary }}>{title}</h2>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="font-semibold pt-1" style={{ color: colors.primary }}>{children}</h3>;
}

export function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-1">
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}

/** START / HELP / STOP auto-replies, straight from siteConfig. */
export function KeywordResponses({ responses }: { responses: Record<string, string> }) {
  return (
    <dl className="space-y-3">
      {Object.entries(responses).map(([key, text]) => (
        <div key={key} className="rounded-xl p-4" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
          <dt className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: colors.accent }}>{key}</dt>
          <dd className="text-sm">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Company contact details, straight from siteConfig. */
export function ContactCard({ withDisclaimer = false }: { withDisclaimer?: boolean }) {
  const link = { color: colors.accent };
  return (
    <div className="rounded-2xl p-6" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
      <p className="font-semibold mb-2" style={{ color: colors.primary }}>{siteConfig.dba}</p>
      <div className="text-sm space-y-1">
        <p>{siteConfig.addressLine1}</p>
        <p>{siteConfig.addressLine2}</p>
        <p>
          <strong style={{ color: colors.primary }}>Phone:</strong>{' '}
          <a href={siteConfig.phoneHref} className="underline" style={link}>{siteConfig.phoneDisplay}</a>
        </p>
        <p>
          <strong style={{ color: colors.primary }}>Email:</strong>{' '}
          <a href={`mailto:${siteConfig.email}`} className="underline" style={link}>{siteConfig.email}</a>
        </p>
        <p><strong style={{ color: colors.primary }}>Hours:</strong> {siteConfig.hours}</p>
      </div>
      {withDisclaimer && (
        <p className="text-xs leading-relaxed mt-4 pt-4" style={{ color: colors.muted, borderTop: `1px solid ${colors.border}` }}>
          {disclaimer}
        </p>
      )}
    </div>
  );
}
