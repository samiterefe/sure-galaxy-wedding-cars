import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { CATEGORIES } from "@/data/vehicles";
import { mailLink, telLink, whatsappLink } from "@/lib/utils";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/50">{siteConfig.description}</p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light mt-8 px-5 py-3 text-xs"
            >
              <WhatsAppIcon className="size-4 text-brass" /> Start a WhatsApp chat
            </a>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-white/35">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/70 transition hover:text-brass">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-white/35">Fleet</p>
            <ul className="mt-5 space-y-3 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <Link href={`/fleet/?category=${c}`} className="text-white/70 transition hover:text-brass">
                    {c === "SUV" ? "SUVs" : c === "Economy" ? "Economy cars" : `${c}s`}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-white/35">Reach us</p>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li>
                <a href={telLink()} className="flex items-center gap-3 transition hover:text-brass">
                  <Phone className="size-4 text-brass" aria-hidden="true" /> {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailLink()} className="flex items-center gap-3 transition hover:text-brass">
                  <Mail className="size-4 text-brass" aria-hidden="true" /> {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
                <span>
                  {siteConfig.location.line1}
                  <br />
                  {siteConfig.location.city}, {siteConfig.location.country}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="display pointer-events-none mt-20 text-[18vw] leading-[0.8] text-white/[0.04] select-none lg:text-[13rem]"
        >
          {siteConfig.shortName}
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Demo preview.
          </p>
          <p>
            Rates shown are sample figures in {siteConfig.currency}. Contact details are placeholders.{" "}
            <Link href="/credits/" className="underline underline-offset-2 transition hover:text-brass">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
