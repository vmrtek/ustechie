import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnterpriseLongArticle } from "@/components/marketing/EnterpriseLongArticle";
import { getAllIndustrySlugs, getIndustryLandingBySlug } from "@/lib/industries-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getIndustryLandingBySlug(slug);
  if (!d) return {};
  return {
    title: d.metaTitle,
    description: d.metaDescription,
  };
}

export default async function IndustryLandingPage({ params }: Props) {
  const { slug } = await params;
  const d = getIndustryLandingBySlug(slug);
  if (!d) notFound();

  return (
    <EnterpriseLongArticle
      eyebrow={d.eyebrow}
      title={d.title}
      subtitle={d.subtitle}
      stats={d.stats}
      sections={d.sections.map((s) => ({ heading: s.heading, paragraphs: s.paragraphs }))}
      highlights={d.highlights}
      primaryCta={{ href: "/contact", label: "Engage a sector team" }}
      secondaryCta={{ href: "/industries", label: "All industries" }}
      relatedLinks={[
        { href: "/case-studies", label: "Case studies" },
        { href: "/services", label: "Services" },
        { href: "/insights", label: "Insights" },
        { href: "/trust", label: "Trust center" },
      ]}
    />
  );
}
