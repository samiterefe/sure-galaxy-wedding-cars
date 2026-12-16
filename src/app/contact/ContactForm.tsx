"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, CalendarHeart, Car, Briefcase, CheckCircle2, PenLine, RotateCcw } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/config/site";
import { translate, type Lang, type TKey } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn, whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/Icons";
import { TelegramSendLink } from "@/components/TelegramSendLink";

type RentalType = "Daily" | "Wedding / Event" | "Corporate / Long-Term";

const RENTAL_TYPES: ReadonlyArray<{ value: RentalType; icon: LucideIcon }> = [
  { value: "Daily", icon: Car },
  { value: "Wedding / Event", icon: CalendarHeart },
  { value: "Corporate / Long-Term", icon: Briefcase },
];

interface FormState {
  name: string;
  phone: string;
  rentalType: RentalType;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, TKey>>;

const EMPTY: FormState = { name: "", phone: "", rentalType: "Daily", message: "" };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) errors.name = "form.err.name";
  if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "form.err.phone";
  if (values.message.trim().length < 5) errors.message = "form.err.message";
  return errors;
}

function buildMessage(v: FormState, lang: Lang): string {
  const t = (key: TKey) => translate(lang, key);
  return [
    translate(lang, "form.msg.hello", { site: siteConfig.name }),
    "",
    `${t("form.msg.name")}: ${v.name.trim()}`,
    `${t("form.phone")}: ${v.phone.trim()}`,
    `${t("form.msg.type")}: ${t(`form.type.${v.rentalType}`)}`,
    "",
    v.message.trim(),
  ].join("\n");
}

export function ContactForm() {
  const id = useId();
  const { lang, t } = useLanguage();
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
    const message = buildMessage(values, lang);
    return (
      <div className="animate-fade-up rounded-3xl border border-bone-line bg-white p-7 sm:p-10">
        <span className="grid size-14 place-items-center rounded-full bg-go/10 text-go">
          <CheckCircle2 className="size-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h3 className="display mt-6 text-4xl">{t("form.ready.title", { name: values.name.trim().split(" ")[0] ?? "" })}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-graphite">
          {t("form.ready.body")}
        </p>

        <pre className="mt-6 rounded-2xl bg-paper p-5 font-sans text-sm leading-relaxed whitespace-pre-wrap text-graphite">
          {message}
        </pre>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <TelegramSendLink message={message} label={t("common.sendTelegram")} className="sm:grow sm:basis-[45%]" />
          <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn-dark sm:grow sm:basis-[45%] sm:self-start">
            <WhatsAppIcon className="size-4" /> {t("common.sendWhatsapp")}
          </a>
          <button type="button" onClick={() => setSubmitted(false)} className="btn-ghost-dark">
            <PenLine className="size-4" aria-hidden="true" /> {t("common.edit")}
          </button>
          <button
            type="button"
            onClick={() => {
              setValues(EMPTY);
              setSubmitted(false);
            }}
            className="btn-ghost-dark"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> {t("form.new")}
          </button>
        </div>
      </div>
    );
  }

  const errorText = (key: keyof FormState) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-1.5 text-xs text-stop">
        {t(errors[key])}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-bone-line bg-white p-7 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="field-label">
            {t("form.name")}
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
            placeholder={t("form.namePlaceholder")}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="field-label">
            {t("form.phone")}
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
        <legend className="field-label">{t("form.type")}</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {RENTAL_TYPES.map(({ value, icon: Icon }) => {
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
                  <span className="block text-sm font-semibold">{t(`form.type.${value}`)}</span>
                  <span className={cn("mt-0.5 block text-xs", active ? "text-white/55" : "text-stone")}>{t(`form.type.${value}.hint`)}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor={`${id}-message`} className="field-label">
          {t("form.message")}
        </label>
        <textarea
          id={`${id}-message`}
          rows={5}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          className={cn("field resize-y", errors.message && "border-stop")}
          placeholder={t("form.messagePlaceholder")}
        />
        {errorText("message")}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-stone">{t("form.nothingSent")}</p>
        <button type="submit" className="btn-dark">
          {t("form.review")} <ArrowRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
