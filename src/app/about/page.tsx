import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Mail,
  RefreshCw,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us & Editorial Standards",
  description:
    "Learn about IslamInfoHub.com, our commitment to source-based Islamic educational content, editorial review standards, and contact details.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="islamic-pattern-bg border-b border-[#1c563d] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-[#d4ae5c]/40 bg-[#d4ae5c]/15 px-3 py-1 text-xs font-semibold text-[#e5c983]">
            About IslamInfoHub.com
          </span>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-bold">
            Knowledge with Care. References with Responsibility.
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#dce5df]">
            IslamInfoHub.com is dedicated to presenting clear, compassionate,
            and well-referenced educational articles on the Quran, Sunnah,
            Seerah, Islamic history, and daily Muslim life.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        {/* Four Pillars */}
        <section
          id="editorial-standards"
          className="scroll-mt-28 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              icon: BookOpen,
              title: "Source-Based Content",
              desc: "Every article cites the Holy Quran, authenticated Hadith collections, and established classical scholarship.",
            },
            {
              icon: Users,
              title: "Author Transparency",
              desc: "Clear attribution to our Islamic Research and Editorial Team with publication and update timestamps.",
            },
            {
              icon: RefreshCw,
              title: "Content Reviews",
              desc: "Articles undergo periodic review for accuracy, clarity, and respectful presentation.",
            },
            {
              icon: ShieldCheck,
              title: "Responsible Publishing",
              desc: "Educational guidance written carefully without sensationalism or unverified attributions.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 shadow-xs"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#e9f0e6] text-[#0c3b28]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-lg font-bold text-[#15281e]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4f5e55]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </section>

        {/* Detailed Sections */}
        <section
          id="editorial-policy"
          className="scroll-mt-28 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 space-y-3"
        >
          <h2 className="font-serif text-2xl font-bold text-[#15281e]">
            Editorial Policy
          </h2>
          <div className="gold-divider-rule" />
          <p className="text-sm leading-relaxed text-[#2c3e35]">
            Our editorial mission is to make authentic Islamic knowledge easy to
            read for lifelong learners around the world. Whenever Quranic verses
            or Prophetic narrations are quoted, we verify chapter/verse numbers
            and classical Hadith references (such as Sahih al-Bukhari, Sahih
            Muslim, and recognized Sunan compilations).
          </p>
        </section>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section
            id="authors"
            className="scroll-mt-28 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 space-y-3"
          >
            <h2 className="font-serif text-xl font-bold text-[#15281e]">
              Authors & Research Team
            </h2>
            <p className="text-sm leading-relaxed text-[#3a4a41]">
              Articles on IslamInfoHub.com are prepared by the IslamInfoHub
              Editorial Team—researchers, writers, and educators committed to
              faithfulness to classical sources and accessible English
              communication.
            </p>
          </section>

          <section
            id="correction-policy"
            className="scroll-mt-28 rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-6 space-y-3"
          >
            <h2 className="font-serif text-xl font-bold text-[#15281e]">
              Correction Policy
            </h2>
            <p className="text-sm leading-relaxed text-[#3a4a41]">
              We welcome constructive feedback from readers and scholars. If
              any citation, translation nuance, or typographical detail requires
              clarification, we promptly verify and update the page with a fresh
              revision date.
            </p>
          </section>
        </div>

        <section
          id="contact"
          className="scroll-mt-28 rounded-2xl border border-[#cfdcca] bg-[#e9f0e6] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0c3b28] text-[#e5c983]">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-[#15281e]">
                Contact Us
              </h2>
              <p className="mt-1 text-sm text-[#2c3e35]">
                Questions, topic suggestions, or editorial notes? Reach our team
                at{" "}
                <span className="font-semibold text-[#0c3b28]">
                  editorial@islaminfohub.com
                </span>
                .
              </p>
            </div>
          </div>
          <Link
            href="/articles"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0c3b28] px-5 py-2 text-xs font-semibold text-[#e5c983] hover:bg-[#134d35]"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Explore Articles</span>
          </Link>
        </section>

        {/* Privacy, Disclaimer, Terms */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3 text-sm">
          <div
            id="privacy"
            className="scroll-mt-28 rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-5"
          >
            <h3 className="font-serif text-lg font-bold text-[#15281e]">
              Privacy Policy
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4f5e55]">
              We respect reader privacy. Newsletter sign-ups are used solely to
              deliver new educational Islamic articles and are never sold or
              shared with third parties.
            </p>
          </div>
          <div
            id="disclaimer"
            className="scroll-mt-28 rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-5"
          >
            <h3 className="font-serif text-lg font-bold text-[#15281e]">
              Disclaimer
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4f5e55]">
              Content is provided for general Islamic education and reflection.
              For personal legal rulings (Fatwa), please consult a qualified
              local scholar.
            </p>
          </div>
          <div
            id="terms"
            className="scroll-mt-28 rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-5"
          >
            <h3 className="font-serif text-lg font-bold text-[#15281e]">
              Terms of Use
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4f5e55]">
              Articles may be read and shared for non-commercial educational
              benefit with clear attribution to IslamInfoHub.com.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
