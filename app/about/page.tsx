import Link from 'next/link';
import { colors, siteConfig, disclaimer } from '@/lib/siteConfig';
import Nav from '@/app/components/Nav';
import Footer from '@/app/components/Footer';


export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ background: colors.ivory, color: colors.primary }}>
      <Nav />

      {/* Hero */}
      <section className="py-20" style={{ background: colors.ivory }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-6" style={{ background: colors.accentBg, color: colors.primary }}>
            About Us
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>
            We give employees their time back.
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: colors.text }}>
            Ubiparcel is a personal concierge and virtual assistance service offered as an employee benefit.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16" style={{ background: '#fff', borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}` }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>Our mission</h2>
              <p className="leading-relaxed" style={{ color: colors.text }}>
                Ubiparcel helps employers give their teams time back. Our concierge team takes on everyday to-dos — the calls, comparisons and scheduling — so employees can focus on work and life.
              </p>
            </div>
            <div className="rounded-2xl p-8 text-center" style={{ background: colors.accentBg }}>
              <p className="text-lg font-semibold mb-2" style={{ color: colors.primary }}>You stay in control</p>
              <p className="text-sm" style={{ color: colors.text }}>Your concierge researches and coordinates. You approve each step and pay any provider directly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16" style={{ background: colors.ivory }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>What we stand for</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Privacy first', body: 'What you ask your concierge to handle stays between you and your concierge. Employers never see your requests.' },
              { title: 'Reliability', body: 'We keep you updated and follow through, so you always know where a request stands and what comes next.' },
              { title: 'Human touch', body: 'Real people handle your requests, listen to your preferences and care about getting the details right.' },
            ].map(({ title, body }) => (
              <div key={title} className="rounded-2xl p-6" style={{ background: '#fff', border: `1px solid ${colors.border}` }}>
                <h3 className="text-lg font-bold mb-2" style={{ color: colors.primary }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: colors.muted }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company info */}
      <section className="py-16" style={{ background: '#fff', borderTop: `1px solid ${colors.border}` }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6" style={{ color: colors.primary, fontFamily: 'Georgia, serif' }}>Company information</h2>
          <div className="rounded-2xl p-8" style={{ background: colors.ivory, border: `1px solid ${colors.border}` }}>
            <p className="font-semibold text-lg mb-1" style={{ color: colors.primary }}>Ubiparcel</p>
            <p className="mb-4" style={{ color: colors.text }}>Ubiparcel is operated by {siteConfig.legalName}.</p>
            <div className="space-y-2 text-sm" style={{ color: colors.text }}>
              <p>{siteConfig.addressLine1}</p>
              <p>{siteConfig.addressLine2}</p>
              <p className="pt-2">
                <a href={`mailto:${siteConfig.email}`} className="underline" style={{ color: colors.accent }}>{siteConfig.email}</a>
              </p>
              <p>
                <a href={siteConfig.phoneHref} className="underline" style={{ color: colors.accent }}>{siteConfig.phoneDisplay}</a>
              </p>
              <p>{siteConfig.hours}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact" className="px-6 py-3 rounded-xl text-sm font-semibold" style={{ border: `2px solid ${colors.primary}`, color: colors.primary }}>
              Contact Us
            </Link>
            <Link href="/consultation" className="px-6 py-3 rounded-xl text-sm font-semibold text-white" style={{ background: colors.accent }}>
              For Employers
            </Link>
          </div>
          <p className="mt-10 text-xs leading-relaxed" style={{ color: colors.muted }}>{disclaimer}</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
