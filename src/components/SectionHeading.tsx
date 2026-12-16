import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, intro, tone = "light", align = "left", className }: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center", dark ? "text-brass" : "text-brass-dark")}>
        <span className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2 className={cn("display mt-4 text-4xl sm:text-5xl lg:text-6xl", dark ? "text-paper" : "text-ink")}>{title}</h2>
      {intro && <p className={cn("mt-5 text-base leading-relaxed", dark ? "text-white/60" : "text-graphite")}>{intro}</p>}
    </div>
  );
}
