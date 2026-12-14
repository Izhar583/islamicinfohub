"use client";

import React, { useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  Copy,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import {
  AUTHENTIC_DUAS,
  DUA_CATEGORIES,
  type DuaCategory,
  type DuaItem,
} from "@/data/primary-modules";
import { useLocalStorageState } from "@/lib/use-local-storage";

const EMPTY_BOOKMARKS: string[] = [];

const TASBIH_PHRASES = [
  { label: "SubḥānAllāh", arabic: "سُبْحَانَ اللَّهِ", target: 33 },
  { label: "Alḥamdulillāh", arabic: "الْحَمْدُ لِلَّهِ", target: 33 },
  { label: "Allāhu Akbar", arabic: "اللَّهُ أَكْبَرُ", target: 34 },
  { label: "Astaghfirullāh", arabic: "أَسْتَغْفِرُ اللَّهَ", target: 33 },
];

export function DuasLibraryClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | DuaCategory
  >("All");
  const [query, setQuery] = useState("");
  const [showUrdu, setShowUrdu] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedDuas, setSavedDuas] = useLocalStorageState<string[]>(
    "islaminfohub_dua_bookmarks",
    EMPTY_BOOKMARKS
  );

  // Interactive Tasbih Counter
  const [tasbihIndex, setTasbihIndex] = useState(0);
  const [tasbihCount, setTasbihCount] = useState(0);
  const activePhrase = TASBIH_PHRASES[tasbihIndex];

  const filteredDuas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUTHENTIC_DUAS.filter((dua) => {
      if (selectedCategory !== "All" && dua.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        dua.title.toLowerCase().includes(q) ||
        dua.english.toLowerCase().includes(q) ||
        dua.transliteration.toLowerCase().includes(q) ||
        dua.source.toLowerCase().includes(q) ||
        dua.arabic.includes(q)
      );
    });
  }, [selectedCategory, query]);

  const copyDua = async (dua: DuaItem) => {
    const text = `${dua.title}\n\n${dua.arabic}\n${dua.transliteration}\n\n"${dua.english}"\n— ${dua.source}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(dua.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore
    }
  };

  const toggleSave = (id: string) => {
    setSavedDuas((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      {/* Left 8 Cols: Search, Categories & Dua Cards */}
      <div className="lg:col-span-8 space-y-6">
        {/* Search & Language Bar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d7971]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Duas by topic, word, or Hadith source..."
              aria-label="Search Duas"
              className="w-full rounded-full border border-[#dfd7c2] bg-white py-2 pl-10 pr-4 text-sm text-[#1a2b22] focus:border-[#0c3b28] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowUrdu((v) => !v)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              showUrdu
                ? "bg-[#0c3b28] text-[#e5c983]"
                : "border border-[#dfd7c2] bg-white text-[#4f5e55]"
            }`}
          >
            Urdu Meaning {showUrdu ? "On" : "Off"}
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {(["All", ...DUA_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#d4ae5c] text-[#08291b] shadow-xs"
                  : "border border-[#dfd7c2] bg-[#fdfbf7] text-[#3a4a41] hover:border-[#0c3b28]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dua Cards */}
        <div className="space-y-4">
          {filteredDuas.map((dua) => {
            const saved = savedDuas.includes(dua.id);
            return (
              <article
                key={dua.id}
                className="rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 sm:p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#ece5d5] pb-3">
                  <div>
                    <span className="inline-block rounded bg-[#e9f0e6] px-2.5 py-0.5 text-[11px] font-bold text-[#0c3b28]">
                      {dua.category}
                    </span>
                    <h2 className="mt-1.5 font-serif text-xl font-bold text-[#15281e]">
                      {dua.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSave(dua.id)}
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
                      onClick={() => copyDua(dua)}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-[#5c6b62] hover:bg-[#f2ede0] cursor-pointer"
                    >
                      {copiedId === dua.id ? (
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

                {/* Arabic */}
                <p
                  dir="rtl"
                  className="mt-4 rounded-xl border border-[#ece5d5] bg-[#f4efe2] px-4 py-4 text-right font-arabic text-2xl sm:text-3xl leading-[2.2] text-[#15281e]"
                >
                  {dua.arabic}
                </p>

                {/* Transliteration */}
                <p className="mt-3 text-xs sm:text-sm font-medium italic text-[#7b6734]">
                  {dua.transliteration}
                </p>

                {/* English */}
                <p className="mt-2 text-[15px] leading-relaxed text-[#1f3328]">
                  {dua.english}
                </p>

                {/* Urdu */}
                {showUrdu && (
                  <p
                    dir="rtl"
                    className="mt-3 border-t border-[#efe9da] pt-3 text-right font-arabic text-xl leading-loose text-[#2c3e35]"
                  >
                    {dua.urdu}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6d7971]">
                  <span className="font-semibold text-[#0c3b28]">
                    Source: {dua.source}
                  </span>
                  {dua.repeatNote && (
                    <span className="rounded-full bg-[#e9f0e6] px-2.5 py-0.5 font-semibold text-[#0c3b28]">
                      {dua.repeatNote}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Right 4 Cols: Digital Tasbih Counter */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
        <div className="rounded-2xl border border-[#19533b] bg-[#0c3b28] p-6 text-center text-white shadow-md">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#16593d] px-3 py-1 text-xs font-semibold text-[#e5c983]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Digital Tasbih Counter</span>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {TASBIH_PHRASES.map((phrase, idx) => (
              <button
                key={phrase.label}
                type="button"
                onClick={() => {
                  setTasbihIndex(idx);
                  setTasbihCount(0);
                }}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  tasbihIndex === idx
                    ? "bg-[#d4ae5c] text-[#08291b]"
                    : "bg-white/10 text-[#dce5df] hover:bg-white/20"
                }`}
              >
                {phrase.label}
              </button>
            ))}
          </div>

          <div className="mt-5 font-arabic text-3xl text-[#e5c983]">
            {activePhrase.arabic}
          </div>
          <p className="mt-1 text-xs text-[#d4e0d8]">
            {activePhrase.label} • Target {activePhrase.target}
          </p>

          <button
            type="button"
            onClick={() => setTasbihCount((c) => c + 1)}
            className="mx-auto mt-5 flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-[#d4ae5c] bg-[#08291b] shadow-xl hover:bg-[#103f2b] active:scale-95 transition-all cursor-pointer"
          >
            <span className="font-serif text-4xl font-bold text-white">
              {tasbihCount}
            </span>
            <span className="mt-1 text-[11px] font-semibold text-[#e5c983]">
              Tap to Count
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTasbihCount(0)}
            className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#d4e0d8] hover:text-[#e5c983] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Counter</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
