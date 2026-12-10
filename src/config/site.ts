/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — the single source of truth for business details.
 *  Every value marked PLACEHOLDER must be replaced before launch.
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
  shortName: string;
  tagline: string;
  description: string;
  currency: string;
  /** International format, digits only, no "+" — used for wa.me links. PLACEHOLDER */
  whatsappNumber: string;
  /** E.164 format used for tel: links. PLACEHOLDER */
  phoneE164: string;
  /** Human-readable phone. PLACEHOLDER */
  phoneDisplay: string;
  /** PLACEHOLDER */
  email: string;
  /** PLACEHOLDER */
  location: {
    line1: string;
    line2: string;
    city: string;
    country: string;
  };
  hours: BusinessHours[];
  /** Show the dismissible "demo preview" bar at the top of every page. */
  showDemoNotice: boolean;
}

export const siteConfig: SiteConfig = {
  name: "Surafel Car Rental",
  shortName: "Surafel",
  tagline: "Executive, wedding & everyday rentals",
  description:
    "Rent executive sedans, wedding convoys, limousines, SUVs and economy cars. Transparent daily rates in ETB, self-drive or chauffeur, confirmed directly on WhatsApp.",
  currency: "ETB",
  whatsappNumber: "251900000000",
  phoneE164: "+251900000000",
  phoneDisplay: "+251 90 000 0000",
  email: "hello@example.com",
  location: {
    line1: "Office address to be confirmed",
    line2: "Placeholder location",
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
};

export const navLinks: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/", label: "Home" },
  { href: "/fleet/", label: "Fleet" },
  { href: "/contact/", label: "Contact" },
];
