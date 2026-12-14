import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import {
  ARTICLES,
  CATEGORIES,
  TOPIC_DIRECTORIES,
  getArticleBySlug,
} from "@/data/islamic-content";
import { SectionHeading } from "@/components/BrandMark";
import { CategoryIcon } from "@/components/CategoryIcon";
import { SearchBar } from "@/components/SearchBar";
import { NewsletterForm } from "@/components/NewsletterForm";
import { VerseOfTheDay } from "@/components/VerseOfTheDay";
import { ZakatCalculator } from "@/components/ZakatCalculator";

export default function HomePage() {
  const mainFeatured =
    getArticleBySlug("meaning-of-surah-al-fatihah") ?? ARTICLES[0];
  const secondaryFeatured = [
    getArticleBySlug("life-and-character-of-prophet-muhammad") ?? ARTICLES[1],
    getArticleBySlug("history-of-the-kaabah") ?? ARTICLES[2],
  ];
  const latestArticles = [
    getArticleBySlug("importance-of-salah-in-islam") ?? ARTICLES[9],
    getArticleBySlug("ramadan-virtues-and-blessings") ?? ARTICLES[10],
    getArticleBySlug("the-power-of-dua") ?? ARTICLES[11],
    getArticleBySlug("islamic-manners-in-daily-life") ?? ARTICLES[12],
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#072418] pb-12 sm:pb-14">
        <div className="relative overflow-hidden">
          <Image
            src="/images/hero-nabawi.jpg"
            alt="Masjid al-Nabawi in Madinah at golden hour"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#072418] via-[#0a3221]/85 to-[#072418]/25" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#072418] to-transparent" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
            <div className="max-w-2xl">
              {/* Arabic Calligraphy Accent */}
              <div className="mb-3 inline-flex items-center gap-3 rounded-full border border-[#d4ae5c]/30 bg-[#072418]/65 px-4 py-1.5 backdrop-blur-xs">
                <span className="font-arabic text-2xl sm:text-3xl leading-none text-[#e5c983]">
                  مُحَمَّدٌ ﷺ
                </span>
                <span className="h-4 w-px bg-[#d4ae5c]/40" />
                <span className="text-xs font-medium tracking-wide text-[#f2ede0]">
                  Authentic Islamic Education
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] text-white">
                Explore Islam. Understand Its Teachings.{" "}
                <span className="block text-[#e5c983] mt-1">
                  Strengthen Your Knowledge.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#e6ece8]">
                Discover carefully researched Islamic articles covering the Quran,
                Authentic Hadith, the life of Prophet Muhammad ﷺ, Islamic history,
                and everyday Muslim life.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/quran"
                  className="inline-flex items-center gap-2 rounded-full bg-[#d4ae5c] px-6 py-2.5 text-sm font-semibold text-[#08291b] shadow-md hover:bg-[#e5c983] transition-colors"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read Quran Al-Majeed</span>
                </Link>
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4ae5c]/60 bg-[#08291b]/70 px-6 py-2.5 text-sm font-semibold text-[#e5c983] hover:bg-[#0c3b28] transition-colors"
                >
                  <span>Explore Islamic Knowledge</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Search Bar bridging Hero & Content */}
        <div className="relative z-20 mx-auto -mt-7 max-w-2xl px-4">
          <SearchBar />
        </div>
      </section>

      {/* Explore Islamic Knowledge — 6 Category Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading title="Explore Islamic Knowledge" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {CATEGORIES.map((category) => {
            const directHref =
              category.slug === "quran"
                ? "/quran"
                : category.slug === "hadith"
                ? "/hadith"
                : category.slug === "seerah"
                ? "/seerah"
                : category.slug === "history"
                ? "/history"
                : category.slug === "duas"
                ? "/duas"
                : "/lifestyle";

            return (
              <Link
                key={category.slug}
                href={directHref}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#0c3b28] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-32 w-full overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 17vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c3b28] via-transparent to-black/15" />
                </div>

                <div className="relative flex flex-1 flex-col items-center px-3 pb-4 pt-6 text-center text-white">
                  <div className="absolute -top-6 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#d4ae5c] bg-[#08291b] text-[#e5c983] shadow-md group-hover:bg-[#d4ae5c] group-hover:text-[#08291b] transition-colors">
                    <CategoryIcon name={category.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-white">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-[#d4e0d8]">
                    {category.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Verse of the Day */}
      <VerseOfTheDay />

      {/* Featured Islamic Knowledge */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <SectionHeading title="Featured Islamic Knowledge" />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Large Left Featured Card */}
          <div className="lg:col-span-6">
            <article className="group relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-[#dfd7c2] shadow-md">
              <Image
                src={mainFeatured.image}
                alt={mainFeatured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061f15] via-[#08291b]/75 to-transparent" />

              <div className="relative z-10 p-6 sm:p-7">
                <span className="inline-block rounded-md bg-[#16593d] px-3 py-1 text-xs font-semibold tracking-wide text-[#e5c983] border border-[#d4ae5c]/30">
                  The Holy Quran
                </span>

                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold leading-tight text-white">
                  <Link
                    href={`/articles/${mainFeatured.slug}`}
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    {mainFeatured.title}
                  </Link>
                </h3>

                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#dce5df]">
                  {mainFeatured.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#d4e0d8]">
                    <span>{mainFeatured.author}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#d4ae5c]" />
                      {mainFeatured.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#d4ae5c]" />
                      {mainFeatured.readTime}
                    </span>
                  </div>

                  <Link
                    href={`/articles/${mainFeatured.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#d4ae5c] px-4 py-1.5 text-xs font-bold text-[#08291b] hover:bg-[#e5c983] transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Right Stacked Featured Cards */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {secondaryFeatured.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm transition-all hover:shadow-md sm:flex-row"
              >
                <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:w-52">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 210px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <span className="inline-block rounded bg-[#0c3b28] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#e5c983]">
                      {item.categoryBadge}
                    </span>
                    <h3 className="mt-2 font-serif text-lg sm:text-xl font-bold leading-snug text-[#15281e] group-hover:text-[#0c3b28]">
                      <Link href={`/articles/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p className="mt-1 text-sm text-[#5c6b62] line-clamp-2">
                      {item.excerpt}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-xs text-[#6d7971]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#b68c36]" />
                        {item.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#b68c36]" />
                        {item.readTime}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/articles/${item.slug}`}
                    aria-label={`Read ${item.title}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0c3b28] text-white group-hover:bg-[#d4ae5c] group-hover:text-[#08291b] transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Three Topic Directory Panels */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TOPIC_DIRECTORIES.map((dir) => (
            <div
              key={dir.title}
              className="overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm"
            >
              <Link
                href={dir.slug}
                className="flex items-center gap-2.5 bg-[#0c3b28] px-4 py-3 text-white hover:bg-[#134d35] transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#16573c] text-[#e5c983]">
                  <CategoryIcon name={dir.icon} className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-lg font-bold">{dir.title}</h3>
              </Link>

              <div className="flex flex-col sm:flex-row gap-4 p-4 items-stretch">
                <Link
                  href={dir.slug}
                  className="relative h-32 w-full sm:h-auto sm:w-32 shrink-0 overflow-hidden rounded-lg border border-[#dfd7c2]"
                >
                  <Image
                    src={dir.image}
                    alt={dir.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 130px"
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <ul className="flex-1 divide-y divide-[#ece5d5]">
                  {dir.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 py-2 text-[13.5px] font-medium text-[#24382d] hover:text-[#0c3b28] transition-colors first:pt-0.5"
                      >
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#b68c36]" />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Zakat Calculator */}
      <section
        id="zakat-calculator"
        className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <SectionHeading
          title="Zakat Calculator"
          subtitle="Calculate your annual 2.5% Zakat accurately using Silver or Gold Nisab"
        />
        <ZakatCalculator compact />
      </section>

      {/* Latest Articles + Knowledge with Care */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Latest Articles */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#0c3b28]" />
                <h2 className="font-serif text-2xl font-bold text-[#15281e]">
                  Latest Articles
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {latestArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Link
                    href={`/articles/${article.slug}`}
                    className="relative h-32 w-full overflow-hidden"
                  >
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 220px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-3.5">
                    <h3 className="font-serif text-[15px] font-bold leading-snug text-[#15281e] group-hover:text-[#0c3b28]">
                      <Link href={`/articles/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#efe9da] pt-2.5 text-[11px] text-[#6d7971]">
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
          </div>

          {/* Editorial Trust Card */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#dfd7c2] bg-[#f3efe3] p-5 shadow-sm">
              <div>
                <h2 className="font-serif text-lg font-bold text-[#15281e]">
                  Knowledge with Care. References with Responsibility.
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#4f5e55]">
                  IslamInfoHub aims to provide accessible Islamic educational
                  content supported by reliable references and responsible
                  research.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 text-center">
                {[
                  { icon: BookOpen, label: "Source-based content" },
                  { icon: Users, label: "Author transparency" },
                  { icon: RefreshCw, label: "Content reviews" },
                  { icon: ShieldCheck, label: "Responsible publishing" },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <Link
                      key={pillar.label}
                      href="/about#editorial-standards"
                      className="group flex flex-col items-center rounded-lg bg-[#fdfbf7] p-2.5 border border-[#e3dcc9] hover:border-[#0c3b28] transition-colors"
                    >
                      <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#e9f0e6] text-[#0c3b28] group-hover:bg-[#0c3b28] group-hover:text-[#e5c983] transition-colors">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-[11px] font-semibold leading-tight text-[#24382d]">
                        {pillar.label}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-[#dfd7c2] flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#5c6b62]">
                  <UserCheck className="h-3.5 w-3.5 text-[#0c3b28]" />
                  Verified Classical Sources
                </span>
                <Link
                  href="/about"
                  className="font-semibold text-[#0c3b28] hover:underline"
                >
                  Our Standards →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Footer Horizontal Newsletter Banner */}
      <NewsletterForm variant="horizontal" />
    </div>
  );
}
