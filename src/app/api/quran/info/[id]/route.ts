import type { NextRequest } from "next/server";
import { fetchSurahInfo } from "@/lib/quran-api";

export async function GET(
  _req: NextRequest,
  ctx: RouteContext<"/api/quran/info/[id]">
) {
  const { id } = await ctx.params;
  const surahId = Number(id);

  if (!Number.isInteger(surahId) || surahId < 1 || surahId > 114) {
    return Response.json({ error: "Invalid surah ID" }, { status: 400 });
  }

  try {
    const data = await fetchSurahInfo(surahId);
    return Response.json(data);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to load Surah info";
    return Response.json({ error: message }, { status: 502 });
  }
}
