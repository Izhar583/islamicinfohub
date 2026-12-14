import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  Lightbulb,
  RefreshCw,
  User,
} from "lucide-react";
import {
  ARTICLES,
  getArticleBySlug,
  getCategoryBySlug,
  getPopularQuranArticles,
} from "@/data/islamic-content";
import { PopularArticlesCard } from "@/components/PopularArticlesCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import {
  FaqAccordion,
  FullSurahToggle,
  OnThisPageSidebar,
  type TocItem,
} from "@/components/ArticleInteractive";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(
  props: PageProps<"/articles/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.subtitle,
  };
}

export default async function ArticleDetailPage(
  props: PageProps<"/articles/[slug]">
) {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const category = getCategoryBySlug(article.category);
  const popularArticles = getPopularQuranArticles();

  // Build ordered Table of Contents dynamically
  const tocItems: TocItem[] = [];
  let counter = 1;

  article.sections.slice(0, 2).forEach((sec) => {
    tocItems.push({ id: sec.id, label: sec.title, number: counter++ });
  });
  if (article.arabicFeature) {
    tocItems.push({
      id: "arabic-text-and-translation",
      label: article.arabicFeature.sectionTitle,
      number: counter++,
    });
  }
  if (article.verseBreakdown) {
    tocItems.push({
      id: "explanation-of-each-verse",
      label: article.verseBreakdown.title,
      number: counter++,
    });
  }
  article.sections.slice(2).forEach((sec) => {
    tocItems.push({ id: sec.id, label: sec.title, number: counter++ });
  });
  if (article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "FAQs", number: counter++ });
  }
  if (article.references.length > 0) {
    tocItems.push({ id: "references", label: "References", number: counter++ });
  }

  const firstSections = article.sections.slice(0, 2);
  const remainingSections = article.sections.slice(2);

  return (
    <div>
      {/* Article Header Hero */}
      <section className="relative overflow-hidden border-b border-[#dfd7c2] bg-[#f7f4ec]">
        {/* Right-side blended decorative image */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 md:block">
          <Image
            src={article.image}
            alt=""
            fill
            priority
            sizes="50vw"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f7f4ec] via-[#f7f4ec]/65 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#f7f4ec] via-transparent to-[#f7f4ec]/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#5c6b62]"
          >
            <Link href="/" className="hover:text-[#0c3b28] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#b68c36]" />
            <Link
              href="/articles"
              className="hover:text-[#0c3b28] transition-colors"
            >
              Islamic Knowledge
            </Link>
            {category && (
              <>
                <ChevronRight className="h-3.5 w-3.5 text-[#b68c36]" />
                <Link
                  href={`/category/${category.slug}`}
                  className="hover:text-[#0c3b28] transition-colors"
                >
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5 text-[#b68c36]" />
            <span className="font-medium text-[#15281e] truncate max-w-xs sm:max-w-md">
              {article.title}
            </span>
          </nav>

          <div className="max-w-2xl">
            <Link
              href={`/category/${article.category}`}
              className="inline-block rounded-full bg-[#0c3b28] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#e5c983] hover:bg-[#134d35] transition-colors"
            >
              {article.categoryBadge}
            </Link>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] text-[#15281e]">
              {article.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-[#3a4a41]">
              {article.subtitle}
            </p>

            {/* Author & Meta Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#dfd7c2] pt-4 text-xs text-[#4f5e55]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0c3b28] text-[#e5c983]">
                  <User className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-bold text-[#15281e]">
                    {article.author}
                  </div>
                  <div className="text-[11px] text-[#6d7971]">
                    {article.authorRole}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#b68c36]" />
                  <span>
                    Published: <strong>{article.publishedAt}</strong>
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="h-3.5 w-3.5 text-[#b68c36]" />
                  <span>
                    Updated: <strong>{article.updatedAt}</strong>
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#15281e]">
                  <Clock className="h-3.5 w-3.5 text-[#0c3b28]" />
                  <span>{article.readTime}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Right Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 8 Columns: Quick Answer + TOC + Body */}
          <article className="lg:col-span-8 space-y-8">
            {/* Quick Answer Box */}
            <div className="flex items-start gap-4 rounded-xl border border-[#c7d6c3] bg-[#e9f0e6] p-4 sm:p-5 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#135c3d] text-[#e5c983] shadow-xs">
                <Lightbulb className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-serif text-base sm:text-lg font-bold text-[#15281e]">
                  {article.quickAnswer.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#2c3e35]">
                  {article.quickAnswer.body}
                </p>
              </div>
            </div>

            {/* Inner Grid: Sticky TOC + Opening Sections & Arabic Box */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-start">
              <div className="md:col-span-4">
                <OnThisPageSidebar items={tocItems} />
              </div>

              <div className="md:col-span-8 space-y-6">
                {firstSections.map((sec) => (
                  <section
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-28 space-y-3"
                  >
                    <h2 className="font-serif text-2xl font-bold text-[#15281e]">
                      {sec.title}
                    </h2>
                    <div className="gold-divider-rule" />
                    {sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-[15.5px] leading-relaxed text-[#2a3b32]"
                      >
                        {p}
                      </p>
                    ))}
                  </section>
                ))}

                {/* Arabic Text and Translation Card */}
                {article.arabicFeature && (
                  <section
                    id="arabic-text-and-translation"
                    className="scroll-mt-28 space-y-3 pt-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[#c8a355] text-sm">✦</span>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#15281e]">
                        {article.arabicFeature.sectionTitle}
                      </h2>
                    </div>
                    <div className="gold-divider-rule" />

                    <div className="rounded-xl border border-[#dfd7c2] bg-[#f4efe2] px-5 py-6 text-center shadow-xs">
                      <p className="font-arabic text-3xl sm:text-4xl leading-loose text-[#15281e]">
                        {article.arabicFeature.arabic}
                      </p>
                      <p className="mt-3 text-sm sm:text-base italic font-medium text-[#2c3e35]">
                        {article.arabicFeature.translation}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#6d7971]">
                        {article.arabicFeature.citation}
                      </p>

                      {article.arabicFeature.fullSurahVerses && (
                        <FullSurahToggle
                          verses={article.arabicFeature.fullSurahVerses}
                        />
                      )}
                    </div>
                  </section>
                )}
              </div>
            </div>

            {/* Side-by-Side Image + Verse Breakdown */}
            {article.verseBreakdown && (
              <section
                id="explanation-of-each-verse"
                className="scroll-mt-28 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 sm:p-6 shadow-xs"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-center">
                  <div className="relative h-64 w-full overflow-hidden rounded-xl border border-[#dfd7c2] md:col-span-5 md:h-full md:min-h-[300px]">
                    <Image
                      src={article.secondaryImage ?? article.image}
                      alt={article.verseBreakdown.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover"
                    />
                  </div>

                  <div className="md:col-span-7 space-y-3">
                    <h2 className="font-serif text-2xl font-bold text-[#15281e]">
                      {article.verseBreakdown.title}
                    </h2>
                    <div className="gold-divider-rule" />
                    <p className="text-sm leading-relaxed text-[#4f5e55]">
                      {article.verseBreakdown.intro}
                    </p>

                    <ol className="space-y-2.5 pt-1">
                      {article.verseBreakdown.items.map((verse) => (
                        <li
                          key={verse.number}
                          className="flex items-start gap-3 text-sm leading-snug text-[#24382d]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#135c3d] text-[11px] font-bold text-white">
                            {verse.number}
                          </span>
                          <span>
                            <strong className="text-[#15281e]">
                              {verse.heading}
                            </strong>{" "}
                            – {verse.description}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </section>
            )}

            {/* Remaining Sections + Hadith Quote Callout */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-start">
              <div
                className={`space-y-6 ${
                  article.calloutQuote ? "md:col-span-7" : "md:col-span-12"
                }`}
              >
                {remainingSections.map((sec) => (
                  <section
                    key={sec.id}
                    id={sec.id}
                    className="scroll-mt-28 space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[#c8a355] text-sm">✦</span>
                      <h2 className="font-serif text-2xl font-bold text-[#15281e]">
                        {sec.title}
                      </h2>
                    </div>
                    <div className="gold-divider-rule" />
                    {sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-[15.5px] leading-relaxed text-[#2a3b32]"
                      >
                        {p}
                      </p>
                    ))}
                    {sec.bullets && (
                      <ul className="space-y-2.5 pt-1">
                        {sec.bullets.map((b) => (
                          <li
                            key={b.label}
                            className="flex items-start gap-2.5 rounded-lg border border-[#ebe4d3] bg-[#fdfbf7] p-3 text-sm text-[#2a3b32]"
                          >
                            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#0c3b28]" />
                            <span>
                              <strong className="text-[#15281e]">
                                {b.label}:
                              </strong>{" "}
                              {b.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {article.calloutQuote && (
                <div className="md:col-span-5">
                  <blockquote className="rounded-xl border border-[#cfdcca] bg-[#e9f0e6] p-6 shadow-xs">
                    <div className="font-serif text-4xl font-bold leading-none text-[#135c3d]">
                      “
                    </div>
                    <p className="mt-1 font-serif text-lg italic leading-relaxed text-[#15281e]">
                      {article.calloutQuote.text.replace(/^“|”$/g, "")}”
                    </p>
                    <footer className="mt-3 text-xs font-semibold text-[#4f5e55]">
                      — {article.calloutQuote.source}
                    </footer>
                  </blockquote>
                </div>
              )}
            </div>

            {/* FAQs Section */}
            {article.faqs.length > 0 && (
              <section id="faqs" className="scroll-mt-28 space-y-3 pt-2">
                <h2 className="font-serif text-2xl font-bold text-[#15281e]">
                  Frequently Asked Questions
                </h2>
                <div className="gold-divider-rule" />
                <FaqAccordion faqs={article.faqs} />
              </section>
            )}

            {/* References Section */}
            {article.references.length > 0 && (
              <section
                id="references"
                className="scroll-mt-28 rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 space-y-3"
              >
                <h2 className="font-serif text-xl font-bold text-[#15281e]">
                  Sources & References
                </h2>
                <ol className="list-decimal list-inside space-y-1.5 text-sm text-[#3a4a41]">
                  {article.references.map((ref) => (
                    <li key={ref}>{ref}</li>
                  ))}
                </ol>
              </section>
            )}
          </article>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <PopularArticlesCard
              title="Popular Quran Articles"
              articles={popularArticles}
            />

            <NewsletterForm
              variant="card"
              title="Stay Connected with IslamInfoHub"
              description="Receive new Islamic articles and updates in your inbox."
            />
          </aside>
        </div>
      </div>

      {/* Pre-Footer Continuation Banner */}
      <section className="islamic-pattern-bg border-t border-[#1c563d]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#d4ae5c]/40 bg-[#08291b] text-[#e5c983]">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                Continue Exploring {category?.name ?? "Islamic"} Knowledge
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-[#d9e2dc]">
                Discover more insightful articles on{" "}
                {category ? `the ${category.name}` : "Islamic teachings"}.
              </p>
            </div>
          </div>

          <Link
            href={`/category/${article.category}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d4ae5c] px-5 py-2.5 text-sm font-semibold text-[#08291b] hover:bg-[#e5c983] transition-colors"
          >
            <span>View Related Articles</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
