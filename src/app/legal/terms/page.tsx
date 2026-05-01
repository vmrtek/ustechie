import type { Metadata } from "next";
import { EnterpriseLongArticle } from "@/components/marketing/EnterpriseLongArticle";
import { termsOfUseSections } from "@/lib/legal-longform";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms governing use of USTechie websites and online resources.",
};

export default function TermsOfUsePage() {
  return (
    <EnterpriseLongArticle
      eyebrow="Legal"
      title="Terms of use"
      subtitle="Effective: April 30, 2026. These terms apply to visitors and registered users of USTechie public websites. They do not replace master services agreements for professional engagements."
      sections={termsOfUseSections}
      primaryCta={{ href: "/contact", label: "Contact us" }}
      secondaryCta={{ href: "/legal", label: "All legal notices" }}
      relatedLinks={[
        { href: "/legal/privacy", label: "Privacy policy" },
        { href: "/legal/cookies", label: "Cookie notice" },
      ]}
    />
  );
}
