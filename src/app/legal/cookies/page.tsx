import type { Metadata } from "next";
import { EnterpriseLongArticle } from "@/components/marketing/EnterpriseLongArticle";
import { cookieNoticeSections } from "@/lib/legal-longform";

export const metadata: Metadata = {
  title: "Cookie notice",
  description: "How USTechie uses cookies and similar technologies on its websites.",
};

export default function CookieNoticePage() {
  return (
    <EnterpriseLongArticle
      eyebrow="Legal"
      title="Cookie notice"
      subtitle="Last updated: April 30, 2026. This notice should be read together with our Privacy Policy."
      sections={cookieNoticeSections}
      primaryCta={{ href: "/contact", label: "Contact us" }}
      secondaryCta={{ href: "/legal", label: "All legal notices" }}
      relatedLinks={[
        { href: "/legal/privacy", label: "Privacy policy" },
        { href: "/legal/terms", label: "Terms of use" },
      ]}
    />
  );
}
