import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarRange,
  Car,
  Clock3,
  KeyRound,
  ListFilter,
  Phone,
  ReceiptText,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { CATEGORIES, IMAGES, getFeaturedVehicles, vehicles } from "@/data/vehicles";
import { formatNumber, telLink, whatsappLink } from "@/lib/utils";
import { SafeImage } from "@/components/SafeImage";
import { QuickFinder } from "@/components/QuickFinder";
import { VehicleCard } from "@/components/VehicleCard";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppIcon } from "@/components/Icons";

const pillars = [
  {
    icon: BadgeCheck,
    title: "Well-maintained fleet",
    body: "Every car is cleaned, inspected and checked before it leaves — so the only surprise is how good it looks.",
  },
  {
    icon: ReceiptText,
    title: "Transparent daily pricing",
    body: "One clear daily rate per vehicle in ETB. Estimate your total on any car page before you ever message us.",
  },
  {
    icon: KeyRound,
    title: "Self-drive or chauffeur",
    body: "Take the keys yourself, or let a professional driver handle the city while you handle the day.",
  },
  {
    icon: Clock3,
    title: "Direct 24/7 WhatsApp",
    body: "No call centres or booking portals. Message the team directly, any time, and get a real answer.",
  },
] as const;

const steps = [
  {
    icon: ListFilter,
    title: "Browse & filter the fleet",
    body: "Narrow by category, transmission and availability to find the right car for the occasion.",
  },
  {
    icon: CalendarRange,
    title: "Pick dates & estimate cost",
    body: "Choose your dates and number of vehicles — the total updates live, rate × days × cars.",
  },
  {
    icon: WhatsAppIcon,
    title: "Confirm directly on WhatsApp",
    body: "One tap sends a pre-filled message with your car, dates and estimate. We confirm the details with you.",
  },
] as const;

export default function HomePage() {
  const featured = getFeaturedVehicles();
  const lowestRate = Math.min(...vehicles.map((v) => v.pricePerDay));
  const availableCount = vehicles.filter((v) => v.available).length;

  const facts = [
    { value: String(vehicles.length), label: "Vehicles in fleet" },
    { value: String(CATEGORIES.length), label: "Categories" },
    { value: formatNumber(lowestRate), label: `${siteConfig.currency} / day, from` },
    { value: String(availableCount), label: "Available now" },
  ];

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <div className="absolute inset-0 -z-10">
          <SafeImage src={IMAGES.hero} alt="" priority className="object-[center_60%] opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
          <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
        </div>

        <div className="container-x flex min-h-[calc(100dvh-72px)] flex-col justify-end pt-20 pb-10 sm:pb-14 lg:min-h-[820px]">
          <div className="max-w-3xl">
            <p className="eyebrow flex animate-fade-up items-center gap-3 text-brass">
              <span className="h-px w-10 bg-brass" />
              {siteConfig.location.city} · Executive · Wedding · Everyday
            </p>
            <h1 className="display mt-6 animate-fade-up text-[3.4rem] [animation-delay:80ms] sm:text-7xl lg:text-[6.5rem]">
              Arrive like
              <br />
              <em className="text-brass-light">it matters.</em>
            </h1>
            <p className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-white/65 [animation-delay:160ms] sm:text-lg">
              Executive sedans, wedding convoys, limousines and dependable everyday cars — clear daily rates in{" "}
              {siteConfig.currency}, self-drive or chauffeur, confirmed in a single WhatsApp message.
            </p>
            <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
              <Link href="/fleet/" className="btn-brass">
                Explore Fleet <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(`Hello ${siteConfig.name}, I'd like to ask about renting a car.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="mt-14 grid animate-fade-up items-end gap-8 [animation-delay:320ms] lg:grid-cols-[1fr_minmax(0,600px)]">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:max-w-md lg:grid-cols-2">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse border-l border-white/15 pl-4">
                  <dt className="text-[0.68rem] tracking-wide text-white/45 uppercase">{f.label}</dt>
                  <dd className="display text-3xl text-paper tabular-nums">{f.value}</dd>
                </div>
              ))}
            </dl>
            <QuickFinder />
          </div>
        </div>
      </section>

      {/* ───────────── Featured fleet ───────────── */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Featured fleet"
              title={
                <>
                  Chosen for the <em>moments</em> that count.
                </>
              }
              intro="From bridal flagships to executive sedans and go-anywhere SUVs — a few of the cars clients ask for most."
            />
            <Link href="/fleet/" className="btn-ghost-dark shrink-0">
              View all {vehicles.length} vehicles <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {featured.map((v, i) => (
              <VehicleCard key={v.slug} vehicle={v} size="large" priority={i < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Trust pillars ───────────── */}
      <section className="border-y border-bone-line bg-bone/60 py-24 sm:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow={`Why rent with ${siteConfig.shortName}`}
              title={
                <>
                  Simple, honest, <em>well kept.</em>
                </>
              }
              intro="No hidden fees in fine print and no booking maze — just well-presented cars and a direct line to the people who look after them."
            />
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-bone-line bg-bone-line sm:grid-cols-2 lg:col-span-8">
            {pillars.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="group bg-paper p-8 transition-colors duration-500 hover:bg-white sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-brass transition-transform duration-500 group-hover:scale-110">
                    <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="display text-2xl text-bone-line tabular-nums">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── How it works ───────────── */}
      <section className="relative overflow-hidden bg-ink py-24 text-paper sm:py-32">
        <div className="container-x">
          <SectionHeading
            tone="dark"
            align="center"
            eyebrow="How it works"
            title={
              <>
                Three steps. <em className="text-brass-light">No paperwork maze.</em>
              </>
            }
          />
          <ol className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8">
            <span
              aria-hidden="true"
              className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-brass/0 via-brass/50 to-brass/0 md:block"
            />
            {steps.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-full border border-brass/50 bg-ink text-brass">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="eyebrow mt-8 text-white/40">Step {i + 1}</p>
                <h3 className="display mt-3 text-3xl">{title}</h3>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/55">{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16 flex justify-center">
            <Link href="/fleet/" className="btn-light">
              <Car className="size-4" aria-hidden="true" /> Start browsing
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Conversion banner ───────────── */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-brass">
            <div className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 lg:block">
              <SafeImage src={IMAGES.convoy} alt="" className="object-center" />
              <div className="absolute inset-0 bg-gradient-to-r from-brass via-brass/40 to-transparent" />
            </div>
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
              <div>
                <p className="eyebrow flex items-center gap-2 text-ink/70">
                  <Sparkles className="size-3.5" aria-hidden="true" /> Custom requests
                </p>
                <h2 className="display mt-5 text-4xl text-ink sm:text-5xl lg:text-6xl">
                  Planning a convoy, a delegation or a long stay?
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75">
                  Multi-car wedding convoys, corporate accounts, airport transfers and monthly rentals are quoted
                  individually. Tell us what you need — we&rsquo;ll put together the cars and a price.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={whatsappLink(
                      `Hello ${siteConfig.name}, I'd like a custom quote (convoy / corporate / long-term rental).`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark"
                  >
                    <WhatsAppIcon className="size-4" /> Get a quote on WhatsApp
                  </a>
                  <a href={telLink()} className="btn border border-ink/25 text-ink hover:bg-ink/5">
                    <Phone className="size-4" aria-hidden="true" /> {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
