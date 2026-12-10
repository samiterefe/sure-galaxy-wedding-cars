"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CalendarDays, ChevronDown, Minus, Phone, Plus } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { siteConfig } from "@/config/site";
import {
  addDays,
  cn,
  daysBetween,
  formatDisplayDate,
  formatNumber,
  formatPrice,
  telLink,
  toISODate,
  whatsappLink,
} from "@/lib/utils";
import { WhatsAppIcon } from "@/components/Icons";

type VehicleChoice = 1 | 2 | 3 | 4 | "5+";
const VEHICLE_CHOICES: ReadonlyArray<VehicleChoice> = [1, 2, 3, 4, "5+"];
const MAX_VEHICLES = 20;

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

export function BookingEstimator({ vehicle }: { vehicle: Vehicle }) {
  // Dates are set after mount so the static HTML never bakes in the build date.
  const [today, setToday] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [choice, setChoice] = useState<VehicleChoice>(1);
  const [customCount, setCustomCount] = useState(5);

  useEffect(() => {
    const t = toISODate(new Date());
    setToday(t);
    setStart(t);
    setEnd(addDays(t, 1));
  }, []);

  const handleStart = (value: string) => {
    setStart(value);
    // Keep at least a 1-day rental by pushing the end date forward if needed.
    if (value && (!end || daysBetween(value, end) < 1)) setEnd(addDays(value, 1));
  };

  const vehicleCount = choice === "5+" ? customCount : choice;
  const days = start && end ? daysBetween(start, end) : 0;

  const error = useMemo((): string | null => {
    if (!start || !end) return "Choose a start and end date.";
    if (today && start < today) return "Start date can’t be in the past.";
    if (days < 1) return "End date must be at least 1 day after the start date.";
    return null;
  }, [start, end, today, days]);

  const valid = error === null;
  const total = valid ? vehicle.pricePerDay * days * vehicleCount : 0;
  const booked = !vehicle.available;

  const message = useMemo(() => {
    const lines = [
      `Hello ${siteConfig.name}! I'd like to inquire about a rental:`,
      "",
      `Vehicle: ${vehicle.name} (${vehicle.category}, ${vehicle.transmission})`,
      `Dates: ${formatDisplayDate(start)} → ${formatDisplayDate(end)}`,
      `Duration: ${plural(days, "day")}`,
      `Number of cars: ${choice === "5+" ? `${vehicleCount} (5+ group)` : vehicleCount}`,
      `Estimated total: ${formatNumber(vehicle.pricePerDay)} × ${plural(days, "day")} × ${plural(vehicleCount, "car")} = ${formatPrice(total)}`,
    ];
    if (booked) lines.push("", "I see it's listed as currently booked — please share the next available dates or a similar option.");
    lines.push("", "Could you confirm availability? Thank you.");
    return lines.join("\n");
  }, [vehicle, start, end, days, choice, vehicleCount, total, booked]);

  const dateInput =
    "scheme-dark w-full rounded-xl border border-ink-line bg-ink-2 px-4 py-3 text-sm font-medium text-paper transition focus:border-brass focus:outline-none [&::-webkit-calendar-picker-indicator]:opacity-60";

  return (
    <div className="overflow-hidden rounded-3xl bg-ink text-paper shadow-[0_40px_80px_-40px_rgba(11,11,12,0.6)]">
      {/* Rate header */}
      <div className="flex items-end justify-between gap-4 border-b border-white/10 p-6 sm:p-7">
        <div>
          <p className="eyebrow text-white/40">Daily rate</p>
          <p className="mt-2">
            <span className="display text-5xl tabular-nums">{formatNumber(vehicle.pricePerDay)}</span>
            <span className="ml-2 text-sm text-white/50">{siteConfig.currency} / day</span>
          </p>
        </div>
        <span className="rounded-full border border-white/15 px-2.5 py-1 text-[0.65rem] tracking-wide text-white/50 uppercase">
          Demo rate
        </span>
      </div>

      <div className="space-y-6 p-6 sm:p-7">
        {booked && (
          <p className="flex gap-3 rounded-xl border border-stop/40 bg-stop/10 p-4 text-sm text-white/80">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-stop" aria-hidden="true" />
            Currently booked. You can still send an inquiry — we&rsquo;ll reply with the next open dates or a similar car.
          </p>
        )}

        {/* Dates */}
        <fieldset>
          <legend className="eyebrow mb-3 flex items-center gap-2 text-white/40">
            <CalendarDays className="size-3.5" aria-hidden="true" /> Rental dates
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1.5 block text-xs text-white/50">Start date</span>
              <input
                type="date"
                value={start}
                min={today || undefined}
                onChange={(e) => handleStart(e.target.value)}
                className={dateInput}
                required
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs text-white/50">End date</span>
              <input
                type="date"
                value={end}
                min={start ? addDays(start, 1) : undefined}
                onChange={(e) => setEnd(e.target.value)}
                className={dateInput}
                required
              />
            </label>
          </div>
        </fieldset>

        {/* Vehicles */}
        <fieldset>
          <legend className="eyebrow mb-3 text-white/40">Number of vehicles</legend>
          <div className="grid grid-cols-5 gap-2">
            {VEHICLE_CHOICES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setChoice(c)}
                aria-pressed={choice === c}
                className={cn(
                  "rounded-xl border py-2.5 text-sm font-semibold transition tabular-nums",
                  choice === c
                    ? "border-brass bg-brass text-ink"
                    : "border-ink-line bg-ink-2 text-white/70 hover:border-white/30 hover:text-paper",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          {choice === "5+" && (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-ink-line bg-ink-2 p-2 pl-4">
              <span className="text-xs text-white/55">Group size</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCustomCount((n) => Math.max(5, n - 1))}
                  disabled={customCount <= 5}
                  aria-label="Fewer vehicles"
                  className="grid size-8 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 disabled:opacity-30"
                >
                  <Minus className="size-3.5" aria-hidden="true" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums" aria-live="polite">
                  {customCount}
                </span>
                <button
                  type="button"
                  onClick={() => setCustomCount((n) => Math.min(MAX_VEHICLES, n + 1))}
                  disabled={customCount >= MAX_VEHICLES}
                  aria-label="More vehicles"
                  className="grid size-8 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 disabled:opacity-30"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </fieldset>

        {/* Summary */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5" aria-live="polite">
          {valid ? (
            <>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4 text-white/60">
                  <dt>Daily rate</dt>
                  <dd className="tabular-nums">{formatPrice(vehicle.pricePerDay)}</dd>
                </div>
                <div className="flex justify-between gap-4 text-white/60">
                  <dt>× Days</dt>
                  <dd className="tabular-nums">{days}</dd>
                </div>
                <div className="flex justify-between gap-4 text-white/60">
                  <dt>× Vehicles</dt>
                  <dd className="tabular-nums">{vehicleCount}</dd>
                </div>
              </dl>
              <div className="mt-4 flex items-end justify-between gap-4 border-t border-dashed border-white/15 pt-4">
                <span className="text-sm text-white/80">Estimated total</span>
                <span className="text-right">
                  <span className="display block text-4xl text-brass-light tabular-nums">{formatNumber(total)}</span>
                  <span className="text-xs text-white/45">{siteConfig.currency}</span>
                </span>
              </div>
              <p className="mt-3 text-[0.7rem] leading-relaxed text-white/35">
                {formatDisplayDate(start)} → {formatDisplayDate(end)}. Estimate only — final price, deposit and fuel terms
                are confirmed with you directly.
                {days >= 7 && " Renting for a week or more? Ask about long-term rates."}
              </p>
            </>
          ) : (
            <p className="flex items-center gap-2 text-sm text-white/55">
              <AlertCircle className="size-4 shrink-0 text-brass" aria-hidden="true" />
              {start || end ? error : "Loading dates…"}
            </p>
          )}
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          {valid ? (
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-brass w-full py-4">
              <WhatsAppIcon className="size-4" /> {booked ? "Ask About Availability on WhatsApp" : "Inquire on WhatsApp"}
            </a>
          ) : (
            <button type="button" disabled className="btn-brass w-full py-4">
              <WhatsAppIcon className="size-4" /> Inquire on WhatsApp
            </button>
          )}
          <a href={telLink()} className="btn-ghost-light w-full">
            <Phone className="size-4" aria-hidden="true" /> Call Directly · {siteConfig.phoneDisplay}
          </a>
        </div>

        {valid && (
          <details className="group rounded-xl border border-white/10 text-xs">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-white/50 transition hover:text-white/80 [&::-webkit-details-marker]:hidden">
              Preview the WhatsApp message
              <ChevronDown className="size-3.5 transition group-open:rotate-180" aria-hidden="true" />
            </summary>
            <pre className="border-t border-white/10 px-4 py-3 font-sans leading-relaxed whitespace-pre-wrap text-white/60">
              {message}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
