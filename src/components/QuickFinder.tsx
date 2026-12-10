"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, TRANSMISSIONS, vehicles, type Transmission, type VehicleCategory } from "@/data/vehicles";

type CategoryChoice = VehicleCategory | "All";
type TransmissionChoice = Transmission | "All";

export function QuickFinder() {
  const router = useRouter();
  const [category, setCategory] = useState<CategoryChoice>("All");
  const [transmission, setTransmission] = useState<TransmissionChoice>("All");

  const matches = vehicles.filter(
    (v) => (category === "All" || v.category === category) && (transmission === "All" || v.transmission === transmission),
  ).length;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category !== "All") params.set("category", category);
    if (transmission !== "All") params.set("transmission", transmission);
    const qs = params.toString();
    router.push(qs ? `/fleet/?${qs}` : "/fleet/");
  };

  const selectClass =
    "w-full appearance-none rounded-xl border border-white/10 bg-white/[0.06] py-3.5 pr-10 pl-4 text-sm font-medium text-paper transition hover:border-white/25 focus:border-brass focus:outline-none [&>option]:bg-ink-2";

  return (
    <form
      onSubmit={submit}
      className="rounded-3xl border border-white/10 bg-ink/70 p-5 shadow-2xl backdrop-blur-2xl sm:p-6"
      aria-label="Quick fleet finder"
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="eyebrow flex items-center gap-2 text-brass">
          <SlidersHorizontal className="size-3.5" aria-hidden="true" /> Quick fleet finder
        </p>
        <p className="text-xs text-white/45 tabular-nums" aria-live="polite">
          {matches} {matches === 1 ? "match" : "matches"}
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <label className="block">
          <span className="sr-only">Category</span>
          <span className="relative block">
            <select value={category} onChange={(e) => setCategory(e.target.value as CategoryChoice)} className={selectClass}>
              <option value="All">Any category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-white/40" aria-hidden="true" />
          </span>
        </label>
        <label className="block">
          <span className="sr-only">Transmission</span>
          <span className="relative block">
            <select
              value={transmission}
              onChange={(e) => setTransmission(e.target.value as TransmissionChoice)}
              className={selectClass}
            >
              <option value="All">Any transmission</option>
              {TRANSMISSIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-white/40" aria-hidden="true" />
          </span>
        </label>
        <button type="submit" className="btn-brass">
          Find cars <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
