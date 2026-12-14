import type { NextRequest } from "next/server";
import {
  ENGLISH_TRANSLATIONS,
  RECITERS,
  URDU_TRANSLATIONS,
} from "@/data/quran-surahs";
import { fetchSurahVerses } from "@/lib/quran-api";

const ALLOWED_EN = new Set<string>(ENGLISH_TRANSLATIONS.map((t) => t.id));
const ALLOWED_UR = new Set<string>(URDU_TRANSLATIONS.map((t) => t.id));
const ALLOWED_RECITERS = new Set<string>(RECITERS.map((r) => r.id));

export async function GET(
  req: NextRequest,
  ctx: RouteContext<"/api/quran/surah/[id]">
) {
  const { id } = await ctx.params;
  const surahId = Number(id);

  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
    return Response.json({ error: "Invalid surah ID" }, { status: 400 });
  }

  const sp = req.nextUrl.searchParams;
  const enParam = sp.get("en") ?? "en.sahih";
  const urParam = sp.get("ur") ?? "ur.maududi";
  const reciterParam = sp.get("reciter") ?? "ar.alafasy";

  const en = ALLOWED_EN.has(enParam) ? enParam : "en.sahih";
  const ur = ALLOWED_UR.has(urParam) ? urParam : "ur.maududi";
  const reciter = ALLOWED_RECITERS.has(reciterParam)
    ? reciterParam
    : "ar.alafasy";

  try {
    const data = await fetchSurahVerses(surahId, en, ur, reciter);
    return Response.json(data);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to load Surah verses";
    return Response.json({ error: message }, { status: 502 });
  }
}
