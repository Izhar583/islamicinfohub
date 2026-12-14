"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpen,
  ChevronDown,
  Menu,
  Moon,
  Search,
  X,
} from "lucide-react";
import { IslamInfoHubLogo } from "./BrandMark";

interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface NavItem {
  label: string;
  href: string;
  matchPrefix?: string;
  dropdown?: NavDropdownItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Islamic Knowledge",
    href: "/lifestyle",
    matchPrefix: "/lifestyle",
    dropdown: [
      {
        label: "Quran Al-Majeed (114 Surahs)",
        href: "/quran",
        description: "Read & listen Surah by Surah",
      },
      {
        label: "Authentic Hadith Books",
        href: "/hadith",
        description: "Bukhari, Muslim, Abu Dawood & more",
      },
      {
        label: "Seerah of Prophet Muhammad ﷺ",
        href: "/seerah",
        description: "Chronological Prophetic biography",
      },
      {
        label: "Islamic History",
        href: "/history",
        description: "Sacred sanctuaries, Caliphs & heritage",
      },
      {
        label: "Duas & Supplications",
        href: "/duas",
        description: "Daily Duas & Digital Tasbih",
      },
      {
        label: "Islamic Lifestyle & Worship",
        href: "/lifestyle",
        description: "Five Pillars, Wudu, Salah & Adab",
      },
      {
        label: "Zakat Calculator",
        href: "/zakat",
        description: "Calculate 2.5% annual Zakat",
      },
      {
        label: "Articles & Guides",
        href: "/articles",
        description: "In-depth editorial guides",
      },
    ],
  },
  {
    label: "Quran",
    href: "/quran",
    matchPrefix: "/quran",
    dropdown: [
      { label: "Quran Al-Majeed (114 Surahs)", href: "/quran" },
      { label: "Read Surah Al-Fatihah (1)", href: "/quran/al-fatihah" },
      { label: "Read Surah Al-Baqarah (2)", href: "/quran/al-baqarah" },
      { label: "Read Surah Ya-Sin (36)", href: "/quran/ya-sin" },
      { label: "Read Surah Ar-Rahman (55)", href: "/quran/ar-rahman" },
      { label: "Read Surah Al-Mulk (67)", href: "/quran/al-mulk" },
    ],
  },
  {
    label: "Hadith",
    href: "/hadith",
    matchPrefix: "/hadith",
    dropdown: [
      { label: "All Hadith Books (10 Collections)", href: "/hadith" },
      { label: "Sahih al-Bukhari", href: "/hadith/bukhari" },
      { label: "Sahih Muslim", href: "/hadith/muslim" },
      { label: "Sunan Abi Dawood", href: "/hadith/abudawud" },
      { label: "Jami‘ at-Tirmidhi", href: "/hadith/tirmidhi" },
      { label: "40 Hadith Imam al-Nawawi", href: "/hadith/nawawi" },
    ],
  },
  {
    label: "Seerah",
    href: "/seerah",
    matchPrefix: "/seerah",
    dropdown: [
      { label: "Chronological Seerah", href: "/seerah" },
      { label: "Life & Character Articles", href: "/category/seerah" },
    ],
  },
  {
    label: "History",
    href: "/history",
    matchPrefix: "/history",
    dropdown: [
      { label: "Islamic History & Heritage", href: "/history" },
      { label: "Three Sacred Sanctuaries", href: "/history#sacred-sanctuaries" },
      { label: "Rightly Guided Caliphs", href: "/history#rashidun" },
    ],
  },
  {
    label: "Duas",
    href: "/duas",
    matchPrefix: "/duas",
    dropdown: [
      { label: "Duas & Adhkar Library", href: "/duas" },
      { label: "Islamic Lifestyle & Salah", href: "/lifestyle" },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    matchPrefix: "/about",
  },
];

function SocialIcons() {
  return (
    <div className="flex items-center gap-2.5 text-[#d4ae5c]">
      <Link
        href="/about#contact"
        aria-label="YouTube"
        className="hover:text-white transition-colors"
      >
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      </Link>
      <Link
        href="/about#contact"
        aria-label="Facebook"
        className="hover:text-white transition-colors"
      >
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M13.5 22v-8.8h3l.4-3.4h-3.4V7.6c0-1 .3-1.7 1.7-1.7h1.8V2.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.6H7v3.4h3V22h3.5z" />
        </svg>
      </Link>
      <Link
        href="/about#contact"
        aria-label="X"
        className="hover:text-white transition-colors"
      >
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18.2 2H21l-6.6 7.5L22 22h-6l-4.7-6.2L5.9 22H3.1l7-8L2.8 2h6.1l4.3 5.7L18.2 2zm-1 18h1.7L7.9 3.9H6.1L17.2 20z" />
        </svg>
      </Link>
      <Link
        href="/about#contact"
        aria-label="Instagram"
        className="hover:text-white transition-colors"
      >
        <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.4 5.6 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.6 18.4 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
        </svg>
      </Link>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const isNavActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    if (item.label === "Quran") {
      return (
        pathname.startsWith("/quran") ||
        pathname.startsWith("/category/quran")
      );
    }
    if (item.matchPrefix) return pathname.startsWith(item.matchPrefix);
    return pathname === item.href;
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchModalOpen(false);
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/search");
    }
  };

  const isRoyal = pathname === "/";

  return (
    <header className="sticky top-0 z-40 shadow-md">
      {/* Top Utility Bar */}
      <div
        className={`border-b text-xs ${
          isRoyal
            ? "bg-[#072133] border-[#154563] text-[#F2F0E9]"
            : "bg-[#072418] border-[#144731] text-[#dfd5ba]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 truncate">
            <BookOpen
              className={`h-3.5 w-3.5 shrink-0 ${
                isRoyal ? "text-[#B9F12F]" : "text-[#d4ae5c]"
              }`}
            />
            <span className="truncate font-medium tracking-wide">
              Islamic Knowledge{" "}
              <span
                className={`mx-1 ${
                  isRoyal ? "text-[#B9F12F]" : "text-[#d4ae5c]"
                }`}
              >
                •
              </span>{" "}
              Authentic Sources{" "}
              <span
                className={`mx-1 ${
                  isRoyal ? "text-[#B9F12F]" : "text-[#d4ae5c]"
                }`}
              >
                •
              </span>{" "}
              Lifelong Learning
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <Moon
              className={`h-3.5 w-3.5 ${
                isRoyal ? "text-[#B9F12F]" : "text-[#d4ae5c]"
              }`}
            />
            <span className="opacity-90">Follow Us:</span>
            <SocialIcons />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`border-b ${
          isRoyal
            ? "islamic-pattern-royal border-[#154563]"
            : "islamic-pattern-bg border-[#1c563d]"
        }`}
        ref={navRef}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="shrink-0 focus:outline-none"
            onClick={() => setMobileMenuOpen(false)}
          >
            <IslamInfoHubLogo variant={isRoyal ? "royal" : "emerald"} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-1.5"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item);
              const isOpen = openDropdown === item.label;

              if (item.dropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[13.5px] font-medium transition-all ${
                        active
                          ? isRoyal
                            ? "bg-[#B9F12F] text-[#0B3048] font-semibold shadow-sm"
                            : "bg-[#e2c074] text-[#0c3b28] font-semibold shadow-sm"
                          : isRoyal
                          ? "text-[#F2F0E9] hover:bg-white/10 hover:text-[#B9F12F]"
                          : "text-[#f2ede0] hover:bg-white/10 hover:text-[#e5c983]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-1.5 w-64 z-50">
                        <div className="rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] p-2 shadow-xl">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.href + sub.label}
                              href={sub.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded-lg px-3 py-2 text-sm text-[#1a2b22] hover:bg-[#e9f0e6] hover:text-[#0c3b28] transition-colors"
                            >
                              <div className="font-semibold">{sub.label}</div>
                              {sub.description && (
                                <div className="text-xs text-[#5c6b62]">
                                  {sub.description}
                                </div>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-all ${
                    active
                      ? isRoyal
                        ? "bg-[#B9F12F] text-[#0B3048] font-semibold shadow-sm"
                        : "bg-[#e2c074] text-[#0c3b28] font-semibold shadow-sm"
                      : isRoyal
                      ? "text-[#F2F0E9] hover:bg-white/10 hover:text-[#B9F12F]"
                      : "text-[#f2ede0] hover:bg-white/10 hover:text-[#e5c983]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Open search"
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f2ede0] hover:border-[#d4ae5c] hover:text-[#e5c983] transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
          </nav>

          {/* Mobile Buttons */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              aria-label="Open search"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f2ede0]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#f2ede0]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className={`border-t px-4 py-4 lg:hidden ${
              isRoyal
                ? "border-[#154563] bg-[#072133]"
                : "border-[#1c563d] bg-[#092d1e]"
            }`}
          >
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-[#e2c074] text-[#0c3b28] font-semibold"
                        : "text-[#f2ede0] hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Search Overlay Modal */}
      {searchModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-xs"
          onClick={() => setSearchModalOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#0c3b28]">
                Search Islamic Knowledge
              </h3>
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                className="rounded-full p-1 text-[#5c6b62] hover:bg-[#f2ede0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c857e]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What would you like to learn about Islam?"
                  className="w-full rounded-full border border-[#dfd7c2] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1a2b22] focus:border-[#0c3b28] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-[#d4ae5c] px-5 py-2.5 text-sm font-semibold text-[#0c3b28] hover:bg-[#e5c983] transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-[#5c6b62]">
              <span>Popular:</span>
              {[
                "Surah Al-Fatihah",
                "Ayatul Kursi",
                "Salah",
                "Kaabah",
                "Ramadan",
              ].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSearchModalOpen(false);
                    router.push(`/search?q=${encodeURIComponent(term)}`);
                  }}
                  className="rounded-full border border-[#dfd7c2] bg-[#f7f4ec] px-2.5 py-1 hover:border-[#0c3b28] hover:text-[#0c3b28] cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
