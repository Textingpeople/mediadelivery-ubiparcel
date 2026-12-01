import Link from 'next/link';
import { colors, siteConfig, noSharingSentence, textsNeverLine } from '@/lib/siteConfig';
import LegalLayout, { Section, SubHeading, BulletList, ContactCard } from '@/app/components/LegalLayout';
import SampleMessages from '@/app/components/SampleMessages';

const link = { color: colors.accent };

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 1, 2026">
      <Section title="1. Introduction">
        <p>
          {siteConfig.dba} (&quot;Ubiparcel,&quot; &quot;we,&quot; &quot;our&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, share and protect your information when you use our personal concierge and virtual assistance service and website.
        </p>
      </Section>

      <Section title="2. Information We Collect">
        <SubHeading>2.1 Information You Provide</SubHeading>
        <BulletList
          items={[
            'Your name and work email address',
            'Your Company ID',
            'Your mobile number, if you provide it for text messages',
            'Request details you choose to share with your concierge',
          ]}
        />
        <SubHeading>2.2 Information Collected Automatically</SubHeading>
        <BulletList
          items={[
            'Basic usage data, such as pages visited and device or browser type',
          ]}
        />
      </Section>

      <Section title="3. How We Use Your Information">
        <BulletList
          items={[
            'Provide and maintain the concierge service and your account',
            'Coordinate and update you on your requests',
            'Send text messages you have opted in to receive',
            'Respond to your questions and support requests',
            'Improve and secure our service',
            'Comply with legal obligations',
          ]}
        />
      </Section>

      <Section title="4. Employers">
        <p>
          Employers receive aggregate participation information only and never see the content of your requests or messages.
        </p>
      </Section>

      <Section title="5. Text Messaging (SMS)">
        <SubHeading>5.1 Purposes</SubHeading>
        <p>
          If you opt in, we send Account Notifications (request confirmations, appointment reminders and status updates on your concierge requests) and, separately, Promotional Marketing (new service announcements and seasonal concierge tips).
        </p>
        <SubHeading>5.2 Opt-In</SubHeading>
        <p>
          Each message type has its own optional opt-in at{' '}
          <Link href="/signup" className="underline" style={link}>ubiparcel.com/signup</Link>.
          Consent is not a condition of purchase. Message frequency varies. Message &amp; data rates may apply.
        </p>
        <SubHeading>5.3 STOP and HELP</SubHeading>
        <p>
          Reply STOP to any message to opt out at any time. Reply HELP for help, or email{' '}
          <a href={`mailto:${siteConfig.email}`} className="underline" style={link}>{siteConfig.email}</a>.
        </p>
        <SubHeading>5.4 Sample Messages</SubHeading>
        <SampleMessages />
        <SubHeading>5.5 What Our Texts Never Ask For</SubHeading>
        <p>{textsNeverLine}</p>
        <p>
          See our{' '}
          <Link href="/sms-policy" className="underline" style={link}>SMS Policy</Link> for more detail.
        </p>
      </Section>

      <Section title="6. How We Share Information">
        <p>
          We do not sell your personal information. We may share limited information in these situations:
        </p>
        <BulletList
          items={[
            'With service providers that help us run the service, such as hosting and customer support. They are contractually required to protect your information.',
            'In connection with a merger, sale of company assets, financing or acquisition of all or part of our business.',
            'When required by law, court order or government regulation, or to protect rights and safety.',
            'With your consent.',
          ]}
        />
        <p>{noSharingSentence}</p>
        <p>
          Mobile numbers and SMS opt-in data are never shared with service providers or third parties for marketing purposes.
        </p>
      </Section>

      <Section title="7. Your Choices">
        <BulletList
          items={[
            'Access, correct or delete the personal information we hold about you by contacting us.',
            'Opt out of text messages at any time by replying STOP to any message.',
            'Opt out of marketing communications at any time.',
          ]}
        />
        <p>
          To make a request, email{' '}
          <a href={`mailto:${siteConfig.email}`} className="underline" style={link}>{siteConfig.email}</a>.
        </p>
      </Section>

      <Section title="8. Data Security">
        <p>
          We use reasonable technical and organizational safeguards, including encryption of data in transit and access controls. No method of transmission over the internet is completely secure, so we cannot promise absolute security.
        </p>
      </Section>

      <Section title="9. Data Retention">
        <p>
          We keep your information only as long as needed for the purposes described in this policy, unless a longer period is required or permitted by law.
        </p>
      </Section>

      <Section title="10. Children&apos;s Privacy">
        <p>
          The Service is not directed to children under 13, and we do not knowingly collect personal information from children under 13.
        </p>
      </Section>

      <Section title="11. Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. We will post the updated policy on this page and update the &quot;Last Updated&quot; date.
        </p>
      </Section>

      <Section title="12. Contact Us">
        <p>If you have questions about this Privacy Policy, please contact us:</p>
        <ContactCard withDisclaimer />
      </Section>
    </LegalLayout>
  );
}

