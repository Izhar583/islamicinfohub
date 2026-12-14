import React from "react";
import {
  BookOpen,
  Compass,
  HandHeart,
  Landmark,
  ScrollText,
  Sparkles,
  Users,
  BookMarked,
} from "lucide-react";

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "quran":
    case "book":
      return <BookOpen className={className} />;
    case "hadith":
    case "scroll":
      return <BookMarked className={className} />;
    case "seerah":
    case "mosque":
      return <Landmark className={className} />;
    case "history":
      return <ScrollText className={className} />;
    case "duas":
    case "sparkles":
      return <HandHeart className={className} />;
    case "lifestyle":
      return <Sparkles className={className} />;
    case "users":
      return <Users className={className} />;
    case "compass":
    default:
      return <Compass className={className} />;
  }
}
