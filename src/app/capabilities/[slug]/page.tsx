import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnterpriseLongArticle } from "@/components/marketing/EnterpriseLongArticle";
import { getAllCapabilitySlugs, getCapabilityBySlug } from "@/lib/capabilities-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCapabilitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getCapabilityBySlug(slug);
  if (!d) return {};
  return {
    title: d.metaTitle,
    description: d.metaDescription,
  };
}

export default async function CapabilityPage({ params }: Props) {
  const { slug } = await params;
  const d = getCapabilityBySlug(slug);
  if (!d) notFound();

  return (
    <EnterpriseLongArticle
      eyebrow={d.eyebrow}
      title={d.title}
      subtitle={d.subtitle}
      stats={d.stats}
      sections={d.sections.map((s) => ({ heading: s.heading, paragraphs: s.paragraphs }))}
      highlights={d.highlights}
      primaryCta={{ href: "/contact", label: "Speak with a practice lead" }}
      secondaryCta={{ href: "/services", label: "All capabilities overview" }}
      relatedLinks={[
        { href: "/case-studies", label: "Case studies" },
        { href: "/methodology", label: "Methodology" },
        { href: "/technologies", label: "Technology catalog" },
        { href: "/trust", label: "Trust center" },
      ]}
    />
  );
}
