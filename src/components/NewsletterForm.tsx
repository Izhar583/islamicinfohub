"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { MosqueSkylineSvg } from "./BrandMark";

export function NewsletterForm({
  variant = "horizontal",
  title = "Stay Connected with Islamic Knowledge",
  description = "Receive new Islamic educational articles and important updates in your inbox.",
  themeVariant = "emerald",
}: {
  variant?: "horizontal" | "card";
  title?: string;
  description?: string;
  themeVariant?: "emerald" | "royal";
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const isRoyal = themeVariant === "royal";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
    setEmail("");
  };

  if (variant === "card") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[#19533b] bg-[#0c3b28] p-6 text-center text-white shadow-sm">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 text-[#195a3f]/60">
          <MosqueSkylineSvg className="h-24 w-full object-cover" />
        </div>
        <div className="relative z-10">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#164e36] text-[#e5c983] border border-[#d4ae5c]/30">
            <Mail className="h-5 w-5" />
          </div>
          <h3 className="font-serif text-xl font-bold text-white leading-snug">
            {title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#d9e2dc]">
            {description}
          </p>

          {submitted ? (
            <div className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-[#144d35] px-4 py-3 text-xs font-medium text-[#e5c983] border border-[#d4ae5c]/40">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>JazakAllahu Khayran! You are subscribed.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5">
              <div className="flex overflow-hidden rounded-lg bg-white p-1 shadow-inner">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs text-[#1a2b22] placeholder:text-[#7c857e] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-[#d4ae5c] px-4 py-2 text-xs font-bold text-[#0c3b28] hover:bg-[#e5c983] transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
              {error && (
                <p className="mt-2 text-xs text-[#f6c478]">{error}</p>
              )}
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <section
      className={`relative overflow-hidden border-y ${
        isRoyal
          ? "bg-[#0B3048] border-[#154563]"
          : "bg-[#0c3b28] border-[#1a563d]"
      }`}
    >
      <div
        className={`pointer-events-none absolute left-0 bottom-0 w-72 ${
          isRoyal ? "text-[#B9F12F]/12" : "text-[#d4ae5c]/15"
        }`}
      >
        <MosqueSkylineSvg className="h-24 w-full" />
      </div>
      <div
        className={`pointer-events-none absolute right-0 bottom-0 w-72 ${
          isRoyal ? "text-[#B9F12F]/8" : "text-[#d4ae5c]/10"
        }`}
      >
        <MosqueSkylineSvg className="h-24 w-full scale-x-[-1]" />
      </div>
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-7 sm:px-6 lg:flex-row lg:px-8">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div
            className={`hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
              isRoyal
                ? "border-[#B9F12F]/45 bg-[#124261] text-[#B9F12F]"
                : "border-[#d4ae5c]/40 bg-[#144d35] text-[#e5c983]"
            }`}
          >
            <Mail className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F2F0E9]">
              {title}
            </h2>
            <p
              className={`mt-0.5 text-xs sm:text-sm ${
                isRoyal ? "text-[#d5e1e8]" : "text-[#d9e2dc]"
              }`}
            >
              {description}
            </p>
          </div>
        </div>

        <div className="w-full max-w-md">
          {submitted ? (
            <div
              className={`flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium border ${
                isRoyal
                  ? "bg-[#124261] text-[#B9F12F] border-[#B9F12F]/45"
                  : "bg-[#144d35] text-[#e5c983] border-[#d4ae5c]/40"
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>JazakAllahu Khayran! You have subscribed to updates.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="flex items-center overflow-hidden rounded-full bg-[#F2F0E9] p-1 shadow-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-[#0B3048] placeholder:text-[#4b6779] focus:outline-none"
                />
                <button
                  type="submit"
                  className={`shrink-0 rounded-full px-6 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    isRoyal
                      ? "bg-[#B9F12F] text-[#0B3048] hover:bg-[#caf855]"
                      : "bg-[#d4ae5c] text-[#0c3b28] hover:bg-[#e5c983]"
                  }`}
                >
                  Subscribe
                </button>
              </div>
              {error && (
                <p className="mt-1.5 text-center text-xs text-[#f6c478] lg:text-left lg:pl-4">
                  {error}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
