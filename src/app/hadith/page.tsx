import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookMarked, BookOpen, ChevronRight } from "lucide-react";
import { HADITH_BOOKS } from "@/data/hadith-books";

export const metadata: Metadata = {
  title: "Authentic Hadith Collections — All Books",
  description:
    "Browse and read authentic Hadith collections including Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawood, Jami at-Tirmidhi, Sunan an-Nasa'i, Sunan Ibn Majah, Muwatta Malik, and 40 Hadith Nawawi.",
};

export default function HadithCollectionsPage() {
  const kutubSittah = HADITH_BOOKS.filter(
    (b) => b.categoryGroup === "Kutub al-Sittah"
  );
  const classical = HADITH_BOOKS.filter(
    (b) => b.categoryGroup !== "Kutub al-Sittah"
  );

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#072418] text-white border-b border-[#1c563d]">
        <Image
          src="/images/hadith-books.jpg"
          alt="Classical leather-bound Hadith collections"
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
            <Link href="/" className="hover:text-[#e5c983] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <span className="font-semibold text-[#e5c983]">Hadith Books</span>
          </nav>

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/15 px-3.5 py-1 text-xs font-semibold text-[#e5c983]">
              <BookMarked className="h-3.5 w-3.5" />
              <span>10 Authentic Hadith Collections</span>
            </span>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold">
              Authentic Hadith Books{" "}
              <span className="font-arabic text-[#e5c983] font-normal ml-2">
                كتب الحديث
              </span>
            </h1>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#dce5df]">
              Explore the complete classical collections of Prophetic narrations
              chapter by chapter in Arabic, English, and Urdu.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        {/* Kutub al-Sittah */}
        <section>
          <div className="mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#15281e]">
              The Six Canonical Books (Kutub al-Sittah)
            </h2>
            <p className="mt-1 text-sm text-[#5c6b62]">
              The six primary authentic Hadith compilations in Sunni scholarship.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {kutubSittah.map((book) => (
              <Link
                key={book.slug}
                href={`/hadith/${book.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0c3b28] hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded bg-[#0c3b28] px-2.5 py-0.5 text-[11px] font-semibold text-[#e5c983]">
                        {book.sections.length} Books / Chapters
                      </span>
                      <h3 className="mt-2.5 font-serif text-xl font-bold text-[#15281e] group-hover:text-[#0c3b28]">
                        {book.name}
                      </h3>
                      <p className="text-xs font-medium text-[#7b6734]">
                        {book.compiler} ({book.era})
                      </p>
                    </div>
                    <div className="font-arabic text-2xl text-[#0c3b28] shrink-0">
                      {book.arabicTitle}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#4f5e55]">
                    {book.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#ece5d5] pt-3 text-xs">
                  <div className="flex items-center gap-1.5 text-[#5c6b62]">
                    <BookOpen className="h-3.5 w-3.5 text-[#b68c36]" />
                    <span>{book.lastHadithNumber.toLocaleString()} Hadiths</span>
                    <span>•</span>
                    <span>
                      {[
                        book.hasArabic && "AR",
                        book.hasEnglish && "EN",
                        book.hasUrdu && "UR",
                      ]
                        .filter(Boolean)
                        .join(" / ")}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-bold text-[#0c3b28] group-hover:text-[#b68c36]">
                    Open Book
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Classical & Forty Hadith Collections */}
        <section>
          <div className="mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#15281e]">
              Muwatta & Forty Hadith Collections
            </h2>
            <p className="mt-1 text-sm text-[#5c6b62]">
              Foundational classical compendiums and essential 40-Hadith selections.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {classical.map((book) => (
              <Link
                key={book.slug}
                href={`/hadith/${book.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0c3b28] hover:shadow-md"
              >
                <div>
                  <div className="font-arabic text-xl text-[#0c3b28]">
                    {book.arabicTitle}
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-bold text-[#15281e] group-hover:text-[#0c3b28]">
                    {book.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-[#7b6734]">
                    {book.compiler}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4f5e55]">
                    {book.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#ece5d5] pt-3 text-xs font-semibold text-[#0c3b28]">
                  <span>{book.lastHadithNumber} Hadiths</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-[#b68c36]">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
