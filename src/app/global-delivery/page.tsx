import type { Metadata } from "next";
import { EnterpriseLongArticle } from "@/components/marketing/EnterpriseLongArticle";
import { globalDeliveryPage } from "@/lib/company-landings";

export const metadata: Metadata = {
  title: globalDeliveryPage.metaTitle,
  description: globalDeliveryPage.metaDescription,
};

export default function GlobalDeliveryPage() {
  const d = globalDeliveryPage;
  return (
    <EnterpriseLongArticle
      eyebrow={d.eyebrow}
      title={d.title}
      subtitle={d.subtitle}
      stats={d.stats}
      sections={d.sections.map((s) => ({ heading: s.heading, paragraphs: s.paragraphs }))}
      highlights={d.highlights}
      primaryCta={{ href: "/contact", label: "Request a delivery model workshop" }}
      secondaryCta={{ href: "/about", label: "About us" }}
      relatedLinks={[
        { href: "/leadership", label: "Leadership" },
        { href: "/methodology", label: "Methodology" },
        { href: "/careers", label: "Careers" },
        { href: "/trust", label: "Trust center" },
      ]}
    />
  );
}
