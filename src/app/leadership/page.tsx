import type { Metadata } from "next";
import { EnterpriseLongArticle } from "@/components/marketing/EnterpriseLongArticle";
import { leadershipPage } from "@/lib/company-landings";

export const metadata: Metadata = {
  title: leadershipPage.metaTitle,
  description: leadershipPage.metaDescription,
};

export default function LeadershipPage() {
  const d = leadershipPage;
  return (
    <EnterpriseLongArticle
      eyebrow={d.eyebrow}
      title={d.title}
      subtitle={d.subtitle}
      stats={d.stats}
      sections={d.sections.map((s) => ({ heading: s.heading, paragraphs: s.paragraphs }))}
      highlights={d.highlights}
      primaryCta={{ href: "/contact", label: "Executive inquiries" }}
      secondaryCta={{ href: "/about", label: "About the firm" }}
      relatedLinks={[
        { href: "/global-delivery", label: "Global delivery" },
        { href: "/methodology", label: "Methodology" },
        { href: "/trust", label: "Trust center" },
        { href: "/careers", label: "Careers" },
      ]}
    />
  );
}
