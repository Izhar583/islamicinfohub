"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { ArticleFaq } from "@/data/islamic-content";

export interface TocItem {
  id: string;
  label: string;
  number: number;
}

export function OnThisPageSidebar({ items }: { items: TocItem[] }) {
  return (
    <aside className="rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm overflow-hidden lg:sticky lg:top-28">
      <div className="bg-[#0c3b28] px-4 py-2.5">
        <h2 className="font-serif text-[15px] font-bold text-white">
          On This Page
        </h2>
      </div>
      <nav aria-label="Table of contents" className="p-3">
        <ol className="space-y-1.5">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="group flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-[13px] text-[#2c3e35] hover:bg-[#e9f0e6] hover:text-[#0c3b28] transition-colors"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e2c074] text-[11px] font-bold text-[#0c3b28] group-hover:bg-[#0c3b28] group-hover:text-[#e5c983] transition-colors">
                  {item.number}
                </span>
                <span className="leading-snug font-medium">{item.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}

export function FullSurahToggle({
  verses,
}: {
  verses: {
    number: number;
    arabic: string;
    transliteration: string;
    translation: string;
  }[];
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-4 border-t border-[#e7dfc9] pt-3 text-center">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#d4ae5c] bg-white px-4 py-1.5 text-xs font-semibold text-[#0c3b28] hover:bg-[#f2ede0] transition-colors cursor-pointer"
      >
        <span>
          {expanded
            ? "Hide Complete 7 Verses"
            : "Read All 7 Verses (Arabic & Translation)"}
        </span>
        {expanded ? (
          <ChevronUp className="h-3.5 w-3.5" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5" />
        )}
      </button>

      {expanded && (
        <div className="mt-4 space-y-3 text-left">
          {verses.map((verse) => (
            <div
              key={verse.number}
              className="rounded-lg border border-[#e7dfc9] bg-white/80 p-3.5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0c3b28] text-[11px] font-bold text-[#e5c983]">
                  {verse.number}
                </span>
                <p className="font-arabic text-right text-xl leading-loose text-[#15281e] flex-1">
                  {verse.arabic}
                </p>
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#7b6734]">
                {verse.transliteration}
              </p>
              <p className="mt-0.5 text-sm italic text-[#3a4a41]">
                “{verse.translation}”
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FaqAccordion({ faqs }: { faqs: ArticleFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm font-semibold text-[#15281e] hover:bg-[#f2ede0]/60 transition-colors cursor-pointer"
            >
              <span>{faq.question}</span>
              {isOpen ? (
                <ChevronUp className="h-4 w-4 shrink-0 text-[#0c3b28]" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0 text-[#5c6b62]" />
              )}
            </button>
            {isOpen && (
              <div className="border-t border-[#ebe4d3] px-4 py-3 text-sm leading-relaxed text-[#3a4a41]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
