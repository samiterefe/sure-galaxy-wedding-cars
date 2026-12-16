/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single source of truth for business details.
 *  Values marked TO CONFIRM still need the client's final input.
 * ─────────────────────────────────────────────────────────────
 */

import type { TKey } from "@/data/translations";

export interface BusinessHours {
  day: string;
  hours: string;
  /** Mark as closed to render it muted. */
  closed?: boolean;
}

export interface SiteConfig {
  name: string;
  /** Short form used in running text ("Message Sure.Galaxy"). */
  shortName: string;
  /** Large wordmark in the logo, e.g. "SURE.GALAXY". */
  wordmark: string;
  /** Small tag under the wordmark, e.g. "Wedding Cars". */
  wordmarkTag: string;
  tagline: string;
  description: string;
  currency: string;
  /** International format, digits only, no "+" — used for wa.me links. */
  whatsappNumber: string;
  /** E.164 format used for tel: links. */
  phoneE164: string;
  /** International format shown as the main number. */
  phoneDisplay: string;
  /** Local format shown alongside the main number. */
  phoneLocal: string;
  /** Optional — leave undefined to hide email everywhere. */
  email?: string;
  tiktok: { handle: string; url: string };
  /** Telegram username without "@" — used for t.me links. */
  telegramUsername: string;
  /** https://t.me/<telegramUsername> */
  telegramUrl: string;
  location: {
    /** Building / office name. */
    line1: string;
    /** Neighbourhood / area. */
    area: string;
    city: string;
    country: string;
    /** Full one-line address. */
    full: string;
    /** The same address in Amharic. `full` is the area, building and office. */
    am: { area: string; city: string; country: string; full: string };
  };
  /** Google Maps <iframe> embed URL for the contact page. */
  mapEmbedUrl: string;
  /** Google Maps link that opens the location / directions. */
  mapLinkUrl: string;
  /** TO CONFIRM — placeholder office hours. */
  hours: BusinessHours[];
  /** Show the dismissible preview bar at the top of every page. */
  showDemoNotice: boolean;
}

/**
 * PLACEHOLDER until confirmed with the client: t.me/suregalaxy exists
 * (display name "Suraphel G/tsadik") but ownership is not yet confirmed.
 */
const TELEGRAM_USERNAME = "suregalaxy";

export const siteConfig: SiteConfig = {
  name: "Sure.Galaxy Wedding Cars",
  shortName: "Sure.Galaxy",
  wordmark: "SURE.GALAXY",
  wordmarkTag: "Wedding Cars",
  tagline: "Luxury Convoys & Executive Rentals in Addis Ababa",
  description:
    "Luxury wedding convoys, bridal limousines and executive Mercedes & SUV rentals across Addis Ababa — custom quotes and direct booking on WhatsApp.",
  currency: "ETB",
  whatsappNumber: "251912623155",
  phoneE164: "+251912623155",
  phoneDisplay: "+251 912 623 155",
  phoneLocal: "0912 623 155",
  email: undefined,
  tiktok: { handle: "@sure.galaxy1", url: "https://www.tiktok.com/@sure.galaxy1" },
  telegramUsername: TELEGRAM_USERNAME, // PLACEHOLDER — confirm with client
  telegramUrl: `https://t.me/${TELEGRAM_USERNAME}`,
  location: {
    line1: "Awlo Building, Office No. 409",
    area: "Bole Medhaniyalem",
    city: "Addis Ababa",
    country: "Ethiopia",
    full: "Bole Medhaniyalem, Awlo Building, Office No. 409, Addis Ababa",
    am: { area: "ቦሌ መድኃኒያለም", city: "አዲስ አበባ", country: "ኢትዮጵያ", full: "ቦሌ መድኃኒያለም አውሎ ህንፃ ቢሮ ቁጥር 409" },
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5808.491902157539!2d38.788353199999996!3d8.9957224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b8502b9fde827%3A0xa2de1724cdb233da!2sAwlo%20Business%20center!5e1!3m2!1sen!2set!4v1796995743635!5m2!1sen!2set",
  mapLinkUrl: "https://maps.app.goo.gl/5KjLzf9xVnpsU9Gv9",
  hours: [
    { day: "Monday", hours: "8:00 – 20:00" },
    { day: "Tuesday", hours: "8:00 – 20:00" },
    { day: "Wednesday", hours: "8:00 – 20:00" },
    { day: "Thursday", hours: "8:00 – 20:00" },
    { day: "Friday", hours: "8:00 – 20:00" },
    { day: "Saturday", hours: "9:00 – 18:00" },
    { day: "Sunday", hours: "By appointment", closed: true },
  ],
  showDemoNotice: true,
};

/** /agreement is deliberately not listed: the owner sends that link directly. */
export const navLinks: ReadonlyArray<{ href: string; key: TKey }> = [
  { href: "/", key: "nav.home" },
  { href: "/fleet/", key: "nav.fleet" },
  { href: "/contact/", key: "nav.contact" },
];
