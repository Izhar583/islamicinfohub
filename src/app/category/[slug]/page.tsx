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
  Sparkles,
} from "lucide-react";
import {
  ARTICLES,
  CATEGORIES,
  getArticlesByCategory,
  getCategoryBySlug,
  getPopularQuranArticles,
} from "@/data/islamic-content";
import { MosqueSkylineSvg, SectionHeading } from "@/components/BrandMark";
import { CategoryIcon } from "@/components/CategoryIcon";
import { PopularArticlesCard } from "@/components/PopularArticlesCard";
import { NewsletterForm } from "@/components/NewsletterForm";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata(
  props: PageProps<"/category/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.heroTitlePrefix} ${category.heroTitleHighlight}`,
    description: category.heroDescription,
  };
}

export default async function CategoryPage(
  props: PageProps<"/category/[slug]">
) {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    notFound();
  }

  const categoryArticles = getArticlesByCategory(category.slug);
  const featuredArticle = categoryArticles[0] ?? ARTICLES[0];
  const secondaryFeatured =
    categoryArticles.slice(1, 3).length >= 2
      ? categoryArticles.slice(1, 3)
      : [
          ...categoryArticles.slice(1),
          ...ARTICLES.filter((a) => a.category !== category.slug),
        ].slice(0, 2);

  const latestCategoryArticles =
    categoryArticles.length >= 3
      ? categoryArticles.slice(3, 6).length >= 3
        ? categoryArticles.slice(3, 6)
        : categoryArticles.slice(0, 3)
      : [
          ...categoryArticles,
          ...ARTICLES.filter((a) => a.category !== category.slug),
        ].slice(0, 3);

  const popularArticles =
    category.slug === "quran"
      ? getPopularQuranArticles().slice(0, 3)
      : [...categoryArticles, ...ARTICLES].slice(0, 3);

  return (
    <div>
      {/* Category Hero Banner */}
      <section className="relative overflow-hidden bg-[#072418] text-white">
        <Image
          src={category.image}
          alt={category.name}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#072418] via-[#0a3121]/85 to-[#072418]/25" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#d4e0d8]"
          >
            <Link href="/" className="hover:text-[#e5c983] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <Link
              href="/articles"
              className="hover:text-[#e5c983] transition-colors"
            >
              Islamic Knowledge
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#d4ae5c]" />
            <span className="font-semibold text-[#e5c983]">{category.name}</span>
          </nav>

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/20 px-3.5 py-1 text-xs font-semibold text-[#e5c983]">
              <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
              <span>{category.name}</span>
            </span>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-tight text-white">
              {category.heroTitlePrefix}{" "}
              <span className="text-[#e5c983]">
                {category.heroTitleHighlight}
              </span>
            </h1>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#e0eae3]">
              {category.heroDescription}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-xs font-medium text-[#e5c983]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" />
                {category.articleCountLabel}
              </span>
              <span className="h-3.5 w-px bg-white/25" />
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {category.taglineLabel}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Main Column */}
          <div className="lg:col-span-8 space-y-10">
            {/* Quran Al-Majeed Surah-by-Surah Spotlight (for Quran Category) */}
            {category.slug === "quran" && (
              <section className="overflow-hidden rounded-2xl border border-[#19533b] bg-[#0c3b28] p-6 text-white shadow-md">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16593d] px-3 py-1 text-[11px] font-semibold text-[#e5c983] border border-[#d4ae5c]/30">
                      <BookOpen className="h-3.5 w-3.5" />
                      Interactive Mushaf & Verse Reader
                    </span>
                    <h2 className="mt-2.5 font-serif text-2xl font-bold text-white">
                      Quran Al-Majeed — Read Surah by Surah
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#dce5df] max-w-xl">
                      Read all 114 Surahs in Uthmani Arabic, English & Urdu
                      translations, Ibn Kathir Tafsir, and verse-by-verse audio
                      recitation.
                    </p>
                  </div>
                  <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                    <Link
                      href="/quran"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d4ae5c] px-5 py-2.5 text-xs font-bold text-[#08291b] hover:bg-[#e5c983] transition-colors"
                    >
                      <span>Browse All 114 Surahs</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/quran/al-fatihah"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                    >
                      <span>Open Surah Al-Fatihah</span>
                    </Link>
                  </div>
                </div>
              </section>
            )}

            {/* Explore Topics Grid */}
            <section>
              <SectionHeading
                title={`Explore ${category.shortName} Topics`}
                subtitle={`Dive deeper into key areas of ${category.name}`}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {category.topics.map((topic) => (
                  <Link
                    key={topic.title}
                    href={topic.href}
                    className="group overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#0c3b28] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="relative h-28 w-full overflow-hidden">
                      <Image
                        src={topic.image}
                        alt={topic.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 260px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 px-3.5 py-3 text-white">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#16573c] text-[#e5c983]">
                          <CategoryIcon
                            name={topic.icon}
                            className="h-4 w-4"
                          />
                        </span>
                        <div className="min-w-0">
                          <h3 className="truncate font-serif text-sm font-bold text-white">
                            {topic.title}
                          </h3>
                          <p className="truncate text-[11px] text-[#c8d8ce]">
                            {topic.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d4ae5c]/50 text-[#e5c983] group-hover:bg-[#d4ae5c] group-hover:text-[#08291b] transition-colors">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Featured Category Articles */}
            <section>
              <SectionHeading
                title={`Featured ${category.shortName} Articles`}
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                {/* Large Feature Card */}
                <article className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-xl border border-[#dfd7c2] md:col-span-6 shadow-sm">
                  <Image
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061f15] via-[#08291b]/75 to-transparent" />

                  <div className="relative z-10 p-5">
                    <span className="inline-block rounded bg-[#16593d] px-2.5 py-0.5 text-[11px] font-semibold text-[#e5c983]">
                      {category.shortName}
                    </span>
                    <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-white">
                      <Link href={`/articles/${featuredArticle.slug}`}>
                        {featuredArticle.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#d9e2dc] line-clamp-2">
                      {featuredArticle.subtitle}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/15 pt-3">
                      <span className="text-[11px] text-[#d4e0d8]">
                        {featuredArticle.publishedAt} •{" "}
                        {featuredArticle.readTime}
                      </span>
                      <Link
                        href={`/articles/${featuredArticle.slug}`}
                        className="inline-flex items-center gap-1 rounded-full bg-[#d4ae5c] px-3 py-1 text-xs font-bold text-[#08291b] hover:bg-[#e5c983] transition-colors"
                      >
                        Read More
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>

                {/* Two Right Stacked Cards */}
                <div className="flex flex-col gap-4 md:col-span-6">
                  {secondaryFeatured.map((item) => (
                    <article
                      key={item.slug}
                      className="group flex flex-1 overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm hover:shadow-md transition-all"
                    >
                      <div className="relative w-32 sm:w-36 shrink-0 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="150px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 items-center justify-between gap-3 p-4">
                        <div>
                          <span className="inline-block rounded bg-[#0c3b28] px-2 py-0.5 text-[10px] font-semibold text-[#e5c983]">
                            {item.categoryBadge}
                          </span>
                          <h3 className="mt-1.5 font-serif text-base font-bold leading-snug text-[#15281e] group-hover:text-[#0c3b28]">
                            <Link href={`/articles/${item.slug}`}>
                              {item.shortTitle ?? item.title}
                            </Link>
                          </h3>
                          <div className="mt-2 flex items-center gap-1.5 text-xs text-[#6d7971]">
                            <Clock className="h-3 w-3 text-[#b68c36]" />
                            <span>{item.readTime}</span>
                          </div>
                        </div>

                        <Link
                          href={`/articles/${item.slug}`}
                          aria-label={`Open ${item.title}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0c3b28] text-white group-hover:bg-[#d4ae5c] group-hover:text-[#08291b] transition-colors"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Latest Category Articles */}
            <section>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-[#0c3b28]" />
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#15281e]">
                    Latest {category.shortName} Articles
                  </h2>
                </div>
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0c3b28] hover:text-[#b68c36] transition-colors"
                >
                  <span>View All Articles</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {latestCategoryArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
                  >
                    <Link
                      href={`/articles/${article.slug}`}
                      className="relative h-36 w-full overflow-hidden"
                    >
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 280px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <h3 className="font-serif text-base font-bold leading-snug text-[#15281e] group-hover:text-[#0c3b28]">
                          <Link href={`/articles/${article.slug}`}>
                            {article.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-xs text-[#5c6b62] line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-[#efe9da] pt-2.5 text-[11px] text-[#6d7971]">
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
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* At a Glance */}
            <div className="overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm">
              <div className="flex items-center gap-2 bg-[#0c3b28] px-4 py-3 text-white">
                <BookOpen className="h-4 w-4 text-[#e5c983]" />
                <h2 className="font-serif text-base font-bold">
                  {category.shortName} at a Glance
                </h2>
              </div>
              <ul className="divide-y divide-[#ece5d5] p-3">
                {category.atAGlance.map((item) => (
                  <li key={item.question}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-2.5 py-2.5 px-1 text-[13.5px] font-medium text-[#1f3328] hover:text-[#0c3b28] transition-colors"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#c8a355]" />
                      <span>{item.question}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verse Quote Card */}
            <div className="relative overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#08291b] p-6 text-center text-white shadow-sm">
              <Image
                src="/images/ramadan-crescent.jpg"
                alt="Inspirational Islamic quote backdrop"
                fill
                sizes="380px"
                className="object-cover opacity-35"
              />
              <div className="relative z-10 py-4">
                <p className="font-serif text-base italic leading-relaxed text-[#f7f4ec]">
                  {category.featuredQuote.text}
                </p>
                <p className="mt-3 text-xs font-semibold text-[#e5c983]">
                  — {category.featuredQuote.source}
                </p>
              </div>
            </div>

            {/* Popular Articles */}
            <PopularArticlesCard
              title={`Popular ${category.shortName} Articles`}
              articles={popularArticles}
            />

            {/* Stay Connected Newsletter Card */}
            <NewsletterForm
              variant="card"
              title="Stay Connected"
              description={`Get the latest ${category.shortName} articles and Islamic knowledge.`}
            />
          </aside>
        </div>
      </div>

      {/* Pre-Footer Trust Banner */}
      <section className="relative overflow-hidden bg-[#0c3b28] border-t border-[#1c563d]">
        <div className="pointer-events-none absolute left-0 bottom-0 w-72 text-[#d4ae5c]/15">
          <MosqueSkylineSvg className="h-24 w-full" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Knowledge with Care. References with Responsibility.
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-[#d9e2dc]">
              Trusted Islamic knowledge, based on authentic sources.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d4ae5c] px-5 py-2.5 text-sm font-semibold text-[#08291b] hover:bg-[#e5c983] transition-colors"
          >
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
