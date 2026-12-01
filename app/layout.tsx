import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ubiparcel | Personal Concierge & Virtual Assistance for Employees",
  description: "Ubiparcel is an employee concierge benefit. Send everyday requests — scheduling, errands, home services, travel and event research — and your concierge coordinates them. You approve every step.",
  openGraph: {
    title: "Ubiparcel | Personal Concierge & Virtual Assistance for Employees",
    description: "Ubiparcel is an employee concierge benefit. Send everyday requests — scheduling, errands, home services, travel and event research — and your concierge coordinates them. You approve every step.",
    siteName: "Ubiparcel",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
