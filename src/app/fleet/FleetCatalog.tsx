"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDownUp, ChevronDown, RotateCcw, SearchX } from "lucide-react";
import {
  CATEGORIES,
  TRANSMISSIONS,
  isTransmission,
  isVehicleCategory,
  vehicles,
  type Transmission,
  type VehicleCategory,
} from "@/data/vehicles";
import { T } from "@/components/T";
import { VehicleCard } from "@/components/VehicleCard";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type CategoryFilter = VehicleCategory | "All";
type TransmissionFilter = Transmission | "All";
type SortOption = "featured" | "name-asc" | "category";

const SORT_OPTIONS: ReadonlyArray<SortOption> = ["featured", "name-asc", "category"];

function isSortOption(value: string): value is SortOption {
  return (SORT_OPTIONS as ReadonlyArray<string>).includes(value);
}

export interface FleetFilters {
  category: CategoryFilter;
  transmission: TransmissionFilter;
  availableOnly: boolean;
  sort: SortOption;
}

const DEFAULT_FILTERS: FleetFilters = {
  category: "All",
  transmission: "All",
  availableOnly: false,
  sort: "featured",
};

function filtersFromParams(params: URLSearchParams): FleetFilters {
  const category = params.get("category") ?? "";
  const transmission = params.get("transmission") ?? "";
  const sort = params.get("sort") ?? "";
  return {
    category: isVehicleCategory(category) ? category : "All",
    transmission: isTransmission(transmission) ? transmission : "All",
    availableOnly: params.get("available") === "1",
    sort: isSortOption(sort) ? sort : "featured",
  };
}

function filtersToQuery(f: FleetFilters): string {
  const p = new URLSearchParams();
  if (f.category !== "All") p.set("category", f.category);
  if (f.transmission !== "All") p.set("transmission", f.transmission);
  if (f.availableOnly) p.set("available", "1");
  if (f.sort !== "featured") p.set("sort", f.sort);
  const qs = p.toString();
  return qs ? `?${qs}` : "";
}

/** Reads initial filters from the URL (e.g. from the homepage Quick Finder). */
export function FleetCatalogFromParams() {
  const params = useSearchParams();
  const key = params.toString();
  // Remount when the query changes from outside (e.g. footer category links).
  return <FleetCatalog key={key} initial={filtersFromParams(new URLSearchParams(key))} />;
}

export function FleetCatalog({ initial = DEFAULT_FILTERS }: { initial?: FleetFilters }) {
  const { t, td } = useLanguage();
  const [filters, setFilters] = useState<FleetFilters>(initial);
  const set = <K extends keyof FleetFilters>(key: K, value: FleetFilters[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  // Keep the URL shareable without triggering a navigation.
  useEffect(() => {
    const next = `${window.location.pathname}${filtersToQuery(filters)}`;
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [filters]);

  const results = useMemo(() => {
    const list = vehicles.filter(
      (v) =>
        (filters.category === "All" || v.category === filters.category) &&
        (filters.transmission === "All" || v.transmission === filters.transmission) &&
        (!filters.availableOnly || v.available),
    );
    return [...list].sort((a, b) => {
      if (filters.sort === "name-asc") return a.name.localeCompare(b.name);
      if (filters.sort === "category")
        return CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.rank - b.rank;
      return a.rank - b.rank;
    });
  }, [filters]);

  const isDirty =
    filters.category !== DEFAULT_FILTERS.category ||
    filters.transmission !== DEFAULT_FILTERS.transmission ||
    filters.availableOnly !== DEFAULT_FILTERS.availableOnly ||
    filters.sort !== DEFAULT_FILTERS.sort;

  const reset = () => setFilters(DEFAULT_FILTERS);

  const countFor = (c: CategoryFilter) => (c === "All" ? vehicles.length : vehicles.filter((v) => v.category === c).length);

  return (
    <>
      {/* Filter bar */}
      <div className="sticky top-[72px] z-30 border-b border-bone-line bg-paper/90 backdrop-blur-xl">
        <div className="container-x py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category pills */}
            <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
              <div className="flex w-max gap-2">
                {(["All", ...CATEGORIES] as const).map((c) => {
                  const active = filters.category === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => set("category", c)}
                      aria-pressed={active}
                      className={cn(
                        "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition",
                        active
                          ? "border-ink bg-ink text-paper"
                          : "border-bone-line bg-white text-graphite hover:border-ink/40 hover:text-ink",
                      )}
                    >
                      {c === "All" ? t("fleet.all") : td(c)}
                      <span className={cn("text-[0.68rem] tabular-nums", active ? "text-brass" : "text-stone")}>
                        {countFor(c)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {/* Transmission segmented control */}
              <div className="flex rounded-full border border-bone-line bg-white p-1" role="group" aria-label="Filter by transmission">
                {(["All", ...TRANSMISSIONS] as const).map((gear) => {
                  const active = filters.transmission === gear;
                  return (
                    <button
                      key={gear}
                      type="button"
                      onClick={() => set("transmission", gear)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-full px-3.5 py-1.5 text-xs font-semibold transition",
                        active ? "bg-ink text-paper" : "text-graphite hover:text-ink",
                      )}
                    >
                      {gear === "All" ? t("fleet.anyGearbox") : td(gear)}
                    </button>
                  );
                })}
              </div>

              {/* Availability switch */}
              <label className="flex cursor-pointer items-center gap-2.5 rounded-full border border-bone-line bg-white py-1.5 pr-4 pl-1.5 text-xs font-semibold text-graphite select-none">
                <input
                  type="checkbox"
                  role="switch"
                  className="peer sr-only"
                  checked={filters.availableOnly}
                  onChange={(e) => set("availableOnly", e.target.checked)}
                />
                <span
                  aria-hidden="true"
                  className="relative h-6 w-10 rounded-full bg-bone-line transition peer-checked:bg-go peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-4"
                />
                {t("fleet.availableOnly")}
              </label>

              {/* Sort */}
              <label className="relative">
                <span className="sr-only">Sort vehicles</span>
                <ArrowDownUp className="pointer-events-none absolute top-1/2 left-3.5 size-3.5 -translate-y-1/2 text-stone" aria-hidden="true" />
                <select
                  value={filters.sort}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (isSortOption(v)) set("sort", v);
                  }}
                  className="appearance-none rounded-full border border-bone-line bg-white py-2.5 pr-9 pl-9 text-xs font-semibold text-ink transition hover:border-ink/40 focus:border-ink focus:outline-none"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o} value={o}>
                      {t(`fleet.sort.${o}`)}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-stone" aria-hidden="true" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <section className="container-x py-10 sm:py-14">
        <div className="mb-8 flex items-center justify-between gap-4">
          <p className="text-sm text-graphite" aria-live="polite">
            <T
              k="fleet.showing"
              vars={{ n: results.length, total: vehicles.length }}
              em="font-semibold text-ink not-italic tabular-nums"
            />
          </p>
          <button
            type="button"
            onClick={reset}
            disabled={!isDirty}
            className="flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 transition hover:underline disabled:pointer-events-none disabled:opacity-30"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" /> {t("fleet.reset")}
          </button>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((v, i) => (
              <div key={v.slug} className="animate-fade-up" style={{ animationDelay: `${Math.min(i, 6) * 50}ms` }}>
                <VehicleCard vehicle={v} priority={i < 3} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-3xl border border-dashed border-bone-line px-6 py-20 text-center">
            <SearchX className="size-10 text-stone" strokeWidth={1.3} aria-hidden="true" />
            <h2 className="display mt-6 text-3xl">{t("fleet.empty.title")}</h2>
            <p className="mt-3 max-w-sm text-sm text-graphite">
              {t("fleet.empty.body")}
            </p>
            <button type="button" onClick={reset} className="btn-dark mt-8">
              <RotateCcw className="size-4" aria-hidden="true" /> {t("fleet.reset")}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
