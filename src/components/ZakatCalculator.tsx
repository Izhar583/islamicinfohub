"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calculator, CheckCircle2, Info, RotateCcw } from "lucide-react";

type CurrencyCode = "PKR" | "USD" | "GBP" | "EUR" | "SAR" | "AED";

interface CurrencyPreset {
  symbol: string;
  label: string;
  defaultGoldPerGram: number;
  defaultSilverPerGram: number;
}

const CURRENCY_PRESETS: Record<CurrencyCode, CurrencyPreset> = {
  PKR: {
    symbol: "Rs.",
    label: "PKR (Rs.)",
    defaultGoldPerGram: 24500,
    defaultSilverPerGram: 290,
  },
  USD: {
    symbol: "$",
    label: "USD ($)",
    defaultGoldPerGram: 85,
    defaultSilverPerGram: 1.0,
  },
  GBP: {
    symbol: "£",
    label: "GBP (£)",
    defaultGoldPerGram: 68,
    defaultSilverPerGram: 0.8,
  },
  EUR: {
    symbol: "€",
    label: "EUR (€)",
    defaultGoldPerGram: 79,
    defaultSilverPerGram: 0.92,
  },
  SAR: {
    symbol: "SAR",
    label: "SAR",
    defaultGoldPerGram: 320,
    defaultSilverPerGram: 3.75,
  },
  AED: {
    symbol: "AED",
    label: "AED",
    defaultGoldPerGram: 312,
    defaultSilverPerGram: 3.67,
  },
};

const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;

function parseAmount(val: string): number {
  const num = Number(val);
  return Number.isFinite(num) && num > 0 ? num : 0;
}

export function ZakatCalculator({
  compact = false,
  themeVariant = "emerald",
}: {
  compact?: boolean;
  themeVariant?: "emerald" | "royal";
}) {
  const isRoyal = themeVariant === "royal";
  const [currency, setCurrency] = useState<CurrencyCode>("PKR");
  const [nisabType, setNisabType] = useState<"silver" | "gold">("silver");

  const [goldPricePerGram, setGoldPricePerGram] = useState(
    String(CURRENCY_PRESETS.PKR.defaultGoldPerGram)
  );
  const [silverPricePerGram, setSilverPricePerGram] = useState(
    String(CURRENCY_PRESETS.PKR.defaultSilverPerGram)
  );

  const [cashBank, setCashBank] = useState("");
  const [goldValue, setGoldValue] = useState("");
  const [silverValue, setSilverValue] = useState("");
  const [investments, setInvestments] = useState("");
  const [businessInventory, setBusinessInventory] = useState("");
  const [debtsDue, setDebtsDue] = useState("");

  const preset = CURRENCY_PRESETS[currency];

  const handleCurrencyChange = (next: CurrencyCode) => {
    setCurrency(next);
    setGoldPricePerGram(String(CURRENCY_PRESETS[next].defaultGoldPerGram));
    setSilverPricePerGram(String(CURRENCY_PRESETS[next].defaultSilverPerGram));
  };

  const resetAll = () => {
    setCashBank("");
    setGoldValue("");
    setSilverValue("");
    setInvestments("");
    setBusinessInventory("");
    setDebtsDue("");
  };

  const totalAssets =
    parseAmount(cashBank) +
    parseAmount(goldValue) +
    parseAmount(silverValue) +
    parseAmount(investments) +
    parseAmount(businessInventory);

  const totalDebts = parseAmount(debtsDue);
  const netWealth = Math.max(0, totalAssets - totalDebts);

  const nisabThreshold =
    nisabType === "silver"
      ? SILVER_NISAB_GRAMS * parseAmount(silverPricePerGram)
      : GOLD_NISAB_GRAMS * parseAmount(goldPricePerGram);

  const isEligible = netWealth > 0 && netWealth >= nisabThreshold;
  const zakatDue = isEligible ? netWealth * 0.025 : 0;

  const formatMoney = (amount: number) =>
    `${preset.symbol} ${amount.toLocaleString(undefined, {
      minimumFractionDigits: currency === "PKR" ? 0 : 2,
      maximumFractionDigits: currency === "PKR" ? 0 : 2,
    })}`;

  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isRoyal
          ? "border-[#0B3048]/15 bg-[#F2F0E9]"
          : "border-[#dfd7c2] bg-[#fdfbf7]"
      }`}
    >
      {/* Header */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-white ${
          isRoyal ? "bg-[#0B3048]" : "bg-[#0c3b28]"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
              isRoyal
                ? "border-[#B9F12F]/45 bg-[#124261] text-[#B9F12F]"
                : "border-[#d4ae5c]/40 bg-[#144d35] text-[#e5c983]"
            }`}
          >
            <Calculator className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F2F0E9]">
              Zakat Calculator
            </h2>
            <p
              className={`text-xs ${
                isRoyal ? "text-[#d5e1e8]" : "text-[#d4e0d8]"
              }`}
            >
              Calculate 2.5% annual Zakat based on Silver or Gold Nisab
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Currency"
            value={currency}
            onChange={(e) =>
              handleCurrencyChange(e.target.value as CurrencyCode)
            }
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold focus:outline-none cursor-pointer ${
              isRoyal
                ? "border-[#B9F12F]/45 bg-[#072133] text-[#B9F12F]"
                : "border-[#d4ae5c]/40 bg-[#08291b] text-[#e5c983]"
            }`}
          >
            {(Object.keys(CURRENCY_PRESETS) as CurrencyCode[]).map((code) => (
              <option key={code} value={code}>
                {CURRENCY_PRESETS[code].label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="lg:col-span-7 space-y-4">
          {/* Nisab Standard & Metal Rates */}
          <div
            className={`rounded-xl border p-4 space-y-3 ${
              isRoyal
                ? "border-[#0B3048]/12 bg-white/75"
                : "border-[#e5decb] bg-[#f4efe2]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-bold ${
                  isRoyal ? "text-[#0B3048]" : "text-[#15281e]"
                }`}
              >
                Nisab Standard
              </span>
              <div
                className={`inline-flex rounded-full border bg-white p-0.5 text-xs font-semibold ${
                  isRoyal ? "border-[#0B3048]/15" : "border-[#dfd7c2]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setNisabType("silver")}
                  className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                    nisabType === "silver"
                      ? isRoyal
                        ? "bg-[#0B3048] text-[#B9F12F]"
                        : "bg-[#0c3b28] text-[#e5c983]"
                      : "text-[#4f5e55]"
                  }`}
                >
                  Silver ({SILVER_NISAB_GRAMS}g)
                </button>
                <button
                  type="button"
                  onClick={() => setNisabType("gold")}
                  className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                    nisabType === "gold"
                      ? isRoyal
                        ? "bg-[#0B3048] text-[#B9F12F]"
                        : "bg-[#0c3b28] text-[#e5c983]"
                      : "text-[#4f5e55]"
                  }`}
                >
                  Gold ({GOLD_NISAB_GRAMS}g)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#5c6b62]">
                  Silver Price / Gram ({preset.symbol})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={silverPricePerGram}
                  onChange={(e) => setSilverPricePerGram(e.target.value)}
                  className="w-full rounded-lg border border-[#dfd7c2] bg-white px-3 py-1.5 text-sm text-[#15281e] focus:border-[#0c3b28] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#5c6b62]">
                  Gold Price / Gram ({preset.symbol})
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={goldPricePerGram}
                  onChange={(e) => setGoldPricePerGram(e.target.value)}
                  className="w-full rounded-lg border border-[#dfd7c2] bg-white px-3 py-1.5 text-sm text-[#15281e] focus:border-[#0c3b28] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Asset Fields */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {[
              {
                label: `Cash in Hand & Bank (${preset.symbol})`,
                value: cashBank,
                setter: setCashBank,
                placeholder: "e.g. 250000",
              },
              {
                label: `Value of Gold Owned (${preset.symbol})`,
                value: goldValue,
                setter: setGoldValue,
                placeholder: "e.g. 150000",
              },
              {
                label: `Value of Silver Owned (${preset.symbol})`,
                value: silverValue,
                setter: setSilverValue,
                placeholder: "e.g. 25000",
              },
              {
                label: `Investments / Shares (${preset.symbol})`,
                value: investments,
                setter: setInvestments,
                placeholder: "e.g. 100000",
              },
              {
                label: `Business Inventory / Receivables (${preset.symbol})`,
                value: businessInventory,
                setter: setBusinessInventory,
                placeholder: "e.g. 0",
              },
              {
                label: `Short-Term Debts / Bills Due (${preset.symbol})`,
                value: debtsDue,
                setter: setDebtsDue,
                placeholder: "Deducted from assets",
              },
            ].map((field) => (
              <div key={field.label}>
                <label className="mb-1 block text-xs font-semibold text-[#24382d]">
                  {field.label}
                </label>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={field.value}
                  onChange={(e) => field.setter(e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-[#dfd7c2] bg-white px-3 py-2 text-sm text-[#15281e] placeholder:text-[#96a099] focus:border-[#0c3b28] focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Result Summary */}
        <div
          className={`lg:col-span-5 flex flex-col justify-between rounded-2xl border p-5 sm:p-6 text-white ${
            isRoyal
              ? "border-[#154563] bg-[#0B3048]"
              : "border-[#19533b] bg-[#08291b]"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isRoyal ? "text-[#B9F12F]" : "text-[#e5c983]"
                }`}
              >
                Zakat Summary
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  isEligible
                    ? isRoyal
                      ? "bg-[#B9F12F] text-[#0B3048]"
                      : "bg-[#16593d] text-[#e5c983]"
                    : "bg-white/10 text-[#F2F0E9]"
                }`}
              >
                {isEligible ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" />
                    Above Nisab
                  </>
                ) : (
                  "Below Nisab"
                )}
              </span>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-[#d4e0d8]">
                <span>Total Zakatable Assets</span>
                <span className="font-semibold text-white">
                  {formatMoney(totalAssets)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#d4e0d8]">
                <span>Less Debts Due</span>
                <span className="font-semibold text-white">
                  - {formatMoney(totalDebts)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
                <span className="font-semibold text-[#e5c983]">
                  Net Zakatable Wealth
                </span>
                <span className="font-bold text-white">
                  {formatMoney(netWealth)}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#b8c6be]">
                <span>
                  {nisabType === "silver" ? "Silver" : "Gold"} Nisab Threshold
                </span>
                <span>{formatMoney(nisabThreshold)}</span>
              </div>
            </div>

            <div
              className={`rounded-xl border p-4 text-center ${
                isRoyal
                  ? "border-[#B9F12F]/45 bg-[#124261]"
                  : "border-[#d4ae5c]/40 bg-[#0c3b28]"
              }`}
            >
              <div
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isRoyal ? "text-[#B9F12F]" : "text-[#e5c983]"
                }`}
              >
                Total Zakat Payable (2.5%)
              </div>
              <div className="mt-1 font-serif text-3xl font-bold text-[#F2F0E9]">
                {formatMoney(zakatDue)}
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-[#cfe0d6]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e5c983]" />
            <span>
              Zakat becomes obligatory when net savings equal or exceed the Nisab
              for one full lunar year (Hawl).{" "}
              {compact && (
                <Link
                  href="/lifestyle"
                  className="font-semibold text-[#e5c983] underline"
                >
                  Learn Zakah rules →
                </Link>
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
