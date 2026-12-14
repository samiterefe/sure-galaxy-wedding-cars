import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Briefcase, CalendarClock, Check, ChevronRight, Cog, Fuel, Tag, Users } from "lucide-react";
import { getVehicleBySlug, vehicles } from "@/data/vehicles";
import { siteConfig } from "@/config/site";
import { StatusBadge } from "@/components/StatusBadge";
import { VehicleCard } from "@/components/VehicleCard";
import { Gallery } from "./Gallery";
import { BookingEstimator } from "./BookingEstimator";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): Array<{ slug: string }> {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) return { title: "Vehicle not found" };
  return {
    title: vehicle.name,
    description: `${vehicle.summary} Contact Sure.Galaxy for a custom wedding or daily rental quote.`,
  };
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) notFound();

  const specs = [
    { icon: Users, label: "Seats", value: `${vehicle.seats} passengers` },
    { icon: Cog, label: "Transmission", value: vehicle.transmission },
    { icon: Fuel, label: "Fuel type", value: vehicle.fuel },
    { icon: Briefcase, label: "Luggage", value: `${vehicle.luggage} large bags` },
    ...(vehicle.year ? [{ icon: CalendarClock, label: "Model year", value: String(vehicle.year) }] : []),
    { icon: Tag, label: "Category", value: vehicle.category },
  ];

  const related = vehicles
    .filter((v) => v.slug !== vehicle.slug)
    .sort((a, b) => Number(b.category === vehicle.category) - Number(a.category === vehicle.category) || a.rank - b.rank)
    .slice(0, 3);

  return (
    <>
      <div className="container-x pt-8 pb-24 sm:pt-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-stone">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3" />
            </li>
            <li>
              <Link href="/fleet/" className="transition hover:text-ink">
                Fleet
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3" />
            </li>
            <li>
              <Link href={`/fleet/?category=${vehicle.category}`} className="transition hover:text-ink">
                {vehicle.category}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3" />
            </li>
            <li aria-current="page" className="text-ink">
              {vehicle.name}
            </li>
          </ol>
        </nav>

        {/* Title */}
        <header className="mt-8 flex flex-col gap-6 border-b border-bone-line pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge available={vehicle.available} className="bg-ink text-white" />
              {vehicle.highlight && (
                <span className="rounded-full bg-brass px-3 py-1 text-[0.68rem] font-semibold tracking-wide text-ink">
                  {vehicle.highlight}
                </span>
              )}
            </div>
            <p className="eyebrow mt-6 text-stone">
              {[vehicle.make, vehicle.year, vehicle.category].filter(Boolean).join(" · ")}
            </p>
            <h1 className="display mt-3 text-5xl sm:text-6xl lg:text-7xl">{vehicle.name}</h1>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-graphite">{vehicle.summary}</p>
        </header>

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
          {/* Left column */}
          <div className="min-w-0">
            <Gallery images={vehicle.images} name={vehicle.name} />

            <section className="mt-16" aria-labelledby="specs-heading">
              <h2 id="specs-heading" className="eyebrow text-brass-dark">
                Specifications
              </h2>
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-bone-line bg-bone-line sm:grid-cols-3">
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="bg-white p-5 sm:p-6">
                    <Icon className="size-5 text-brass-dark" strokeWidth={1.5} aria-hidden="true" />
                    <dt className="mt-4 text-xs text-stone">{label}</dt>
                    <dd className="mt-1 font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-16 grid gap-10 md:grid-cols-2" aria-labelledby="about-heading">
              <div>
                <h2 id="about-heading" className="eyebrow text-brass-dark">
                  About this vehicle
                </h2>
                <p className="mt-5 leading-relaxed text-graphite">{vehicle.description}</p>
              </div>
              <div>
                <h2 className="eyebrow text-brass-dark">Included &amp; available</h2>
                <ul className="mt-5 space-y-3">
                  {vehicle.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-3 border-b border-bone pb-3 text-sm">
                      <span className="grid size-6 place-items-center rounded-full bg-ink text-brass">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Right column — estimator */}
          <aside id="estimate" className="scroll-mt-24 lg:sticky lg:top-24 lg:self-start" aria-label="Booking request">
            <BookingEstimator vehicle={vehicle} />
            <p className="mt-4 px-2 text-center text-xs leading-relaxed text-stone">
              No payment is taken online. Your inquiry opens WhatsApp with the details pre-filled — the {siteConfig.shortName} team
              confirms availability and terms with you directly.
            </p>
          </aside>
        </div>
      </div>

      {/* Mobile sticky booking bar */}
      <div id="mobile-book-bar" className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-ink/95 backdrop-blur-xl lg:hidden">
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <p className="text-paper">
            <span className="block text-base font-semibold">Contact for Price</span>
            <span className="block text-[0.68rem] text-white/50">Custom Wedding &amp; Daily Rates</span>
          </p>
          <a href="#estimate" className="btn-brass px-5 py-3 text-xs">
            Request price
          </a>
        </div>
      </div>

      {/* Related */}
      <section className="border-t border-bone-line bg-bone/50 py-20">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-4xl sm:text-5xl">You might also consider</h2>
            <Link href="/fleet/" className="hidden text-sm font-semibold underline-offset-4 hover:underline sm:block">
              Full fleet →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((v) => (
              <VehicleCard key={v.slug} vehicle={v} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
