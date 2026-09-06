import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ChromeGate } from "@/components/chrome-gate";
import { siteUrl } from "@/lib/site-url";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Karim Muhammad Zaheer — Content Operations & Creative Project Leader",
    template: "%s — Karim Muhammad Zaheer",
  },
  description:
    "Content Operations and Creative Project leader with 5+ years directing cross-functional creative teams, multi-channel content pipelines, and remote/async delivery workflows for 300+ clients across the US, UK, and Europe. Open to full-time remote roles.",
  keywords: [
    "content operations",
    "creative project management",
    "cross-functional team leadership",
    "remote operations",
    "SOP development",
    "CRM pipeline management",
    "async workflows",
    "Karim Muhammad Zaheer",
  ],
  authors: [{ name: "Karim Muhammad Zaheer" }],
  openGraph: {
    title: "Karim Muhammad Zaheer — Content Operations & Creative Project Leader",
    description:
      "5+ years leading cross-functional creative teams and the content operations behind them — SOPs, resource scheduling, and CRM-based pipeline tracking. Open to full-time remote roles across US (EST/PST) and Europe.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <ChromeGate nav={<SiteNav />} footer={<SiteFooter />}>
          {children}
        </ChromeGate>
      </body>
    </html>
  );
}
