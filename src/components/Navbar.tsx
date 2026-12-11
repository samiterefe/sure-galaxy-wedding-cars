"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { cn, telLink, whatsappLink } from "@/lib/utils";
import { Logo } from "@/components/Logo";
import { TikTokIcon, WhatsAppIcon } from "@/components/Icons";

function isActive(pathname: string, href: string): boolean {
  const clean = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);
  const path = clean(pathname);
  const target = clean(href);
  return target === "/" ? path === "/" : path === target || path.startsWith(`${target}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the drawer on navigation.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + close on Escape while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled ? "border-white/10 bg-ink/90 backdrop-blur-xl" : "border-transparent bg-ink",
      )}
    >
      <nav className="container-x flex h-[72px] items-center justify-between" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition",
                    active ? "text-paper" : "text-white/55 hover:text-paper",
                  )}
                >
                  {link.label}
                  {active && <span className="absolute inset-x-4 -bottom-0.5 h-px bg-brass" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={telLink()}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-white/60 transition hover:text-paper lg:flex"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <a
            href={whatsappLink(`Hello ${siteConfig.name}, I'd like to ask about renting a car.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brass px-4 py-2.5 text-xs sm:px-5"
          >
            <WhatsAppIcon className="size-4" />
            <span className="hidden sm:inline">WhatsApp Us</span>
            <span className="sm:hidden">Chat</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-white/15 text-paper md:hidden"
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-[72px] bottom-0 z-40 bg-ink transition-all duration-500 ease-out-quint md:hidden",
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0",
        )}
      >
        <div className="container-x flex h-full flex-col pt-8 pb-10">
          <ul className="space-y-1">
            {navLinks.map((link, i) => {
              const active = isActive(pathname, link.href);
              return (
                <li
                  key={link.href}
                  className={cn("transition-all duration-500 ease-out-quint", open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}
                  style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
                >
                  <Link
                    href={link.href}
                    className={cn("flex items-baseline gap-4 border-b border-white/10 py-5", active ? "text-brass" : "text-paper")}
                  >
                    <span className="text-xs text-white/35 tabular-nums">0{i + 1}</span>
                    <span className="display text-5xl">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto grid gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-brass w-full">
              <WhatsAppIcon className="size-4" /> WhatsApp {siteConfig.phoneDisplay}
            </a>
            <a href={telLink()} className="btn-ghost-light w-full">
              <Phone className="size-4" aria-hidden="true" /> Call directly
            </a>
            <a
              href={siteConfig.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 text-sm text-white/55 transition hover:text-paper"
            >
              <TikTokIcon className="size-4" /> {siteConfig.tiktok.handle}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
