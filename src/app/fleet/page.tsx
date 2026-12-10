import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { formatNumber } from "@/lib/utils";
import { FleetCatalog, FleetCatalogFromParams } from "./FleetCatalog";

export const metadata: Metadata = {
  title: "The Fleet",
  description: `Browse executive sedans, limousines, SUVs and economy cars. Demo daily rates in ${siteConfig.currency}.`,
};

export default function FleetPage() {
  const min = Math.min(...vehicles.map((v) => v.pricePerDay));
  const max = Math.max(...vehicles.map((v) => v.pricePerDay));

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="container-x relative grid gap-8 pt-16 pb-14 sm:pt-24 sm:pb-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-brass">
              <span className="h-px w-8 bg-brass" /> The showroom
            </p>
            <h1 className="display mt-5 text-5xl sm:text-7xl lg:text-8xl">
              The <em className="text-brass-light">fleet.</em>
            </h1>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-white/55 lg:pb-3">
            <p>
              Every vehicle, with honest daily rates and live availability. Filter by category and gearbox, then open
              any car to estimate your total.
            </p>
            <p className="text-white/80">
              Daily rates from{" "}
              <span className="font-semibold text-brass">
                {formatNumber(min)} – {formatNumber(max)} {siteConfig.currency}
              </span>{" "}
              <span className="text-white/40">(demo pricing)</span>
            </p>
          </div>
        </div>
      </section>

      {/* Pre-rendered with default filters; hydrates with any ?category=…&transmission=… from the URL. */}
      <Suspense fallback={<FleetCatalog />}>
        <FleetCatalogFromParams />
      </Suspense>
    </>
  );
}
