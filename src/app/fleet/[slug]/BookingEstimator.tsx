"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CalendarDays, ChevronDown, Minus, Phone, Plus } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { siteConfig } from "@/config/site";
import {
  addDays,
  buildTelegramInquiryUrl,
  cn,
  daysBetween,
  formatDisplayDate,
  telLink,
  toISODate,
  whatsappLink,
} from "@/lib/utils";
import { TelegramIcon, WhatsAppIcon } from "@/components/Icons";

type VehicleChoice = 1 | 2 | 3 | 4 | "5+";
const VEHICLE_CHOICES: ReadonlyArray<VehicleChoice> = [1, 2, 3, 4, "5+"];
const MAX_VEHICLES = 20;

type DateMode = "single" | "multi";
const DATE_MODES: ReadonlyArray<{ value: DateMode; label: string }> = [
  { value: "single", label: "Single Day" },
  { value: "multi", label: "Multi-Day" },
];

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

export function BookingEstimator({ vehicle }: { vehicle: Vehicle }) {
  // Dates are set after mount so the static HTML never bakes in the build date.
  const [today, setToday] = useState("");
  const [mode, setMode] = useState<DateMode>("single");
  /** The event date in single-day mode, the first day in multi-day mode. */
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [choice, setChoice] = useState<VehicleChoice>(1);
  const [customCount, setCustomCount] = useState(5);

  useEffect(() => {
    const t = toISODate(new Date());
    setToday(t);
    setStart(addDays(t, 1));
    setEnd(addDays(t, 2));
  }, []);

  const handleMode = (next: DateMode) => {
    if (next === mode) return;
    setMode(next);
    // Open multi-day on a two-day range; the end date can still be set back to the start date.
    if (next === "multi" && start && end <= start) setEnd(addDays(start, 1));
  };

  const handleStart = (value: string) => {
    setStart(value);
    // Never leave the end date before the start date.
    if (value && end < value) setEnd(value);
  };

  const vehicleCount = choice === "5+" ? customCount : choice;
  const lastDay = mode === "single" ? start : end;
  // Calendar days, counted inclusively: 17 Dec to 17 Dec is 1 day, 17 Dec to 18 Dec is 2.
  const days = start && lastDay ? daysBetween(start, lastDay) + 1 : 0;
  const sameDay = start === lastDay;

  const error = useMemo((): string | null => {
    if (!start || !lastDay) return mode === "single" ? "Choose an event date." : "Choose a start and end date.";
    if (today && start < today) return `${mode === "single" ? "Event" : "Start"} date can’t be in the past.`;
    if (days < 1) return "End date can’t be before the start date.";
    return null;
  }, [mode, start, lastDay, today, days]);

  const valid = error === null;
  const booked = !vehicle.available;

  const message = useMemo(() => {
    const when = sameDay
      ? `on ${formatDisplayDate(start)}`
      : `from ${formatDisplayDate(start)} to ${formatDisplayDate(lastDay)}`;
    let text =
      `Hello ${siteConfig.name}, I would like to request the price and availability for ${vehicle.name} ` +
      `(${plural(vehicleCount, "car")}) ${when} (${plural(days, "day")}).`;
    if (booked) text += " I see it's listed as currently booked — please share the next available dates or a similar option.";
    return text;
  }, [vehicle, start, lastDay, sameDay, days, vehicleCount, booked]);

  const dateInput =
    "scheme-dark w-full rounded-xl border border-ink-line bg-ink-2 px-4 py-3 text-sm font-medium text-paper transition focus:border-brass focus:outline-none [&::-webkit-calendar-picker-indicator]:opacity-60";

  return (
    <div className="overflow-hidden rounded-3xl bg-ink text-paper shadow-[0_40px_80px_-40px_rgba(11,11,12,0.6)]">
      {/* Pricing header */}
      <div className="border-b border-white/10 p-6 sm:p-7">
        <p className="eyebrow text-white/40">Pricing</p>
        <p className="display mt-2 text-4xl sm:text-5xl">Contact for Price</p>
        <p className="mt-2 text-sm text-white/50">Custom wedding &amp; daily rates — quoted directly by the owner.</p>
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
          <div className="mb-3 grid grid-cols-2 gap-2">
            {DATE_MODES.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => handleMode(value)}
                aria-pressed={mode === value}
                className={cn(
                  "rounded-xl border py-2.5 text-sm font-semibold transition",
                  mode === value
                    ? "border-brass bg-brass text-ink"
                    : "border-ink-line bg-ink-2 text-white/70 hover:border-white/30 hover:text-paper",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className={cn("grid gap-3", mode === "multi" && "grid-cols-2")}>
            <label className="block">
              <span className="mb-1.5 block text-xs text-white/50">{mode === "single" ? "Event Date" : "Start Date"}</span>
              <input
                type="date"
                value={start}
                min={today || undefined}
                onChange={(e) => handleStart(e.target.value)}
                className={dateInput}
                required
              />
            </label>
            {mode === "multi" && (
              <label className="block">
                <span className="mb-1.5 block text-xs text-white/50">End Date</span>
                <input
                  type="date"
                  value={end}
                  min={start || today || undefined}
                  onChange={(e) => setEnd(e.target.value)}
                  className={dateInput}
                  required
                />
              </label>
            )}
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
                  <dt>{sameDay ? "Date" : "Dates"}</dt>
                  <dd className="text-right">
                    {formatDisplayDate(start)}
                    {!sameDay && ` → ${formatDisplayDate(lastDay)}`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 text-white/60">
                  <dt>Duration</dt>
                  <dd className="tabular-nums">{plural(days, "day")}</dd>
                </div>
                <div className="flex justify-between gap-4 text-white/60">
                  <dt>Vehicles</dt>
                  <dd className="tabular-nums">{plural(vehicleCount, "car")}</dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-dashed border-white/15 pt-4 text-[0.7rem] leading-relaxed text-white/35">
                Send your request and the owner will reply with a custom quote, deposit and terms.
                {days >= 7 && " Renting for a week or more? Ask about long-term rates."}
              </p>
            </>
          ) : (
            <p className="flex items-center gap-2 text-sm text-white/55">
              <AlertCircle className="size-4 shrink-0 text-brass" aria-hidden="true" />
              {today ? error : "Loading dates…"}
            </p>
          )}
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          {valid ? (
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-brass w-full py-4">
              <WhatsAppIcon className="size-4" /> {booked ? "Ask About Availability on WhatsApp" : "Request Price on WhatsApp"}
            </a>
          ) : (
            <button type="button" disabled className="btn-brass w-full py-4">
              <WhatsAppIcon className="size-4" /> {booked ? "Ask About Availability on WhatsApp" : "Request Price on WhatsApp"}
            </button>
          )}
          <a href={telLink()} className="btn-ghost-light w-full">
            <Phone className="size-4" aria-hidden="true" /> Call for Price ({siteConfig.phoneDisplay})
          </a>
          {valid ? (
            <a
              href={buildTelegramInquiryUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn w-full bg-white/10 text-paper hover:bg-white/15"
            >
              <TelegramIcon className="size-4 text-[#2AABEE]" />{" "}
              {booked ? "Ask About Availability on Telegram" : "Inquire on Telegram"}
            </a>
          ) : (
            <button type="button" disabled className="btn w-full bg-white/10 text-paper">
              <TelegramIcon className="size-4 text-[#2AABEE]" /> Inquire on Telegram
            </button>
          )}
        </div>

        {valid && (
          <details className="group rounded-xl border border-white/10 text-xs">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-white/50 transition hover:text-white/80 [&::-webkit-details-marker]:hidden">
              Preview your message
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
