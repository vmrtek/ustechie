import Link from "next/link";

export function GlobalDeliveryBand() {
  return (
    <section id="global-delivery" className="scroll-mt-28 border-t border-neutral-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Global delivery</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Follow-the-sun execution with onshore accountability
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-neutral-600">
            <p>
              USTechie operates distributed delivery centers across North America and Europe with integrated
              pods—so critical work is never opaque and governance stays close to your stakeholders.
            </p>
            <p>
              We combine onshore leadership for architecture, security, and executive alignment with
              offshore scale where it improves velocity and economics—without compromising control or audit
              traceability.
            </p>
            <p className="font-medium text-neutral-800">
              Follow-the-sun coverage for run-state operations, major releases, and incident response.
            </p>
            <p>
              <Link href="/global-delivery" className="text-sm font-semibold text-lp-navy hover:text-lp-accent">
                Full global delivery brief →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
