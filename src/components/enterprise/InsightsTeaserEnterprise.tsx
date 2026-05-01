import Link from "next/link";
import type { InsightArticle } from "@/lib/insights";

export function InsightsTeaserEnterprise({ articles }: { articles: InsightArticle[] }) {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Insights</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Playbooks, frameworks, and maturity models
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              Cloud transformation roadmaps, AI governance, and cybersecurity maturity—written for CIOs,
              CISOs, and architecture boards.
            </p>
          </div>
          <Link href="/insights" className="text-sm font-semibold text-lp-navy hover:text-lp-accent">
            View insights →
          </Link>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/insights/${a.slug}`}
              className="group flex flex-col border border-neutral-200 bg-white p-6 transition hover:border-lp-navy"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">{a.category}</p>
              <h3 className="mt-3 font-display text-lg font-semibold text-neutral-900 group-hover:text-lp-navy">
                {a.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">{a.subtitle}</p>
              <p className="mt-4 text-xs text-neutral-500">{a.readTime}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
