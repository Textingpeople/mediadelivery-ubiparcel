import Link from 'next/link';
import { colors, siteConfig, noSharingSentence, textsNeverLine, keywordResponses } from '@/lib/siteConfig';
import LegalLayout, { Section, KeywordResponses, ContactCard } from '@/app/components/LegalLayout';
import SampleMessages from '@/app/components/SampleMessages';

const link = { color: colors.accent };

export default function SmsPolicyPage() {
  return (
    <LegalLayout title="SMS Policy" updated="December 1, 2026">
      <Section title="1. Program">
        <p>
          Ubiparcel sends two types of text messages to employees who opt in: (1) Account Notifications — request confirmations, appointment reminders and status updates on your concierge requests; and (2) Promotional Marketing — new service announcements and seasonal concierge tips. Each requires separate opt-in.
        </p>
      </Section>

      <Section title="2. How to Opt In">
        <p>
          Check the optional SMS box(es) at{' '}
          <Link href="/signup" className="underline" style={link}>ubiparcel.com/signup</Link>{' '}
          and provide a mobile number. Consent is not a condition of purchase.
        </p>
      </Section>

      <Section title="3. Message Frequency and Rates">
        <p>Message frequency varies. Message &amp; data rates may apply.</p>
      </Section>

      <Section title="4. Opt Out and Help">
        <p>Reply STOP any time to opt out.</p>
        <p>
          For help, reply HELP, email{' '}
          <a href={`mailto:${siteConfig.email}`} className="underline" style={link}>{siteConfig.email}</a>{' '}
          or call{' '}
          <a href={siteConfig.phoneHref} className="underline" style={link}>{siteConfig.phoneDisplay}</a>.
        </p>
      </Section>

      <Section title="5. Keyword Responses">
        <p>When you send START, HELP or STOP to our number, you receive these replies:</p>
        <KeywordResponses responses={keywordResponses} />
      </Section>

      <Section title="6. Sample Messages">
        <SampleMessages />
      </Section>

      <Section title="7. What Our Texts Never Ask For">
        <p>{textsNeverLine}</p>
      </Section>

      <Section title="8. Carrier Liability">
        <p>Carriers are not liable for delayed or undelivered messages.</p>
      </Section>

      <Section title="9. Privacy">
        <p>{noSharingSentence}</p>
        <p>
          Read our full{' '}
          <Link href="/privacy" className="underline" style={link}>Privacy Policy</Link>.
        </p>
      </Section>

      <Section title="10. Contact Us">
        <ContactCard withDisclaimer />
      </Section>
    </LegalLayout>
  );
}
