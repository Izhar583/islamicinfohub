import booksJson from "./hadith-books.json";

export interface HadithSectionMeta {
  id: string;
  title: string;
  first: number;
  last: number;
}

export interface HadithBookRaw {
  slug: string;
  name: string;
  hasArabic: boolean;
  hasEnglish: boolean;
  hasUrdu: boolean;
  lastHadithNumber: number;
  sections: HadithSectionMeta[];
}

export interface HadithBookMeta extends HadithBookRaw {
  arabicTitle: string;
  compiler: string;
  era: string;
  description: string;
  categoryGroup: "Kutub al-Sittah" | "Classical & Forty Hadith";
}

const BOOK_ENRICHMENT: Record<
  string,
  {
    arabicTitle: string;
    compiler: string;
    era: string;
    description: string;
    categoryGroup: "Kutub al-Sittah" | "Classical & Forty Hadith";
  }
> = {
  bukhari: {
    arabicTitle: "صحيح البخاري",
    compiler: "Imam Muhammad ibn Isma‘il al-Bukhari",
    era: "194–256 AH",
    description:
      "Widely regarded as the most authentic collection of Prophetic Hadith after the Holy Quran, compiled with strict chains of narration.",
    categoryGroup: "Kutub al-Sittah",
  },
  muslim: {
    arabicTitle: "صحيح مسلم",
    compiler: "Imam Muslim ibn al-Hajjaj al-Naysaburi",
    era: "206–261 AH",
    description:
      "One of the two Sahihain collections, renowned for its thematic arrangement and meticulous preservation of narration wording.",
    categoryGroup: "Kutub al-Sittah",
  },
  abudawud: {
    arabicTitle: "سنن أبي داود",
    compiler: "Imam Abu Dawood Sulayman al-Sijistani",
    era: "202–275 AH",
    description:
      "A cornerstone among the Six Canonical Books focused especially on Hadith relating to Islamic jurisprudence and worship.",
    categoryGroup: "Kutub al-Sittah",
  },
  tirmidhi: {
    arabicTitle: "جامع الترمذي",
    compiler: "Imam Abu ‘Isa Muhammad al-Tirmidhi",
    era: "209–279 AH",
    description:
      "Renowned for including scholarly commentary on legal rulings, chain grading, and comparative juristic views.",
    categoryGroup: "Kutub al-Sittah",
  },
  nasai: {
    arabicTitle: "سنن النسائي",
    compiler: "Imam Ahmad ibn Shu‘ayb al-Nasa’i",
    era: "215–303 AH",
    description:
      "Known as Al-Sunan al-Sughra, respected for its rigorous standards on narrator reliability and detailed chapters on worship.",
    categoryGroup: "Kutub al-Sittah",
  },
  ibnmajah: {
    arabicTitle: "سنن ابن ماجه",
    compiler: "Imam Muhammad ibn Yazid Ibn Majah",
    era: "209–273 AH",
    description:
      "The sixth canonical collection of Kutub al-Sittah, valued for concise chapter organization and unique narrations.",
    categoryGroup: "Kutub al-Sittah",
  },
  malik: {
    arabicTitle: "موطأ مالك",
    compiler: "Imam Malik ibn Anas",
    era: "93–179 AH",
    description:
      "The earliest surviving written compendium of Hadith and Madinan legal practice compiled in the second Hijri century.",
    categoryGroup: "Classical & Forty Hadith",
  },
  nawawi: {
    arabicTitle: "الأربعون النووية",
    compiler: "Imam Yahya ibn Sharaf al-Nawawi",
    era: "631–676 AH",
    description:
      "42 foundational Prophetic narrations summarizing the core principles of Islamic belief, worship, and character.",
    categoryGroup: "Classical & Forty Hadith",
  },
  qudsi: {
    arabicTitle: "الأحاديث القدسية",
    compiler: "Classical Hadith Qudsi Compilation",
    era: "Sacred Narrations",
    description:
      "Forty Hadith Qudsi in which Prophet Muhammad ﷺ conveys divine meanings directly attributed to Allah Almighty.",
    categoryGroup: "Classical & Forty Hadith",
  },
  dehlawi: {
    arabicTitle: "أربعين شاه ولي الله الدهلوي",
    compiler: "Shah Waliullah al-Dehlawi",
    era: "1114–1176 AH",
    description:
      "A concise collection of forty succinct Prophetic sayings selected by the renowned South Asian scholar Shah Waliullah.",
    categoryGroup: "Classical & Forty Hadith",
  },
};

export const HADITH_BOOKS: HadithBookMeta[] = (booksJson as HadithBookRaw[]).map(
  (book) => {
    const extra = BOOK_ENRICHMENT[book.slug] ?? {
      arabicTitle: book.name,
      compiler: "Classical Scholars",
      era: "Classical Era",
      description: `Authentic narrations from ${book.name}.`,
      categoryGroup: "Classical & Forty Hadith" as const,
    };
    return {
      ...book,
      ...extra,
    };
  }
);

export function getHadithBook(slug: string): HadithBookMeta | undefined {
  return HADITH_BOOKS.find((b) => b.slug === slug);
}
