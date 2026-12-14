import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { ARTICLES, CATEGORIES } from "@/data/islamic-content";
import { SearchBar } from "@/components/SearchBar";

export const metadata: Metadata = {
  title: "All Islamic Articles",
  description:
    "Browse all carefully researched Islamic educational articles on Quran, Hadith, Seerah, Islamic History, Duas, and Islamic Lifestyle.",
};

export default function AllArticlesPage() {
  return (
    <div>
      {/* Header Banner */}
      <section className="islamic-pattern-bg border-b border-[#1c563d] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/15 px-3 py-1 text-xs font-semibold text-[#e5c983]">
              Knowledge Library
            </span>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-bold">
              All Islamic Articles
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#dce5df]">
              Explore our complete collection of source-based articles across
              Quran, Hadith, Seerah, Islamic History, Duas, and Daily Life.
            </p>
          </div>
          <div className="mt-6 max-w-xl">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="border-b border-[#dfd7c2] bg-[#fdfbf7]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold text-[#5c6b62] mr-1">
            Browse by Topic:
          </span>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="rounded-full border border-[#dfd7c2] bg-[#f7f4ec] px-3.5 py-1.5 text-xs font-semibold text-[#0c3b28] hover:border-[#0c3b28] hover:bg-[#0c3b28] hover:text-[#e5c983] transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href={`/articles/${article.slug}`}
                className="relative h-48 w-full overflow-hidden"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded bg-[#0c3b28]/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#e5c983]">
                  {article.categoryBadge}
                </span>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h2 className="font-serif text-xl font-bold leading-snug text-[#15281e] group-hover:text-[#0c3b28]">
                    <Link href={`/articles/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm text-[#5c6b62] line-clamp-2">
                    {article.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#efe9da] pt-3 text-xs text-[#6d7971]">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#b68c36]" />
                      {article.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#b68c36]" />
                      {article.readTime}
                    </span>
                  </div>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0c3b28] hover:text-[#b68c36]"
                  >
                    Read
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
