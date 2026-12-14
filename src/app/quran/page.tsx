import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChevronRight, Headphones, Sparkles } from "lucide-react";
import { SurahDirectoryClient } from "@/components/SurahDirectoryClient";

export const metadata: Metadata = {
  title: "Quran Al-Majeed — Read All 114 Surahs",
  description:
    "Read and listen to the Holy Quran Surah by Surah with Uthmani Arabic script, English and Urdu translations, Tafsir Ibn Kathir, and verse-by-verse audio recitation.",
};

export default function QuranDirectoryPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#072418] text-white border-b border-[#1c563d]">
        <Image
          src="/images/quran-rehal.jpg"
          alt="Holy Quran on a wooden rehal"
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
            <Link
              href="/category/quran"
              className="hover:text-[#e5c983] transition-colors"
            >
              Quran
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <span className="font-semibold text-[#e5c983]">
              Quran Al-Majeed
            </span>
          </nav>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/15 px-3.5 py-1 text-xs font-semibold text-[#e5c983]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>All 114 Surahs • Surah by Surah</span>
              </div>

              <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight">
                Quran Al-Majeed{" "}
                <span className="font-arabic text-[#e5c983] font-normal ml-2">
                  القرآن المجيد
                </span>
              </h1>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#dce5df]">
                Read, listen, and reflect upon the Holy Quran Surah by Surah
                with authentic Uthmani script, English and Urdu translations,
                Ibn Kathir Tafsir, and Mushaf reading mode.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-medium text-[#e5c983]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  114 Surahs • 30 Juz
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Headphones className="h-4 w-4" />
                  Verse-by-Verse Audio
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" />
                  English & Urdu Translations
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                href="/quran/al-fatihah"
                className="inline-flex items-center gap-2 rounded-full bg-[#d4ae5c] px-6 py-3 text-sm font-bold text-[#08291b] shadow-lg hover:bg-[#e5c983] transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                <span>Start at Surah Al-Fatihah</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 114 Surah Directory */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SurahDirectoryClient />
      </section>
    </div>
  );
}
