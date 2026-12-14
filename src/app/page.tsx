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
    <div className="bg-[#F2F0E9] text-[#0B3048]">
      {/* Hero Section — Deep Midnight Teal, Soft Pearl & Vibrant Neon Lime */}
      <section className="relative bg-[#0B3048] pb-12 sm:pb-14">
        <div className="relative overflow-hidden">
          <Image
            src="/images/hero-nabawi.jpg"
            alt="Masjid al-Nabawi in Madinah at golden hour"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#072133] via-[#0B3048]/88 to-[#0B3048]/30" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B3048] to-transparent" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
            <div className="max-w-2xl">
              {/* Arabic Calligraphy Accent */}
              <div className="mb-3 inline-flex items-center gap-3 rounded-full border border-[#B9F12F]/40 bg-[#072133]/80 px-4 py-1.5 backdrop-blur-xs">
                <span className="font-arabic text-2xl sm:text-3xl leading-none text-[#B9F12F]">
                  مُحَمَّدٌ ﷺ
                </span>
                <span className="h-4 w-px bg-[#B9F12F]/40" />
                <span className="text-xs font-medium tracking-wide text-[#F2F0E9]">
                  Authentic Islamic Education
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.15] text-[#F2F0E9]">
                Explore Islam. Understand Its Teachings.{" "}
                <span className="block text-[#B9F12F] mt-1">
                  Strengthen Your Knowledge.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#F2F0E9]/85">
                Discover carefully researched Islamic articles covering the
                Quran, Authentic Hadith, the life of Prophet Muhammad ﷺ, Islamic
                history, and everyday Muslim life.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/quran"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B9F12F] px-6 py-2.5 text-sm font-bold text-[#0B3048] shadow-md hover:bg-[#caf855] transition-colors"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read Quran Al-Majeed</span>
                </Link>
                <Link
                  href="/hadith"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B9F12F]/60 bg-[#072133]/75 px-6 py-2.5 text-sm font-semibold text-[#F2F0E9] hover:bg-[#124261] hover:text-[#B9F12F] transition-colors"
                >
                  <span>Browse Hadith Books</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Search Bar bridging Hero & Content */}
        <div className="relative z-20 mx-auto -mt-7 max-w-2xl px-4">
          <SearchBar themeVariant="royal" />
        </div>
      </section>

      {/* Explore Islamic Knowledge — 6 Primary Portal Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading title="Explore Islamic Knowledge" variant="royal" />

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
                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#0B3048]/15 bg-[#0B3048] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B9F12F] hover:shadow-lg"
              >
                <div className="relative h-32 w-full overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 17vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3048] via-transparent to-black/15" />
                </div>

                <div className="relative flex flex-1 flex-col items-center px-3 pb-4 pt-6 text-center text-[#F2F0E9]">
                  <div className="absolute -top-6 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#B9F12F] bg-[#072133] text-[#B9F12F] shadow-md group-hover:bg-[#B9F12F] group-hover:text-[#0B3048] transition-colors">
                    <CategoryIcon name={category.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#F2F0E9]">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-[#F2F0E9]/80">
                    {category.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Verse of the Day */}
      <VerseOfTheDay themeVariant="royal" />

      {/* Featured Islamic Knowledge */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <SectionHeading title="Featured Islamic Knowledge" variant="royal" />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Large Left Featured Card */}
          <div className="lg:col-span-6">
            <article className="group relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-[#0B3048]/15 shadow-md">
              <Image
                src={mainFeatured.image}
                alt={mainFeatured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#072133] via-[#0B3048]/80 to-transparent" />

              <div className="relative z-10 p-6 sm:p-7">
                <span className="inline-block rounded-md bg-[#124261] px-3 py-1 text-xs font-semibold tracking-wide text-[#B9F12F] border border-[#B9F12F]/35">
                  The Holy Quran
                </span>

                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold leading-tight text-[#F2F0E9]">
                  <Link
                    href={`/articles/${mainFeatured.slug}`}
                    className="hover:text-[#B9F12F] transition-colors"
                  >
                    {mainFeatured.title}
                  </Link>
                </h3>

                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#F2F0E9]/85">
                  {mainFeatured.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#F2F0E9]/85">
                    <span>{mainFeatured.author}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#B9F12F]" />
                      {mainFeatured.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#B9F12F]" />
                      {mainFeatured.readTime}
                    </span>
                  </div>

                  <Link
                    href={`/articles/${mainFeatured.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#B9F12F] px-4 py-1.5 text-xs font-bold text-[#0B3048] hover:bg-[#caf855] transition-colors"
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
                className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#0B3048]/12 bg-white/85 shadow-sm transition-all hover:border-[#0B3048] hover:shadow-md sm:flex-row"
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
                    <span className="inline-block rounded bg-[#0B3048] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#B9F12F]">
                      {item.categoryBadge}
                    </span>
                    <h3 className="mt-2 font-serif text-lg sm:text-xl font-bold leading-snug text-[#0B3048] group-hover:text-[#124261]">
                      <Link href={`/articles/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p className="mt-1 text-sm text-[#35566c] line-clamp-2">
                      {item.excerpt}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-xs text-[#4b6779]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#0B3048]" />
                        {item.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#0B3048]" />
                        {item.readTime}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/articles/${item.slug}`}
                    aria-label={`Read ${item.title}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B3048] text-[#F2F0E9] group-hover:bg-[#B9F12F] group-hover:text-[#0B3048] transition-colors"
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
              className="overflow-hidden rounded-xl border border-[#0B3048]/12 bg-white/85 shadow-sm"
            >
              <Link
                href={dir.slug}
                className="flex items-center gap-2.5 bg-[#0B3048] px-4 py-3 text-[#F2F0E9] hover:bg-[#124261] transition-colors"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#124261] text-[#B9F12F]">
                  <CategoryIcon name={dir.icon} className="h-4 w-4" />
                </span>
                <h3 className="font-serif text-lg font-bold">{dir.title}</h3>
              </Link>

              <div className="flex flex-col sm:flex-row gap-4 p-4 items-stretch">
                <Link
                  href={dir.slug}
                  className="relative h-32 w-full sm:h-auto sm:w-32 shrink-0 overflow-hidden rounded-lg border border-[#0B3048]/12"
                >
                  <Image
                    src={dir.image}
                    alt={dir.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 130px"
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>

                <ul className="flex-1 divide-y divide-[#0B3048]/10">
                  {dir.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="flex items-center gap-2 py-2 text-[13.5px] font-medium text-[#0B3048] hover:text-[#124261] transition-colors first:pt-0.5"
                      >
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#6e9c11]" />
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
          variant="royal"
        />
        <ZakatCalculator compact themeVariant="royal" />
      </section>

      {/* Latest Articles + Knowledge with Care */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Latest Articles */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-5 w-5 text-[#0B3048]" />
                <h2 className="font-serif text-2xl font-bold text-[#0B3048]">
                  Latest Articles
                </h2>
              </div>
              <Link
                href="/articles"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#0B3048] hover:text-[#124261] transition-colors"
              >
                <span>View All Articles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {latestArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#0B3048]/12 bg-white/85 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0B3048] hover:shadow-md"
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
                    <h3 className="font-serif text-[15px] font-bold leading-snug text-[#0B3048] group-hover:text-[#124261]">
                      <Link href={`/articles/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#0B3048]/10 pt-2.5 text-[11px] text-[#4b6779]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#0B3048]" />
                        {article.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#0B3048]" />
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
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#0B3048]/15 bg-white/80 p-5 shadow-sm">
              <div>
                <h2 className="font-serif text-lg font-bold text-[#0B3048]">
                  Knowledge with Care. References with Responsibility.
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#35566c]">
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
                      className="group flex flex-col items-center rounded-lg bg-[#F2F0E9] p-2.5 border border-[#0B3048]/12 hover:border-[#0B3048] transition-colors"
                    >
                      <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B3048] text-[#B9F12F] group-hover:bg-[#B9F12F] group-hover:text-[#0B3048] transition-colors">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-[11px] font-semibold leading-tight text-[#0B3048]">
                        {pillar.label}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-[#0B3048]/10 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#35566c]">
                  <UserCheck className="h-3.5 w-3.5 text-[#0B3048]" />
                  Verified Classical Sources
                </span>
                <Link
                  href="/about"
                  className="font-semibold text-[#0B3048] hover:text-[#124261] hover:underline"
                >
                  Our Standards →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-Footer Horizontal Newsletter Banner */}
      <NewsletterForm variant="horizontal" themeVariant="royal" />
    </div>
  );
}
