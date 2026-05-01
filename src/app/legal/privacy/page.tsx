import type { Metadata } from "next";
import { EnterpriseLongArticle } from "@/components/marketing/EnterpriseLongArticle";
import { privacyPolicySections } from "@/lib/legal-longform";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How USTechie collects, uses, discloses, and protects personal information across websites, marketing, events, and services.",
};

export default function PrivacyPolicyPage() {
  return (
    <EnterpriseLongArticle
      eyebrow="Legal"
      title="Privacy policy"
      subtitle="Last updated: April 30, 2026. This policy summarizes our practices for enterprise procurement and security reviews. Executed client agreements may contain additional or superseding terms."
      sections={privacyPolicySections}
      primaryCta={{ href: "/contact", label: "Contact us" }}
      secondaryCta={{ href: "/legal", label: "All legal notices" }}
      relatedLinks={[
        { href: "/legal/terms", label: "Terms of use" },
        { href: "/legal/cookies", label: "Cookie notice" },
        { href: "/trust", label: "Trust center" },
      ]}
    />
  );
}
