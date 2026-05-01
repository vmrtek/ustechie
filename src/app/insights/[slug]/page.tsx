import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { getAllInsightSlugs, getInsightBySlug } from "@/lib/insights";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.subtitle,
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <article className="bg-lp-void">
      <header className="border-b border-neutral-200 bg-white">
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <Link href="/insights" className="text-sm font-semibold text-lp-navy hover:text-lp-accent">
              ← All insights
            </Link>
            <div className="mt-6 flex flex-wrap gap-3 text-xs text-neutral-500">
              <span className="rounded-sm border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-medium text-neutral-800">
                {article.category}
              </span>
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span>{article.readTime}</span>
            </div>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 text-lg text-neutral-600">{article.subtitle}</p>
            <p className="mt-8 text-sm text-neutral-800">
              <span className="font-semibold">{article.author}</span>
              <span className="text-neutral-500"> · {article.role}</span>
            </p>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto max-w-3xl bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        {article.sections.map((section, i) => (
          <Reveal key={section.heading} delay={i * 0.04}>
            <section className="mb-12">
              <h2 className="font-display text-2xl font-semibold text-neutral-900">{section.heading}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-neutral-600">
                {section.body.map((p, j) => (
                  <p key={`${section.heading}-${j}`}>{p}</p>
                ))}
              </div>
            </section>
          </Reveal>
        ))}

        <Reveal>
          <div className="border border-neutral-200 bg-neutral-50 p-8">
            <h3 className="font-display text-lg font-semibold text-neutral-900">Continue the conversation</h3>
            <p className="mt-2 text-sm text-neutral-600">
              Our authors welcome dialogue with peer practitioners—especially on implementation details
              omitted for brevity.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex bg-lp-navy px-6 py-2.5 text-sm font-semibold text-white hover:bg-lp-sky"
            >
              Contact the practice
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
