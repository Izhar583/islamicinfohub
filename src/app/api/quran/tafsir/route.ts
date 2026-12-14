import type { NextRequest } from "next/server";
import { fetchAyahTafsir } from "@/lib/quran-api";

export async function GET(req: NextRequest) {
  const verse = req.nextUrl.searchParams.get("verse") ?? "";
  if (!/^\d{1,3}:\d{1,3}$/.test(verse)) {
    return Response.json(
      { error: "Invalid verse key. Expected format e.g. 1:1" },
      { status: 400 }
    );
  }

  try {
    const data = await fetchAyahTafsir(verse);
    return Response.json(data);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to load Tafsir";
    return Response.json({ error: message }, { status: 502 });
  }
}
