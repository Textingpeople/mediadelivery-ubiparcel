import Image from 'next/image';
import Link from 'next/link';
import { colors, siteConfig } from '@/lib/siteConfig';

type LogoProps = {
  /** Use the white wordmark on dark (PRIMARY) backgrounds. */
  dark?: boolean;
  /** Icon size in px; the wordmark scales with it. */
  size?: number;
  /** Optional click handler (e.g. to close the mobile menu). */
  onClick?: () => void;
};

/** Ubiparcel logo: icon + text wordmark, linking to the home page. */
export default function Logo({ dark = false, size = 36, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex flex-shrink-0 items-center gap-2.5"
      aria-label="Ubiparcel home"
      onClick={onClick}
    >
      <Image src="/ubiparcel-icon.svg" alt="" width={size} height={size} priority />
      <span
        style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontWeight: 700,
          fontSize: size * 0.62,
          letterSpacing: '-0.01em',
          color: dark ? '#FFFFFF' : colors.primary,
        }}
      >
        {siteConfig.brand}
      </span>
    </Link>
  );
}
