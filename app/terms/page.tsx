import Link from 'next/link';
import { colors, siteConfig, noSharingSentence, textsNeverLine, keywordResponses } from '@/lib/siteConfig';
import LegalLayout, { Section, SubHeading, BulletList, KeywordResponses, ContactCard } from '@/app/components/LegalLayout';
import SampleMessages from '@/app/components/SampleMessages';

const link = { color: colors.accent };

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="December 3, 2026">
      <Section title="1. Acceptance of Terms">
        <p>
          By accessing or using the personal concierge and virtual assistance service offered by {siteConfig.dba} (&quot;Ubiparcel,&quot; &quot;we,&quot; &quot;our&quot; or &quot;us&quot;) (the &quot;Service&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not access or use the Service.
        </p>
      </Section>

      <Section title="2. Description of Service">
        <p>
          Ubiparcel is a concierge and virtual assistance benefit offered by participating employers. The Service includes:
        </p>
        <BulletList
          items={[
            'Concierge requests submitted by text or through the portal',
            'Non-medical appointment scheduling',
            'Errand and home-service coordination',
            'Travel and event research',
            'Task updates and confirmations',
          ]}
        />
        <p>
          You approve each step and pay any provider directly. Ubiparcel does not make payments on your behalf and does not provide medical, insurance, legal, financial or childcare services.
        </p>
      </Section>

      <Section title="3. Account Registration and Security">
        <SubHeading>3.1 Account Creation</SubHeading>
        <p>
          To use the Service, you must create an account using the Company ID provided by your employer. You are responsible for keeping your account information confidential.
        </p>
        <SubHeading>3.2 Account Security</SubHeading>
        <p>You agree to notify us promptly of any unauthorized use of your account or any other breach of security.</p>
        <SubHeading>3.3 Eligibility</SubHeading>
        <p>You must be at least 18 years old and an eligible employee of a participating employer to use the Service.</p>
      </Section>

      <Section title="4. Acceptable Use Policy">
        <p>You agree not to use the Service to:</p>
        <BulletList
          items={[
            'Violate any applicable laws, regulations, or third-party rights',
            'Submit fraudulent, abusive, or harassing requests',
            'Interfere with or disrupt the Service or its systems',
            'Impersonate any person or entity',
            'Use the Service for any illegal or unauthorized purpose',
          ]}
        />
      </Section>

      <Section title="5. SMS Terms">
        <SubHeading>5.1 Message Types and Opt-In</SubHeading>
        <p>
          Ubiparcel sends two types of text messages to employees who opt in: (1) Account Notifications — request confirmations, appointment reminders and status updates on your concierge requests; and (2) Promotional Marketing — new service announcements and seasonal concierge tips. Each message type has its own separate, optional opt-in at{' '}
          <Link href="/signup" className="underline" style={link}>ubiparcel.com/signup</Link>.
          Consent to receive text messages is not a condition of purchase or of using the Service.
        </p>
        <SubHeading>5.2 Frequency and Rates</SubHeading>
        <p>Message frequency varies. Message &amp; data rates may apply.</p>
        <SubHeading>5.3 Opt-Out and Help</SubHeading>
        <p>
          Reply STOP to any message to opt out at any time. For help, reply HELP, email{' '}
          <a href={`mailto:${siteConfig.email}`} className="underline" style={link}>{siteConfig.email}</a>{' '}
          or call{' '}
          <a href={siteConfig.phoneHref} className="underline" style={link}>{siteConfig.phoneDisplay}</a>.
        </p>
        <SubHeading>5.4 Keyword Responses</SubHeading>
        <KeywordResponses responses={keywordResponses} />
        <SubHeading>5.5 Sample Messages</SubHeading>
        <SampleMessages />
        <SubHeading>5.6 What Our Texts Never Ask For</SubHeading>
        <p>{textsNeverLine}</p>
        <SubHeading>5.7 Carrier Liability</SubHeading>
        <p>Carriers are not liable for delayed or undelivered messages.</p>
        <SubHeading>5.8 Privacy of Mobile Information</SubHeading>
        <p>{noSharingSentence}</p>
        <p>
          For more detail, see our{' '}
          <Link href="/sms-policy" className="underline" style={link}>SMS Policy</Link>.
        </p>
      </Section>

      <Section title="6. Service Availability">
        <p>
          We strive to keep the Service available {siteConfig.hours}. We may perform scheduled maintenance with advance notice when possible. Access to the Service may occasionally be interrupted.
        </p>
      </Section>

      <Section title="7. Intellectual Property Rights">
        <p>
          The Service and all of its content, features and functionality are owned by {siteConfig.dba} and are protected by copyright, trademark and other intellectual property laws. You may not copy, modify or distribute any part of the Service without our express written permission.
        </p>
      </Section>

      <Section title="8. Data and Privacy">
        <p>
          Your use of the Service is also governed by our{' '}
          <Link href="/privacy" className="underline" style={link}>Privacy Policy</Link>. By using the Service, you consent to the collection and use of information as described in the Privacy Policy.
        </p>
      </Section>

      <Section title="9. Disclaimers and Limitations of Liability">
        <SubHeading>9.1 Service &quot;As Is&quot;</SubHeading>
        <p>THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.</p>
        <SubHeading>9.2 Third-Party Providers</SubHeading>
        <p>
          Providers you choose to hire or purchase from, such as home service professionals, car services, travel and ticket sellers, are independent of Ubiparcel. You approve each step and pay any provider directly, and your agreement is with that provider.
        </p>
        <SubHeading>9.3 Limitation of Liability</SubHeading>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, UBIPARCEL SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE SERVICE.
        </p>
      </Section>

      <Section title="10. Indemnification">
        <p>
          You agree to indemnify, defend and hold harmless {siteConfig.dba} and its officers, directors, employees and agents from any claims, liabilities, damages, losses and expenses arising from your use of the Service or your violation of these Terms.
        </p>
      </Section>

      <Section title="11. Termination">
        <p>
          You may stop using the Service and close your account at any time by contacting us. We may suspend or end your access to the Service at any time, including for violation of these Terms or if your employer&apos;s participation ends.
        </p>
      </Section>

      <Section title="12. Dispute Resolution">
        <p>
          Before filing a claim, you agree to contact us and try to resolve the dispute informally. Any unresolved dispute will be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.
        </p>
      </Section>

      <Section title="13. Governing Law and General Provisions">
        <p>
          These Terms are governed by the laws of the State of New Jersey, without regard to its conflict-of-law rules. These Terms, together with our Privacy Policy and SMS Policy, are the entire agreement between you and {siteConfig.dba} regarding the Service.
        </p>
      </Section>

      <Section title="14. Changes to Terms">
        <p>
          We may modify these Terms from time to time. We will post the updated Terms on our website and update the &quot;Last Updated&quot; date. Your continued use of the Service after changes become effective means you accept the modified Terms.
        </p>
      </Section>

      <Section title="15. Contact Information">
        <p>If you have any questions about these Terms, please contact us:</p>
        <ContactCard withDisclaimer />
      </Section>
    </LegalLayout>
  );
}

