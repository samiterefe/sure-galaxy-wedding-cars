import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { SafeImage } from "@/components/SafeImage";
import { T, TD, VehicleText } from "@/components/T";
import { StatusBadge } from "@/components/StatusBadge";
import { VehicleSpecs } from "@/components/VehicleSpecs";
import { cn } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: Vehicle;
  size?: "default" | "large";
  priority?: boolean;
}

export function VehicleCard({ vehicle, size = "default", priority = false }: VehicleCardProps) {
  const booked = !vehicle.available;
  const cover = vehicle.images[0];

  return (
    <Link
      href={`/fleet/${vehicle.slug}/`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-bone-line bg-white transition-all duration-500 ease-out-quint hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_24px_60px_-30px_rgba(11,11,12,0.45)]"
    >
      <div className={cn("relative", size === "large" ? "aspect-[16/10]" : "aspect-[4/3]")}>
        {cover && (
          <SafeImage
            src={cover.src}
            alt={cover.alt}
            priority={priority}
            fallbackLabel={vehicle.name}
            className={cn("transition-transform duration-[1.2s] ease-out-quint group-hover:scale-[1.04]", booked && "grayscale-[60%]")}
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent" />
        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
          <StatusBadge available={vehicle.available} />
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-ink uppercase backdrop-blur-md">
            <TD v={vehicle.category} />
          </span>
        </div>
        {vehicle.highlight && (
          <span className="absolute bottom-4 left-4 rounded-full bg-brass px-3 py-1 text-[0.68rem] font-semibold tracking-wide text-ink">
            <VehicleText vehicle={vehicle} field="highlight" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-stone">
              {vehicle.make}
              {vehicle.year ? ` · ${vehicle.year}` : ""}
            </p>
            <h3 className={cn("display mt-2 text-ink", size === "large" ? "text-3xl sm:text-4xl" : "text-[1.75rem]")}>{vehicle.name}</h3>
          </div>
          <span className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-bone-line text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>

        <VehicleSpecs vehicle={vehicle} className="mt-5 border-t border-bone pt-5" />

        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <p className="flex flex-col">
            <span className="text-lg font-semibold tracking-tight text-ink"><T k="common.contactForPrice" /></span>
            <span className="mt-0.5 text-[0.68rem] tracking-wide text-stone uppercase"><T k="common.customRates" /></span>
          </p>
        </div>
      </div>
    </Link>
  );
}
