import Link from "next/link";

const industries = [
  { name: "Financial services", href: "/industries/financial-services" },
  { name: "Healthcare & life sciences", href: "/industries/healthcare-life-sciences" },
  { name: "Technology & media", href: "/industries/technology-media" },
  { name: "Public sector", href: "/industries/public-sector" },
  { name: "Retail & e-commerce", href: "/industries/retail-ecommerce" },
];

export function IndustriesPreview() {
  return (
    <section className="border-t border-neutral-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Industries</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Deep domain and regulatory understanding
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              Sector partners who have operated inside your constraints—capital, privacy, resilience, and
              public scrutiny—paired with engineers who ship.
            </p>
          </div>
          <Link
            href="/industries"
            className="shrink-0 text-sm font-semibold text-lp-navy hover:text-lp-accent"
          >
            All industries →
          </Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((ind) => (
            <Link
              key={ind.name}
              href={ind.href}
              className="group border border-neutral-200 bg-neutral-50 p-6 transition hover:border-lp-navy hover:bg-white"
            >
              <p className="font-display text-base font-semibold text-neutral-900 group-hover:text-lp-navy">
                {ind.name}
              </p>
              <p className="mt-2 text-xs text-neutral-500">Domain + regulatory depth</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
