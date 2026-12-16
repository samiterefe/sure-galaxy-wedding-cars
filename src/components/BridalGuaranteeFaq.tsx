import { CalendarCheck, Flower2, Plus, ShieldCheck, UserRoundCheck } from "lucide-react";
import { ChatLink } from "@/components/ChatLink";
import { TelegramIcon } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { T } from "@/components/T";

const guarantees = [
  { icon: UserRoundCheck, title: "guarantee.1.title", body: "guarantee.1.body" },
  { icon: Flower2, title: "guarantee.2.title", body: "guarantee.2.body" },
  { icon: CalendarCheck, title: "guarantee.3.title", body: "guarantee.3.body" },
  { icon: ShieldCheck, title: "guarantee.4.title", body: "guarantee.4.body" },
] as const;

const faqs = [
  { q: "faq.1.q", a: "faq.1.a" },
  { q: "faq.2.q", a: "faq.2.a" },
  { q: "faq.3.q", a: "faq.3.a" },
  { q: "faq.4.q", a: "faq.4.a" },
  { q: "faq.5.q", a: "faq.5.a" },
] as const;

export function BridalGuaranteeFaq() {
  return (
    <section className="border-b border-bone-line py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={<T k="guarantee.eyebrow" />}
          title={<T k="guarantee.title" />}
          intro={<T k="guarantee.intro" />}
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-3xl bg-ink p-7 text-paper">
              <Icon className="size-6 text-brass" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-8 text-lg font-semibold tracking-tight">
                <T k={title} />
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                <T k={body} />
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={<T k="faq.eyebrow" />} title={<T k="faq.title" />} />
            <ChatLink channel="telegram" message="common.question" className="btn-ghost-dark mt-8">
              <TelegramIcon className="size-4" /> <T k="faq.cta" />
            </ChatLink>
          </div>
          <div className="border-t border-bone-line lg:col-span-8">
            {faqs.map(({ q, a }, i) => (
              <details key={q} className="group border-b border-bone-line" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                  <T k={q} />
                  <Plus className="size-5 shrink-0 text-brass-dark transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-graphite">
                  <T k={a} />
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
