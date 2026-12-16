"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CalendarHeart, Car, Briefcase, CheckCircle2, PenLine, RotateCcw } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildTelegramInquiryUrl, cn, whatsappLink } from "@/lib/utils";
import { TelegramIcon, WhatsAppIcon } from "@/components/Icons";

type RentalType = "Daily" | "Wedding / Event" | "Corporate / Long-Term";

const RENTAL_TYPES: ReadonlyArray<{ value: RentalType; icon: LucideIcon; hint: string }> = [
  { value: "Daily", icon: Car, hint: "A car for a day or a few" },
  { value: "Wedding / Event", icon: CalendarHeart, hint: "Bridal cars & convoys" },
  { value: "Corporate / Long-Term", icon: Briefcase, hint: "Accounts & monthly hire" },
];

interface FormState {
  name: string;
  phone: string;
  rentalType: RentalType;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: "", phone: "", rentalType: "Daily", message: "" };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a valid phone or WhatsApp number.";
  if (values.message.trim().length < 5) errors.message = "Tell us a little about what you need.";
  return errors;
}

function buildMessage(v: FormState): string {
  return [
    `Hello ${siteConfig.name}! New inquiry:`,
    "",
    `Name: ${v.name.trim()}`,
    `Phone / WhatsApp: ${v.phone.trim()}`,
    `Rental type: ${v.rentalType}`,
    "",
    v.message.trim(),
  ].join("\n");
}

export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) setSubmitted(true);
  };

  if (submitted) {
    const message = buildMessage(values);
    return (
      <div className="animate-fade-up rounded-3xl border border-bone-line bg-white p-7 sm:p-10">
        <span className="grid size-14 place-items-center rounded-full bg-go/10 text-go">
          <CheckCircle2 className="size-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="display mt-6 text-4xl">Inquiry ready, {values.name.trim().split(" ")[0]}.</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-graphite">
          This demo doesn&rsquo;t store or email anything. Send your inquiry straight to the team on Telegram or
          WhatsApp — the message below is already filled in.
        </p>

        <pre className="mt-6 rounded-2xl bg-paper p-5 font-sans text-sm leading-relaxed whitespace-pre-wrap text-graphite">
          {message}
        </pre>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={buildTelegramInquiryUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brass sm:grow sm:basis-[45%]"
          >
            <TelegramIcon className="size-4" /> Send on Telegram
          </a>
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-dark sm:grow sm:basis-[45%]">
            <WhatsAppIcon className="size-4" /> Send on WhatsApp
          </a>
          <button type="button" onClick={() => setSubmitted(false)} className="btn-ghost-dark">
            <PenLine className="size-4" aria-hidden="true" /> Edit
          </button>
          <button
            type="button"
            onClick={() => {
              setValues(EMPTY);
              setSubmitted(false);
            }}
            className="btn-ghost-dark"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> New inquiry
          </button>
        </div>
      </div>
    );
  }

  const errorText = (key: keyof FormState) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-1.5 text-xs text-stop">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-bone-line bg-white p-7 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="field-label">
            Full name
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            className={cn("field", errors.name && "border-stop")}
            placeholder="Your name"
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="field-label">
            Phone / WhatsApp
          </label>
          <input
            id={`${id}-phone`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
            className={cn("field", errors.phone && "border-stop")}
            placeholder="+251 9…"
          />
          {errorText("phone")}
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="field-label">Rental type</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {RENTAL_TYPES.map(({ value, icon: Icon, hint }) => {
            const active = values.rentalType === value;
            return (
              <label
                key={value}
                className={cn(
                  "relative flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brass",
                  active ? "border-ink bg-ink text-paper" : "border-bone-line hover:border-ink/40",
                )}
              >
                <input
                  type="radio"
                  name={`${id}-rental-type`}
                  value={value}
                  checked={active}
                  onChange={() => update("rentalType", value)}
                  className="sr-only"
                />
                <Icon className={cn("size-5", active ? "text-brass" : "text-stone")} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  <span className="block text-sm font-semibold">{value}</span>
                  <span className={cn("mt-0.5 block text-xs", active ? "text-white/55" : "text-stone")}>{hint}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor={`${id}-message`} className="field-label">
          Message
        </label>
        <textarea
          id={`${id}-message`}
          rows={5}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={cn("field resize-y", errors.message && "border-stop")}
          placeholder="Dates, number of cars, pickup location, any special requests…"
        />
        {errorText("message")}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-stone">Nothing is sent until you choose to open Telegram or WhatsApp.</p>
        <button type="submit" className="btn-dark">
          Review inquiry <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
