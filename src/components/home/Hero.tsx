"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { heroShowcase } from "@/lib/media";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lp-navy">Global technology consulting</p>
          <motion.h1
            className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl lg:text-[2.75rem] xl:text-5xl"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            Engineering systems that scale.
            <span className="mt-1 block text-lp-navy">Operating with certainty.</span>
          </motion.h1>
          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            We partner with global enterprises to design, build, and run cloud, data, AI, and security systems
            that perform under pressure, pass audits, and scale without compromise.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] min-w-[180px] items-center justify-center bg-lp-navy px-8 text-sm font-semibold text-white transition hover:bg-lp-sky"
            >
              Engage with us
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[48px] min-w-[180px] items-center justify-center border border-neutral-300 bg-white px-8 text-sm font-semibold text-neutral-900 transition hover:border-lp-navy hover:text-lp-navy"
            >
              Explore capabilities
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="relative mt-12 lg:col-span-6 lg:mt-0"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative overflow-hidden border border-neutral-200 bg-neutral-100">
            <div className="relative aspect-[5/4] sm:aspect-[16/10]">
              <Image
                src={heroShowcase.src}
                alt={heroShowcase.alt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-lp-navy/25 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
