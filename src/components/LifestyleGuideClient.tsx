"use client";

import React, { useState } from "react";
import { CheckSquare, Square } from "lucide-react";
import { LIFESTYLE_TABS, type LifestyleTab } from "@/data/primary-modules";
import { useLocalStorageState } from "@/lib/use-local-storage";

const DAILY_SUNNAH_HABITS = [
  "Perform the 5 daily Salah on time",
  "Recite Morning & Evening Adhkar",
  "Read at least 1 page of the Holy Quran",
  "Speak kindly and avoid backbiting",
  "Give small charity (Sadaqah) or smile",
  "Make Dua for parents and the Ummah",
];

const EMPTY_CHECKED: string[] = [];

export function LifestyleGuideClient() {
  const [activeTabId, setActiveTabId] =
    useState<LifestyleTab["id"]>("pillars");
  const [checkedHabits, setCheckedHabits] = useLocalStorageState<string[]>(
    "islaminfohub_daily_habits",
    EMPTY_CHECKED
  );

  const activeTab =
    LIFESTYLE_TABS.find((t) => t.id === activeTabId) ?? LIFESTYLE_TABS[0];

  const toggleHabit = (habit: string) => {
    setCheckedHabits((prev) =>
      prev.includes(habit) ? prev.filter((h) => h !== habit) : [...prev, habit]
    );
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      {/* Left 8 Cols: Interactive Topic Tabs */}
      <div className="lg:col-span-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          {LIFESTYLE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeTabId === tab.id
                  ? "bg-[#0c3b28] text-[#e5c983] shadow-sm"
                  : "border border-[#dfd7c2] bg-[#fdfbf7] text-[#3a4a41] hover:border-[#0c3b28]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <section className="rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ece5d5] pb-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#15281e]">
                {activeTab.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4f5e55]">
                {activeTab.intro}
              </p>
            </div>
            <span className="font-arabic text-2xl text-[#0c3b28]">
              {activeTab.arabicBadge}
            </span>
          </div>

          <div className="space-y-3.5">
            {activeTab.items.map((item) => (
              <div
                key={item.heading}
                className="rounded-xl border border-[#ebe4d3] bg-[#f7f4ec] p-4"
              >
                <h3 className="font-serif text-lg font-bold text-[#0c3b28]">
                  {item.heading}
                </h3>
                {item.subtitle && (
                  <p className="mt-0.5 text-xs font-semibold text-[#7b6734]">
                    {item.subtitle}
                  </p>
                )}
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c3e35]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right 4 Cols: Daily Muslim Checklist */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28">
        <div className="rounded-2xl border border-[#19533b] bg-[#0c3b28] p-6 text-white shadow-md">
          <h2 className="font-serif text-xl font-bold text-[#e5c983]">
            Daily Muslim Checklist
          </h2>
          <p className="mt-1 text-xs text-[#d4e0d8]">
            Track your consistent daily worship and good character.
          </p>

          <ul className="mt-4 space-y-2.5">
            {DAILY_SUNNAH_HABITS.map((habit) => {
              const checked = checkedHabits.includes(habit);
              return (
                <li key={habit}>
                  <button
                    type="button"
                    onClick={() => toggleHabit(habit)}
                    className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs transition-colors cursor-pointer ${
                      checked
                        ? "border-[#d4ae5c] bg-[#16593d] text-[#e5c983]"
                        : "border-white/15 bg-white/5 text-[#e6ece8] hover:bg-white/10"
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="h-4 w-4 shrink-0 text-[#e5c983]" />
                    ) : (
                      <Square className="h-4 w-4 shrink-0 text-[#b8c6be]" />
                    )}
                    <span className={checked ? "line-through opacity-90" : ""}>
                      {habit}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
    </div>
  );
}
