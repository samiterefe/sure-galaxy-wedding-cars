"use client";

import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { translate, type TKey } from "@/data/translations";
import {
  ADDRESS_FIELDS,
  ITINERARY_FIELDS,
  TERMS,
  chosenVehicles,
  formatMoney,
  splitTotal,
  type AgreementValues,
} from "@/lib/agreement";
import { formatDisplayDate } from "@/lib/utils";

/** English and Amharic together, whatever the site language, as on the office contract sheet. */
function Both({ k }: { k: TKey }) {
  return (
    <>
      {translate("en", k)} / <span lang="am">{translate("am", k)}</span>
    </>
  );
}

function Row({ k, children }: { k: TKey; children?: ReactNode }) {
  return (
    <div className="flex items-end gap-2 py-[3px]">
      <dt className="shrink-0 text-[8.5pt] text-black/65">
        <Both k={k} />:
      </dt>
      {/* Empty rows keep their line so they can be filled in by hand. */}
      <dd className="min-h-[14pt] min-w-0 flex-1 border-b border-dotted border-black/50 text-[10pt] font-semibold break-words">
        {children}
      </dd>
    </div>
  );
}

function Heading({ n, k }: { n: number; k: TKey }) {
  return (
    <h2 className="mt-3 mb-1 border-b border-black pb-0.5 text-[10.5pt] font-bold">
      {n}. <Both k={k} />
    </h2>
  );
}

/** A4 contract sheet. Only visible when printing. */
export function AgreementSheet({ values }: { values: AgreementValues }) {
  const money = splitTotal(values.total);
  return (
    <article id="agreement-sheet" className="hidden bg-white text-black print:block">
      <header className="flex items-end justify-between gap-6 border-b-2 border-black pb-2">
        <div>
          <p className="font-display text-[20pt] leading-none">{siteConfig.name}</p>
          <p className="mt-1.5 text-[8.5pt]">{siteConfig.location.full}</p>
          <p lang="am" className="text-[8.5pt]">
            {siteConfig.location.am.full}፣ {siteConfig.location.am.city}
          </p>
        </div>
        <p className="shrink-0 text-right text-[9pt]">
          {siteConfig.phoneDisplay}
          <br />
          Telegram @{siteConfig.telegramUsername}
        </p>
      </header>
      <h1 className="mt-3 text-center text-[13pt] font-bold">
        <Both k="agr.title" />
      </h1>

      <Heading n={1} k="agr.s1" />
      <dl>
        <Row k="agr.name">{values.name}</Row>
        <Row k="agr.phone">{values.phone}</Row>
        <div className="grid grid-cols-3 gap-4">
          {ADDRESS_FIELDS.map((f) => (
            <Row key={f} k={`agr.${f}`}>
              {values[f]}
            </Row>
          ))}
        </div>
      </dl>

      <Heading n={2} k="agr.s2" />
      <dl>
        <Row k="agr.date">{formatDisplayDate(values.date)}</Row>
        <Row k="agr.vehicles">
          {chosenVehicles(values.vehicles)
            .map(({ name, quantity }) => `${name} × ${quantity}`)
            .join(", ")}
        </Row>
        <Row k="agr.totalShort">{money && formatMoney(money.total, "en")}</Row>
        <div className="grid grid-cols-2 gap-4">
          <Row k="agr.deposit">{money && formatMoney(money.deposit, "en")}</Row>
          <Row k="agr.balance">{money && formatMoney(money.balance, "en")}</Row>
        </div>
      </dl>

      <Heading n={3} k="agr.s3" />
      <dl>
        {ITINERARY_FIELDS.map((f) => (
          <Row key={f} k={`agr.${f}`}>
            {values[f]}
          </Row>
        ))}
      </dl>

      <Heading n={4} k="agr.s4" />
      <ol className="space-y-1.5 text-[8.5pt] leading-snug">
        {TERMS.map(({ title, body }, i) => (
          <li key={title} className="break-inside-avoid">
            <p>
              <strong>
                {i + 1}. {translate("en", title)}:
              </strong>{" "}
              {translate("en", body)}
            </p>
            <p lang="am">
              <strong>{translate("am", title)}:</strong> {translate("am", body)}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid break-inside-avoid grid-cols-2 gap-10 text-[8.5pt]">
        {(["agr.sheet.renterSign", "agr.sheet.ownerSign"] as const).map((k) => (
          <div key={k}>
            <div className="h-10 border-b border-black" />
            <p className="mt-1">
              <Both k={k} />
            </p>
            <p className="mt-3">
              <Both k="agr.sheet.signDate" />: ____________________
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
