/**
 * /agreement — UNLISTED contract form.
 * The owner sends this link on Telegram / WhatsApp once a client has agreed a price.
 * It is not linked from any public page and is marked noindex.
 */
import type { Metadata } from "next";
import { AgreementForm } from "@/components/AgreementForm";
import { T } from "@/components/T";

export const metadata: Metadata = {
  title: "Rental Agreement",
  description: "Confirm your agreed wedding car booking.",
  robots: { index: false, follow: false },
};

export default function AgreementPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-paper print:hidden">
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="container-x relative pt-14 pb-32 sm:pt-20 sm:pb-36">
          <div className="mx-auto max-w-4xl">
            <p className="eyebrow flex items-center gap-3 text-brass">
              <span className="h-px w-8 bg-brass" /> <T k="agr.eyebrow" />
            </p>
            <h1 className="display mt-5 text-5xl sm:text-6xl lg:text-7xl">
              <T k="agr.title" />
            </h1>
            <p className="mt-6 max-w-xl leading-relaxed text-white/60">
              <T k="agr.intro" />
            </p>
          </div>
        </div>
      </section>
      <section className="container-x relative z-10 -mt-20 pb-24 print:m-0 print:max-w-none print:p-0">
        <AgreementForm />
      </section>
    </>
  );
}
