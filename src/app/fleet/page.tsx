import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { FleetCatalog, FleetCatalogFromParams } from "./FleetCatalog";

export const metadata: Metadata = {
  title: "The Fleet",
  description: `Browse executive sedans, limousines, SUVs and economy cars. Contact ${siteConfig.shortName} for custom wedding and daily rental quotes.`,
};

export default function FleetPage() {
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
              Our real wedding and VIP fleet, with live availability. Filter by category and gearbox, then open any car
              to send your dates and request a price.
            </p>
            <p className="text-white/80">
              <span className="font-semibold text-brass">Contact for Price</span>{" "}
              <span className="text-white/40">— custom wedding &amp; daily rates</span>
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
