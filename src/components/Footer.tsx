import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { CATEGORIES } from "@/data/vehicles";
import { mailLink, telLink, whatsappLink } from "@/lib/utils";
import { Address, T } from "@/components/T";
import { Logo } from "@/components/Logo";
import { TelegramIcon, TikTokIcon, WhatsAppIcon } from "@/components/Icons";

export function Footer() {
  const year = new Date().getFullYear();
  const email = mailLink();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="container-x relative pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/50"><T k="footer.description" /></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-ghost-light px-5 py-3 text-xs">
                <WhatsAppIcon className="size-4 text-brass" /> <T k="footer.chatWhatsapp" />
              </a>
              <a
                href={siteConfig.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on TikTok`}
                className="btn-ghost-light px-5 py-3 text-xs"
              >
                <TikTokIcon className="size-4 text-brass" /> {siteConfig.tiktok.handle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-white/35"><T k="footer.explore" /></p>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/70 transition hover:text-brass">
                    <T k={l.key} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-white/35"><T k="footer.fleet" /></p>
            <ul className="mt-5 space-y-3 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <Link href={`/fleet/?category=${c}`} className="text-white/70 transition hover:text-brass">
                    <T k={`footer.cat.${c}`} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-white/35"><T k="footer.reach" /></p>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li>
                <a href={telLink()} className="flex items-start gap-3 transition hover:text-brass">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
                  <span>
                    {siteConfig.phoneDisplay}
                    <span className="block text-xs text-white/40">{siteConfig.phoneLocal}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-brass"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-brass" /> <T k="contact.whatsapp" /> {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-brass"
                >
                  <TelegramIcon className="size-4 shrink-0 text-brass" /> <T k="contact.telegram" /> @{siteConfig.telegramUsername}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-brass"
                >
                  <TikTokIcon className="size-4 shrink-0 text-brass" /> {siteConfig.tiktok.handle}
                </a>
              </li>
              {email && (
                <li>
                  <a href={email} className="flex items-center gap-3 transition hover:text-brass">
                    <Mail className="size-4 shrink-0 text-brass" aria-hidden="true" /> {siteConfig.email}
                  </a>
                </li>
              )}
              <li>
                <a
                  href={siteConfig.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition hover:text-brass"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brass" aria-hidden="true" />
                  <span>
                    <Address part="line" />
                    <span className="block text-xs text-white/40">
                      <Address part="city" />
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="display pointer-events-none mt-20 text-[13vw] leading-[0.8] tracking-[0.04em] whitespace-nowrap text-white/[0.04] select-none lg:text-[9.5rem]"
        >
          {siteConfig.wordmark}
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name} · {siteConfig.location.city}
            <span className="mt-1 block text-white/25">Designed &amp; Developed by Samuel Terefe</span>
          </p>
          <p>
            <T k="footer.quotes" />{" "}
            <Link href="/credits/" className="underline underline-offset-2 transition hover:text-brass">
              <T k="footer.credits" />
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
