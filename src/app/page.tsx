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
import { telLink } from "@/lib/utils";
import { Address, T } from "@/components/T";
import { BridalGuaranteeFaq } from "@/components/BridalGuaranteeFaq";
import { ChatLink } from "@/components/ChatLink";
import { SafeImage } from "@/components/SafeImage";
import { QuickFinder } from "@/components/QuickFinder";
import { VehicleCard } from "@/components/VehicleCard";
import { SectionHeading } from "@/components/SectionHeading";
import { TelegramIcon, WhatsAppIcon } from "@/components/Icons";

const pillars = [
  {
    icon: BadgeCheck,
    title: "home.pillar1.title",
    body: "home.pillar1.body",
  },
  {
    icon: ReceiptText,
    title: "home.pillar2.title",
    body: "home.pillar2.body",
  },
  {
    icon: KeyRound,
    title: "home.pillar3.title",
    body: "home.pillar3.body",
  },
  {
    icon: Clock3,
    title: "home.pillar4.title",
    body: "home.pillar4.body",
  },
] as const;

const steps = [
  {
    icon: ListFilter,
    title: "home.step1.title",
    body: "home.step1.body",
  },
  {
    icon: CalendarRange,
    title: "home.step2.title",
    body: "home.step2.body",
  },
  {
    icon: WhatsAppIcon,
    title: "home.step3.title",
    body: "home.step3.body",
  },
] as const;

export default function HomePage() {
  const featured = getFeaturedVehicles();
  const availableCount = vehicles.filter((v) => v.available).length;

  const facts = [
    { value: String(vehicles.length), label: "home.fact.vehicles" },
    { value: String(CATEGORIES.length), label: "home.fact.categories" },
    { value: "1–5+", label: "home.fact.perBooking" },
    { value: String(availableCount), label: "home.fact.available" },
  ] as const;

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
              {siteConfig.name} • <Address part="area" />
            </p>
            <h1 className="mt-7 animate-fade-up [animation-delay:80ms]">
              <span lang="en" className="display block text-[3.7rem] tracking-[0.02em] whitespace-nowrap text-brass-light sm:text-8xl lg:text-[8.5rem]">
                <em className="text-brass">Sure</em>
                <span className="text-brass">.</span>Galaxy
              </span>
              <span className="display mt-1 block text-[2.6rem] text-paper sm:text-6xl lg:text-[4.5rem]">
                <T k="home.hero.wedding" />
              </span>
              <span className="mt-6 flex items-center gap-4 text-sm font-semibold tracking-[0.2em] text-white/80 uppercase sm:text-base">
                <span aria-hidden="true" className="h-px w-10 bg-brass" />
                <T k="home.hero.tag" />
              </span>
            </h1>
            <p className="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-white/65 [animation-delay:160ms] sm:text-lg">
              <T k="home.hero.sub" />
            </p>
            <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
              <Link href="/fleet/" className="btn-brass">
                <T k="home.hero.explore" /> <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <TelegramIcon className="size-4" /> <T k="home.hero.telegram" />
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
                <Address part="line" />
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
                  <dt className="text-[0.68rem] tracking-wide text-white/45 uppercase"><T k={f.label} /></dt>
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
              eyebrow={<T k="home.featured.eyebrow" />}
              title={<T k="home.featured.title" />}
              intro={<T k="home.featured.intro" />}
            />
            <Link href="/fleet/" className="btn-ghost-dark shrink-0">
              <T k="home.featured.viewAll" vars={{ n: vehicles.length }} /> <ArrowRight className="size-4" aria-hidden="true" />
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
              eyebrow={<T k="home.pillars.eyebrow" vars={{ site: siteConfig.name }} />}
              title={<T k="home.pillars.title" />}
              intro={<T k="home.pillars.intro" />}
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
                <h3 className="mt-8 text-lg font-semibold tracking-tight"><T k={title} /></h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite"><T k={body} /></p>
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
            eyebrow={<T k="home.how.eyebrow" />}
            title={<T k="home.how.title" em="text-brass-light" />}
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
                <p className="eyebrow mt-8 text-white/40"><T k="home.how.step" vars={{ n: i + 1 }} /></p>
                <h3 className="display mt-3 text-3xl"><T k={title} /></h3>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/55"><T k={body} /></p>
              </li>
            ))}
          </ol>
          <div className="mt-16 flex justify-center">
            <Link href="/fleet/" className="btn-light">
              <Car className="size-4" aria-hidden="true" /> <T k="home.how.start" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───────────── Bridal guarantee & FAQ ───────────── */}
      <BridalGuaranteeFaq />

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
                  <Sparkles className="size-3.5" aria-hidden="true" /> <T k="home.banner.eyebrow" />
                </p>
                <h2 className="display mt-5 text-4xl text-ink sm:text-5xl lg:text-6xl">
                  <T k="home.banner.title" />
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/75">
                  <T k="home.banner.body" />
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <ChatLink channel="whatsapp" message="home.banner.message" className="btn-dark">
                    <WhatsAppIcon className="size-4" /> <T k="home.banner.cta" />
                  </ChatLink>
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
