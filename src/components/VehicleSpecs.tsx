import { Briefcase, Cog, Fuel, Users } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { cn } from "@/lib/utils";

/** Compact inline spec row used on cards. */
export function VehicleSpecs({ vehicle, className }: { vehicle: Vehicle; className?: string }) {
  const specs = [
    { icon: Cog, label: vehicle.transmission === "Automatic" ? "Auto" : "Manual", title: "Transmission" },
    { icon: Users, label: `${vehicle.seats} seats`, title: "Passengers" },
    { icon: Fuel, label: vehicle.fuel, title: "Fuel" },
    { icon: Briefcase, label: `${vehicle.luggage} bags`, title: "Luggage" },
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
