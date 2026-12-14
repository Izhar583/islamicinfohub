import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#d4ae5c] bg-[#0c3b28] text-[#e5c983] shadow-md">
        <BookOpen className="h-8 w-8" />
      </div>
      <h1 className="mt-6 font-serif text-3xl sm:text-4xl font-bold text-[#15281e]">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#5c6b62]">
        The page you are looking for may have moved or is not available. Explore
        our Quran, Hadith, Seerah, and Islamic History guides below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#0c3b28] px-6 py-2.5 text-sm font-semibold text-[#e5c983] hover:bg-[#134d35] transition-colors"
        >
          <span>Return Home</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 rounded-full border border-[#dfd7c2] bg-[#fdfbf7] px-6 py-2.5 text-sm font-semibold text-[#15281e] hover:border-[#0c3b28] transition-colors"
        >
          <span>Browse All Articles</span>
        </Link>
      </div>
    </div>
  );
}
