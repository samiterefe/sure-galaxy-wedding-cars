/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single source of truth for business details.
 *  Values marked TO CONFIRM still need the client's final input.
 * ─────────────────────────────────────────────────────────────
 */

export interface BusinessHours {
  day: string;
  hours: string;
  /** Mark as closed to render it muted. */
  closed?: boolean;
}

export interface SiteConfig {
  name: string;
  /** Short form used in running text ("Why Galaxy"). */
  shortName: string;
  /** Large wordmark in the logo, e.g. "GALAXY". */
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
  /** Local format shown as the main number. */
  phoneDisplay: string;
  /** International format shown alongside the local number. */
  phoneInternational: string;
  /** Optional — leave undefined to hide email everywhere. */
  email?: string;
  tiktok: { handle: string; url: string };
  location: {
    /** TO CONFIRM — exact office address / map pin. */
    line1: string;
    city: string;
    country: string;
  };
  /** TO CONFIRM — placeholder office hours. */
  hours: BusinessHours[];
  /** Show the dismissible preview bar at the top of every page. */
  showDemoNotice: boolean;
  demoNotice: string;
}

export const siteConfig: SiteConfig = {
  name: "Galaxy Wedding Cars",
  shortName: "Galaxy",
  wordmark: "GALAXY",
  wordmarkTag: "Wedding Cars",
  tagline: "Luxury Convoys & Executive Rentals in Addis Ababa",
  description:
    "Luxury wedding convoys, bridal limousines and executive Mercedes & SUV rentals across Addis Ababa — clear daily rates in ETB and direct booking on WhatsApp.",
  currency: "ETB",
  whatsappNumber: "251912623155",
  phoneE164: "+251912623155",
  phoneDisplay: "0912 623 155",
  phoneInternational: "+251 91 262 3155",
  email: undefined,
  tiktok: { handle: "@sure.galaxy", url: "https://www.tiktok.com/@sure.galaxy" },
  location: {
    line1: "Exact Office Pin To Be Added",
    city: "Addis Ababa",
    country: "Ethiopia",
  },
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
  demoNotice:
    "Website Preview Concept for Galaxy Wedding Cars — Sample fleet pricing & availability shown for demonstration.",
};

export const navLinks: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/", label: "Home" },
  { href: "/fleet/", label: "Fleet" },
  { href: "/contact/", label: "Contact" },
];
