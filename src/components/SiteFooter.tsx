"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IslamInfoHubLogo } from "./BrandMark";

export function SiteFooter() {
  const pathname = usePathname();
  const isRoyal = pathname === "/";

  return (
    <footer
      className={
        isRoyal
          ? "bg-[#0B3048] text-[#F2F0E9]"
          : "bg-[#08291b] text-[#d9e2dc]"
      }
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-4">
            <Link href="/" className="inline-block">
              <IslamInfoHubLogo
                tagline="Explore. Learn. Grow."
                variant={isRoyal ? "royal" : "emerald"}
              />
            </Link>
            <div className="flex items-center gap-3 pt-1">
              {[
                {
                  name: "YouTube",
                  path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z",
                },
                {
                  name: "Facebook",
                  path: "M13.5 22v-8.8h3l.4-3.4h-3.4V7.6c0-1 .3-1.7 1.7-1.7h1.8V2.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.6H7v3.4h3V22h3.5z",
                },
                {
                  name: "X",
                  path: "M18.2 2H21l-6.6 7.5L22 22h-6l-4.7-6.2L5.9 22H3.1l7-8L2.8 2h6.1l4.3 5.7L18.2 2zm-1 18h1.7L7.9 3.9H6.1L17.2 20z",
                },
                {
                  name: "Instagram",
                  path: "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
                },
              ].map((social) => (
                <Link
                  key={social.name}
                  href="/about#contact"
                  aria-label={social.name}
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                    isRoyal
                      ? "border-[#1b5073] bg-[#124261] text-[#B9F12F] hover:bg-[#B9F12F] hover:text-[#0B3048]"
                      : "border-[#1f5c41] bg-[#0e3927] text-[#e5c983] hover:bg-[#d4ae5c] hover:text-[#08291b]"
                  }`}
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
            <div>
              <h3 className="font-semibold text-[#e5c983] mb-3">Explore</h3>
              <ul className="space-y-2 text-[#d9e2dc]/90">
                <li>
                  <Link href="/" className="hover:text-[#e5c983] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/articles"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Islamic Knowledge
                  </Link>
                </li>
                <li>
                  <Link
                    href="/articles"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Latest Articles
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[#e5c983] mb-3">Categories</h3>
              <ul className="space-y-2 text-[#d9e2dc]/90">
                <li>
                  <Link
                    href="/quran"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Quran
                  </Link>
                </li>
                <li>
                  <Link
                    href="/hadith"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Hadith
                  </Link>
                </li>
                <li>
                  <Link
                    href="/seerah"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Seerah
                  </Link>
                </li>
                <li>
                  <Link
                    href="/history"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    History
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[#e5c983] mb-3">About</h3>
              <ul className="space-y-2 text-[#d9e2dc]/90">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#editorial-policy"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Editorial Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#authors"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Authors
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-[#e5c983] mb-3">Information</h3>
              <ul className="space-y-2 text-[#d9e2dc]/90">
                <li>
                  <Link
                    href="/about#contact"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#privacy"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#disclaimer"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Disclaimer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#terms"
                    className="hover:text-[#e5c983] transition-colors"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Ornate Dua Arch Frame */}
          <div className="lg:col-span-3 flex items-center lg:justify-end">
            <div
              className={`relative flex w-full max-w-[230px] flex-col items-center justify-center rounded-t-[70px] rounded-b-xl border px-5 py-6 text-center shadow-inner ${
                isRoyal
                  ? "border-[#B9F12F]/45 bg-[#0f3d5a]"
                  : "border-[#d4ae5c]/45 bg-[#0a3121]"
              }`}
            >
              <div
                className={`mb-1.5 text-xs tracking-widest ${
                  isRoyal ? "text-[#B9F12F]" : "text-[#d4ae5c]"
                }`}
              >
                ✦ ✦ ✦
              </div>
              <p
                className={`font-serif text-[13px] italic leading-relaxed ${
                  isRoyal ? "text-[#F2F0E9]" : "text-[#e5c983]"
                }`}
              >
                May Allah increase us in knowledge and guide us always. Ameen.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div
        className={`border-t ${
          isRoyal
            ? "border-[#154563] bg-[#072133]"
            : "border-[#144731] bg-[#051d13]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3.5 text-xs text-[#b8c6be] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2025 IslamInfoHub.com. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/about#editorial-standards"
              className="hover:text-[#e5c983] transition-colors"
            >
              Editorial Standards
            </Link>
            <span className="text-[#2f664b]">|</span>
            <Link
              href="/about#correction-policy"
              className="hover:text-[#e5c983] transition-colors"
            >
              Correction Policy
            </Link>
            <span className="text-[#2f664b]">|</span>
            <Link
              href="/articles"
              className="hover:text-[#e5c983] transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
