import surahsJson from "./quran-surahs.json";

export interface QuranSurahMetaRaw {
  id: number;
  revelation_place: "makkah" | "madinah" | string;
  revelation_order: number;
  bismillah_pre: boolean;
  name_simple: string;
  name_complex: string;
  name_arabic: string;
  verses_count: number;
  pages: number[];
  translated_name: string;
}

export interface QuranSurahMeta extends QuranSurahMetaRaw {
  slug: string;
}

export function toSurahSlug(nameSimple: string): string {
  return nameSimple
    .toLowerCase()
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const ALL_SURAHS: QuranSurahMeta[] = (
  surahsJson as QuranSurahMetaRaw[]
).map((s) => ({
  ...s,
  slug: toSurahSlug(s.name_simple),
}));

export function getSurahMeta(id: number): QuranSurahMeta | undefined {
  return ALL_SURAHS.find((s) => s.id === id);
}

export function getSurahBySlug(slug: string): QuranSurahMeta | undefined {
  const normalized = slug.toLowerCase().trim();
  return ALL_SURAHS.find((s) => s.slug === normalized);
}

export function getSurahSlugById(id: number): string {
  return getSurahMeta(id)?.slug ?? "al-fatihah";
}

export const POPULAR_SURAH_IDS = [1, 2, 18, 36, 55, 56, 67, 78, 112];

export const ENGLISH_TRANSLATIONS = [
  { id: "en.sahih", label: "Saheeh International" },
  { id: "en.itani", label: "Clear Quran (Talal Itani)" },
  { id: "en.asad", label: "Muhammad Asad" },
  { id: "en.pickthall", label: "Pickthall" },
  { id: "en.yusufali", label: "Abdullah Yusuf Ali" },
] as const;

export const URDU_TRANSLATIONS = [
  { id: "none", label: "Off (English Only)" },
  { id: "ur.maududi", label: "Tafheem ul Quran (Maududi)" },
  { id: "ur.jalandhry", label: "Fateh Muhammad Jalandhry" },
  { id: "ur.junagarhi", label: "Muhammad Junagarhi" },
] as const;

export const RECITERS = [
  { id: "ar.alafasy", label: "Mishary Rashid Alafasy" },
  { id: "ar.mahermuaiqly", label: "Maher Al-Muaiqly" },
  { id: "ar.abdulbasitmurattal", label: "Abdul Basit (Murattal)" },
  { id: "ar.husary", label: "Mahmoud Khalil Al-Husary" },
] as const;
