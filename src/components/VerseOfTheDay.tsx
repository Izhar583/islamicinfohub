"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BookOpen, Pause, Play, RefreshCw } from "lucide-react";
import dailyVersesJson from "@/data/daily-verses.json";
import { getSurahSlugById } from "@/data/quran-surahs";
import { useQuranAudio } from "@/components/QuranAudioProvider";

export interface DailyVerseItem {
  verseKey: string;
  surahId: number;
  surahName: string;
  surahArabic: string;
  numberInSurah: number;
  globalNumber: number;
  arabic: string;
  english: string;
  urdu: string;
  audioUrl: string;
}

const DAILY_VERSES = dailyVersesJson as DailyVerseItem[];

const emptySubscribe = () => () => {};

function toArabicIndicNumber(num: number): string {
  const digits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num)
    .split("")
    .map((d) => digits[Number(d)] ?? d)
    .join("");
}

export function VerseOfTheDay({
  themeVariant = "emerald",
}: {
  themeVariant?: "emerald" | "royal";
}) {
  const quranAudio = useQuranAudio();
  const isRoyal = themeVariant === "royal";

  // Client-computed UTC day index (0 during static prerender for Next.js Cache Components)
  const initialIndex = useSyncExternalStore(
    emptySubscribe,
    () =>
      Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % DAILY_VERSES.length,
    () => 0
  );

  const [offset, setOffset] = useState(0);
  const [lang, setLang] = useState<"both" | "urdu" | "english">("both");

  const verse =
    DAILY_VERSES[(initialIndex + offset) % DAILY_VERSES.length] ??
    DAILY_VERSES[0];

  const isThisVersePlaying =
    quranAudio.surah?.id === verse.surahId &&
    quranAudio.currentVerse?.verseKey === verse.verseKey &&
    quranAudio.isPlaying;

  const handleListen = () => {
    quranAudio.playVerse(
      {
        id: verse.surahId,
        nameSimple: verse.surahName,
        translatedName: "",
        nameArabic: verse.surahArabic,
      },
      [
        {
          numberInSurah: verse.numberInSurah,
          verseKey: verse.verseKey,
          audioUrl: verse.audioUrl,
          arabic: verse.arabic,
        },
      ],
      0,
      "ar.alafasy"
    );
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
      {/* Centered Section Header matching screenshot */}
      <div className="mb-4 text-center">
        <span
          className={`text-xs font-bold uppercase tracking-[0.22em] ${
            isRoyal ? "text-[#0B3048]" : "text-[#0c3b28]"
          }`}
        >
          Verse of the Day
        </span>
      </div>

      {/* Verse Card */}
      <div
        className={`overflow-hidden rounded-2xl border text-white shadow-lg ${
          isRoyal
            ? "border-[#154563] bg-gradient-to-br from-[#072133] via-[#0B3048] to-[#124464]"
            : "border-[#1a563d] bg-[#0c3b28]"
        }`}
      >
        {/* Top Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3 text-xs">
          <div className="inline-flex rounded-full bg-black/25 p-0.5">
            {(
              [
                { id: "both", label: "EN + UR" },
                { id: "urdu", label: "Urdu" },
                { id: "english", label: "English" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  lang === opt.id
                    ? isRoyal
                      ? "bg-[#B9F12F] text-[#0B3048]"
                      : "bg-[#d4ae5c] text-[#08291b]"
                    : "text-[#F2F0E9]/85 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleListen}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                isRoyal
                  ? "bg-[#B9F12F] text-[#0B3048] hover:bg-[#caf855]"
                  : "bg-[#d4ae5c] text-[#08291b] hover:bg-[#e5c983]"
              }`}
            >
              {isThisVersePlaying ? (
                <>
                  <Pause className="h-3 w-3 fill-current" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" />
                  <span>Listen</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setOffset((o) => o + 1)}
              aria-label="Show another verse"
              className={`inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-semibold hover:bg-white/15 transition-colors cursor-pointer ${
                isRoyal ? "text-[#B9F12F]" : "text-[#e5c983]"
              }`}
            >
              <RefreshCw className="h-3 w-3" />
              <span>Another Verse</span>
            </button>
          </div>
        </div>

        {/* Main Centered Verse Body */}
        <div className="px-5 py-8 sm:px-10 sm:py-10 text-center">
          <p
            dir="rtl"
            className="mx-auto max-w-4xl font-arabic text-2xl sm:text-4xl leading-[2.3] text-[#F2F0E9]"
          >
            {verse.arabic}{" "}
            <span
              className={`mx-1 inline-block text-xl sm:text-2xl ${
                isRoyal ? "text-[#B9F12F]" : "text-[#e5c983]"
              }`}
            >
              ﴿{toArabicIndicNumber(verse.numberInSurah)}﴾
            </span>
          </p>

          {(lang === "both" || lang === "urdu") && (
            <p
              dir="rtl"
              className={`mx-auto mt-4 max-w-3xl font-arabic text-xl sm:text-2xl leading-loose ${
                isRoyal ? "text-[#B9F12F]" : "text-[#e5c983]"
              }`}
            >
              “{verse.urdu}”
            </p>
          )}

          {(lang === "both" || lang === "english") && (
            <p className="mx-auto mt-3 max-w-3xl text-sm sm:text-base italic leading-relaxed text-[#F2F0E9]/90">
              “{verse.english}”
            </p>
          )}

          <div className="mt-5">
            <Link
              href={`/quran/${getSurahSlugById(verse.surahId)}#ayah-${verse.numberInSurah}`}
              className={`inline-block text-xs font-bold uppercase tracking-[0.18em] hover:underline ${
                isRoyal ? "text-[#B9F12F]" : "text-[#e5c983]"
              }`}
            >
              {verse.surahName} {verse.verseKey}
            </Link>
          </div>
        </div>

        {/* Bottom Action Bar matching screenshot */}
        <div
          className={`flex flex-wrap items-center justify-center gap-4 border-t border-white/10 px-5 py-3 text-xs font-semibold ${
            isRoyal
              ? "bg-[#072133]/85 text-[#B9F12F]"
              : "bg-[#08291b]/75 text-[#e5c983]"
          }`}
        >
          <Link
            href={`/quran/${getSurahSlugById(verse.surahId)}`}
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <span>This Week’s Reading — Surah {verse.surahName}</span>
            <BookOpen className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
