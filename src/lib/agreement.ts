import { siteConfig } from "@/config/site";
import { getVehicleBySlug } from "@/data/vehicles";
import { translate, type Lang, type TKey } from "@/data/translations";
import { formatDisplayDate, formatNumber } from "@/lib/utils";

export interface VehicleLine {
  id: number;
  /** Empty until a vehicle is chosen. */
  slug: string;
  quantity: number;
}

export interface AgreementValues {
  name: string;
  phone: string;
  subcity: string;
  woreda: string;
  house: string;
  date: string;
  vehicles: VehicleLine[];
  /** Digits only; empty when no price was agreed in advance. */
  total: string;
  groom: string;
  bride: string;
  photo: string;
  venue: string;
  end: string;
  mels: string;
  agreed: boolean;
}

export const ADDRESS_FIELDS = ["subcity", "woreda", "house"] as const;
export const ITINERARY_FIELDS = ["groom", "bride", "photo", "venue", "end", "mels"] as const;
export const TERMS: ReadonlyArray<{ title: TKey; body: TKey }> = [
  { title: "agr.t1.title", body: "agr.t1.body" },
  { title: "agr.t2.title", body: "agr.t2.body" },
  { title: "agr.t3.title", body: "agr.t3.body" },
];

export function formatMoney(value: number, lang: Lang): string {
  return `${formatNumber(value)} ${lang === "am" ? "ብር" : siteConfig.currency}`;
}

/** Splits the agreed total into the 50% deposit and the rest, or null when no total was entered. */
export function splitTotal(total: string): { total: number; deposit: number; balance: number } | null {
  const value = Number(total);
  if (!total || !Number.isFinite(value) || value <= 0) return null;
  const deposit = Math.ceil(value / 2);
  return { total: value, deposit, balance: value - deposit };
}

export function chosenVehicles(lines: VehicleLine[]): Array<{ name: string; quantity: number }> {
  return lines.flatMap(({ slug, quantity }) => {
    const vehicle = getVehicleBySlug(slug);
    return vehicle ? [{ name: vehicle.name, quantity }] : [];
  });
}

/** Contract as plain text. `terms: "titles"` names the clauses instead of quoting them, to keep links short. */
export function buildAgreementText(v: AgreementValues, lang: Lang, terms: "full" | "titles"): string {
  const t = (key: TKey) => translate(lang, key);
  const lines: string[] = [t("agr.title"), siteConfig.name];
  const section = (n: number, key: TKey, rows: string[]) => {
    if (rows.length > 0) lines.push("", `${n}. ${t(key)}`, ...rows);
  };
  const row = (key: TKey, value: string) => (value.trim() ? [`${t(key)}: ${value.trim()}`] : []);

  section(1, "agr.s1", [
    ...row("agr.name", v.name),
    ...row("agr.phone", v.phone),
    ...ADDRESS_FIELDS.flatMap((f) => row(`agr.${f}`, v[f])),
  ]);

  const money = splitTotal(v.total);
  section(2, "agr.s2", [
    ...row("agr.date", formatDisplayDate(v.date, lang)),
    `${t("agr.vehicles")}:`,
    ...chosenVehicles(v.vehicles).map(({ name, quantity }) => `- ${name} × ${quantity}`),
    ...(money
      ? [
          ...row("agr.totalShort", formatMoney(money.total, lang)),
          ...row("agr.deposit", formatMoney(money.deposit, lang)),
          ...row("agr.balance", formatMoney(money.balance, lang)),
        ]
      : []),
  ]);

  section(3, "agr.s3", ITINERARY_FIELDS.flatMap((f) => row(`agr.${f}`, v[f])));
  section(
    4,
    "agr.s4",
    TERMS.map(({ title, body }, i) => `(${i + 1}) ${t(title)}${terms === "full" ? `: ${t(body)}` : ""}`),
  );
  lines.push("", `✓ ${t("agr.confirmed")}`);
  return lines.join("\n");
}
