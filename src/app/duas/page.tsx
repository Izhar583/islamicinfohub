import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, HandHeart } from "lucide-react";
import { DuasLibraryClient } from "@/components/DuasLibraryClient";

export const metadata: Metadata = {
  title: "Duas & Supplications — Authentic Quranic & Prophetic Duas",
  description:
    "Browse authentic daily Duas and Adhkar with Arabic text, transliteration, English and Urdu translations, Hadith references, and a digital Tasbih counter.",
};

export default function DuasPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#072418] text-white border-b border-[#1c563d]">
        <Image
          src="/images/tasbih-beads.jpg"
          alt="Wooden tasbih beads on emerald cloth"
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
              Duas & Supplications
            </span>
          </nav>

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/15 px-3.5 py-1 text-xs font-semibold text-[#e5c983]">
              <HandHeart className="h-3.5 w-3.5" />
              <span>Quranic & Prophetic Supplications</span>
            </span>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold">
              Duas & Adhkar{" "}
              <span className="font-arabic text-[#e5c983] font-normal ml-2">
                الأدعية والأذكار
              </span>
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#dce5df]">
              Authentic daily supplications from the Holy Quran and Sunnah
              with Arabic script, transliteration, English & Urdu translations,
              and an interactive Tasbih counter.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <DuasLibraryClient />
      </section>
    </div>
  );
}
