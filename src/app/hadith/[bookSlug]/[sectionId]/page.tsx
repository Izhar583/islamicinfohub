import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { HADITH_BOOKS, getHadithBook } from "@/data/hadith-books";
import { fetchHadithSection } from "@/lib/hadith-api";
import { HadithChapterClient } from "@/components/HadithChapterClient";

export function generateStaticParams() {
  return HADITH_BOOKS.slice(0, 4).map((b) => ({
    bookSlug: b.slug,
    sectionId: b.sections[0]?.id ?? "1",
  }));
}

export async function generateMetadata(
  props: PageProps<"/hadith/[bookSlug]/[sectionId]">
): Promise<Metadata> {
  const { bookSlug, sectionId } = await props.params;
  const book = getHadithBook(bookSlug);
  const sec = book?.sections.find((s) => s.id === sectionId);
  if (!book) return { title: "Hadith Not Found" };

  return {
    title: `${sec ? `${sec.id}. ${sec.title}` : `Chapter ${sectionId}`} — ${
      book.name
    }`,
    description: `Read authentic Hadiths from ${book.name}, ${
      sec?.title ?? `Chapter ${sectionId}`
    }, in Arabic, English, and Urdu.`,
  };
}

async function ChapterContent({
  bookSlug,
  sectionId,
}: {
  bookSlug: string;
  sectionId: string;
}) {
  const book = getHadithBook(bookSlug);
  if (!book) notFound();

  const section = await fetchHadithSection(bookSlug, sectionId, {
    hasArabic: book.hasArabic,
    hasUrdu: book.hasUrdu,
  });

  return <HadithChapterClient book={book} section={section} />;
}

export default async function HadithChapterPage(
  props: PageProps<"/hadith/[bookSlug]/[sectionId]">
) {
  const { bookSlug, sectionId } = await props.params;
  const book = getHadithBook(bookSlug);
  if (!book) notFound();

  const secMeta = book.sections.find((s) => s.id === sectionId);
  if (!secMeta) notFound();

  return (
    <div>
      <section className="islamic-pattern-bg border-b border-[#1c563d] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[#d4e0d8]"
          >
            <Link href="/" className="hover:text-[#e5c983]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <Link href="/hadith" className="hover:text-[#e5c983]">
              Hadith Books
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <Link
              href={`/hadith/${book.slug}`}
              className="hover:text-[#e5c983]"
            >
              {book.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <span className="font-semibold text-[#e5c983]">
              {secMeta.id}. {secMeta.title}
            </span>
          </nav>

          <h1 className="font-serif text-2xl sm:text-3xl font-bold">
            {secMeta.id}. {secMeta.title}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#dce5df]">
            {book.name} ({book.arabicTitle}) •{" "}
            {secMeta.first > 0
              ? `Hadith ${secMeta.first} to ${secMeta.last}`
              : "Complete Narrations"}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-10 text-center text-sm text-[#5c6b62]">
              Loading Hadiths from {book.name}...
            </div>
          }
        >
          <ChapterContent bookSlug={bookSlug} sectionId={sectionId} />
        </Suspense>
      </section>
    </div>
  );
}
