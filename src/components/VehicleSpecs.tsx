import { Briefcase, Cog, Fuel, Users } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { T, TD } from "@/components/T";
import { cn } from "@/lib/utils";

/** Compact inline spec row used on cards. */
export function VehicleSpecs({ vehicle, className }: { vehicle: Vehicle; className?: string }) {
  const specs = [
    { icon: Cog, label: vehicle.transmission === "Automatic" ? <T k="spec.auto" /> : <TD v={vehicle.transmission} />, title: "Transmission" },
    { icon: Users, label: <T k="spec.seatsShort" vars={{ n: vehicle.seats }} />, title: "Passengers" },
    { icon: Fuel, label: <TD v={vehicle.fuel} />, title: "Fuel" },
    { icon: Briefcase, label: <T k="spec.bagsShort" vars={{ n: vehicle.luggage }} />, title: "Luggage" },
  ];
  return (
    <ul className={cn("grid grid-cols-4 gap-2", className)}>
      {specs.map(({ icon: Icon, label, title }) => (
        <li key={title} title={title} className="flex flex-col items-start gap-1.5 text-xs text-graphite">
          <Icon className="size-4 text-stone" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-medium whitespace-nowrap">{label}</span>
        </li>
      ))}
    </ul>
  );
}
