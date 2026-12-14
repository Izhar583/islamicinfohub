import React from "react";

export function IslamInfoHubLogo({
  tagline = "Explore Islam. Understand Its Teachings.",
  variant = "emerald",
}: {
  tagline?: string;
  variant?: "emerald" | "royal";
}) {
  const fillBg = variant === "royal" ? "#0B3048" : "#092c1e";
  const gold = variant === "royal" ? "#B9F12F" : "#d4ae5c";
  const goldLight = variant === "royal" ? "#B9F12F" : "#e5c983";

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 64 64"
          className="h-11 w-11"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer Islamic pointed arch */}
          <path
            d="M32 4C22 10 12 18 12 31V56H52V31C52 18 42 10 32 4Z"
            stroke={gold}
            strokeWidth="2.2"
            fill={fillBg}
          />
          <path
            d="M32 9C24 14 17 20 17 31V51H47V31C47 20 40 14 32 9Z"
            stroke={gold}
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          {/* Open Quran pages inside arch */}
          <path
            d="M21 38C25 36.5 29 37 32 39.5C35 37 39 36.5 43 38V47C39 45.5 35 46 32 48C29 46 25 45.5 21 47V38Z"
            fill={gold}
            fillOpacity="0.2"
            stroke={goldLight}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M32 39.5V48"
            stroke={goldLight}
            strokeWidth="1.4"
          />
          {/* Small crescent and dome finial */}
          <path
            d="M32 16V23M28 24.5C28 22 30 20 32 20C34 20 36 22 36 24.5"
            stroke={goldLight}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="14" r="1.4" fill={goldLight} />
        </svg>
      </div>
      <div className="leading-tight">
        <div className="font-serif text-[1.35rem] font-bold tracking-tight text-white">
          IslamInfoHub
          <span
            className="font-semibold"
            style={{ color: goldLight }}
          >
            .com
          </span>
        </div>
        <p
          className="text-[11px] font-medium tracking-wide"
          style={{ color: gold }}
        >
          {tagline}
        </p>
      </div>
    </div>
  );
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  variant = "emerald",
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  variant?: "emerald" | "royal";
}) {
  const titleColor = variant === "royal" ? "text-[#0B3048]" : "text-[#15281e]";
  const subColor = variant === "royal" ? "text-[#35566c]" : "text-[#5c6b62]";
  const goldColor = variant === "royal" ? "text-[#7aa814]" : "text-[#c8a355]";
  const lineTo =
    variant === "royal" ? "to-[#B9F12F]" : "to-[#c8a355]";

  if (align === "left") {
    return (
      <div className="mb-5">
        <h2
          className={`font-serif text-2xl sm:text-[1.7rem] font-bold ${titleColor}`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-1 text-sm ${subColor}`}>{subtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-7 text-center">
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        <span
          className={`hidden sm:block h-px w-16 md:w-28 bg-gradient-to-r from-transparent ${lineTo}`}
        />
        <span className={`${goldColor} text-xs`} aria-hidden="true">
          ✦
        </span>
        <h2
          className={`font-serif text-2xl sm:text-[1.85rem] font-bold tracking-tight ${titleColor}`}
        >
          {title}
        </h2>
        <span className={`${goldColor} text-xs`} aria-hidden="true">
          ✦
        </span>
        <span
          className={`hidden sm:block h-px w-16 md:w-28 bg-gradient-to-l from-transparent ${lineTo}`}
        />
      </div>
      {subtitle && (
        <p className={`mt-1.5 text-sm ${subColor}`}>{subtitle}</p>
      )}
    </div>
  );
}

export function MosqueSkylineSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 120"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      {/* Minarets & domes silhouette */}
      <path d="M0 120V100H18V72L22 52L26 72V100H38V86C38 72 52 64 62 72V100H78V45L83 22L88 45V100H104V76C104 60 126 52 140 62C154 52 176 60 176 76V100H194V32L200 10L206 32V100H222V68C222 44 252 34 272 54C292 34 322 44 322 68V100H338V44L343 22L348 44V100H364V76C364 66 380 62 390 70V100H420V120H0Z" />
      <circle cx="200" cy="7" r="2.2" />
      <circle cx="83" cy="19" r="1.8" />
      <circle cx="343" cy="19" r="1.8" />
    </svg>
  );
}
