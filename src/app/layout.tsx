import type { Metadata } from "next";
import { Amiri, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { QuranAudioProvider } from "@/components/QuranAudioProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  variable: "--font-amiri",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "IslamInfoHub.com — Explore Islam. Understand Its Teachings.",
    template: "%s | IslamInfoHub.com",
  },
  description:
    "Discover carefully researched Islamic articles covering the Holy Quran, Authentic Hadith, the Seerah of Prophet Muhammad ﷺ, Islamic history, Duas, and everyday Muslim life.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f7f4ec] text-[#1a2b22]">
        <QuranAudioProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </QuranAudioProvider>
      </body>
    </html>
  );
}
