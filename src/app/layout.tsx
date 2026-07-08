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
      "Karim Muhammad Zaheer — Social Media Strategist & Digital Marketing Lead",
    template: "%s — Karim Muhammad Zaheer",
  },
  description:
    "Digital Marketing Lead & Social Media Strategist helping brands across the US, UK, Europe, and the Middle East turn content into community — and community into revenue. 5+ years, 300+ clients.",
  keywords: [
    "social media strategist",
    "digital marketing lead",
    "content strategy",
    "growth marketing",
    "community building",
    "Karim Muhammad Zaheer",
  ],
  authors: [{ name: "Karim Muhammad Zaheer" }],
  openGraph: {
    title: "Karim Muhammad Zaheer — Social Media Strategist",
    description:
      "5+ Years. 300+ Brands. Growth You Can Actually Measure. Social media strategy that turns followers into bookings.",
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
