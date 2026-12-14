import { cacheLife } from "next/cache";

export interface HadithItem {
  hadithNumber: number;
  arabicNumber: number;
  arabicText: string | null;
  englishText: string;
  urduText: string | null;
  grades: { name: string; grade: string }[];
  reference: {
    book: number;
    hadith: number;
  };
}

export interface HadithSectionPayload {
  bookSlug: string;
  bookName: string;
  sectionId: string;
  sectionTitle: string;
  hadiths: HadithItem[];
}

interface RawHadithEntry {
  hadithnumber: number;
  arabicnumber?: number;
  text: string;
  grades?: { name: string; grade: string }[];
  reference?: {
    book: number;
    hadith: number;
  };
}

interface RawSectionResponse {
  metadata?: {
    name?: string;
    section?: Record<string, string>;
  };
  hadiths?: RawHadithEntry[];
}

const BASE = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions";

async function safeFetchEditionSection(
  editionName: string,
  sectionId: string
): Promise<RawSectionResponse | null> {
  try {
    const res = await fetch(
      `${BASE}/${editionName}/sections/${sectionId}.min.json`
    );
    if (!res.ok) return null;
    return (await res.json()) as RawSectionResponse;
  } catch {
    return null;
  }
}

export async function fetchHadithSection(
  bookSlug: string,
  sectionId: string,
  options: { hasArabic: boolean; hasUrdu: boolean }
): Promise<HadithSectionPayload> {
  "use cache";
  cacheLife("days");

  const [enData, arData, urData] = await Promise.all([
    safeFetchEditionSection(`eng-${bookSlug}`, sectionId),
    options.hasArabic
      ? safeFetchEditionSection(`ara-${bookSlug}`, sectionId)
      : Promise.resolve(null),
    options.hasUrdu
      ? safeFetchEditionSection(`urd-${bookSlug}`, sectionId)
      : Promise.resolve(null),
  ]);

  if (!enData || !enData.hadiths) {
    throw new Error(
      `Unable to load section ${sectionId} for book ${bookSlug}`
    );
  }

  const arMap = new Map<number, string>();
  arData?.hadiths?.forEach((h) => {
    if (h.text) arMap.set(h.hadithnumber, h.text);
  });

  const urMap = new Map<number, string>();
  urData?.hadiths?.forEach((h) => {
    if (h.text) urMap.set(h.hadithnumber, h.text);
  });

  const hadiths: HadithItem[] = enData.hadiths.map((h) => ({
    hadithNumber: h.hadithnumber,
    arabicNumber: h.arabicnumber ?? h.hadithnumber,
    arabicText: arMap.get(h.hadithnumber) ?? null,
    englishText: h.text,
    urduText: urMap.get(h.hadithnumber) ?? null,
    grades: h.grades ?? [],
    reference: h.reference ?? { book: Number(sectionId) || 1, hadith: h.hadithnumber },
  }));

  const sectionTitle =
    enData.metadata?.section?.[sectionId] ?? `Chapter ${sectionId}`;

  return {
    bookSlug,
    bookName: enData.metadata?.name ?? bookSlug,
    sectionId,
    sectionTitle,
    hadiths,
  };
}
