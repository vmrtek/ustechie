import Link from "next/link";

export function ExecutiveFinalCta() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-900 py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Let&apos;s build systems that don&apos;t fail.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
          Engage directly with a partner who owns architecture, delivery, and run-state outcomes—not a
          sales-led handoff chain.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex min-w-[200px] items-center justify-center bg-lp-accent px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-lp-accent-strong"
          >
            Talk to an expert
          </Link>
          <Link
            href="/services"
            className="inline-flex min-w-[200px] items-center justify-center border border-white/40 px-8 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            Explore capabilities
          </Link>
        </div>
      </div>
    </section>
  );
}
