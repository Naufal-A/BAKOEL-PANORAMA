"use client";

import { useState } from "react";

interface FoodImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  subtitle?: string;
}

/**
 * Menampilkan foto hidangan dengan placeholder hangat apabila URL kosong atau gagal dimuat.
 */
export function FoodImage({
  src,
  alt,
  className = "aspect-[4/3] w-full",
  subtitle = "Foto Sajian Rumahan",
}: FoodImageProps) {
  const [hasError, setHasError] = useState(false);
  const trimmedSrc = src?.trim() ?? "";
  const showPlaceholder = !trimmedSrc || hasError;

  return (
    <div
      className={`relative overflow-hidden bg-oat ${className}`}
    >
      {showPlaceholder ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-oat via-cream to-oat p-4 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta/10 text-terracotta">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M3 13h18" />
              <path d="M5 13a7 7 0 0 0 14 0" />
              <path d="M8 9c0-1.5 1-2 1-3.5" />
              <path d="M12 9c0-1.5 1-2 1-3.5" />
              <path d="M16 9c0-1.5 1-2 1-3.5" />
            </svg>
          </div>
          <p className="line-clamp-1 max-w-[90%] font-display text-sm font-semibold text-espresso">
            {alt}
          </p>
          <span className="text-[11px] font-medium uppercase tracking-wider text-cocoa/80">
            {subtitle}
          </span>
        </div>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={trimmedSrc}
          alt={alt}
          onError={() => setHasError(true)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      )}
    </div>
  );
}
