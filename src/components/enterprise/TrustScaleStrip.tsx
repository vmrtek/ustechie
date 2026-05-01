const metrics = [
  { value: "250+", label: "Enterprise programs delivered" },
  { value: "25+", label: "Countries served" },
  { value: "1,200+", label: "Certified engineers" },
  { value: "99.99%", label: "Target uptime in production environments" },
  { value: "SOC 2 · ISO", label: "Aligned operating controls" },
];

export function TrustScaleStrip() {
  return (
    <section className="border-y border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-lp-navy/80">
          Trust &amp; scale
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {metrics.map((m) => (
            <div key={m.label} className="text-center lg:text-left">
              <p className="font-display text-3xl font-semibold tracking-tight text-lp-navy sm:text-4xl">{m.value}</p>
              <p className="mt-2 text-sm leading-snug text-neutral-600">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
