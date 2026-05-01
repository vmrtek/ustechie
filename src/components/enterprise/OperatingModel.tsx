const steps = [
  { n: "01", title: "Discover", desc: "Business and technology alignment with explicit success measures and risk registers." },
  { n: "02", title: "Architect", desc: "Future-state design: platforms, controls, economics, and sequencing CIOs can approve." },
  { n: "03", title: "Build", desc: "Engineering execution with integrated security, FinOps, and change leadership." },
  { n: "04", title: "Operate", desc: "SRE, monitoring, and continuous optimization—runbooks your teams inherit." },
];

export function OperatingModel() {
  return (
    <section className="border-t border-neutral-200 bg-lp-navy py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">How we work</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            From strategy to execution — without handoffs
          </h2>
          <p className="mt-4 text-lg text-white/75">
            One accountable thread from first workshop to production metrics. Integrated delivery pods across
            US and European time zones.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
              <p className="font-display text-sm font-semibold text-lp-accent">{s.n}</p>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
