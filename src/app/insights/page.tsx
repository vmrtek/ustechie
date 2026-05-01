import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { insights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Thought leadership on cloud transformation, AI governance, and cybersecurity maturity—from USTechie partners and managing directors.",
};

export default function InsightsPage() {
  return (
    <div className="bg-lp-void">
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Insights</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
              Playbooks, frameworks, and maturity models
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-neutral-600">
              Cloud transformation roadmaps, AI governance, and cybersecurity maturity—written for CIOs,
              CISOs, and architecture boards.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {insights.map((article, i) => (
            <Reveal key={article.slug} delay={i * 0.05}>
              <Link
                href={`/insights/${article.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-lp-border bg-lp-surface p-8 shadow-sm transition hover:-translate-y-0.5 hover:border-lp-accent/40 hover:shadow-lg sm:p-10"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-lp-muted">
                  <span className="rounded-full border border-lp-border bg-lp-void/40 px-2 py-0.5 font-medium text-lp-accent">
                    {article.category}
                  </span>
                  <time dateTime={article.date}>
                    {new Date(article.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold text-lp-navy group-hover:text-lp-accent">
                  {article.title}
                </h2>
                <p className="mt-3 flex-1 text-lp-muted">{article.subtitle}</p>
                <p className="mt-6 text-sm font-medium text-lp-navy">
                  {article.author}
                  <span className="font-normal text-lp-muted"> · {article.role}</span>
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
