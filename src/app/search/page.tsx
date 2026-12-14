import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { ARTICLES, CATEGORIES } from "@/data/islamic-content";
import { SearchBar } from "@/components/SearchBar";

export const metadata: Metadata = {
  title: "Search Islamic Knowledge",
  description:
    "Search articles, topics, and answers across Quran, Hadith, Seerah, Islamic History, and Daily Duas.",
};

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim();
  const normalized = query.toLowerCase();

  const matchingCategories = query
    ? CATEGORIES.filter(
        (c) =>
          c.name.toLowerCase().includes(normalized) ||
          c.description.toLowerCase().includes(normalized)
      )
    : [];

  const matchingArticles = query
    ? ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(normalized) ||
          a.subtitle.toLowerCase().includes(normalized) ||
          a.categoryBadge.toLowerCase().includes(normalized) ||
          a.quickAnswer.body.toLowerCase().includes(normalized) ||
          a.sections.some(
            (s) =>
              s.title.toLowerCase().includes(normalized) ||
              s.paragraphs.some((p) => p.toLowerCase().includes(normalized))
          )
      )
    : ARTICLES;

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <SearchBar initialQuery={query} />
      </div>

      {query && (
        <p className="text-sm text-[#4f5e55]">
          Showing{" "}
          <strong className="text-[#15281e]">{matchingArticles.length}</strong>{" "}
          article{matchingArticles.length === 1 ? "" : "s"}
          {matchingCategories.length > 0 &&
            ` and ${matchingCategories.length} topic${
              matchingCategories.length === 1 ? "" : "s"
            }`}{" "}
          for <span className="font-semibold text-[#0c3b28]">“{query}”</span>
        </p>
      )}

      {matchingCategories.length > 0 && (
        <div>
          <h2 className="mb-3 font-serif text-xl font-bold text-[#15281e]">
            Matching Topics
          </h2>
          <div className="flex flex-wrap gap-3">
            {matchingCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#0c3b28] bg-[#e9f0e6] px-4 py-2 text-sm font-semibold text-[#0c3b28] hover:bg-[#0c3b28] hover:text-[#e5c983] transition-colors"
              >
                <span>{cat.name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {matchingArticles.length === 0 ? (
        <div className="rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-8 text-center">
          <Search className="mx-auto h-9 w-9 text-[#b68c36]" />
          <h2 className="mt-3 font-serif text-xl font-bold text-[#15281e]">
            No articles matched “{query}”
          </h2>
          <p className="mt-1.5 text-sm text-[#5c6b62]">
            Try searching for Surah Al-Fatihah, Ayatul Kursi, Salah, Ramadan,
            Kaabah, or Hadith.
          </p>
          <Link
            href="/articles"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0c3b28] px-5 py-2 text-sm font-semibold text-[#e5c983] hover:bg-[#134d35]"
          >
            Browse All Articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {matchingArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm hover:shadow-md transition-all"
            >
              <Link
                href={`/articles/${article.slug}`}
                className="relative h-44 w-full overflow-hidden"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded bg-[#0c3b28]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#e5c983]">
                  {article.categoryBadge}
                </span>
              </Link>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="font-serif text-lg font-bold leading-snug text-[#15281e] group-hover:text-[#0c3b28]">
                    <Link href={`/articles/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5c6b62] line-clamp-2">
                    {article.subtitle}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#efe9da] pt-2.5 text-[11px] text-[#6d7971]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-[#b68c36]" />
                    {article.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#b68c36]" />
                    {article.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage(props: PageProps<"/search">) {
  return (
    <div>
      <section className="islamic-pattern-bg border-b border-[#1c563d] text-white">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Search Islamic Knowledge
          </h1>
          <p className="mt-1.5 text-sm text-[#dce5df]">
            Find authentic articles, Tafsir guides, Hadith lessons, and daily
            Duas.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-8 text-center text-sm text-[#5c6b62]">
              Searching knowledge library...
            </div>
          }
        >
          <SearchResults searchParams={props.searchParams} />
        </Suspense>
      </section>
    </div>
  );
}
