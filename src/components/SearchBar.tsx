"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function SearchBar({
  initialQuery = "",
  placeholder = "What would you like to learn about Islam?",
  className = "",
  themeVariant = "emerald",
}: {
  initialQuery?: string;
  placeholder?: string;
  className?: string;
  themeVariant?: "emerald" | "royal";
}) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();
  const isRoyal = themeVariant === "royal";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full items-center overflow-hidden rounded-full border p-1.5 shadow-lg ${
        isRoyal
          ? "border-[#0B3048]/15 bg-[#F2F0E9]"
          : "border-[#dfd7c2] bg-[#fdfbf7]"
      } ${className}`}
    >
      <div className="flex flex-1 items-center gap-2.5 pl-4">
        <Search
          className={`h-4 w-4 shrink-0 ${
            isRoyal ? "text-[#0B3048]" : "text-[#7c857e]"
          }`}
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Search Islamic knowledge"
          className={`w-full bg-transparent py-1.5 text-sm focus:outline-none ${
            isRoyal
              ? "text-[#0B3048] placeholder:text-[#456377]"
              : "text-[#1a2b22] placeholder:text-[#6f7b73]"
          }`}
        />
      </div>
      <button
        type="submit"
        className={`shrink-0 rounded-full px-6 py-2 text-sm font-semibold transition-colors cursor-pointer ${
          isRoyal
            ? "bg-[#B9F12F] text-[#0B3048] hover:bg-[#caf855]"
            : "bg-[#d4ae5c] text-[#0c3b28] hover:bg-[#e5c983]"
        }`}
      >
        Search
      </button>
    </form>
  );
}
