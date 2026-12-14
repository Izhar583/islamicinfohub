import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ScrollText } from "lucide-react";
import { HISTORY_SECTIONS } from "@/data/primary-modules";

export const metadata: Metadata = {
  title: "Islamic History — Sanctuaries, Caliphs & Civilization",
  description:
    "Explore Islamic history from the sacred sanctuaries in Makkah, Madinah, and Al-Quds to the Rightly Guided Caliphs and classical scholarship.",
};

export default function IslamicHistoryPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#072418] text-white border-b border-[#1c563d]">
        <Image
          src="/images/islamic-history.jpg"
          alt="Historic Islamic courtyard arches"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#072418] via-[#0a3121]/88 to-[#072418]/45" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-[#d4e0d8]"
          >
            <Link href="/" className="hover:text-[#e5c983]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <span className="font-semibold text-[#e5c983]">
              Islamic History
            </span>
          </nav>

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/15 px-3.5 py-1 text-xs font-semibold text-[#e5c983]">
              <ScrollText className="h-3.5 w-3.5" />
              <span>Heritage & Civilisation</span>
            </span>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold">
              Islamic History{" "}
              <span className="font-arabic text-[#e5c983] font-normal ml-2">
                التاريخ الإسلامي
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#dce5df]">
              Discover the sacred sanctuaries of Islam, the era of the Rightly
              Guided Caliphs, and the great centers of Islamic learning.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        {HISTORY_SECTIONS.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="scroll-mt-28 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 sm:p-8 shadow-xs space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ece5d5] pb-4">
              <div>
                <span className="inline-block rounded bg-[#0c3b28] px-3 py-1 text-xs font-semibold text-[#e5c983]">
                  {sec.era}
                </span>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#15281e]">
                  {sec.title}
                </h2>
              </div>
              <div className="font-arabic text-2xl sm:text-3xl text-[#0c3b28]">
                {sec.arabicTitle}
              </div>
            </div>

            <p className="text-[15.5px] leading-relaxed text-[#2c3e35]">
              {sec.summary}
            </p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {sec.highlights.map((hl) => (
                <div
                  key={hl.heading}
                  className="rounded-xl border border-[#ebe4d3] bg-[#f7f4ec] p-4"
                >
                  <h3 className="font-serif text-lg font-bold text-[#0c3b28]">
                    {hl.heading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3a4a41]">
                    {hl.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
