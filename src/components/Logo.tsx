import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)} aria-label={`${siteConfig.name} — home`}>
      <span className="relative grid size-9 shrink-0 place-items-center max-[379px]:hidden rounded-full border border-brass/60 font-display text-xl text-brass transition group-hover:bg-brass group-hover:text-ink">
        {siteConfig.wordmark.charAt(0)}
        <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full bg-brass-light" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[1.25rem] tracking-[0.1em] whitespace-nowrap text-paper sm:text-[1.45rem] sm:tracking-[0.12em]">{siteConfig.wordmark}</span>
        <span className="mt-1 block text-[0.56rem] font-semibold tracking-[0.34em] text-brass/80 uppercase">
          {siteConfig.wordmarkTag}
        </span>
      </span>
    </Link>
  );
}
