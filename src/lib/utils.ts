import { siteConfig } from "@/config/site";
import type { Lang } from "@/data/translations";

/** Joins class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const numberFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** 12000 → "12,000" */
export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

/** 12000 → "12,000 ETB" */
export function formatPrice(value: number): string {
  return `${formatNumber(value)} ${siteConfig.currency}`;
}

/** Builds a properly encoded wa.me link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Telegram chat link with the same pre-filled message as WhatsApp.
 * Note: the ?text= prefill on t.me username links depends on the visitor's
 * Telegram app version; older clients open the chat with an empty input.
 */
export function buildTelegramInquiryUrl(message: string): string {
  return `https://t.me/${siteConfig.telegramUsername}?text=${encodeURIComponent(message)}`;
}

/**
 * t.me answers "400 Bad Request" when the link passes roughly 4,090 characters,
 * and every Amharic letter takes 9 characters once encoded.
 */
export const TELEGRAM_URL_LIMIT = 4000;

export const telLink = (): string => `tel:${siteConfig.phoneE164}`;
/** mailto: link, or null when no email is configured in siteConfig. */
export function mailLink(subject?: string): string | null {
  if (!siteConfig.email) return null;
  return subject ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}` : `mailto:${siteConfig.email}`;
}

/* ─────────────────────────── Dates ─────────────────────────── */
/* All dates are handled as "YYYY-MM-DD" strings (what <input type="date"> uses). */

/** Local calendar date as YYYY-MM-DD. */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseISODate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const [, y, m, d] = match;
  return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
}

export function addDays(iso: string, days: number): string {
  const date = parseISODate(iso);
  if (!date) return iso;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** Whole days between two YYYY-MM-DD dates (end − start). Returns 0 on invalid input. */
export function daysBetween(startISO: string, endISO: string): number {
  const start = parseISODate(startISO);
  const end = parseISODate(endISO);
  if (!start || !end) return 0;
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
}

/**
 * "2026-12-09" → "Wed, 9 Dec 2026". Amharic dates are marked እ.ኤ.አ. (Gregorian)
 * so they can't be mistaken for the Ethiopian calendar.
 */
export function formatDisplayDate(iso: string, lang: Lang = "en"): string {
  const date = parseISODate(iso);
  if (!date) return iso;
  if (lang === "am") {
    const formatted = new Intl.DateTimeFormat("am-ET", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
      calendar: "gregory",
    }).format(date);
    return `${formatted} እ.ኤ.አ.`;
  }
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
