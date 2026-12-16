import { T } from "@/components/T";
import { cn } from "@/lib/utils";

export function StatusBadge({ available, className }: { available: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide uppercase backdrop-blur-md",
        available ? "bg-ink/70 text-white" : "bg-white/85 text-ink",
        className,
      )}
    >
      <span className={cn("relative flex size-1.5", available ? "text-go" : "text-stop")}>
        {available && <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />}
        <span className="relative inline-flex size-1.5 rounded-full bg-current" />
      </span>
      <T k={available ? "status.available" : "status.booked"} />
    </span>
  );
}
