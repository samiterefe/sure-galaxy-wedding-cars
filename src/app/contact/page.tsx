import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { siteConfig } from "@/config/site";
import { cn, mailLink, telLink, whatsappLink } from "@/lib/utils";
import { TikTokIcon, WhatsAppIcon } from "@/components/Icons";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or WhatsApp ${siteConfig.name} on ${siteConfig.phoneDisplay}, or follow ${siteConfig.tiktok.handle} on TikTok.`,
};

interface ContactChannel {
  label: string;
  value: string;
  detail?: string;
  href: string;
  cta: string;
  icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;
  external?: boolean;
  featured?: boolean;
}

const emailHref = mailLink(`Rental inquiry — ${siteConfig.name}`);

const channels: ContactChannel[] = [
  {
    label: "WhatsApp",
    value: siteConfig.phoneDisplay,
    detail: siteConfig.phoneInternational,
    href: whatsappLink(`Hello ${siteConfig.name}, I have a question about renting a car.`),
    cta: "Start a chat",
    icon: WhatsAppIcon,
    external: true,
    featured: true,
  },
  {
    label: "Phone",
    value: siteConfig.phoneDisplay,
    detail: siteConfig.phoneInternational,
    href: telLink(),
    cta: "Call now",
    icon: Phone,
  },
  {
    label: "TikTok",
    value: siteConfig.tiktok.handle,
    detail: "Follow Galaxy on TikTok",
    href: siteConfig.tiktok.url,
    cta: "Open TikTok",
    icon: TikTokIcon,
    external: true,
  },
  ...(siteConfig.email && emailHref
    ? [{ label: "Email", value: siteConfig.email, href: emailHref, cta: "Send an email", icon: Mail }]
    : []),
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="container-x relative pt-16 pb-36 sm:pt-24 sm:pb-44">
          <p className="eyebrow flex items-center gap-3 text-brass">
            <span className="h-px w-8 bg-brass" /> Contact
          </p>
          <h1 className="display mt-5 max-w-4xl text-5xl sm:text-7xl lg:text-8xl">
            Talk to a person, <em className="text-brass-light">not a portal.</em>
          </h1>
          <p className="mt-6 max-w-xl text-white/55">
            Wedding dates, convoy quotes or a last-minute car — reach {siteConfig.name} directly on{" "}
            {siteConfig.phoneDisplay}. WhatsApp is the quickest way to plan your cars.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/50">
            <span className="size-1.5 rounded-full bg-brass" /> {siteConfig.name} · {siteConfig.location.city},{" "}
            {siteConfig.location.country}
          </p>
        </div>
      </section>

      {/* Channel cards */}
      <section className="container-x relative z-10 -mt-24 sm:-mt-28">
        <ul className="grid gap-4 md:grid-cols-3">
          {channels.map(({ label, value, detail, href, cta, icon: Icon, external, featured }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(
                  "group flex h-full flex-col rounded-3xl border p-7 transition-all duration-500 ease-out-quint hover:-translate-y-1",
                  featured
                    ? "border-brass bg-brass text-ink"
                    : "border-bone-line bg-white text-ink hover:border-ink/30 hover:shadow-[0_24px_60px_-30px_rgba(11,11,12,0.35)]",
                )}
              >
                <div className="flex items-start justify-between">
                  <span className={cn("grid size-12 place-items-center rounded-full", featured ? "bg-ink text-brass" : "bg-ink text-paper")}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                </div>
                <p className={cn("eyebrow mt-10", featured ? "text-ink/60" : "text-stone")}>{label}</p>
                <p className="mt-2 text-xl font-semibold tracking-tight break-all">{value}</p>
                {detail && <p className={cn("mt-1 text-sm", featured ? "text-ink/65" : "text-stone")}>{detail}</p>}
                <p className={cn("mt-6 text-sm font-semibold underline-offset-4 group-hover:underline", featured ? "text-ink" : "text-graphite")}>
                  {cta}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Hours + Map */}
      <section className="container-x grid gap-6 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-3xl border border-bone-line bg-white p-7 sm:p-10">
          <p className="eyebrow flex items-center gap-2 text-brass-dark">
            <Clock className="size-3.5" aria-hidden="true" /> Business hours
          </p>
          <dl className="mt-6 divide-y divide-bone">
            {siteConfig.hours.map((h) => (
              <div key={h.day} className="flex items-center justify-between py-3.5 text-sm">
                <dt className={cn("font-medium", h.closed ? "text-stone" : "text-ink")}>{h.day}</dt>
                <dd className={cn("tabular-nums", h.closed ? "text-stone italic" : "text-graphite")}>{h.hours}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 rounded-xl bg-paper p-4 text-xs leading-relaxed text-graphite">
            <span className="font-semibold text-ink">Office hours to be confirmed.</span> Times shown are placeholders — for
            wedding days and early pickups, message {siteConfig.phoneDisplay} on WhatsApp.
          </p>
        </div>

        {/* Map placeholder — replace with a Google Maps <iframe> once the address is confirmed. */}
        <div className="relative min-h-[420px] overflow-hidden rounded-3xl bg-ink-2 text-paper">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:36px_36px]"
          />
          <svg aria-hidden="true" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <g fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="14" strokeLinecap="round">
              <path d="M-20 300 C120 280 200 200 320 210 S520 120 640 90" />
              <path d="M140 -20 C160 120 220 240 200 460" />
            </g>
            <g fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6">
              <path d="M-20 120 L640 170" />
              <path d="M420 -20 L380 460" />
              <path d="M-20 390 C200 360 380 400 640 330" />
            </g>
            <g fill="none" stroke="rgba(195,160,99,0.55)" strokeWidth="2" strokeDasharray="6 8">
              <path d="M200 460 C205 330 250 230 300 210" />
            </g>
            <circle cx="300" cy="210" r="60" fill="rgba(195,160,99,0.06)" stroke="rgba(195,160,99,0.25)" />
            <circle cx="300" cy="210" r="28" fill="rgba(195,160,99,0.12)" />
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="grid size-12 place-items-center rounded-full bg-brass text-ink shadow-[0_0_0_8px_rgba(195,160,99,0.2)]">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
          </div>
          <div className="absolute inset-x-5 bottom-5 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-ink/80 p-5 backdrop-blur-xl sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow text-brass">Location</p>
              <p className="mt-2 font-semibold">
                {siteConfig.location.city} — {siteConfig.location.line1}
              </p>
              <p className="text-sm text-white/50">
                Office address placeholder · {siteConfig.location.city}, {siteConfig.location.country}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-[0.68rem] tracking-wide text-white/50 uppercase">
              Map embed coming soon
            </span>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="border-t border-bone-line bg-bone/50 py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow flex items-center gap-3 text-brass-dark">
              <span className="h-px w-8 bg-current" /> Send an inquiry
            </p>
            <h2 className="display mt-4 text-4xl sm:text-5xl lg:text-6xl">
              Tell us what you <em>need.</em>
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-graphite">
              Fill in a few details and review your inquiry — then send it to us on WhatsApp in one tap.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
