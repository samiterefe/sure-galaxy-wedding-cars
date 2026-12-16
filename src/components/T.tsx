"use client";

import { Fragment, type ReactNode } from "react";
import type { Vehicle } from "@/data/vehicles";
import { VEHICLE_AM, type TKey, type TVars } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";

/** Renders *text* as <em>. */
function renderEmphasis(text: string, emClassName?: string): ReactNode {
  return text.split("*").map((part, i) =>
    i % 2 === 1 ? (
      <em key={i} className={emClassName}>
        {part}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Translated UI copy. Works inside server components, so pages can stay static. */
export function T({ k, vars, em }: { k: TKey; vars?: TVars; em?: string }) {
  return <>{renderEmphasis(useLanguage().t(k, vars), em)}</>;
}

/** Translated data value (category, transmission, fuel, weekday, amenity…). */
export function TD({ v }: { v: string }) {
  return <>{useLanguage().td(v)}</>;
}

/** Vehicle copy in the current language, falling back to the English in vehicles.ts. */
export function VehicleText({ vehicle, field }: { vehicle: Vehicle; field: "highlight" | "summary" | "description" }) {
  const { lang } = useLanguage();
  return <>{(lang === "am" && VEHICLE_AM[vehicle.slug]?.[field]) || vehicle[field]}</>;
}

/** Office address: "area" = neighbourhood, "line" = area + building, "city" = city + country. */
export function Address({ part }: { part: "area" | "line" | "city" }) {
  const { lang } = useLanguage();
  const { location } = siteConfig;
  if (part === "area") return <>{lang === "am" ? location.am.area : location.area}</>;
  if (lang === "am") {
    return <>{part === "line" ? location.am.full : `${location.am.city}፣ ${location.am.country}`}</>;
  }
  return <>{part === "line" ? `${location.area}, ${location.line1}` : `${location.city}, ${location.country}`}</>;
}
