import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookMarked, ChevronRight } from "lucide-react";
import { HADITH_BOOKS, getHadithBook } from "@/data/hadith-books";
import { HadithBookSectionsClient } from "@/components/HadithChapterClient";

export function generateStaticParams() {
  return HADITH_BOOKS.map((b) => ({ bookSlug: b.slug }));
}

export async function generateMetadata(
  props: PageProps<"/hadith/[bookSlug]">
): Promise<Metadata> {
  const { bookSlug } = await props.params;
  const book = getHadithBook(bookSlug);
  if (!book) return { title: "Hadith Book Not Found" };

  return {
    title: `${book.name} — All Chapters`,
    description: book.description,
  };
}

export default async function HadithBookPage(
  props: PageProps<"/hadith/[bookSlug]">
) {
  const { bookSlug } = await props.params;
  const book = getHadithBook(bookSlug);
  if (!book) notFound();

  return (
    <div>
      <section className="islamic-pattern-bg border-b border-[#1c563d] text-white">
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#d4e0d8]"
          >
            <Link href="/" className="hover:text-[#e5c983] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <Link
              href="/hadith"
              className="hover:text-[#e5c983] transition-colors"
            >
              Hadith Books
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <span className="font-semibold text-[#e5c983]">{book.name}</span>
          </nav>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/15 px-3 py-1 text-xs font-semibold text-[#e5c983]">
                <BookMarked className="h-3.5 w-3.5" />
                <span>{book.categoryGroup}</span>
              </span>
              <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl font-bold">
                {book.name}{" "}
                <span className="font-arabic text-[#e5c983] font-normal ml-2">
                  {book.arabicTitle}
                </span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#dce5df]">
                {book.compiler} ({book.era}) — {book.description}
              </p>
            </div>

            {book.sections[0] && (
              <Link
                href={`/hadith/${book.slug}/${book.sections[0].id}`}
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#d4ae5c] px-5 py-2.5 text-xs font-bold text-[#08291b] hover:bg-[#e5c983] transition-colors"
              >
                Start Chapter {book.sections[0].id}
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <HadithBookSectionsClient book={book} />
      </section>
    </div>
  );
}
