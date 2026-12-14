"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Search,
  Sparkles,
} from "lucide-react";
import {
  ALL_SURAHS,
  POPULAR_SURAH_IDS,
  getSurahSlugById,
  type QuranSurahMeta,
} from "@/data/quran-surahs";
import { useLocalStorageState } from "@/lib/use-local-storage";

interface SavedProgress {
  surahId: number;
  surahName: string;
  verseKey?: string;
}

const EMPTY_BOOKMARKS: string[] = [];

export function SurahDirectoryClient() {
  const [query, setQuery] = useState("");
  const [revelationFilter, setRevelationFilter] = useState<
    "all" | "makkah" | "madinah"
  >("all");
  const [lastRead] = useLocalStorageState<SavedProgress | null>(
    "islaminfohub_last_read",
    null
  );
  const [bookmarks] = useLocalStorageState<string[]>(
    "islaminfohub_quran_bookmarks",
    EMPTY_BOOKMARKS
  );
  const bookmarkCount = bookmarks.length;

  const popularSurahs = useMemo(
    () =>
      POPULAR_SURAH_IDS.map((id) =>
        ALL_SURAHS.find((s) => s.id === id)
      ).filter(Boolean) as QuranSurahMeta[],
    []
  );

  const filteredSurahs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_SURAHS.filter((surah) => {
      if (
        revelationFilter !== "all" &&
        surah.revelation_place !== revelationFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        String(surah.id) === q ||
        surah.name_simple.toLowerCase().includes(q) ||
        surah.translated_name.toLowerCase().includes(q) ||
        surah.name_arabic.includes(q)
      );
    });
  }, [query, revelationFilter]);

  return (
    <div className="space-y-8">
      {/* Continue Reading + Popular Quick Chips */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 shadow-xs">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d7971]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Surah by name, number, or meaning (e.g. Yasin, 36, The Cow)..."
                aria-label="Search Surahs"
                className="w-full rounded-full border border-[#dfd7c2] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1a2b22] placeholder:text-[#7c857e] focus:border-[#0c3b28] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {(
                [
                  { id: "all", label: "All 114" },
                  { id: "makkah", label: "Makki" },
                  { id: "madinah", label: "Madani" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRevelationFilter(tab.id)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    revelationFilter === tab.id
                      ? "bg-[#0c3b28] text-[#e5c983]"
                      : "border border-[#dfd7c2] bg-[#f7f4ec] text-[#3a4a41] hover:border-[#0c3b28]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5c6b62]">
              <Sparkles className="h-3.5 w-3.5 text-[#b68c36]" />
              Popular Surahs:
            </span>
            {popularSurahs.map((s) => (
              <Link
                key={s.id}
                href={`/quran/${s.slug}`}
                className="rounded-full border border-[#dfd7c2] bg-[#f7f4ec] px-3 py-1 text-xs font-medium text-[#15281e] hover:border-[#0c3b28] hover:bg-[#0c3b28] hover:text-[#e5c983] transition-colors"
              >
                {s.id}. {s.name_simple}
              </Link>
            ))}
          </div>
        </div>

        {/* Continue Reading / Bookmarks Card */}
        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[#19533b] bg-[#0c3b28] p-5 text-white shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#e5c983]">
                <BookOpen className="h-3.5 w-3.5" />
                {lastRead ? "Continue Reading" : "Start Reading"}
              </span>
              <h2 className="mt-1 font-serif text-xl font-bold">
                {lastRead
                  ? `${lastRead.surahId}. Surah ${lastRead.surahName}`
                  : "1. Surah Al-Fatihah"}
              </h2>
              <p className="mt-0.5 text-xs text-[#d4e0d8]">
                {lastRead?.verseKey
                  ? `Last bookmarked/read at Ayah ${lastRead.verseKey}`
                  : "The Opener • 7 Verses • Page 1"}
              </p>
            </div>
            {bookmarkCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#16573c] px-2.5 py-1 text-[11px] font-semibold text-[#e5c983]">
                <Bookmark className="h-3 w-3" />
                {bookmarkCount}
              </span>
            )}
          </div>

          <div className="mt-4">
            <Link
              href={`/quran/${getSurahSlugById(lastRead?.surahId ?? 1)}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4ae5c] px-4 py-2 text-xs font-bold text-[#08291b] hover:bg-[#e5c983] transition-colors"
            >
              <span>{lastRead ? "Resume Surah" : "Read Surah Al-Fatihah"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs text-[#5c6b62]">
        <span>
          Showing <strong className="text-[#15281e]">{filteredSurahs.length}</strong>{" "}
          of 114 Surahs
        </span>
        <span>Click any Surah to read Verse-by-Verse or Mushaf view</span>
      </div>

      {/* 114 Surah Grid */}
      {filteredSurahs.length === 0 ? (
        <div className="rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-10 text-center">
          <p className="font-serif text-lg font-bold text-[#15281e]">
            No Surahs matched “{query}”
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setRevelationFilter("all");
            }}
            className="mt-3 rounded-full bg-[#0c3b28] px-4 py-2 text-xs font-semibold text-[#e5c983] cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSurahs.map((surah) => (
            <Link
              key={surah.id}
              href={`/quran/${surah.slug}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0c3b28] hover:shadow-md"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                {/* Rotated Islamic Number Diamond */}
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                  <span className="absolute inset-0 rotate-45 rounded-lg border border-[#d4ae5c] bg-[#e9f0e6] group-hover:bg-[#0c3b28] transition-colors" />
                  <span className="relative z-10 text-xs font-bold text-[#0c3b28] group-hover:text-[#e5c983] transition-colors">
                    {surah.id}
                  </span>
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-serif text-base font-bold text-[#15281e] group-hover:text-[#0c3b28]">
                    {surah.name_simple}
                  </h3>
                  <p className="truncate text-xs text-[#5c6b62]">
                    {surah.translated_name}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <div className="font-arabic text-xl leading-tight text-[#0c3b28]">
                  {surah.name_arabic}
                </div>
                <div className="mt-0.5 flex items-center justify-end gap-1.5 text-[11px] text-[#6d7971]">
                  <span>{surah.verses_count} Ayahs</span>
                  <span>•</span>
                  <span className="capitalize">
                    {surah.revelation_place === "makkah" ? "Makki" : "Madani"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
