import Link from "next/link";

const cases = [
  {
    client: "Global financial institution",
    problem: "Legacy payments stack could not meet latency and audit requirements for a new market entry.",
    built: "Event-driven core-adjacent services on multi-region cloud with policy-as-code and continuous compliance evidence.",
    outcome: "60% reduction in end-to-end transaction latency; zero severity-1 incidents at cutover.",
    metric: "60%",
    metricLabel: "latency improvement",
  },
  {
    client: "Fortune 100 retailer",
    problem: "Cloud spend growing faster than revenue; engineering lacked shared visibility into unit cost.",
    built: "FinOps operating model, commitment optimization, and platform golden paths with automated guardrails.",
    outcome: "38% reduction in annual cloud run-rate within two quarters while accelerating release cadence.",
    metric: "38%",
    metricLabel: "cloud cost reduction",
  },
  {
    client: "Healthcare technology platform",
    problem: "Digital channel could not scale beyond 3M users without reliability regressions.",
    built: "Resilience redesign, autoscaling tied to SLOs, and observability tied to customer journeys.",
    outcome: "Platform sustained 10M+ concurrent users through peak season with SLO adherence.",
    metric: "10M+",
    metricLabel: "users at peak",
  },
];

export function CaseStudiesEnterprise() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Impact</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Outcomes we report in board packs
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Representative programs. Detailed references available under NDA.
          </p>
        </div>
        <div className="mt-14 space-y-10">
          {cases.map((c) => (
            <article
              key={c.client}
              className="grid gap-8 border border-neutral-200 bg-white p-8 lg:grid-cols-12 lg:p-10"
            >
              <div className="lg:col-span-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Client context</p>
                <p className="mt-2 font-display text-lg font-semibold text-neutral-900">{c.client}</p>
                <div className="mt-6 border-t border-neutral-200 pt-6">
                  <p className="font-display text-4xl font-semibold text-lp-navy">{c.metric}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-500">
                    {c.metricLabel}
                  </p>
                </div>
              </div>
              <div className="space-y-6 lg:col-span-9 lg:grid lg:grid-cols-3 lg:gap-8 lg:space-y-0">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Problem</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">{c.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">What we built</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">{c.built}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Outcome</p>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">{c.outcome}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/case-studies" className="text-sm font-semibold text-lp-navy hover:text-lp-accent">
            View all case studies →
          </Link>
        </div>
      </div>
    </section>
  );
}
