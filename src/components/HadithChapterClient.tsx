"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Search,
} from "lucide-react";
import type { HadithBookMeta } from "@/data/hadith-books";
import type { HadithItem, HadithSectionPayload } from "@/lib/hadith-api";
import { useLocalStorageState } from "@/lib/use-local-storage";

const EMPTY_BOOKMARKS: string[] = [];

export function HadithBookSectionsClient({ book }: { book: HadithBookMeta }) {
  const [query, setQuery] = useState("");

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return book.sections;
    return book.sections.filter(
      (s) =>
        s.id.toLowerCase().includes(q) || s.title.toLowerCase().includes(q)
    );
  }, [book.sections, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d7971]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search chapters in ${book.name}...`}
            aria-label="Search chapters"
            className="w-full rounded-full border border-[#dfd7c2] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1a2b22] focus:border-[#0c3b28] focus:outline-none"
          />
        </div>
        <span className="text-xs font-medium text-[#5c6b62]">
          Showing {filteredSections.length} of {book.sections.length} chapters
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredSections.map((sec) => (
          <Link
            key={sec.id}
            href={`/hadith/${book.slug}/${sec.id}`}
            className="group flex items-center justify-between gap-3 rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0c3b28] hover:shadow-md"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e9f0e6] text-xs font-bold text-[#0c3b28] group-hover:bg-[#0c3b28] group-hover:text-[#e5c983] transition-colors">
                {sec.id}
              </span>
              <div className="min-w-0">
                <h3 className="truncate font-serif text-sm sm:text-base font-bold text-[#15281e] group-hover:text-[#0c3b28]">
                  {sec.title}
                </h3>
                {sec.first > 0 && sec.last > 0 && (
                  <p className="text-[11px] text-[#6d7971]">
                    Hadith {sec.first} – {sec.last}
                  </p>
                )}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#b68c36] group-hover:translate-x-0.5 transition-transform" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function HadithChapterClient({
  book,
  section,
}: {
  book: HadithBookMeta;
  section: HadithSectionPayload;
}) {
  const [search, setSearch] = useState("");
  const [showArabic, setShowArabic] = useState(true);
  const [showUrdu, setShowUrdu] = useState(book.hasUrdu);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [bookmarks, setBookmarks] = useLocalStorageState<string[]>(
    "islaminfohub_hadith_bookmarks",
    EMPTY_BOOKMARKS
  );

  const filteredHadiths = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return section.hadiths;
    return section.hadiths.filter(
      (h) =>
        String(h.hadithNumber) === q ||
        h.englishText.toLowerCase().includes(q) ||
        (h.urduText?.toLowerCase().includes(q) ?? false) ||
        (h.arabicText?.includes(q) ?? false)
    );
  }, [section.hadiths, search]);

  const currentSecIndex = book.sections.findIndex(
    (s) => s.id === section.sectionId
  );
  const prevSection =
    currentSecIndex > 0 ? book.sections[currentSecIndex - 1] : null;
  const nextSection =
    currentSecIndex >= 0 && currentSecIndex + 1 < book.sections.length
      ? book.sections[currentSecIndex + 1]
      : null;

  const copyHadith = async (item: HadithItem) => {
    const text = `${item.arabicText ? `${item.arabicText}\n\n` : ""}${
      item.englishText
    }\n— ${book.name}, Hadith ${item.hadithNumber}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(item.hadithNumber);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const toggleBookmark = (key: string) => {
    setBookmarks((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d7971]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter Hadiths in this chapter by keyword or number..."
            aria-label="Filter Hadiths"
            className="w-full rounded-full border border-[#dfd7c2] bg-white py-2 pl-10 pr-4 text-xs sm:text-sm text-[#1a2b22] focus:border-[#0c3b28] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {book.hasArabic && (
            <button
              type="button"
              onClick={() => setShowArabic((v) => !v)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                showArabic
                  ? "bg-[#0c3b28] text-[#e5c983]"
                  : "border border-[#dfd7c2] bg-white text-[#4f5e55]"
              }`}
            >
              Arabic {showArabic ? "On" : "Off"}
            </button>
          )}
          {book.hasUrdu && (
            <button
              type="button"
              onClick={() => setShowUrdu((v) => !v)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                showUrdu
                  ? "bg-[#0c3b28] text-[#e5c983]"
                  : "border border-[#dfd7c2] bg-white text-[#4f5e55]"
              }`}
            >
              Urdu {showUrdu ? "On" : "Off"}
            </button>
          )}
          <span className="text-xs text-[#5c6b62] ml-1">
            {filteredHadiths.length} Hadith
            {filteredHadiths.length === 1 ? "" : "s"}
          </span>
        </div>
      </div>

      {/* Hadiths List */}
      <div className="space-y-4">
        {filteredHadiths.map((item) => {
          const bookmarkKey = `${book.slug}:${item.hadithNumber}`;
          const saved = bookmarks.includes(bookmarkKey);

          return (
            <article
              key={`${item.hadithNumber}-${item.reference.hadith}`}
              className="rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 sm:p-6 shadow-xs"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#ece5d5] pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#0c3b28] px-2.5 py-1 text-xs font-bold text-[#e5c983]">
                    {book.name} #{item.hadithNumber}
                  </span>
                  <span className="text-xs text-[#6d7971]">
                    Book {item.reference.book}, Hadith {item.reference.hadith}
                  </span>
                  {item.grades?.[0] && (
                    <span className="rounded-full bg-[#e9f0e6] px-2.5 py-0.5 text-[11px] font-semibold text-[#0c3b28]">
                      {item.grades[0].grade}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(bookmarkKey)}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      saved
                        ? "text-[#b68c36] font-semibold"
                        : "text-[#5c6b62] hover:text-[#0c3b28]"
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`}
                    />
                    <span>{saved ? "Saved" : "Save"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => copyHadith(item)}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-[#5c6b62] hover:bg-[#f2ede0] cursor-pointer"
                  >
                    {copiedId === item.hadithNumber ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {showArabic && item.arabicText && (
                <p
                  dir="rtl"
                  className="mb-4 font-arabic text-2xl sm:text-[1.7rem] leading-[2.2] text-[#15281e]"
                >
                  {item.arabicText}
                </p>
              )}

              <p className="text-[15px] leading-relaxed text-[#24382d]">
                {item.englishText}
              </p>

              {showUrdu && item.urduText && (
                <div className="mt-4 border-t border-[#efe9da] pt-3 text-right">
                  <p
                    dir="rtl"
                    className="font-arabic text-xl sm:text-2xl leading-loose text-[#2c3e35]"
                  >
                    {item.urduText}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Chapter Prev / Next Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dfd7c2] pt-5">
        {prevSection ? (
          <Link
            href={`/hadith/${book.slug}/${prevSection.id}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#dfd7c2] bg-[#fdfbf7] px-4 py-2 text-xs font-semibold text-[#15281e] hover:border-[#0c3b28]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              {prevSection.id}. {prevSection.title}
            </span>
          </Link>
        ) : (
          <Link
            href={`/hadith/${book.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#dfd7c2] bg-[#fdfbf7] px-4 py-2 text-xs font-semibold text-[#15281e]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Chapters</span>
          </Link>
        )}

        {nextSection && (
          <Link
            href={`/hadith/${book.slug}/${nextSection.id}`}
            className="inline-flex items-center gap-2 rounded-full bg-[#0c3b28] px-4 py-2 text-xs font-semibold text-[#e5c983] hover:bg-[#134d35]"
          >
            <span>
              Next: {nextSection.id}. {nextSection.title}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
