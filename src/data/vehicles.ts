/**
 * ─────────────────────────────────────────────────────────────
 *  FLEET DATA — vehicles and photos. No prices are published:
 *  customers contact the owner for a custom quote.
 *
 *  The client's own photos live in /public/images/cars-owner.
 *  Remaining stock photos are in /public/images and are credited
 *  in src/data/photoCredits.ts.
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
  /** Model year — omit when not confirmed with the client. */
  year?: number;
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
  hero: "/images/cars-owner/mercedes-e-class-convoy-1.jpg",
  convoy: "/images/cars-owner/chrysler-300c-limo-1.jpg",
} as const;

export const vehicles: Vehicle[] = [
  {
    slug: "mercedes-e-class-black",
    name: "Mercedes-Benz E-Class Executive",
    make: "Mercedes-Benz",
    category: "Sedan",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    luggage: 3,
    available: true,
    highlight: "Signature Wedding & VIP Convoy",
    featured: true,
    rank: 1,
    summary: "Sure.Galaxy's black Mercedes-Benz E-Class — the signature car of our wedding and VIP convoys.",
    description:
      "Gloss black, detailed before every booking and available in matched sets, the E-Class Executive is the heart of the Sure.Galaxy convoy. Book one for a VIP arrival or line several up behind the bridal car for a procession that turns heads across Addis Ababa.",
    amenities: ["Air conditioning", "Chauffeur available", "Event / ribbon ready", "Leather interior", "Matched convoy sets"],
    images: [
      { src: "/images/cars-owner/mercedes-e-class-black-1.jpg", alt: "Sure.Galaxy black Mercedes-Benz E-Class" },
      { src: "/images/cars-owner/mercedes-e-class-convoy-1.jpg", alt: "Convoy of black Mercedes-Benz E-Class cars" },
      { src: "/images/cars-owner/mercedes-e-class-convoy-2.jpg", alt: "Black Mercedes-Benz E-Class wedding convoy" },
      { src: "/images/cars-owner/mercedes-e-class-black-2.jpg", alt: "Black Mercedes-Benz E-Class, second view" },
    ],
  },
  {
    slug: "chrysler-300c-stretch-limousine",
    name: "Chrysler 300C Stretch Limousine",
    make: "Chrysler",
    category: "Limousine",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 8,
    luggage: 2,
    available: true,
    highlight: "Bridal & VIP Flagship",
    featured: true,
    rank: 2,
    summary: "Our white Chrysler 300C stretch — the flagship for bridal parties and VIP occasions.",
    description:
      "Make the entrance the moment. The white Chrysler 300C stretch limousine carries up to eight guests in lounge-style comfort, with room for the bridal party's dresses. Always supplied with a professional chauffeur and decorated to your theme on request.",
    amenities: ["Air conditioning", "Chauffeur included", "Event / ribbon ready", "Lounge seating", "Sound system"],
    images: [
      { src: "/images/cars-owner/chrysler-300c-limo-1.jpg", alt: "Sure.Galaxy white Chrysler 300C stretch limousine" },
      { src: "/images/cars-owner/chrysler-300c-limo-2.jpg", alt: "White Chrysler 300C stretch limousine, second view" },
    ],
  },
  {
    slug: "hummer-h2-white",
    name: "Hummer H2 Luxury SUV",
    make: "Hummer",
    category: "SUV",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 6,
    luggage: 4,
    available: true,
    highlight: "VIP Statement SUV",
    featured: true,
    rank: 3,
    summary: "A white Hummer H2 — unmistakable presence for VIP arrivals and standout wedding entrances.",
    description:
      "Nothing announces an arrival like the Hummer H2. Finished in white to pair with our bridal cars, it suits grooms' parties, VIP guests and anyone who wants the convoy to be remembered. Chauffeur available.",
    amenities: ["Air conditioning", "Chauffeur available", "Event / ribbon ready", "Leather interior"],
    images: [{ src: "/images/cars-owner/hummer-h2-white.jpg", alt: "Sure.Galaxy white Hummer H2" }],
  },
  {
    slug: "chrysler-300c-white",
    name: "Chrysler 300C Luxury Sedan",
    make: "Chrysler",
    category: "Sedan",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    luggage: 3,
    available: true,
    highlight: "Executive White Sedan",
    featured: true,
    rank: 4,
    summary: "The white Chrysler 300C sedan — bold, executive styling for weddings and business travel alike.",
    description:
      "Long bonnet, upright grille and a white finish that photographs beautifully: the 300C sedan works as a bridal car, a convoy lead or a polished executive ride. Spacious, comfortable and event-ready.",
    amenities: ["Air conditioning", "Chauffeur available", "Event / ribbon ready", "Leather interior"],
    images: [{ src: "/images/cars-owner/chrysler-300c-white.jpg", alt: "Sure.Galaxy white Chrysler 300C sedan" }],
  },
  {
    slug: "lincoln-town-car-limousine",
    name: "Lincoln Town Car Stretch Limousine",
    make: "Lincoln",
    category: "Limousine",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 8,
    luggage: 2,
    available: true,
    highlight: "Classic Bridal Limousine",
    featured: false,
    rank: 5,
    summary: "The classic white Lincoln Town Car stretch — timeless limousine elegance for the bridal party.",
    description:
      "The Lincoln Town Car is the original stretch limousine silhouette. Our white example seats up to eight, comes with a professional chauffeur and can be dressed with ribbons and flowers for the big day.",
    amenities: ["Air conditioning", "Chauffeur included", "Event / ribbon ready", "Lounge seating"],
    images: [
      { src: "/images/cars-owner/lincoln-town-car-limo-2.jpg", alt: "Sure.Galaxy white Lincoln Town Car stretch limousine" },
      { src: "/images/cars-owner/lincoln-town-car-limo-1.jpg", alt: "White Lincoln Town Car stretch limousine, second view" },
    ],
  },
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
    available: true,
    highlight: "Classic White Convoy (W124)",
    featured: false,
    rank: 6,
    summary: "The white W124 230E — honest, elegant lines and the backbone of a classic wedding convoy.",
    description:
      "The W124 is one of the most loved Mercedes-Benz shapes ever built. Finished in white, the 230 photographs beautifully beside a bridal car and is available in matched multiples for convoys. Automatic gearbox, generous rear legroom and a reassuringly solid ride.",
    amenities: ["Air conditioning", "Chauffeur available", "Event / ribbon ready", "Matched convoy sets"],
    images: [{ src: "/images/cars-owner/mercedes-convoy-mixed.jpg", alt: "Sure.Galaxy Mercedes-Benz wedding convoy, including the 230 E (W124)" }],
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
    available: true,
    highlight: "Popular VIP & Wedding Fleet (W210)",
    featured: false,
    rank: 7,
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
    slug: "toyota-land-cruiser-prado-txl",
    name: "Toyota Land Cruiser Prado TXL",
    make: "Toyota",
    category: "SUV",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 7,
    luggage: 4,
    year: 2020,
    available: true,
    featured: false,
    rank: 8,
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
    available: false,
    featured: false,
    rank: 9,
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
    available: true,
    featured: false,
    rank: 10,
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
    available: true,
    featured: false,
    rank: 11,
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
