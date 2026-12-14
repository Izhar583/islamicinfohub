import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Star } from "lucide-react";
import type { Article } from "@/data/islamic-content";

export function PopularArticlesCard({
  title = "Popular Quran Articles",
  articles,
}: {
  title?: string;
  articles: Article[];
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#dfd7c2] bg-[#fdfbf7] shadow-sm">
      <div className="flex items-center gap-2 bg-[#0c3b28] px-4 py-3 text-white">
        <Star className="h-4 w-4 fill-[#e5c983] text-[#e5c983]" />
        <h3 className="font-serif text-base font-bold tracking-wide">
          {title}
        </h3>
      </div>
      <div className="divide-y divide-[#ebe4d3] p-3">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/articles/${article.slug}`}
            className="group flex items-center gap-3 py-2.5 first:pt-1 last:pb-1"
          >
            <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md border border-[#dfd7c2]">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="80px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-[13.5px] font-semibold leading-snug text-[#1a2b22] group-hover:text-[#0c3b28] transition-colors line-clamp-2">
                {article.shortTitle ?? article.title}
              </h4>
              <div className="mt-1 flex items-center gap-1 text-[11.5px] text-[#6d7971]">
                <Clock className="h-3 w-3 text-[#b68c36]" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
