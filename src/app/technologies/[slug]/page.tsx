import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnterpriseLongArticle } from "@/components/marketing/EnterpriseLongArticle";
import { Reveal } from "@/components/motion/Reveal";
import {
  techCategoryIdBySlug,
  techLandingExtras,
  techSlugByCategoryId,
} from "@/lib/tech-landings-data";
import { techCategories } from "@/lib/technologies";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return Object.keys(techCategoryIdBySlug).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const id = techCategoryIdBySlug[slug];
  const cat = techCategories.find((c) => c.id === id);
  if (!cat) return {};
  return {
    title: cat.title,
    description: cat.description,
  };
}

export default async function TechnologyAreaPage({ params }: Props) {
  const { slug } = await params;
  const id = techCategoryIdBySlug[slug];
  const cat = techCategories.find((c) => c.id === id);
  const extra = id ? techLandingExtras[id] : undefined;
  if (!cat || !extra) notFound();

  const otherAreas = techCategories
    .filter((c) => c.id !== id)
    .map((c) => ({
      href: `/technologies/${techSlugByCategoryId[c.id]}`,
      label: c.title,
    }));

  const overviewSection = {
    heading: "How we work in this domain",
    paragraphs: [extra.intro],
  };

  return (
    <EnterpriseLongArticle
      eyebrow="Technologies"
      title={cat.title}
      subtitle={cat.description}
      stats={extra.stats}
      belowStats={
        <section className="border-b border-neutral-200 bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-neutral-900 sm:text-3xl">
                Platform depth we deploy in production
              </h2>
              <p className="mt-3 max-w-2xl text-neutral-600">
                Representative stacks and patterns from active programs—always tailored to your control framework
                and economics, never copy-pasted from a generic bill of materials.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
              {cat.items.map((row, i) => (
                <Reveal key={row.name} delay={i * 0.02}>
                  <div className="h-full border border-neutral-200 bg-neutral-50 px-5 py-4">
                    <p className="font-display text-base font-semibold text-neutral-900">{row.name}</p>
                    <p className="mt-1 text-sm text-neutral-600">{row.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      }
      sections={[
        overviewSection,
        ...extra.sections.map((s) => ({ heading: s.heading, paragraphs: s.paragraphs })),
      ]}
      highlights={extra.highlights}
      primaryCta={{ href: "/contact", label: "Request an architecture review" }}
      secondaryCta={{ href: "/technologies", label: "Full technology catalog" }}
      relatedLinks={[
        ...otherAreas.slice(0, 4),
        { href: "/partners", label: "Partners & alliances" },
        { href: "/services", label: "Services" },
      ]}
    />
  );
}
