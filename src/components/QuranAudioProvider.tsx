"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from "lucide-react";
import { RECITERS, getSurahSlugById } from "@/data/quran-surahs";

export interface AudioTrackVerse {
  numberInSurah: number;
  verseKey: string;
  audioUrl: string;
  arabic?: string;
}

export interface AudioSurahInfo {
  id: number;
  nameSimple: string;
  translatedName: string;
  nameArabic: string;
}

interface QuranAudioContextValue {
  surah: AudioSurahInfo | null;
  verses: AudioTrackVerse[];
  currentIndex: number | null;
  currentVerse: AudioTrackVerse | null;
  isPlaying: boolean;
  autoAdvance: boolean;
  reciterId: string;
  playVerse: (
    surah: AudioSurahInfo,
    verses: AudioTrackVerse[],
    index: number,
    reciterId: string
  ) => void;
  togglePlayPause: () => void;
  playNext: () => void;
  playPrev: () => void;
  setAutoAdvance: (next: boolean | ((prev: boolean) => boolean)) => void;
  syncQueueForSurah: (
    surahId: number,
    verses: AudioTrackVerse[],
    reciterId: string
  ) => void;
  stopAndClose: () => void;
}

const QuranAudioContext = createContext<QuranAudioContextValue | null>(null);

export function useQuranAudio(): QuranAudioContextValue {
  const ctx = useContext(QuranAudioContext);
  if (!ctx) {
    throw new Error("useQuranAudio must be used inside QuranAudioProvider");
  }
  return ctx;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function QuranAudioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [surah, setSurah] = useState<AudioSurahInfo | null>(null);
  const [verses, setVerses] = useState<AudioTrackVerse[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [reciterId, setReciterId] = useState<string>("ar.alafasy");
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const loadAndPlayIndex = useCallback(
    (trackList: AudioTrackVerse[], idx: number) => {
      const audio = audioRef.current;
      const target = trackList[idx];
      if (!audio || !target) return;

      setCurrentIndex(idx);
      setCurrentTime(0);
      setDuration(0);
      if (audio.src !== target.audioUrl) {
        audio.src = target.audioUrl;
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    },
    []
  );

  const playVerse = useCallback(
    (
      nextSurah: AudioSurahInfo,
      nextVerses: AudioTrackVerse[],
      index: number,
      nextReciterId: string
    ) => {
      const audio = audioRef.current;
      if (!audio) return;

      const isSameTrack =
        surah?.id === nextSurah.id &&
        currentIndex === index &&
        reciterId === nextReciterId;

      if (isSameTrack) {
        if (isPlaying) {
          audio.pause();
          setIsPlaying(false);
        } else {
          audio
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
        return;
      }

      setSurah(nextSurah);
      setVerses(nextVerses);
      setReciterId(nextReciterId);
      loadAndPlayIndex(nextVerses, index);
    },
    [surah?.id, currentIndex, reciterId, isPlaying, loadAndPlayIndex]
  );

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || currentIndex === null) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (!audio.src && verses[currentIndex]) {
        audio.src = verses[currentIndex].audioUrl;
      }
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [currentIndex, isPlaying, verses]);

  const playNext = useCallback(() => {
    if (currentIndex === null || currentIndex + 1 >= verses.length) return;
    loadAndPlayIndex(verses, currentIndex + 1);
  }, [currentIndex, verses, loadAndPlayIndex]);

  const playPrev = useCallback(() => {
    if (currentIndex === null || currentIndex <= 0) return;
    loadAndPlayIndex(verses, currentIndex - 1);
  }, [currentIndex, verses, loadAndPlayIndex]);

  const syncQueueForSurah = useCallback(
    (surahId: number, updatedVerses: AudioTrackVerse[], nextReciter: string) => {
      if (surah?.id !== surahId) return;
      setVerses(updatedVerses);
      setReciterId(nextReciter);

      if (currentIndex !== null && updatedVerses[currentIndex]) {
        const audio = audioRef.current;
        if (!audio) return;
        const wasPlaying = isPlaying;
        audio.src = updatedVerses[currentIndex].audioUrl;
        if (wasPlaying) {
          audio
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
      }
    },
    [surah?.id, currentIndex, isPlaying]
  );

  const stopAndClose = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
    setIsPlaying(false);
    setCurrentIndex(null);
    setSurah(null);
    setVerses([]);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  // Audio element events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (
        autoAdvance &&
        currentIndex !== null &&
        currentIndex + 1 < verses.length
      ) {
        loadAndPlayIndex(verses, currentIndex + 1);
      } else {
        setIsPlaying(false);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
      setDuration(audio.duration || 0);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, [autoAdvance, currentIndex, verses, loadAndPlayIndex]);

  const pathname = usePathname();
  const isRoyalHome = pathname === "/";

  const currentVerse =
    currentIndex !== null ? verses[currentIndex] ?? null : null;
  const reciterLabel =
    RECITERS.find((r) => r.id === reciterId)?.label ?? "Quran Recitation";
  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <QuranAudioContext.Provider
      value={{
        surah,
        verses,
        currentIndex,
        currentVerse,
        isPlaying,
        autoAdvance,
        reciterId,
        playVerse,
        togglePlayPause,
        playNext,
        playPrev,
        setAutoAdvance,
        syncQueueForSurah,
        stopAndClose,
      }}
    >
      <audio ref={audioRef} preload="none" />

      {/* Reserve bottom space when global player is active so footer stays reachable */}
      <div className={currentVerse ? "pb-24 sm:pb-20 flex-1 flex flex-col" : "flex-1 flex flex-col"}>
        {children}
      </div>

      {/* Persistent Global Bottom Audio Player */}
      {surah && currentVerse && (
        <div
          role="region"
          aria-label="Persistent Quran Audio Player"
          className={`fixed inset-x-0 bottom-0 z-50 border-t text-white shadow-[0_-6px_28px_rgba(0,0,0,0.35)] backdrop-blur-md ${
            isRoyalHome
              ? "border-[#B9F12F]/45 bg-[#0B3048]/95"
              : "border-[#d4ae5c]/45 bg-[#08291b]/95"
          }`}
        >
          {/* Thin top progress bar */}
          <div className={`h-1 w-full ${isRoyalHome ? "bg-[#154563]" : "bg-[#134d35]"}`}>
            <div
              className={`h-full transition-all duration-150 ${isRoyalHome ? "bg-[#B9F12F]" : "bg-[#d4ae5c]"}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            {/* Left: Active Surah & Ayah Link */}
            <Link
              href={`/quran/${getSurahSlugById(surah.id)}#ayah-${currentVerse.numberInSurah}`}
              className="group flex items-center gap-3 min-w-0"
            >
              <div
                className={`hidden sm:flex h-10 w-12 shrink-0 items-center justify-center rounded-lg border font-arabic text-lg ${
                  isRoyalHome
                    ? "border-[#B9F12F]/40 bg-[#124261] text-[#B9F12F]"
                    : "border-[#d4ae5c]/40 bg-[#0c3b28] text-[#e5c983]"
                }`}
              >
                {surah.nameArabic}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#e5c983] sm:hidden" />
                  <span className="truncate text-xs sm:text-sm font-bold text-white group-hover:text-[#e5c983] transition-colors">
                    {surah.id}. Surah {surah.nameSimple} • Ayah{" "}
                    {currentVerse.verseKey}
                  </span>
                </div>
                <div className="truncate text-[11px] text-[#cfe0d6]">
                  {reciterLabel}
                  {duration > 0 && (
                    <span className="ml-2 text-[#e5c983]">
                      {formatSeconds(currentTime)} / {formatSeconds(duration)}
                    </span>
                  )}
                </div>
              </div>
            </Link>

            {/* Center/Right: Playback Controls + Close Button */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={playPrev}
                aria-label="Previous Ayah"
                className="rounded-full p-1.5 text-[#dce5df] hover:bg-white/10 hover:text-white disabled:opacity-35 cursor-pointer"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={isPlaying ? "Pause recitation" : "Play recitation"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d4ae5c] text-[#08291b] shadow-sm hover:bg-[#e5c983] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-current" />
                ) : (
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                )}
              </button>

              <button
                type="button"
                disabled={
                  currentIndex === null || currentIndex + 1 >= verses.length
                }
                onClick={playNext}
                aria-label="Next Ayah"
                className="rounded-full p-1.5 text-[#dce5df] hover:bg-white/10 hover:text-white disabled:opacity-35 cursor-pointer"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setAutoAdvance((v) => !v)}
                title="Auto-advance to next Ayah"
                className={`hidden sm:inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                  autoAdvance
                    ? "bg-[#16593d] text-[#e5c983] border border-[#d4ae5c]/40"
                    : "bg-white/10 text-[#b8c6be]"
                }`}
              >
                Auto
              </button>

              <button
                type="button"
                onClick={stopAndClose}
                aria-label="Stop and close audio player"
                title="Close audio player"
                className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d4e0d8] hover:border-[#e5c983] hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </QuranAudioContext.Provider>
  );
}
