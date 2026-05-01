const points = [
  "Built for regulated industries — financial services, healthcare, public sector, and critical infrastructure.",
  "Audit-ready architectures with evidence paths for SOC 2, HIPAA, and sector-specific regimes.",
  "FinOps-driven cost optimization tied to unit economics and executive dashboards.",
  "SRE-first reliability: SLOs, error budgets, and incident learning—not vanity uptime claims.",
  "Zero Trust embedded from architecture through deployment—not a late-stage add-on.",
];

export function Differentiators() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Why USTechie</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Differentiation that stands up in committee
          </h2>
        </div>
        <ul className="mt-12 max-w-4xl space-y-5">
          {points.map((p) => (
            <li key={p} className="flex gap-4 border-l-2 border-lp-accent pl-6 text-base leading-relaxed text-neutral-700">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
