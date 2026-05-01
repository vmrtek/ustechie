import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { site } from "@/lib/site-config";
import { siteImages } from "@/lib/site-images";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Global Technology Consulting`,
    template: `%s | ${site.name}`,
  },
  description: site.tagline,
  icons: {
    icon: [{ url: siteImages.logo, type: "image/png" }],
    apple: [{ url: siteImages.logo, type: "image/png" }],
  },
  keywords: [
    "USTechie",
    "IT consulting",
    "digital transformation",
    "cloud",
    "AWS",
    "Azure",
    "GCP",
    "data and AI",
    "cybersecurity",
    "enterprise technology",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${sora.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-lp-void font-sans text-lp-text antialiased">
        <MarketingLayout>{children}</MarketingLayout>
      </body>
    </html>
  );
}
