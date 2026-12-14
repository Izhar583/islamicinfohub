"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, MapPin } from "lucide-react";
import {
  PROPHETIC_TRAITS,
  SEERAH_CHAPTERS,
} from "@/data/primary-modules";

export function SeerahReaderClient() {
  const [activeId, setActiveId] = useState(SEERAH_CHAPTERS[0].id);
  const activeChapter =
    SEERAH_CHAPTERS.find((c) => c.id === activeId) ?? SEERAH_CHAPTERS[0];

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left Timeline Selector */}
        <aside className="lg:col-span-4 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] overflow-hidden shadow-xs">
          <div className="bg-[#0c3b28] px-5 py-3.5 text-white">
            <h2 className="font-serif text-lg font-bold">
              Chronological Chapters
            </h2>
            <p className="text-xs text-[#d4e0d8]">
              Select a period in the life of Prophet Muhammad ﷺ
            </p>
          </div>
          <div className="divide-y divide-[#ece5d5] p-2">
            {SEERAH_CHAPTERS.map((ch, idx) => {
              const selected = ch.id === activeChapter.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveId(ch.id)}
                  className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#e9f0e6] text-[#0c3b28]"
                      : "hover:bg-[#f2ede0]/70 text-[#24382d]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      selected
                        ? "bg-[#0c3b28] text-[#e5c983]"
                        : "bg-[#e2c074] text-[#08291b]"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#7b6734]">
                      {ch.yearLabel} • {ch.era}
                    </div>
                    <div className="font-serif text-sm font-bold leading-snug">
                      {ch.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Chapter Content */}
        <article className="lg:col-span-8 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ece5d5] pb-4">
            <div>
              <span className="inline-block rounded bg-[#0c3b28] px-3 py-1 text-xs font-semibold text-[#e5c983]">
                {activeChapter.era}
              </span>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#15281e]">
                {activeChapter.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#5c6b62]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#b68c36]" />
                  {activeChapter.yearLabel}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#b68c36]" />
                  {activeChapter.location}
                </span>
              </div>
            </div>
            <div className="font-arabic text-2xl sm:text-3xl text-[#0c3b28]">
              {activeChapter.arabicBadge}
            </div>
          </div>

          <div className="rounded-xl border border-[#cfdcca] bg-[#e9f0e6] p-4 text-sm font-medium leading-relaxed text-[#15281e]">
            {activeChapter.summary}
          </div>

          <div className="space-y-4">
            {activeChapter.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-[15.5px] leading-relaxed text-[#24382d]"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="rounded-xl border border-[#dfd7c2] bg-[#f4efe2] p-5 space-y-2.5">
            <h3 className="font-serif text-base font-bold text-[#0c3b28]">
              Key Highlights & Lessons
            </h3>
            <ul className="space-y-2">
              {activeChapter.keyHighlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2.5 text-sm text-[#24382d]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0c3b28]" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      {/* Shamā'il / Noble Character Grid */}
      <section className="space-y-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#15281e]">
            The Noble Character of Prophet Muhammad ﷺ (Shamā’il)
          </h2>
          <p className="mt-1 text-sm text-[#5c6b62]">
            Qualities witnessed and preserved by his family and companions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROPHETIC_TRAITS.map((trait) => (
            <div
              key={trait.title}
              className="rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 shadow-xs"
            >
              <h3 className="font-serif text-lg font-bold text-[#0c3b28]">
                {trait.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4f5e55]">
                {trait.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
