import { cacheLife } from "next/cache";

export interface SurahVerse {
  globalNumber: number;
  numberInSurah: number;
  verseKey: string;
  arabic: string;
  english: string;
  englishSource: string;
  urdu: string | null;
  urduSource: string | null;
  audioUrl: string;
  juz: number;
  page: number;
  hizbQuarter: number;
}

export interface SurahDataPayload {
  surahNumber: number;
  arabicName: string;
  englishName: string;
  englishTranslation: string;
  revelationType: string;
  versesCount: number;
  verses: SurahVerse[];
}

interface AlQuranCloudAyah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  page: number;
  hizbQuarter: number;
  audio?: string;
}

interface AlQuranCloudEdition {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  revelationType: string;
  numberOfAyahs: number;
  ayahs: AlQuranCloudAyah[];
  edition: {
    identifier: string;
    name: string;
    englishName: string;
  };
}

function cleanBom(text: string): string {
  return text.replace(/^\uFEFF/, "").trim();
}

export async function fetchSurahVerses(
  surahId: number,
  englishEdition = "en.sahih",
  urduEdition = "ur.maududi",
  reciterEdition = "ar.alafasy"
): Promise<SurahDataPayload> {
  "use cache";
  cacheLife("days");

  const editions = [
    "quran-uthmani",
    englishEdition,
    ...(urduEdition && urduEdition !== "none" ? [urduEdition] : []),
    reciterEdition,
  ].join(",");

  const res = await fetch(
    `https://api.alquran.cloud/v1/surah/${surahId}/editions/${editions}`
  );

  if (!res.ok) {
    throw new Error(`Failed to fetch Surah ${surahId} (${res.status})`);
  }

  const json = (await res.json()) as {
    code: number;
    data: AlQuranCloudEdition[];
  };

  const datasets = json.data ?? [];
  const arabicEd = datasets[0];
  const englishEd = datasets[1];
  const hasUrdu = Boolean(urduEdition && urduEdition !== "none");
  const urduEd = hasUrdu ? datasets[2] : undefined;
  const audioEd = hasUrdu ? datasets[3] : datasets[2];

  if (!arabicEd || !englishEd) {
    throw new Error(`Incomplete Quran data returned for Surah ${surahId}`);
  }

  const verses: SurahVerse[] = arabicEd.ayahs.map((ayah, idx) => {
    const enAyah = englishEd.ayahs[idx];
    const urAyah = urduEd?.ayahs[idx];
    const auAyah = audioEd?.ayahs[idx];

    return {
      globalNumber: ayah.number,
      numberInSurah: ayah.numberInSurah,
      verseKey: `${surahId}:${ayah.numberInSurah}`,
      arabic: cleanBom(ayah.text),
      english: enAyah?.text ?? "",
      englishSource:
        englishEd.edition?.englishName ??
        englishEd.edition?.name ??
        englishEdition,
      urdu: urAyah?.text ?? null,
      urduSource: urduEd
        ? urduEd.edition?.name ?? urduEd.edition?.englishName ?? urduEdition
        : null,
      audioUrl:
        auAyah?.audio ??
        `https://cdn.islamic.network/quran/audio/128/${reciterEdition}/${ayah.number}.mp3`,
      juz: ayah.juz,
      page: ayah.page,
      hizbQuarter: ayah.hizbQuarter,
    };
  });

  return {
    surahNumber: arabicEd.number,
    arabicName: arabicEd.name,
    englishName: arabicEd.englishName,
    englishTranslation: arabicEd.englishNameTranslation,
    revelationType: arabicEd.revelationType,
    versesCount: arabicEd.numberOfAyahs,
    verses,
  };
}

export interface SurahInfoPayload {
  chapterId: number;
  shortText: string;
  source: string;
  paragraphs: { heading?: string; body: string }[];
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function parseSimpleHtmlSections(
  html: string
): { heading?: string; body: string }[] {
  const blocks: { heading?: string; body: string }[] = [];
  const tokens = html.split(/(?=<h[1-3][^>]*>)/i);

  for (const token of tokens) {
    const headingMatch = token.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i);
    const heading = headingMatch ? stripHtmlTags(headingMatch[1]) : undefined;
    const withoutHeading = headingMatch
      ? token.replace(headingMatch[0], "")
      : token;
    const paragraphs = withoutHeading
      .split(/<\/p>/i)
      .map((p) => stripHtmlTags(p))
      .filter(Boolean);

    if (paragraphs.length > 0) {
      blocks.push({ heading, body: paragraphs.join("\n\n") });
    }
  }

  return blocks.length > 0
    ? blocks
    : [{ body: stripHtmlTags(html) }].filter((b) => b.body.length > 0);
}

export async function fetchSurahInfo(
  surahId: number
): Promise<SurahInfoPayload> {
  "use cache";
  cacheLife("days");

  const res = await fetch(
    `https://api.quran.com/api/v4/chapters/${surahId}/info?language=en`
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch Surah ${surahId} info`);
  }
  const json = (await res.json()) as {
    chapter_info: {
      chapter_id: number;
      short_text: string;
      source: string;
      text: string;
    };
  };

  return {
    chapterId: json.chapter_info.chapter_id,
    shortText: json.chapter_info.short_text,
    source: json.chapter_info.source,
    paragraphs: parseSimpleHtmlSections(json.chapter_info.text),
  };
}

export interface AyahTafsirPayload {
  verseKey: string;
  resourceName: string;
  sections: { heading?: string; body: string }[];
}

export async function fetchAyahTafsir(
  verseKey: string
): Promise<AyahTafsirPayload> {
  "use cache";
  cacheLife("days");

  const res = await fetch(
    `https://api.quran.com/api/v4/tafsirs/169/by_ayah/${encodeURIComponent(
      verseKey
    )}`
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch tafsir for ${verseKey}`);
  }
  const json = (await res.json()) as {
    tafsir: {
      resource_name: string;
      text: string;
    };
  };

  return {
    verseKey,
    resourceName: json.tafsir.resource_name || "Tafsir Ibn Kathir (Abridged)",
    sections: parseSimpleHtmlSections(json.tafsir.text),
  };
}
