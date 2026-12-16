"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CalendarDays, ChevronDown, Minus, Phone, Plus } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import type { TKey } from "@/data/translations";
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
import { useLanguage } from "@/context/LanguageContext";
import { TelegramIcon, WhatsAppIcon } from "@/components/Icons";

type VehicleChoice = 1 | 2 | 3 | 4 | "5+";
const VEHICLE_CHOICES: ReadonlyArray<VehicleChoice> = [1, 2, 3, 4, "5+"];
const MAX_VEHICLES = 20;

type DateMode = "single" | "multi";
const DATE_MODES: ReadonlyArray<DateMode> = ["single", "multi"];

export function BookingEstimator({ vehicle }: { vehicle: Vehicle }) {
  const { lang, t } = useLanguage();
  // Dates are set after mount so the static HTML never bakes in the build date.
  const [today, setToday] = useState("");
  const [mode, setMode] = useState<DateMode>("single");
  /** The event date in single-day mode, the first day in multi-day mode. */
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [choice, setChoice] = useState<VehicleChoice>(1);
  const [customCount, setCustomCount] = useState(5);

  useEffect(() => {
    const now = toISODate(new Date());
    setToday(now);
    setStart(addDays(now, 1));
    setEnd(addDays(now, 2));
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

  const daysLabel = t(days === 1 ? "common.days.one" : "common.days.other", { n: days });
  const carsLabel = t(vehicleCount === 1 ? "common.cars.one" : "common.cars.other", { n: vehicleCount });

  const error = useMemo((): TKey | null => {
    if (!start || !lastDay) return mode === "single" ? "est.err.event" : "est.err.range";
    if (today && start < today) return mode === "single" ? "est.err.eventPast" : "est.err.startPast";
    if (days < 1) return "est.err.order";
    return null;
  }, [mode, start, lastDay, today, days]);

  const valid = error === null;
  const booked = !vehicle.available;

  const message = useMemo(() => {
    const text = t(sameDay ? "est.msg.single" : "est.msg.multi", {
      site: siteConfig.name,
      car: vehicle.name,
      cars: carsLabel,
      days: daysLabel,
      start: formatDisplayDate(start, lang),
      end: formatDisplayDate(lastDay, lang),
    });
    return booked ? text + t("est.msg.booked") : text;
  }, [t, lang, vehicle, start, lastDay, sameDay, daysLabel, carsLabel, booked]);

  const dateInput =
    "scheme-dark w-full rounded-xl border border-ink-line bg-ink-2 px-4 py-3 text-sm font-medium text-paper transition focus:border-brass focus:outline-none [&::-webkit-calendar-picker-indicator]:opacity-60";

  return (
    <div className="overflow-hidden rounded-3xl bg-ink text-paper shadow-[0_40px_80px_-40px_rgba(11,11,12,0.6)]">
      {/* Pricing header */}
      <div className="border-b border-white/10 p-6 sm:p-7">
        <p className="eyebrow text-white/40">{t("est.pricing")}</p>
        <p className="display mt-2 text-4xl sm:text-5xl">{t("common.contactForPrice")}</p>
        <p className="mt-2 text-sm text-white/50">{t("est.pricingNote")}</p>
      </div>

      <div className="space-y-6 p-6 sm:p-7">
        {booked && (
          <p className="flex gap-3 rounded-xl border border-stop/40 bg-stop/10 p-4 text-sm text-white/80">
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-stop" aria-hidden="true" />
            {t("est.bookedNote")}
          </p>
        )}

        {/* Dates */}
        <fieldset>
          <legend className="eyebrow mb-3 flex items-center gap-2 text-white/40">
            <CalendarDays className="size-3.5" aria-hidden="true" /> {t("est.dates")}
          </legend>
          <div className="mb-3 grid grid-cols-2 gap-2">
            {DATE_MODES.map((value) => (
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
                {t(`est.${value}`)}
              </button>
            ))}
          </div>
          <div className={cn("grid gap-3", mode === "multi" && "grid-cols-2")}>
            <label className="block">
              <span className="mb-1.5 block text-xs text-white/50">{t(mode === "single" ? "est.eventDate" : "est.startDate")}</span>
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
                <span className="mb-1.5 block text-xs text-white/50">{t("est.endDate")}</span>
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
          <legend className="eyebrow mb-3 text-white/40">{t("est.vehicleCount")}</legend>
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
              <span className="text-xs text-white/55">{t("est.groupSize")}</span>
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
                  <dt>{t(sameDay ? "est.date" : "est.datesRow")}</dt>
                  <dd className="text-right">
                    {formatDisplayDate(start, lang)}
                    {!sameDay && ` → ${formatDisplayDate(lastDay, lang)}`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 text-white/60">
                  <dt>{t("est.duration")}</dt>
                  <dd className="tabular-nums">{daysLabel}</dd>
                </div>
                <div className="flex justify-between gap-4 text-white/60">
                  <dt>{t("est.vehicles")}</dt>
                  <dd className="tabular-nums">{carsLabel}</dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-dashed border-white/15 pt-4 text-[0.7rem] leading-relaxed text-white/35">
                {t("est.reply")}
                {days >= 7 && ` ${t("est.longTerm")}`}
              </p>
            </>
          ) : (
            <p className="flex items-center gap-2 text-sm text-white/55">
              <AlertCircle className="size-4 shrink-0 text-brass" aria-hidden="true" />
              {t(today && error ? error : "est.loading")}
            </p>
          )}
        </div>

        {/* CTAs */}
        <div className="space-y-3">
          {valid ? (
            <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-brass w-full py-4">
              <WhatsAppIcon className="size-4" /> {t(booked ? "est.whatsappBooked" : "est.whatsapp")}
            </a>
          ) : (
            <button type="button" disabled className="btn-brass w-full py-4">
              <WhatsAppIcon className="size-4" /> {t(booked ? "est.whatsappBooked" : "est.whatsapp")}
            </button>
          )}
          <a href={telLink()} className="btn-ghost-light w-full">
            <Phone className="size-4" aria-hidden="true" /> {t("est.call", { phone: siteConfig.phoneDisplay })}
          </a>
          {valid ? (
            <a
              href={buildTelegramInquiryUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn w-full bg-white/10 text-paper hover:bg-white/15"
            >
              <TelegramIcon className="size-4 text-[#2AABEE]" />{" "}
              {t(booked ? "est.telegramBooked" : "est.telegram")}
            </a>
          ) : (
            <button type="button" disabled className="btn w-full bg-white/10 text-paper">
              <TelegramIcon className="size-4 text-[#2AABEE]" /> {t("est.telegram")}
            </button>
          )}
        </div>

        {valid && (
          <details className="group rounded-xl border border-white/10 text-xs">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-white/50 transition hover:text-white/80 [&::-webkit-details-marker]:hidden">
              {t("est.preview")}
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
