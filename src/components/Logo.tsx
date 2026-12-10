import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label={`${siteConfig.name} — home`}>
      <span className="grid size-9 place-items-center rounded-full border border-brass/60 font-display text-xl text-brass transition group-hover:bg-brass group-hover:text-ink">
        S
      </span>
      <span className="leading-none">
        <span className="block font-display text-[1.35rem] tracking-tight text-paper">{siteConfig.shortName}</span>
        <span className="mt-0.5 block text-[0.58rem] font-semibold tracking-[0.3em] text-white/45 uppercase">Car Rental</span>
      </span>
    </Link>
  );
}
