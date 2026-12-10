/**
 * ─────────────────────────────────────────────────────────────
 *  FLEET DATA — demo vehicles, rates (ETB/day) and photos.
 *
 *  All photos are local files in /public/images. To use the
 *  client's own photos, overwrite the file with the same name
 *  (e.g. /public/images/mercedes-230.jpg) — no code change needed —
 *  and remove its entry from src/data/photoCredits.ts.
 * ─────────────────────────────────────────────────────────────
 */

export type VehicleCategory = "Sedan" | "SUV" | "Economy" | "Limousine";
export type Transmission = "Automatic" | "Manual";
export type FuelType = "Petrol" | "Diesel" | "Hybrid";

export interface VehicleImage {
  src: string;
  alt: string;
}

export interface Vehicle {
  slug: string;
  name: string;
  make: string;
  category: VehicleCategory;
  transmission: Transmission;
  fuel: FuelType;
  seats: number;
  /** Number of large suitcases. */
  luggage: number;
  year: number;
  /** Demo daily rate, in the currency set in siteConfig. */
  pricePerDay: number;
  /** false = shown as "Currently Booked". */
  available: boolean;
  highlight?: string;
  /** Shown on the homepage showcase. */
  featured: boolean;
  /** Lower number = earlier in "Featured" sort. */
  rank: number;
  summary: string;
  description: string;
  amenities: string[];
  /** First image is the cover photo. */
  images: VehicleImage[];
}

export const CATEGORIES: ReadonlyArray<VehicleCategory> = ["Sedan", "SUV", "Economy", "Limousine"];
export const TRANSMISSIONS: ReadonlyArray<Transmission> = ["Automatic", "Manual"];

/** Non-vehicle imagery. */
export const IMAGES = {
  hero: "/images/hero-mercedes.jpg",
  convoy: "/images/mercedes-230.jpg",
} as const;

export const vehicles: Vehicle[] = [
  {
    slug: "mercedes-230",
    name: "Mercedes 230",
    make: "Mercedes-Benz",
    category: "Sedan",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    luggage: 3,
    year: 1991,
    pricePerDay: 8000,
    available: true,
    highlight: "Classic White Convoy (W124)",
    featured: true,
    rank: 1,
    summary: "The white W124 230E — honest, elegant lines and the backbone of a classic wedding convoy.",
    description:
      "The W124 is one of the most loved Mercedes-Benz shapes ever built. Finished in white, the 230 photographs beautifully beside a bridal car and is available in matched multiples for convoys. Automatic gearbox, generous rear legroom and a reassuringly solid ride.",
    amenities: ["Air conditioning", "Chauffeur available", "Event / ribbon ready", "Matched convoy sets"],
    images: [{ src: "/images/mercedes-230.jpg", alt: "White Mercedes-Benz 230 E (W124) sedan" }],
  },
  {
    slug: "mercedes-smiling",
    name: "Mercedes “Smiling”",
    make: "Mercedes-Benz",
    category: "Sedan",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    luggage: 3,
    year: 2001,
    pricePerDay: 13000,
    available: true,
    highlight: "Popular VIP & Wedding Fleet (W210)",
    featured: true,
    rank: 2,
    summary: "The iconic twin-headlamp W210 E-Class in black — a timeless choice for VIP arrivals and weddings.",
    description:
      "Known for its distinctive oval twin headlamps — the “smiling” face — the W210 E-Class carries a calm, confident presence. Our black examples are kept detailed and event-ready, pairing classic Mercedes comfort with a smooth automatic gearbox. Book one on its own or as part of a matched convoy.",
    amenities: ["Air conditioning", "Chauffeur available", "Event / ribbon ready", "Leather interior", "Bluetooth audio"],
    images: [
      { src: "/images/mercedes-smiling.jpg", alt: "Black Mercedes-Benz E-Class (W210), front three-quarter view" },
      { src: "/images/mercedes-smiling-2.jpg", alt: "Black Mercedes-Benz E-Class (W210), side view" },
      { src: "/images/mercedes-smiling-3.jpg", alt: "Black Mercedes-Benz E-Class (W210) on the road" },
    ],
  },
  {
    slug: "mercedes-e-class-kompressor",
    name: "Mercedes E-Class Kompressor",
    make: "Mercedes-Benz",
    category: "Sedan",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    luggage: 3,
    year: 2008,
    pricePerDay: 18000,
    available: true,
    highlight: "Executive Luxury (W211)",
    featured: true,
    rank: 3,
    summary: "A black W211 E-Class for board meetings, airport transfers and delegations.",
    description:
      "Quiet cabin, supercharged Kompressor performance and an understated black finish — built for executives who want to arrive composed. Ideal for corporate accounts, embassy and NGO visitors, and multi-day delegations with a dedicated chauffeur.",
    amenities: ["Climate control", "Chauffeur available", "Leather interior", "Phone charging", "Bottled water on request"],
    images: [
      { src: "/images/mercedes-kompressor.jpg", alt: "Black Mercedes-Benz E-Class (W211), front three-quarter view" },
      { src: "/images/mercedes-kompressor-2.jpg", alt: "Black Mercedes-Benz E-Class (W211), side view" },
      { src: "/images/mercedes-kompressor-3.jpg", alt: "Black Mercedes-Benz E-Class (W211), front view" },
    ],
  },
  {
    slug: "white-stretch-limousine",
    name: "White Stretch Limousine",
    make: "Stretch Limousine",
    category: "Limousine",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 8,
    luggage: 2,
    year: 2014,
    pricePerDay: 35000,
    available: true,
    highlight: "Bridal & VIP Flagship",
    featured: true,
    rank: 4,
    summary: "The flagship for bridal parties and VIP occasions — seats eight in lounge-style comfort.",
    description:
      "Make the entrance the moment. Our white stretch limousine carries up to eight guests with lounge seating, ambient lighting and room for the bridal party's dresses. Always supplied with a professional chauffeur and decorated to your theme on request.",
    amenities: ["Air conditioning", "Chauffeur included", "Event / ribbon ready", "Ambient lighting", "Lounge seating", "Sound system"],
    images: [
      { src: "/images/stretch-limousine.jpg", alt: "White stretch limousine on a city street" },
      { src: "/images/stretch-limousine-2.jpg", alt: "White stretch limousine, side profile" },
      { src: "/images/stretch-limousine-3.jpg", alt: "White stretch limousine outside a church at a wedding" },
    ],
  },
  {
    slug: "toyota-land-cruiser-prado-txl",
    name: "Toyota Land Cruiser Prado TXL",
    make: "Toyota",
    category: "SUV",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    luggage: 4,
    year: 2020,
    pricePerDay: 15000,
    available: true,
    featured: false,
    rank: 5,
    summary: "Seven seats, diesel range and the go-anywhere reputation Ethiopian roads demand.",
    description:
      "The Prado TXL balances comfort and capability: a refined cabin for city work, and the ground clearance and diesel range for regional trips. A favourite for families, field teams and out-of-town events.",
    amenities: ["Air conditioning", "Self-drive or chauffeur", "4×4", "Third-row seating", "Roof rails"],
    images: [
      { src: "/images/land-cruiser-prado.jpg", alt: "White Toyota Land Cruiser Prado, front three-quarter view" },
      { src: "/images/land-cruiser-prado-2.jpg", alt: "White Toyota Land Cruiser Prado, side view" },
      { src: "/images/land-cruiser-prado-3.jpg", alt: "White Toyota Land Cruiser Prado, front view" },
    ],
  },
  {
    slug: "toyota-land-cruiser-v8",
    name: "Toyota Land Cruiser V8",
    make: "Toyota",
    category: "SUV",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    luggage: 5,
    year: 2015,
    pricePerDay: 22000,
    available: false,
    featured: false,
    rank: 6,
    summary: "Full-size presence and comfort for VIP security details and long-distance travel.",
    description:
      "The V8 Land Cruiser is the full-size standard for diplomatic, NGO and VIP movement. Commanding road presence, a quiet cabin and serious long-distance capability. Currently booked — message us to join the waitlist or check upcoming dates.",
    amenities: ["Climate control", "Chauffeur available", "4×4", "Third-row seating", "Leather interior"],
    images: [
      { src: "/images/land-cruiser-v8.jpg", alt: "Black Toyota Land Cruiser V8 (200 Series), front three-quarter view" },
      { src: "/images/land-cruiser-v8-2.jpg", alt: "Black Toyota Land Cruiser V8, side view" },
      { src: "/images/land-cruiser-v8-3.jpg", alt: "Black Toyota Land Cruiser V8, rear view" },
    ],
  },
  {
    slug: "toyota-corolla",
    name: "Toyota Corolla",
    make: "Toyota",
    category: "Economy",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    luggage: 2,
    year: 2016,
    pricePerDay: 4500,
    available: true,
    featured: false,
    rank: 7,
    summary: "Reliable, efficient and easy to drive — the everyday city rental.",
    description:
      "The Corolla is the dependable choice for errands, visiting family or a week of meetings around the city. Fuel-efficient, comfortable and simple to drive, with an automatic gearbox.",
    amenities: ["Air conditioning", "Self-drive or chauffeur", "Bluetooth audio", "Fuel efficient"],
    images: [
      { src: "/images/toyota-corolla.jpg", alt: "Silver Toyota Corolla sedan" },
      { src: "/images/toyota-corolla-2.jpg", alt: "Silver Toyota Corolla sedan, front view" },
    ],
  },
  {
    slug: "toyota-yaris-vitz",
    name: "Toyota Yaris / Vitz",
    make: "Toyota",
    category: "Economy",
    transmission: "Manual",
    fuel: "Petrol",
    seats: 5,
    luggage: 1,
    year: 2013,
    pricePerDay: 3200,
    available: true,
    featured: false,
    rank: 8,
    summary: "Our most affordable option — nimble, frugal and easy to park.",
    description:
      "Compact enough for tight city streets and light on fuel, the Yaris / Vitz is the budget-friendly way to get around. Manual transmission for drivers who prefer full control.",
    amenities: ["Air conditioning", "Self-drive", "Fuel efficient", "Easy parking"],
    images: [
      { src: "/images/toyota-yaris.jpg", alt: "White Toyota Yaris hatchback" },
      { src: "/images/toyota-yaris-2.jpg", alt: "White Toyota Vitz hatchback" },
      { src: "/images/toyota-yaris-3.jpg", alt: "White Toyota Vitz, rear view" },
    ],
  },
];

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.slug === slug);
}

export function getFeaturedVehicles(): Vehicle[] {
  return vehicles.filter((v) => v.featured).sort((a, b) => a.rank - b.rank);
}

export function isVehicleCategory(value: string): value is VehicleCategory {
  return (CATEGORIES as ReadonlyArray<string>).includes(value);
}

export function isTransmission(value: string): value is Transmission {
  return (TRANSMISSIONS as ReadonlyArray<string>).includes(value);
}
