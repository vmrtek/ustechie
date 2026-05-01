import Image from "next/image";
import Link from "next/link";
import { footerColumns, site } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-lp-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-16">
          <div className="max-w-sm shrink-0">
            <div className="inline-block rounded-xl bg-[#f2f1ed] p-2 shadow-inner ring-1 ring-white/10">
              <Image
                src="/website-images/ustechie-logo.png"
                alt={site.name}
                width={160}
                height={52}
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/75">{site.footerBlurb}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com"
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition hover:border-lp-accent hover:text-lp-accent"
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com"
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white transition hover:border-lp-accent hover:text-lp-accent"
                rel="noreferrer"
                target="_blank"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/55">{col.title}</p>
                <ul className="mt-4 space-y-2">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/90 transition hover:text-lp-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="text-right text-xs sm:text-sm">
            <span className="block sm:inline">{site.address}</span>
            <span className="mx-1 hidden sm:inline">·</span>
            <a
              href={`tel:+${site.phone.replace(/\D/g, "")}`}
              className="block text-white/90 hover:text-lp-accent sm:ml-0 sm:inline"
            >
              {site.phone}
            </a>
            <span className="mx-1 hidden sm:inline">·</span>
            <a href={`mailto:${site.email}`} className="block hover:text-lp-accent sm:inline">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
