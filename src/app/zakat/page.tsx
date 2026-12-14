import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, ChevronRight } from "lucide-react";
import { ZakatCalculator } from "@/components/ZakatCalculator";

export const metadata: Metadata = {
  title: "Zakat Calculator — Calculate 2.5% Annual Zakat",
  description:
    "Free Islamic Zakat calculator supporting PKR, USD, GBP, EUR, SAR, and AED with Silver (612.36g) and Gold (87.48g) Nisab thresholds.",
};

export default function ZakatPage() {
  return (
    <div>
      <section className="islamic-pattern-bg border-b border-[#1c563d] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-[#d4e0d8]"
          >
            <Link href="/" className="hover:text-[#e5c983]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <span className="font-semibold text-[#e5c983]">
              Zakat Calculator
            </span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/15 px-3.5 py-1 text-xs font-semibold text-[#e5c983]">
            <Calculator className="h-3.5 w-3.5" />
            <span>Purify Your Wealth</span>
          </span>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-bold">
            Islamic Zakat Calculator{" "}
            <span className="font-arabic text-[#e5c983] font-normal ml-2">
              حاسبة الزكاة
            </span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#dce5df]">
            Calculate your annual 2.5% Zakat on cash, bank savings, gold,
            silver, investments, and business inventory after deducting immediate
            liabilities.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <ZakatCalculator />
      </section>
    </div>
  );
}
