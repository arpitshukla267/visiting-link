"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TeamSection } from "@/components/about/TeamsSection";

export default function TeamClient() {
  return (
    <main className="min-h-screen bg-white pt-24 text-[#111111]">
      <div className="mx-auto w-full max-w-[92vw] md:max-w-[90vw] px-0 md:px-6 pt-6">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#666666]">
          Our Team
        </p>
        <h1 className="sr-only">
          Our Team — Meet the Creators, Developers & Designers at VisitingLink
        </h1>
      </div>

      <TeamSection />

      <section className="border-t border-[#E8E8E8] bg-[#FAFAFA] py-16">
        <div className="mx-auto flex w-full max-w-[92vw] flex-col items-start justify-between gap-6 md:max-w-[90vw] md:flex-row md:items-center md:px-6">
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-[#14171F] md:text-3xl">
              Want to build something with our team?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#555555]">
              Explore our recent client work or reach out directly to discuss your website, custom software, or design project.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[#14171F]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#14171F] transition-colors hover:border-[#14171F]"
            >
              Our Work
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#14171F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-black"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
