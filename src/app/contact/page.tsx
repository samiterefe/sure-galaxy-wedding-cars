import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { siteConfig } from "@/config/site";
import { cn, mailLink, telLink } from "@/lib/utils";
import { TelegramIcon, TikTokIcon, WhatsAppIcon } from "@/components/Icons";
import { ChatLink } from "@/components/ChatLink";
import { Address, T, TD } from "@/components/T";
import type { TKey } from "@/data/translations";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call or WhatsApp ${siteConfig.name} on ${siteConfig.phoneDisplay}, or follow ${siteConfig.tiktok.handle} on TikTok.`,
};

interface ContactChannel {
  label: TKey;
  value: string;
  detail?: ReactNode;
  /** A plain link, or a chat that opens with a translated message. */
  href: string | { chat: "whatsapp" | "telegram" };
  cta: TKey;
  icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;
  external?: boolean;
  featured?: boolean;
}

const emailHref = mailLink(`Rental inquiry — ${siteConfig.name}`);

const channels: ContactChannel[] = [
  {
    label: "contact.whatsapp",
    value: siteConfig.phoneDisplay,
    detail: siteConfig.phoneLocal,
    href: { chat: "whatsapp" },
    cta: "contact.whatsappCta",
    icon: WhatsAppIcon,
    featured: true,
  },
  {
    label: "contact.telegram",
    value: `@${siteConfig.telegramUsername}`,
    detail: <T k="contact.telegramDetail" />,
    href: { chat: "telegram" },
    cta: "contact.telegramCta",
    icon: TelegramIcon,
  },
  {
    label: "contact.phone",
    value: siteConfig.phoneDisplay,
    detail: siteConfig.phoneLocal,
    href: telLink(),
    cta: "contact.phoneCta",
    icon: Phone,
  },
  {
    label: "contact.tiktok",
    value: siteConfig.tiktok.handle,
    detail: <T k="contact.tiktokDetail" />,
    href: siteConfig.tiktok.url,
    cta: "contact.tiktokCta",
    icon: TikTokIcon,
    external: true,
  },
  ...(siteConfig.email && emailHref
    ? [{ label: "contact.email" as const, value: siteConfig.email, href: emailHref, cta: "contact.emailCta" as const, icon: Mail }]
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
            <span className="h-px w-8 bg-brass" /> <T k="contact.eyebrow" />
          </p>
          <h1 className="display mt-5 max-w-4xl text-5xl sm:text-7xl lg:text-8xl">
            <T k="contact.title" em="text-brass-light" />
          </h1>
          <p className="mt-6 max-w-xl text-white/55">
            <T k="contact.intro" vars={{ site: siteConfig.name, phone: siteConfig.phoneDisplay }} />
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/50">
            <span className="size-1.5 rounded-full bg-brass" /> <Address part="line" />
          </p>
        </div>
      </section>

      {/* Channel cards */}
      <section className="container-x relative z-10 -mt-24 sm:-mt-28">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ label, value, detail, href, cta, icon: Icon, external, featured }) => {
            const className = cn(
              "group flex h-full flex-col rounded-3xl border p-7 transition-all duration-500 ease-out-quint hover:-translate-y-1",
              featured
                ? "border-brass bg-brass text-ink"
                : "border-bone-line bg-white text-ink hover:border-ink/30 hover:shadow-[0_24px_60px_-30px_rgba(11,11,12,0.35)]",
            );
            const content = (
              <>
                <div className="flex items-start justify-between">
                  <span className={cn("grid size-12 place-items-center rounded-full", featured ? "bg-ink text-brass" : "bg-ink text-paper")}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
                </div>
                <p className={cn("eyebrow mt-10", featured ? "text-ink/60" : "text-stone")}>
                  <T k={label} />
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight break-all">{value}</p>
                {detail && <p className={cn("mt-1 text-sm", featured ? "text-ink/65" : "text-stone")}>{detail}</p>}
                <p className={cn("mt-6 text-sm font-semibold underline-offset-4 group-hover:underline", featured ? "text-ink" : "text-graphite")}>
                  <T k={cta} />
                </p>
              </>
            );
            return (
              <li key={label}>
                {typeof href === "string" ? (
                  <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={className}>
                    {content}
                  </a>
                ) : (
                  <ChatLink channel={href.chat} message="common.question" className={className}>
                    {content}
                  </ChatLink>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Hours + Map */}
      <section className="container-x grid gap-6 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-3xl border border-bone-line bg-white p-7 sm:p-10">
          <p className="eyebrow flex items-center gap-2 text-brass-dark">
            <Clock className="size-3.5" aria-hidden="true" /> <T k="contact.hours" />
          </p>
          <dl className="mt-6 divide-y divide-bone">
            {siteConfig.hours.map((h) => (
              <div key={h.day} className="flex items-center justify-between py-3.5 text-sm">
                <dt className={cn("font-medium", h.closed ? "text-stone" : "text-ink")}><TD v={h.day} /></dt>
                <dd className={cn("tabular-nums", h.closed ? "text-stone italic" : "text-graphite")}><TD v={h.hours} /></dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 rounded-xl bg-paper p-4 text-xs leading-relaxed text-graphite">
            <span className="font-semibold text-ink"><T k="contact.hoursTbc" /></span>{" "}
            <T k="contact.hoursNote" vars={{ phone: siteConfig.phoneDisplay }} />
          </p>
        </div>

        {/* Live Google Map — URLs live in siteConfig.mapEmbedUrl / mapLinkUrl. */}
        <div className="flex flex-col overflow-hidden rounded-3xl border border-bone-line bg-white">
          <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="eyebrow flex items-center gap-2 text-brass-dark">
                <MapPin className="size-3.5" aria-hidden="true" /> <T k="contact.findUs" />
              </p>
              <p className="mt-3 font-semibold">
                <Address part="line" />
              </p>
              <p className="text-sm text-graphite">
                <Address part="city" />
              </p>
            </div>
            <a href={siteConfig.mapLinkUrl} target="_blank" rel="noopener noreferrer" className="btn-dark shrink-0 px-5 py-3 text-xs">
              <MapPin className="size-3.5" aria-hidden="true" /> <T k="contact.openMaps" />
            </a>
          </div>
          <div className="relative min-h-[360px] flex-1 border-t border-bone-line bg-bone">
            <iframe
              src={siteConfig.mapEmbedUrl}
              title={`${siteConfig.name} - ${siteConfig.location.line1}, ${siteConfig.location.area}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="border-t border-bone-line bg-bone/50 py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="eyebrow flex items-center gap-3 text-brass-dark">
              <span className="h-px w-8 bg-current" /> <T k="contact.form.eyebrow" />
            </p>
            <h2 className="display mt-4 text-4xl sm:text-5xl lg:text-6xl">
              <T k="contact.form.title" />
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-graphite">
              <T k="contact.form.intro" />
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
