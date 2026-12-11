import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarRange,
  Car,
  Clock3,
  KeyRound,
  ListFilter,
  MapPin,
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
    title: "Wedding-ready presentation",
    body: "Cars are detailed before every booking and can be dressed with ribbons and flowers for the big day.",
  },
  {
    icon: ReceiptText,
    title: "Transparent daily pricing",
    body: "One clear daily rate per car in ETB. Estimate your whole convoy on any car page before you message us.",
  },
  {
    icon: KeyRound,
    title: "Chauffeur or self-drive",
    body: "Let a professional driver handle the procession, or take the keys yourself for everyday trips.",
  },
  {
    icon: Clock3,
    title: "Direct WhatsApp booking",
    body: "No call centres or booking portals. Message Sure.Galaxy directly and plan your cars with a real person.",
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
    body: "One tap sends a pre-filled message with your car, dates and estimate to Sure.Galaxy, who confirms the details with you.",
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
            <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-brass/40 bg-ink/40 px-4 py-2 text-[0.68rem] font-semibold tracking-[0.24em] text-brass uppercase backdrop-blur">
              <span className="size-1.5 rounded-full bg-brass" />
              {siteConfig.name} • {siteConfig.location.area}
            </p>
            <h1 className="mt-7 animate-fade-up [animation-delay:80ms]">
              <span className="display block text-[3.7rem] tracking-[0.02em] whitespace-nowrap text-brass-light sm:text-8xl lg:text-[8.5rem]">
                <em className="text-brass">Sure</em>
                <span className="text-brass">.</span>Galaxy
              </span>
              <span className="display mt-1 block text-[2.6rem] text-paper sm:text-6xl lg:text-[4.5rem]">
                Wedding <em>Cars</em>
              </span>
              <span className="mt-6 flex items-center gap-4 text-sm font-semibold tracking-[0.2em] text-white/80 uppercase sm:text-base">
                <span aria-hidden="true" className="h-px w-10 bg-brass" />
                Luxury Convoys &amp; Executive Rentals
              </span>
            </h1>
            <p className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-white/65 [animation-delay:160ms] sm:text-lg">
              Luxury wedding convoys, bridal limousines and executive Mercedes &amp; SUV rentals across{" "}
              {siteConfig.location.city} — clear daily rates in {siteConfig.currency} and direct booking on WhatsApp.
            </p>
            <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
              <Link href="/fleet/" className="btn-brass">
                Explore the Fleet <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink(`Hello ${siteConfig.name}, I'd like to ask about renting a car.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp {siteConfig.phoneDisplay}
              </a>
            </div>
            <div className="mt-7 flex animate-fade-up flex-col gap-2.5 text-sm text-white/60 [animation-delay:280ms] sm:flex-row sm:flex-wrap sm:gap-x-6">
              <a
                href={siteConfig.mapLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition hover:text-brass"
              >
                <MapPin className="size-4 text-brass" aria-hidden="true" />
                {siteConfig.location.area}, {siteConfig.location.line1}
              </a>
              <a href={telLink()} className="flex items-center gap-2 transition hover:text-brass">
                <Phone className="size-4 text-brass" aria-hidden="true" />
                {siteConfig.phoneDisplay}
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
              eyebrow="The Sure.Galaxy fleet"
              title={
                <>
                  Chosen for the <em>moments</em> that count.
                </>
              }
              intro="Classic white convoy Mercedes, the beloved “Smiling” E-Class, executive W211s and a bridal stretch limousine."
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
              eyebrow={`Why ${siteConfig.name}`}
              title={
                <>
                  Simple, honest, <em>well kept.</em>
                </>
              }
              intro="No hidden fees in fine print and no booking maze — just beautifully presented cars and a direct line to the team who looks after them."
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
                  Planning a wedding convoy?
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75">
                  Matched white or black Mercedes convoys with a bridal limousine, plus corporate, airport and long-term
                  rentals — all quoted individually. Tell Sure.Galaxy your date and we&rsquo;ll put together the cars and a price.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={whatsappLink(
                      `Hello ${siteConfig.name}, I'd like a quote for a wedding convoy / custom rental.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark"
                  >
                    <WhatsAppIcon className="size-4" /> Get a convoy quote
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
