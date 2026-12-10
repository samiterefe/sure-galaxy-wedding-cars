"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { VehicleImage } from "@/data/vehicles";
import { SafeImage } from "@/components/SafeImage";
import { cn } from "@/lib/utils";

export function Gallery({ images, name }: { images: VehicleImage[]; name: string }) {
  const [index, setIndex] = useState(0);
  const count = images.length;
  const current = images[index];
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  if (!current) return null;

  return (
    <div>
      <div
        className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-ink-2"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <SafeImage key={current.src} src={current.src} alt={current.alt} priority fallbackLabel={name} />
        {count > 1 && (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
            <p className="absolute bottom-4 left-5 text-xs font-medium tracking-wide text-white/80 tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
            <div className="absolute right-4 bottom-4 flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="grid size-10 place-items-center rounded-full bg-white/90 text-ink backdrop-blur transition hover:bg-white"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next photo"
                className="grid size-10 place-items-center rounded-full bg-white/90 text-ink backdrop-blur transition hover:bg-white"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5" aria-label="Photo thumbnails">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-paper transition",
                  i === index ? "ring-ink" : "opacity-60 ring-transparent hover:opacity-100",
                )}
              >
                <SafeImage src={img.src} alt="" fallbackLabel={name} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
