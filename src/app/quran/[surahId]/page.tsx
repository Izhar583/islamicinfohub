import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import {
  POPULAR_SURAH_IDS,
  getSurahBySlug,
  getSurahMeta,
} from "@/data/quran-surahs";
import { fetchSurahVerses } from "@/lib/quran-api";
import { SurahReaderClient } from "@/components/SurahReaderClient";

export function generateStaticParams() {
  return POPULAR_SURAH_IDS.map((id) => {
    const meta = getSurahMeta(id);
    return { surahId: meta?.slug ?? String(id) };
  });
}

function resolveSurahParam(param: string) {
  const numeric = Number(param);
  if (/^\d+$/.test(param) && Number.isInteger(numeric)) {
    return { meta: getSurahMeta(numeric), isNumeric: true };
  }
  return { meta: getSurahBySlug(param), isNumeric: false };
}

export async function generateMetadata(
  props: PageProps<"/quran/[surahId]">
): Promise<Metadata> {
  const { surahId } = await props.params;
  const { meta } = resolveSurahParam(surahId);
  if (!meta) return { title: "Surah Not Found" };

  return {
    title: `${meta.id}. Surah ${meta.name_simple} (${meta.translated_name}) — Quran Al-Majeed`,
    description: `Read and listen to Surah ${meta.name_simple} (${meta.translated_name}), ${meta.verses_count} verses, with Uthmani Arabic text, English & Urdu translations, and Tafsir.`,
  };
}

async function SurahContent({ surahId }: { surahId: number }) {
  const meta = getSurahMeta(surahId);
  if (!meta) notFound();

  const initialData = await fetchSurahVerses(
    surahId,
    "en.sahih",
    "ur.maududi",
    "ar.alafasy"
  );

  return <SurahReaderClient surahMeta={meta} initialData={initialData} />;
}

export default async function SurahPage(props: PageProps<"/quran/[surahId]">) {
  const { surahId } = await props.params;
  const { meta, isNumeric } = resolveSurahParam(surahId);

  if (!meta) {
    notFound();
  }

  // Redirect legacy numeric routes (e.g. /quran/67 -> /quran/al-mulk)
  if (isNumeric) {
    permanentRedirect(`/quran/${meta.slug}`);
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-16 text-center">
          <div className="rounded-2xl border border-[#dfd7c2] bg-[#fdfbf7] p-10 shadow-xs">
            <p className="font-serif text-xl font-bold text-[#0c3b28]">
              Loading {meta.id}. Surah {meta.name_simple}...
            </p>
            <p className="mt-2 text-sm text-[#5c6b62]">
              Fetching Uthmani Arabic text, translations, and recitation audio.
            </p>
          </div>
        </div>
      }
    >
      <SurahContent surahId={meta.id} />
    </Suspense>
  );
}
