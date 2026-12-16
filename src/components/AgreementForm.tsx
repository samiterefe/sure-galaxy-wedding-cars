"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, CheckCircle2, ChevronDown, Copy, Lock, Minus, PenLine, Plus, Printer, Trash2 } from "lucide-react";
import { vehicles as fleet } from "@/data/vehicles";
import { translate, type TKey } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import {
  ADDRESS_FIELDS,
  ITINERARY_FIELDS,
  TERMS,
  buildAgreementText,
  formatMoney,
  splitTotal,
  type AgreementValues,
  type VehicleLine,
} from "@/lib/agreement";
import { copyText } from "@/lib/clipboard";
import { cn, formatDisplayDate, formatNumber, toISODate, whatsappLink } from "@/lib/utils";
import { AgreementSheet } from "@/components/AgreementSheet";
import { WhatsAppIcon } from "@/components/Icons";
import { LanguageToggle } from "@/components/LanguageToggle";
import { TelegramSendLink } from "@/components/TelegramSendLink";

const MAX_QUANTITY = 20;

const EMPTY: AgreementValues = {
  name: "",
  phone: "",
  subcity: "",
  woreda: "",
  house: "",
  date: "",
  vehicles: [{ id: 0, slug: "", quantity: 1 }],
  total: "",
  groom: "",
  bride: "",
  photo: "",
  venue: "",
  end: "",
  mels: "",
  agreed: false,
};

/** Validated fields, in the order they appear on the page. */
const VALIDATED = ["name", "phone", "date", "vehicles", "agreed"] as const;
type Errors = Partial<Record<(typeof VALIDATED)[number], TKey>>;

function validate(v: AgreementValues, today: string): Errors {
  const errors: Errors = {};
  if (v.name.trim().length < 2) errors.name = "agr.err.name";
  if (v.phone.replace(/\D/g, "").length < 7) errors.phone = "agr.err.phone";
  if (!v.date) errors.date = "agr.err.date";
  else if (v.date < today) errors.date = "agr.err.datePast";
  if (!v.vehicles.some((line) => line.slug)) errors.vehicles = "agr.err.vehicles";
  if (!v.agreed) errors.agreed = "agr.err.agree";
  return errors;
}

/** The current language first, with the other one underneath. */
function Bilingual({ k, required }: { k: TKey; required?: boolean }) {
  const { lang, t } = useLanguage();
  const other = lang === "en" ? "am" : "en";
  return (
    <>
      <span className="block text-sm font-semibold text-ink">
        {t(k)}
        {required && <span className="text-stop"> *</span>}
      </span>
      <span lang={other} className="mt-0.5 block text-xs text-stone">
        {translate(other, k)}
      </span>
    </>
  );
}

function Section({ n, title, hint, children }: { n: number; title: TKey; hint?: TKey; children: ReactNode }) {
  const { lang, t } = useLanguage();
  const other = lang === "en" ? "am" : "en";
  return (
    <section className="border-t border-bone-line p-6 sm:p-10" aria-labelledby={`agreement-section-${n}`}>
      <div className="flex items-start gap-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-brass">{n}</span>
        <div>
          <h2 id={`agreement-section-${n}`} className="display text-3xl">
            {t(title)}
          </h2>
          <p lang={other} className="mt-1 text-sm text-stone">
            {translate(other, title)}
          </p>
          {hint && <p className="mt-3 max-w-lg text-sm leading-relaxed text-graphite">{t(hint)}</p>}
        </div>
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export function AgreementForm() {
  const id = useId();
  const { lang, t } = useLanguage();
  const [values, setValues] = useState<AgreementValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState<boolean | null>(null);
  // Set after mount so the static HTML never bakes in the build date.
  const [today, setToday] = useState("");
  const topRef = useRef<HTMLDivElement>(null);
  const nextLineId = useRef(1);
  const wasReady = useRef(false);

  useEffect(() => setToday(toISODate(new Date())), []);

  // The form is long: bring the top into view when switching between form and review.
  useEffect(() => {
    if (wasReady.current === ready) return;
    wasReady.current = ready;
    topRef.current?.focus({ preventScroll: true });
    topRef.current?.scrollIntoView({ block: "start" });
  }, [ready]);

  const update = <K extends keyof AgreementValues>(key: K, value: AgreementValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const updateLine = (lineId: number, patch: Partial<VehicleLine>) =>
    update(
      "vehicles",
      values.vehicles.map((line) => (line.id === lineId ? { ...line, ...patch } : line)),
    );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values, toISODate(new Date()));
    setErrors(found);
    const firstInvalid = VALIDATED.find((key) => found[key]);
    if (firstInvalid) {
      document.getElementById(`${id}-${firstInvalid}`)?.focus();
      return;
    }
    setCopied(null);
    setReady(true);
  };

  const card = "mx-auto max-w-4xl scroll-mt-24 rounded-3xl border border-bone-line bg-white outline-none print:hidden";

  if (ready) {
    const fullText = buildAgreementText(values, lang, "full");
    return (
      <>
        <div ref={topRef} tabIndex={-1} className={cn(card, "animate-fade-up p-6 sm:p-10")}>
          <div className="flex items-start justify-between gap-4">
            <span className="grid size-14 place-items-center rounded-full bg-go/10 text-go">
              <CheckCircle2 className="size-7" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <LanguageToggle tone="light" />
          </div>
          <h2 className="display mt-6 text-4xl">{t("agr.ready.title", { name: values.name.trim().split(/\s+/)[0] ?? "" })}</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-graphite">{t("agr.ready.body")}</p>

          <pre className="mt-6 rounded-2xl bg-paper p-5 font-sans text-sm leading-relaxed break-words whitespace-pre-wrap text-graphite">
            {fullText}
          </pre>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <TelegramSendLink
              message={fullText}
              shorter={[buildAgreementText(values, lang, "titles"), buildAgreementText(values, "en", "titles")]}
              label={t("agr.sendTelegram")}
            />
            <a href={whatsappLink(fullText)} target="_blank" rel="noopener noreferrer" className="btn-dark self-start">
              <WhatsAppIcon className="size-4 shrink-0" /> {t("agr.sendWhatsapp")}
            </a>
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" onClick={() => void copyText(fullText).then(setCopied)} className="btn-ghost-dark">
              {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              <span aria-live="polite">{t(copied ? "agr.copied" : "agr.copy")}</span>
            </button>
            <button type="button" onClick={() => window.print()} className="btn-ghost-dark">
              <Printer className="size-4" aria-hidden="true" /> {t("agr.print")}
            </button>
            <button type="button" onClick={() => setReady(false)} className="btn-ghost-dark">
              <PenLine className="size-4" aria-hidden="true" /> {t("common.edit")}
            </button>
          </div>
          {copied === false && (
            <p role="alert" className="mt-3 text-xs text-stop">
              {t("common.copyFailed")}
            </p>
          )}
        </div>
        <AgreementSheet values={values} />
      </>
    );
  }

  const errorText = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-1.5 text-xs text-stop">
        {t(errors[key])}
      </p>
    ) : null;

  const invalidProps = (key: keyof Errors) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${id}-${key}-error` : undefined,
  });

  const optionalField = (key: (typeof ADDRESS_FIELDS)[number] | (typeof ITINERARY_FIELDS)[number]) => (
    <label key={key} className="block">
      <Bilingual k={`agr.${key}`} />
      <input
        type="text"
        maxLength={160}
        value={values[key]}
        onChange={(e) => update(key, e.target.value)}
        className="field mt-2"
      />
    </label>
  );

  const money = splitTotal(values.total);
  const hasErrors = VALIDATED.some((key) => errors[key]);

  return (
    <div ref={topRef} tabIndex={-1} className={card}>
      <form onSubmit={onSubmit} noValidate>
        <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-10">
          <p className="flex items-start gap-2.5 text-xs leading-relaxed text-stone">
            <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" /> {t("agr.privacy")}
          </p>
          <LanguageToggle tone="light" />
        </div>

        {/* 1. Renter */}
        <Section n={1} title="agr.s1">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-name`}>
                <Bilingual k="agr.name" required />
              </label>
              <input
                id={`${id}-name`}
                type="text"
                autoComplete="name"
                maxLength={120}
                required
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                {...invalidProps("name")}
                className={cn("field mt-2", errors.name && "border-stop")}
              />
              {errorText("name")}
            </div>
            <div>
              <label htmlFor={`${id}-phone`}>
                <Bilingual k="agr.phone" required />
              </label>
              <input
                id={`${id}-phone`}
                type="tel"
                autoComplete="tel"
                maxLength={40}
                required
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+251 9…"
                {...invalidProps("phone")}
                className={cn("field mt-2", errors.phone && "border-stop")}
              />
              {errorText("phone")}
            </div>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">{ADDRESS_FIELDS.map(optionalField)}</div>
        </Section>

        {/* 2. Booking */}
        <Section n={2} title="agr.s2">
          <div className="sm:max-w-xs">
            <label htmlFor={`${id}-date`}>
              <Bilingual k="agr.date" required />
            </label>
            <input
              id={`${id}-date`}
              type="date"
              min={today || undefined}
              required
              value={values.date}
              onChange={(e) => update("date", e.target.value)}
              {...invalidProps("date")}
              className={cn("field mt-2", errors.date && "border-stop")}
            />
            {errorText("date")}
            {values.date && !errors.date && (
              <p className="mt-1.5 text-xs text-graphite">{formatDisplayDate(values.date, lang)}</p>
            )}
          </div>

          <fieldset className="mt-8">
            <legend>
              <Bilingual k="agr.vehicles" required />
            </legend>
            <ul className="mt-3 space-y-3">
              {values.vehicles.map((line, i) => (
                <li key={line.id} className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-3">
                  <span className="relative block w-full min-w-0 sm:flex-1">
                    <select
                      id={i === 0 ? `${id}-vehicles` : undefined}
                      aria-label={`${t("agr.selectVehicle")} ${i + 1}`}
                      value={line.slug}
                      onChange={(e) => updateLine(line.id, { slug: e.target.value })}
                      {...(i === 0 ? invalidProps("vehicles") : {})}
                      className={cn("field appearance-none pr-10", errors.vehicles && i === 0 && "border-stop")}
                    >
                      <option value="">{t("agr.selectVehicle")}</option>
                      {fleet.map((v) => (
                        <option
                          key={v.slug}
                          value={v.slug}
                          disabled={values.vehicles.some((l) => l.id !== line.id && l.slug === v.slug)}
                        >
                          {v.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-stone"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="flex items-center rounded-xl border border-bone-line p-1">
                    <button
                      type="button"
                      onClick={() => updateLine(line.id, { quantity: line.quantity - 1 })}
                      disabled={line.quantity <= 1}
                      aria-label={t("agr.fewer")}
                      className="grid size-9 place-items-center rounded-lg transition hover:bg-paper disabled:opacity-30"
                    >
                      <Minus className="size-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold tabular-nums" aria-live="polite">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateLine(line.id, { quantity: line.quantity + 1 })}
                      disabled={line.quantity >= MAX_QUANTITY}
                      aria-label={t("agr.more")}
                      className="grid size-9 place-items-center rounded-lg transition hover:bg-paper disabled:opacity-30"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  {values.vehicles.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        update(
                          "vehicles",
                          values.vehicles.filter((l) => l.id !== line.id),
                        )
                      }
                      aria-label={t("agr.removeVehicle")}
                      className="grid size-10 place-items-center rounded-full text-stone transition hover:bg-paper hover:text-stop"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
            {errorText("vehicles")}
            {values.vehicles.length < fleet.length && (
              <button
                type="button"
                onClick={() =>
                  update("vehicles", [...values.vehicles, { id: nextLineId.current++, slug: "", quantity: 1 }])
                }
                className="mt-4 flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
              >
                <Plus className="size-4" aria-hidden="true" /> {t("agr.addVehicle")}
              </button>
            )}
          </fieldset>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:items-end">
            <div>
              <label htmlFor={`${id}-total`}>
                <Bilingual k="agr.total" />
              </label>
              <input
                id={`${id}-total`}
                type="text"
                inputMode="numeric"
                value={values.total ? formatNumber(Number(values.total)) : ""}
                onChange={(e) => update("total", e.target.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 9))}
                aria-describedby={`${id}-total-hint`}
                className="field mt-2 tabular-nums"
              />
              <p id={`${id}-total-hint`} className="mt-1.5 text-xs text-stone">
                {t("agr.totalHint")}
              </p>
            </div>
            {money && (
              <dl className="space-y-2 rounded-2xl bg-paper p-4 text-sm" aria-live="polite">
                <div className="flex justify-between gap-4">
                  <dt className="text-graphite">{t("agr.deposit")}</dt>
                  <dd className="font-semibold tabular-nums">{formatMoney(money.deposit, lang)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-graphite">{t("agr.balance")}</dt>
                  <dd className="font-semibold tabular-nums">{formatMoney(money.balance, lang)}</dd>
                </div>
              </dl>
            )}
          </div>
        </Section>

        {/* 3. Itinerary */}
        <Section n={3} title="agr.s3" hint="agr.s3hint">
          <div className="grid gap-6 sm:grid-cols-2">{ITINERARY_FIELDS.map(optionalField)}</div>
        </Section>

        {/* 4. Terms */}
        <Section n={4} title="agr.s4">
          <ol className="space-y-4">
            {TERMS.map(({ title, body }, i) => {
              const other = lang === "en" ? "am" : "en";
              return (
                <li key={title} className="rounded-2xl bg-paper p-5 text-sm leading-relaxed">
                  <p className="font-semibold">
                    {i + 1}. {t(title)}
                  </p>
                  <p className="mt-1.5 text-graphite">{t(body)}</p>
                  <p lang={other} className="mt-3 border-t border-bone-line pt-3 text-[0.8rem] text-stone">
                    <span className="font-semibold">{translate(other, title)}:</span> {translate(other, body)}
                  </p>
                </li>
              );
            })}
          </ol>

          <label
            className={cn(
              "mt-6 flex cursor-pointer items-start gap-3.5 rounded-2xl border p-5",
              errors.agreed ? "border-stop" : values.agreed ? "border-brass" : "border-bone-line",
            )}
          >
            <input
              id={`${id}-agreed`}
              type="checkbox"
              required
              checked={values.agreed}
              onChange={(e) => update("agreed", e.target.checked)}
              {...invalidProps("agreed")}
              className="mt-0.5 size-5 shrink-0 accent-brass-dark"
            />
            <span>
              <Bilingual k="agr.confirm" required />
            </span>
          </label>
          {errorText("agreed")}

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:items-end">
            <button type="submit" className="btn-brass">
              {t("agr.submit")} <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            {hasErrors && (
              <p role="alert" className="text-xs text-stop">
                {t("agr.err.summary")}
              </p>
            )}
          </div>
        </Section>
      </form>
    </div>
  );
}
