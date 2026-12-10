"use client";

import { useEffect, useRef, useState } from "react";
import { CarSilhouette } from "@/components/Icons";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Classes for the wrapper; the wrapper should be sized by its parent. */
  wrapperClassName?: string;
  priority?: boolean;
  /** Optional label shown on the fallback card (e.g. the vehicle name). */
  fallbackLabel?: string;
}

/**
 * <img> that never shows as broken: if the source fails (offline, removed,
 * blocked), it swaps to a styled automotive silhouette card.
 */
export function SafeImage({ src, alt, className, wrapperClassName, priority = false, fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Reset when the source changes (e.g. gallery thumbnail switch).
  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    // Catch images that finished (or failed) before hydration attached handlers.
    if (img && img.complete) {
      if (img.naturalWidth === 0) setFailed(true);
      else setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-ink-2", wrapperClassName)}>
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_50%_35%,#26262a_0%,#111113_70%)] text-brass/70 [--fallback-bg:#18181b]"
        >
          <CarSilhouette className="w-1/2 max-w-[260px]" />
          <div className="text-center">
            <p className="eyebrow text-brass/80">{fallbackLabel ?? siteConfig.shortName}</p>
            <p className="mt-1 text-[0.7rem] tracking-wide text-white/35">Photo coming soon</p>
          </div>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static export; plain <img> gives reliable onError.
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            loaded ? "opacity-100" : "opacity-0",
            className,
          )}
        />
      )}
    </div>
  );
}
