"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Info,
  Moon,
  Pause,
  Play,
  Settings,
  Sparkles,
  Sun,
  Target,
  X,
} from "lucide-react";
import {
  ALL_SURAHS,
  ENGLISH_TRANSLATIONS,
  RECITERS,
  URDU_TRANSLATIONS,
  type QuranSurahMeta,
} from "@/data/quran-surahs";
import type {
  AyahTafsirPayload,
  SurahDataPayload,
  SurahInfoPayload,
  SurahVerse,
} from "@/lib/quran-api";
import { useLocalStorageState } from "@/lib/use-local-storage";
import { useQuranAudio } from "@/components/QuranAudioProvider";

const EMPTY_BOOKMARKS: string[] = [];
const INITIAL_TODAY_PROGRESS = { date: "", count: 0 };

type ViewMode = "verse" | "reading";
type ReadingSubMode = "arabic" | "translation";
type ReaderTheme = "parchment" | "dark";
type FontSize = "sm" | "md" | "lg" | "xl";

const ARABIC_SIZE_CLASS: Record<FontSize, string> = {
  sm: "text-2xl sm:text-[1.7rem] leading-[2.3]",
  md: "text-3xl sm:text-[2.1rem] leading-[2.45]",
  lg: "text-3xl sm:text-[2.5rem] leading-[2.6]",
  xl: "text-4xl sm:text-[2.95rem] leading-[2.7]",
};

function toArabicIndicNumber(num: number): string {
  const digits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(num)
    .split("")
    .map((d) => digits[Number(d)] ?? d)
    .join("");
}

export function SurahReaderClient({
  surahMeta,
  initialData,
}: {
  surahMeta: QuranSurahMeta;
  initialData: SurahDataPayload;
}) {
  const router = useRouter();
  const [data, setData] = useState<SurahDataPayload>(initialData);
  const [viewMode, setViewMode] = useState<ViewMode>("verse");
  const [readingSubMode, setReadingSubMode] =
    useState<ReadingSubMode>("arabic");
  const [theme, setTheme] = useState<ReaderTheme>("parchment");
  const [fontSize, setFontSize] = useState<FontSize>("md");
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [englishEdition, setEnglishEdition] = useState<string>("en.sahih");
  const [urduEdition, setUrduEdition] = useState<string>("ur.maududi");
  const [reciterEdition, setReciterEdition] = useState<string>("ar.alafasy");
  const [loadingEdition, setLoadingEdition] = useState(false);

  // Global persistent audio state
  const quranAudio = useQuranAudio();
  const isThisSurahActive = quranAudio.surah?.id === surahMeta.id;
  const playingIndex = isThisSurahActive ? quranAudio.currentIndex : null;
  const isPlaying = isThisSurahActive && quranAudio.isPlaying;

  // Bookmarks, copy, goals
  const [bookmarks, setBookmarks] = useLocalStorageState<string[]>(
    "islaminfohub_quran_bookmarks",
    EMPTY_BOOKMARKS
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [dailyGoal, setDailyGoal] = useLocalStorageState<number>(
    "islaminfohub_quran_goal",
    10
  );
  const [todayProgress, setTodayProgress] = useLocalStorageState<{
    date: string;
    count: number;
  }>("islaminfohub_quran_today_count", INITIAL_TODAY_PROGRESS);
  const todayStr = new Date().toISOString().slice(0, 10);
  const versesReadToday =
    todayProgress.date === todayStr ? todayProgress.count : 0;

  // Modals: Info & Tafsir
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [surahInfo, setSurahInfo] = useState<SurahInfoPayload | null>(null);
  const [infoLoading, setInfoLoading] = useState(false);

  const [tafsirModalVerse, setTafsirModalVerse] = useState<string | null>(null);
  const [tafsirData, setTafsirData] = useState<AyahTafsirPayload | null>(null);
  const [tafsirLoading, setTafsirLoading] = useState(false);

  // Record last visited Surah cleanly in external storage
  useEffect(() => {
    try {
      localStorage.setItem(
        "islaminfohub_last_read",
        JSON.stringify({
          surahId: surahMeta.id,
          surahName: surahMeta.name_simple,
        })
      );
    } catch {
      // Ignore storage failures
    }
  }, [surahMeta.id, surahMeta.name_simple]);

  // Refetch translations/reciter when user updates settings
  const reloadSurahEditions = async (
    nextEn: string,
    nextUr: string,
    nextReciter: string
  ) => {
    setLoadingEdition(true);
    try {
      const params = new URLSearchParams({
        en: nextEn,
        ur: nextUr,
        reciter: nextReciter,
      });
      const res = await fetch(`/api/quran/surah/${surahMeta.id}?${params}`);
      if (res.ok) {
        const updated = (await res.json()) as SurahDataPayload;
        setData(updated);
        quranAudio.syncQueueForSurah(surahMeta.id, updated.verses, nextReciter);
      }
    } finally {
      setLoadingEdition(false);
    }
  };

  // Scroll playing verse gently into view when viewing the active Surah
  useEffect(() => {
    if (playingIndex === null) return;
    const verse = data.verses[playingIndex];
    if (!verse) return;
    const el = document.getElementById(`ayah-${verse.numberInSurah}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [playingIndex, data.verses]);

  const togglePlayVerse = (idx: number) => {
    quranAudio.playVerse(
      {
        id: surahMeta.id,
        nameSimple: surahMeta.name_simple,
        translatedName: surahMeta.translated_name,
        nameArabic: surahMeta.name_arabic,
      },
      data.verses,
      idx,
      reciterEdition
    );
  };

  const togglePlaySurah = () => {
    if (playingIndex === null) {
      togglePlayVerse(0);
    } else {
      togglePlayVerse(playingIndex);
    }
  };

  const toggleBookmark = (verseKey: string) => {
    setBookmarks((prev) =>
      prev.includes(verseKey)
        ? prev.filter((k) => k !== verseKey)
        : [...prev, verseKey]
    );
    try {
      localStorage.setItem(
        "islaminfohub_last_read",
        JSON.stringify({
          surahId: surahMeta.id,
          surahName: surahMeta.name_simple,
          verseKey,
        })
      );
    } catch {
      // ignore
    }
  };

  const copyVerse = async (verse: SurahVerse) => {
    const text = `${verse.arabic}\n\n"${verse.english}"\n— Quran ${verse.verseKey} (${verse.englishSource})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(verse.verseKey);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore
    }
  };

  const openSurahInfo = async () => {
    setInfoModalOpen(true);
    if (surahInfo) return;
    setInfoLoading(true);
    try {
      const res = await fetch(`/api/quran/info/${surahMeta.id}`);
      if (res.ok) {
        setSurahInfo((await res.json()) as SurahInfoPayload);
      }
    } finally {
      setInfoLoading(false);
    }
  };

  const openTafsir = async (verseKey: string) => {
    setTafsirModalVerse(verseKey);
    setTafsirData(null);
    setTafsirLoading(true);
    try {
      const res = await fetch(
        `/api/quran/tafsir?verse=${encodeURIComponent(verseKey)}`
      );
      if (res.ok) {
        setTafsirData((await res.json()) as AyahTafsirPayload);
      }
    } finally {
      setTafsirLoading(false);
    }
  };

  const recordGoalProgress = (increment: number) => {
    const today = new Date().toISOString().slice(0, 10);
    const current = todayProgress.date === today ? todayProgress.count : 0;
    const next = Math.max(0, current + increment);
    setTodayProgress({ date: today, count: next });
  };

  const prevSurah = surahMeta.id > 1 ? ALL_SURAHS[surahMeta.id - 2] : null;
  const nextSurah = surahMeta.id < 114 ? ALL_SURAHS[surahMeta.id] : null;
  const activeVerse =
    playingIndex !== null ? data.verses[playingIndex] : data.verses[0];
  const isDark = theme === "dark";

  const goalPct = Math.min(
    100,
    Math.round((versesReadToday / Math.max(1, dailyGoal)) * 100)
  );

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? "bg-[#1b1d1f] text-[#eceae4]"
          : "bg-[#f7f4ec] text-[#1a2b22]"
      }`}
    >
      {/* Reader Control Bar */}
      <div
        className={`sticky top-[92px] sm:top-[96px] z-30 border-b backdrop-blur-md transition-colors ${
          isDark
            ? "border-[#2f3337] bg-[#1f2225]/95 text-[#eceae4]"
            : "border-[#dfd7c2] bg-[#fdfbf7]/95 text-[#15281e]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Left: Surah Selector Dropdown & Location */}
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/quran"
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                isDark
                  ? "bg-[#2a2e33] text-[#e5c983] hover:bg-[#34393f]"
                  : "bg-[#e9f0e6] text-[#0c3b28] hover:bg-[#dce8d8]"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">All Surahs</span>
            </Link>

            <div className="relative">
              <select
                aria-label="Select Surah"
                value={surahMeta.slug}
                onChange={(e) => router.push(`/quran/${e.target.value}`)}
                className={`appearance-none rounded-lg border py-1.5 pl-3 pr-8 text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer ${
                  isDark
                    ? "border-[#383d42] bg-[#26292d] text-white"
                    : "border-[#dfd7c2] bg-white text-[#15281e]"
                }`}
              >
                {ALL_SURAHS.map((s) => (
                  <option key={s.id} value={s.slug}>
                    {s.id}. {s.name_simple} ({s.translated_name})
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 opacity-70" />
            </div>

            {activeVerse && (
              <span
                className={`hidden md:inline-flex items-center gap-1.5 text-xs ${
                  isDark ? "text-[#a9b0b6]" : "text-[#5c6b62]"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-[#d4ae5c]" />
                <span>
                  Page {activeVerse.page} • Juz {activeVerse.juz} / Hizb{" "}
                  {Math.ceil(activeVerse.hizbQuarter / 4)}
                </span>
              </span>
            )}
          </div>

          {/* Right: View Mode Switcher, Theme & Settings */}
          <div className="flex items-center gap-2">
            {/* Verse by Verse / Reading Switch */}
            <div
              className={`inline-flex rounded-full border p-0.5 text-xs font-semibold ${
                isDark
                  ? "border-[#383d42] bg-[#26292d]"
                  : "border-[#dfd7c2] bg-[#f2ede0]"
              }`}
            >
              <button
                type="button"
                onClick={() => setViewMode("verse")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === "verse"
                    ? isDark
                      ? "bg-[#e5c983] text-[#15281e]"
                      : "bg-[#0c3b28] text-[#e5c983]"
                    : isDark
                    ? "text-[#c5cbd1] hover:text-white"
                    : "text-[#4f5e55] hover:text-[#0c3b28]"
                }`}
              >
                Verse by Verse
              </button>
              <button
                type="button"
                onClick={() => setViewMode("reading")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === "reading"
                    ? isDark
                      ? "bg-[#e5c983] text-[#15281e]"
                      : "bg-[#0c3b28] text-[#e5c983]"
                    : isDark
                    ? "text-[#c5cbd1] hover:text-white"
                    : "text-[#4f5e55] hover:text-[#0c3b28]"
                }`}
              >
                Reading
              </button>
            </div>

            {/* Dark / Light Mushaf Theme */}
            <button
              type="button"
              onClick={() =>
                setTheme((t) => (t === "parchment" ? "dark" : "parchment"))
              }
              title={
                isDark ? "Switch to Parchment Theme" : "Switch to Dark Mushaf"
              }
              aria-label="Toggle reading theme"
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isDark
                  ? "border-[#383d42] bg-[#26292d] text-[#e5c983] hover:bg-[#32363b]"
                  : "border-[#dfd7c2] bg-white text-[#0c3b28] hover:bg-[#f2ede0]"
              }`}
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* Settings Gear */}
            <button
              type="button"
              onClick={() => setSettingsOpen((o) => !o)}
              aria-label="Quran reader settings"
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                settingsOpen
                  ? "border-[#d4ae5c] bg-[#d4ae5c] text-[#08291b]"
                  : isDark
                  ? "border-[#383d42] bg-[#26292d] text-[#eceae4] hover:border-[#d4ae5c]"
                  : "border-[#dfd7c2] bg-white text-[#15281e] hover:border-[#0c3b28]"
              }`}
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Collapsible Settings Bar */}
        {settingsOpen && (
          <div
            className={`border-t px-4 py-4 sm:px-6 lg:px-8 ${
              isDark
                ? "border-[#2f3337] bg-[#23262a]"
                : "border-[#dfd7c2] bg-[#f3efe3]"
            }`}
          >
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-semibold opacity-80">
                  English Translation
                </label>
                <select
                  value={englishEdition}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEnglishEdition(val);
                    reloadSurahEditions(val, urduEdition, reciterEdition);
                  }}
                  className={`w-full rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    isDark
                      ? "border-[#383d42] bg-[#1b1d1f] text-white"
                      : "border-[#dfd7c2] bg-white text-[#15281e]"
                  }`}
                >
                  {ENGLISH_TRANSLATIONS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold opacity-80">
                  Urdu Translation
                </label>
                <select
                  value={urduEdition}
                  onChange={(e) => {
                    const val = e.target.value;
                    setUrduEdition(val);
                    reloadSurahEditions(englishEdition, val, reciterEdition);
                  }}
                  className={`w-full rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    isDark
                      ? "border-[#383d42] bg-[#1b1d1f] text-white"
                      : "border-[#dfd7c2] bg-white text-[#15281e]"
                  }`}
                >
                  {URDU_TRANSLATIONS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold opacity-80">
                  Audio Reciter
                </label>
                <select
                  value={reciterEdition}
                  onChange={(e) => {
                    const val = e.target.value;
                    setReciterEdition(val);
                    reloadSurahEditions(englishEdition, urduEdition, val);
                  }}
                  className={`w-full rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    isDark
                      ? "border-[#383d42] bg-[#1b1d1f] text-white"
                      : "border-[#dfd7c2] bg-white text-[#15281e]"
                  }`}
                >
                  {RECITERS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold opacity-80">
                  Arabic Font Size
                </label>
                <div className="flex gap-1.5">
                  {(["sm", "md", "lg", "xl"] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setFontSize(sz)}
                      className={`flex-1 rounded-lg border py-1.5 text-xs font-bold uppercase cursor-pointer ${
                        fontSize === sz
                          ? "border-[#d4ae5c] bg-[#d4ae5c] text-[#08291b]"
                          : isDark
                          ? "border-[#383d42] bg-[#1b1d1f] text-[#c5cbd1]"
                          : "border-[#dfd7c2] bg-white text-[#15281e]"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Reader Container */}
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 lg:px-8 space-y-6">
        {/* Surah Header Card (matching Quran.com banner) */}
        <section
          className={`rounded-2xl border p-5 sm:p-6 shadow-sm ${
            isDark
              ? "border-[#2f3337] bg-[#24272b]"
              : "border-[#dfd7c2] bg-[#0c3b28] text-white"
          }`}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div
                className={`flex h-16 w-20 shrink-0 items-center justify-center rounded-xl border font-arabic text-3xl ${
                  isDark
                    ? "border-[#3a3f45] bg-[#1b1d1f] text-[#e5c983]"
                    : "border-[#d4ae5c]/40 bg-[#08291b] text-[#e5c983]"
                }`}
              >
                {surahMeta.name_arabic}
              </div>
              <div>
                <h1 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  {surahMeta.id}. Surah {surahMeta.name_simple}{" "}
                  <span className="font-normal text-[#e5c983]">
                    — {surahMeta.translated_name}
                  </span>
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-[#d4e0d8]">
                  {surahMeta.verses_count} Verses • Revealed in{" "}
                  {surahMeta.revelation_place === "makkah"
                    ? "Makkah"
                    : "Madinah"}{" "}
                  • Pages {surahMeta.pages[0]}
                  {surahMeta.pages[1] !== surahMeta.pages[0]
                    ? `–${surahMeta.pages[1]}`
                    : ""}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlaySurah}
                className="inline-flex items-center gap-2 rounded-full bg-[#d4ae5c] px-4 py-2 text-xs font-bold text-[#08291b] hover:bg-[#e5c983] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" />
                    <span>Pause Audio</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Listen</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={openSurahInfo}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Info className="h-3.5 w-3.5 text-[#e5c983]" />
                <span>Surah Info</span>
              </button>
            </div>
          </div>

          {/* Reading Mode Arabic / Translation Toggle (Screenshot 1) */}
          {viewMode === "reading" && (
            <div className="mt-5 grid grid-cols-2 rounded-xl bg-black/25 p-1">
              <button
                type="button"
                onClick={() => setReadingSubMode("arabic")}
                className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
                  readingSubMode === "arabic"
                    ? "bg-white text-[#08291b] shadow-xs"
                    : "text-[#d4e0d8] hover:text-white"
                }`}
              >
                Arabic
              </button>
              <button
                type="button"
                onClick={() => setReadingSubMode("translation")}
                className={`rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer ${
                  readingSubMode === "translation"
                    ? "bg-white text-[#08291b] shadow-xs"
                    : "text-[#d4e0d8] hover:text-white"
                }`}
              >
                Translation
              </button>
            </div>
          )}
        </section>

        {loadingEdition && (
          <div className="rounded-xl border border-[#d4ae5c]/40 bg-[#e9f0e6] px-4 py-2.5 text-center text-xs font-semibold text-[#0c3b28]">
            Updating translation & recitation...
          </div>
        )}

        {/* Bismillah Banner (Surahs 2..114 except Surah 9 At-Tawbah) */}
        {surahMeta.bismillah_pre && (
          <div className="py-3 text-center">
            <p
              className={`font-arabic text-3xl sm:text-4xl ${
                isDark ? "text-[#e5c983]" : "text-[#0c3b28]"
              }`}
            >
              بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
            </p>
          </div>
        )}

        {/* READING MODE (Mushaf View — Screenshot 1) */}
        {viewMode === "reading" ? (
          <section
            className={`rounded-2xl border p-6 sm:p-10 shadow-xs ${
              isDark
                ? "border-[#2f3337] bg-[#202327]"
                : "border-[#dfd7c2] bg-[#fdfbf7]"
            }`}
          >
            {readingSubMode === "arabic" ? (
              <div
                dir="rtl"
                className={`font-arabic text-center ${ARABIC_SIZE_CLASS[fontSize]}`}
              >
                {data.verses.map((verse, idx) => {
                  const active = playingIndex === idx;
                  return (
                    <span
                      key={verse.verseKey}
                      id={`ayah-${verse.numberInSurah}`}
                      onClick={() => togglePlayVerse(idx)}
                      title={`Click to listen to Ayah ${verse.verseKey}`}
                      className={`inline cursor-pointer rounded px-1 transition-colors ${
                        active
                          ? isDark
                            ? "bg-[#d4ae5c]/25 text-[#e5c983]"
                            : "bg-[#e9f0e6] text-[#0c3b28]"
                          : isDark
                          ? "hover:text-[#e5c983]"
                          : "hover:text-[#135c3d]"
                      }`}
                    >
                      {verse.arabic}{" "}
                      <span
                        className={`mx-1 inline-block text-xl sm:text-2xl ${
                          isDark ? "text-[#d4ae5c]" : "text-[#b68c36]"
                        }`}
                      >
                        ﴿{toArabicIndicNumber(verse.numberInSurah)}﴾
                      </span>{" "}
                    </span>
                  );
                })}
              </div>
            ) : (
              <div className="mx-auto max-w-3xl space-y-5">
                {data.verses.map((verse, idx) => (
                  <div
                    key={verse.verseKey}
                    id={`ayah-${verse.numberInSurah}`}
                    onClick={() => togglePlayVerse(idx)}
                    className={`cursor-pointer rounded-xl p-4 transition-colors ${
                      playingIndex === idx
                        ? isDark
                          ? "bg-[#2b3036]"
                          : "bg-[#e9f0e6]"
                        : isDark
                        ? "hover:bg-[#262a2e]"
                        : "hover:bg-[#f2ede0]/60"
                    }`}
                  >
                    <span
                      className={`mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        isDark
                          ? "bg-[#d4ae5c] text-[#15281e]"
                          : "bg-[#0c3b28] text-[#e5c983]"
                      }`}
                    >
                      {verse.numberInSurah}
                    </span>
                    <span className="text-base leading-relaxed">
                      {verse.english}
                    </span>
                    {verse.urdu && (
                      <p
                        dir="rtl"
                        className={`mt-2 font-arabic text-xl leading-loose ${
                          isDark ? "text-[#cfd5db]" : "text-[#3a4a41]"
                        }`}
                      >
                        {verse.urdu}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : (
          /* VERSE-BY-VERSE MODE (Screenshot 2) */
          <section className="space-y-4">
            {data.verses.map((verse, idx) => {
              const active = playingIndex === idx;
              const bookmarked = bookmarks.includes(verse.verseKey);

              return (
                <article
                  key={verse.verseKey}
                  id={`ayah-${verse.numberInSurah}`}
                  className={`rounded-2xl border p-5 sm:p-6 transition-all ${
                    active
                      ? isDark
                        ? "border-[#d4ae5c] bg-[#25292e] shadow-md"
                        : "border-[#0c3b28] bg-[#fdfbf7] ring-1 ring-[#0c3b28]/20 shadow-md"
                      : isDark
                      ? "border-[#2f3337] bg-[#202327]"
                      : "border-[#dfd7c2] bg-[#fdfbf7] shadow-xs"
                  }`}
                >
                  {/* Top Action Bar */}
                  <div
                    className={`mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${
                      isDark ? "border-[#2f3337]" : "border-[#ece5d5]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-bold ${
                          isDark
                            ? "bg-[#2d3238] text-[#e5c983]"
                            : "bg-[#e9f0e6] text-[#0c3b28]"
                        }`}
                      >
                        {verse.verseKey}
                      </span>

                      <button
                        type="button"
                        onClick={() => togglePlayVerse(idx)}
                        aria-label={`Play verse ${verse.verseKey}`}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          active && isPlaying
                            ? "bg-[#d4ae5c] text-[#08291b]"
                            : isDark
                            ? "text-[#c5cbd1] hover:bg-[#2d3238]"
                            : "text-[#3a4a41] hover:bg-[#f2ede0]"
                        }`}
                      >
                        {active && isPlaying ? (
                          <Pause className="h-3.5 w-3.5" />
                        ) : (
                          <Play className="h-3.5 w-3.5" />
                        )}
                        <span>{active && isPlaying ? "Pause" : "Play"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleBookmark(verse.verseKey)}
                        aria-label={`Bookmark verse ${verse.verseKey}`}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                          bookmarked
                            ? "text-[#b68c36] font-semibold"
                            : isDark
                            ? "text-[#9ea6ae] hover:text-white"
                            : "text-[#5c6b62] hover:text-[#0c3b28]"
                        }`}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${
                            bookmarked ? "fill-current" : ""
                          }`}
                        />
                        <span className="hidden sm:inline">
                          {bookmarked ? "Saved" : "Bookmark"}
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openTafsir(verse.verseKey)}
                        className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                          isDark
                            ? "border-[#383d42] text-[#e5c983] hover:bg-[#2d3238]"
                            : "border-[#dfd7c2] text-[#0c3b28] hover:bg-[#e9f0e6]"
                        }`}
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Tafsir</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => copyVerse(verse)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                          isDark
                            ? "text-[#9ea6ae] hover:bg-[#2d3238] hover:text-white"
                            : "text-[#5c6b62] hover:bg-[#f2ede0]"
                        }`}
                      >
                        {copiedKey === verse.verseKey ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Arabic Uthmani Text */}
                  <p
                    dir="rtl"
                    className={`font-arabic text-right ${ARABIC_SIZE_CLASS[fontSize]} ${
                      active
                        ? isDark
                          ? "text-[#e5c983]"
                          : "text-[#0c3b28]"
                        : ""
                    }`}
                  >
                    {verse.arabic}{" "}
                    <span
                      className={`mr-1 inline-block text-xl ${
                        isDark ? "text-[#d4ae5c]" : "text-[#b68c36]"
                      }`}
                    >
                      ﴿{toArabicIndicNumber(verse.numberInSurah)}﴾
                    </span>
                  </p>

                  {/* English Translation */}
                  <div className="mt-4 space-y-1">
                    <p
                      className={`text-[15.5px] leading-relaxed ${
                        isDark ? "text-[#e5e3dc]" : "text-[#1f3328]"
                      }`}
                    >
                      {verse.english}
                    </p>
                    <p
                      className={`text-xs ${
                        isDark ? "text-[#8e979f]" : "text-[#6d7971]"
                      }`}
                    >
                      — {verse.englishSource}
                    </p>
                  </div>

                  {/* Optional Urdu Translation */}
                  {verse.urdu && (
                    <div
                      className={`mt-4 border-t pt-3 text-right ${
                        isDark ? "border-[#2f3337]" : "border-[#efe9da]"
                      }`}
                    >
                      <p
                        dir="rtl"
                        className={`font-arabic text-xl sm:text-2xl leading-loose ${
                          isDark ? "text-[#d6d3cb]" : "text-[#2c3e35]"
                        }`}
                      >
                        {verse.urdu}
                      </p>
                      <p
                        className={`mt-1 text-[11px] ${
                          isDark ? "text-[#8e979f]" : "text-[#6d7971]"
                        }`}
                      >
                        — {verse.urduSource}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </section>
        )}

        {/* Chapter End Navigation Links */}
        <div
          className={`flex flex-wrap items-center justify-center gap-4 border-y py-4 text-xs font-semibold ${
            isDark
              ? "border-[#2f3337] text-[#c5cbd1]"
              : "border-[#dfd7c2] text-[#4f5e55]"
          }`}
        >
          <span>End of Chapter</span>
          {prevSurah && (
            <>
              <span>•</span>
              <Link
                href={`/quran/${prevSurah.slug}`}
                className="underline decoration-[#d4ae5c] underline-offset-4 hover:text-[#d4ae5c]"
              >
                Previous Surah: {prevSurah.name_simple}
              </Link>
            </>
          )}
          {nextSurah && (
            <>
              <span>•</span>
              <Link
                href={`/quran/${nextSurah.slug}`}
                className="underline decoration-[#d4ae5c] underline-offset-4 hover:text-[#d4ae5c]"
              >
                Next Surah: {nextSurah.name_simple}
              </Link>
            </>
          )}
          <span>•</span>
          <button
            type="button"
            onClick={() => openTafsir(`${surahMeta.id}:1`)}
            className="underline decoration-[#d4ae5c] underline-offset-4 hover:text-[#d4ae5c] cursor-pointer"
          >
            Tafsir of Surah {surahMeta.name_simple}
          </button>
        </div>

        {/* Bottom Cards (Read More / Explore / Achieve Your Quran Goals) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Read More Card */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-5 ${
              isDark
                ? "border-[#2f3337] bg-[#24272b]"
                : "border-[#dfd7c2] bg-[#fdfbf7]"
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-lg font-bold">Read More</h2>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="text-xs font-medium opacity-75 hover:opacity-100 cursor-pointer"
                >
                  ↺ Read again
                </button>
              </div>
              {nextSurah ? (
                <Link
                  href={`/quran/${nextSurah.slug}`}
                  className={`mt-4 block rounded-xl border p-4 transition-colors ${
                    isDark
                      ? "border-[#383d42] bg-[#1b1d1f] hover:border-[#d4ae5c]"
                      : "border-[#dfd7c2] bg-[#f7f4ec] hover:border-[#0c3b28]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-serif text-base font-bold">
                        {nextSurah.id}. {nextSurah.name_simple}
                      </div>
                      <div className="text-xs opacity-75">
                        {nextSurah.translated_name}
                      </div>
                    </div>
                    <span className="rounded-md bg-[#d4ae5c] px-2.5 py-1 text-[11px] font-bold text-[#08291b]">
                      Next
                    </span>
                  </div>
                  <p className="mt-2 text-xs opacity-70">
                    {nextSurah.verses_count} Verses •{" "}
                    {nextSurah.revelation_place === "makkah"
                      ? "Makki"
                      : "Madani"}
                  </p>
                </Link>
              ) : (
                <Link
                  href="/quran/al-fatihah"
                  className="mt-4 block rounded-xl border border-[#dfd7c2] p-4"
                >
                  <div className="font-serif text-base font-bold">
                    1. Al-Fatihah
                  </div>
                  <p className="text-xs opacity-75">Return to The Opener</p>
                </Link>
              )}
            </div>
          </div>

          {/* Explore Card */}
          <div
            className={`rounded-2xl border p-5 ${
              isDark
                ? "border-[#2f3337] bg-[#24272b]"
                : "border-[#dfd7c2] bg-[#fdfbf7]"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold">Explore</h2>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#d4ae5c]">
                <Sparkles className="h-3.5 w-3.5" />
                My Quran
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={openSurahInfo}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                  isDark
                    ? "border-[#383d42] bg-[#1b1d1f] hover:border-[#d4ae5c]"
                    : "border-[#dfd7c2] bg-[#f7f4ec] hover:border-[#0c3b28]"
                }`}
              >
                <Info className="h-3.5 w-3.5 text-[#d4ae5c]" />
                Info
              </button>
              <button
                type="button"
                onClick={() => openTafsir(`${surahMeta.id}:1`)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                  isDark
                    ? "border-[#383d42] bg-[#1b1d1f] hover:border-[#d4ae5c]"
                    : "border-[#dfd7c2] bg-[#f7f4ec] hover:border-[#0c3b28]"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-[#d4ae5c]" />
                Tafsir
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewMode((m) => (m === "verse" ? "reading" : "verse"))
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                  isDark
                    ? "border-[#383d42] bg-[#1b1d1f] hover:border-[#d4ae5c]"
                    : "border-[#dfd7c2] bg-[#f7f4ec] hover:border-[#0c3b28]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#d4ae5c]" />
                {viewMode === "verse" ? "Mushaf View" : "Verse View"}
              </button>
              <Link
                href="/category/quran"
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold ${
                  isDark
                    ? "border-[#383d42] bg-[#1b1d1f] hover:border-[#d4ae5c]"
                    : "border-[#dfd7c2] bg-[#f7f4ec] hover:border-[#0c3b28]"
                }`}
              >
                <ArrowRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
                Quran Articles
              </Link>
            </div>
          </div>

          {/* Achieve Your Quran Goals Card */}
          <div
            className={`flex flex-col justify-between rounded-2xl border p-5 text-center ${
              isDark
                ? "border-[#2f3337] bg-[#24272b]"
                : "border-[#dfd7c2] bg-[#0c3b28] text-white"
            }`}
          >
            <div>
              <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#d4ae5c]/20 text-[#e5c983]">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-lg font-bold">
                Achieve Your Quran Goals
              </h2>
              <p className="mt-1 text-xs opacity-80">
                Today: {versesReadToday} / {dailyGoal} verses ({goalPct}%)
              </p>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-black/25">
                <div
                  className="h-full rounded-full bg-[#d4ae5c] transition-all"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => recordGoalProgress(5)}
                className="rounded-full bg-[#d4ae5c] px-4 py-1.5 text-xs font-bold text-[#08291b] hover:bg-[#e5c983] transition-colors cursor-pointer"
              >
                +5 Verses Read
              </button>
              <button
                type="button"
                onClick={() => {
                  const nextGoal = dailyGoal === 10 ? 20 : dailyGoal === 20 ? 50 : 10;
                  setDailyGoal(nextGoal);
                  try {
                    localStorage.setItem(
                      "islaminfohub_quran_goal",
                      String(nextGoal)
                    );
                  } catch {
                    // ignore
                  }
                }}
                className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold hover:bg-white/10 cursor-pointer"
              >
                Goal: {dailyGoal}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Surah Info Modal */}
      {infoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setInfoModalOpen(false)}
        >
          <div
            className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 text-[#1a2b22] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#ece5d5] pb-3">
              <div>
                <h3 className="font-serif text-xl font-bold text-[#0c3b28]">
                  About Surah {surahMeta.name_simple} ({surahMeta.translated_name})
                </h3>
                <p className="text-xs text-[#5c6b62]">
                  {surahMeta.verses_count} Verses •{" "}
                  {surahMeta.revelation_place === "makkah"
                    ? "Makki"
                    : "Madani"}{" "}
                  Surah
                </p>
              </div>
              <button
                type="button"
                onClick={() => setInfoModalOpen(false)}
                className="rounded-full p-1 text-[#5c6b62] hover:bg-[#f2ede0] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {infoLoading ? (
              <p className="py-8 text-center text-sm text-[#5c6b62]">
                Loading Surah introduction...
              </p>
            ) : surahInfo ? (
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#2c3e35]">
                {surahInfo.paragraphs.map((sec, idx) => (
                  <div key={idx} className="space-y-1.5">
                    {sec.heading && (
                      <h4 className="font-serif text-base font-bold text-[#0c3b28]">
                        {sec.heading}
                      </h4>
                    )}
                    <p className="whitespace-pre-line">{sec.body}</p>
                  </div>
                ))}
                <p className="border-t border-[#ece5d5] pt-3 text-xs text-[#6d7971]">
                  Source: {surahInfo.source}
                </p>
              </div>
            ) : (
              <p className="py-6 text-sm text-[#5c6b62]">
                Surah introduction is temporarily unavailable.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Ayah Tafsir Modal */}
      {tafsirModalVerse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setTafsirModalVerse(null)}
        >
          <div
            className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 text-[#1a2b22] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#ece5d5] pb-3">
              <div>
                <span className="inline-block rounded bg-[#0c3b28] px-2.5 py-0.5 text-[11px] font-bold text-[#e5c983]">
                  Ayah {tafsirModalVerse}
                </span>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#0c3b28]">
                  {tafsirData?.resourceName ?? "Tafsir Ibn Kathir (Abridged)"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTafsirModalVerse(null)}
                className="rounded-full p-1 text-[#5c6b62] hover:bg-[#f2ede0] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {tafsirLoading ? (
              <p className="py-8 text-center text-sm text-[#5c6b62]">
                Loading Tafsir commentary...
              </p>
            ) : tafsirData ? (
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#2c3e35]">
                {tafsirData.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-1.5">
                    {sec.heading && (
                      <h4 className="font-serif text-base font-bold text-[#0c3b28]">
                        {sec.heading}
                      </h4>
                    )}
                    <p className="whitespace-pre-line">{sec.body}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-sm text-[#5c6b62]">
                Tafsir commentary could not be loaded for this verse.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
