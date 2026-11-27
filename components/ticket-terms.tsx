import { ArrowUpRight, ChevronDown } from "lucide-react";
import { stadium } from "@/lib/stadium";

const terms = [
  { title: "What your ticket includes", text: "Each ticket covers the full card for the selected night and includes a stadium T-shirt." },
  { title: "Seating", text: "Stadium seating offers a raised view of the ring. Ringside seats are beside the ring. This booking flow lets you select a section." },
  { title: "Arriving at the stadium", text: `Doors open at ${stadium.doors} and the first fight starts at ${stadium.start} Phuket time. For live purchases, show your booking confirmation at the box office.` },
  { title: "Date changes, cancellations and refunds", text: "The stadium lists ticket sales as final, with exceptions if the event is cancelled or valid tickets cannot be delivered. Contact the stadium about an existing booking.", href: `${stadium.website}/cancellation-policy/` },
];

export function TicketTerms() {
  return (
    <section aria-labelledby="ticket-terms-title" className="border-t border-neutral-200 bg-white py-12 lg:py-16">
      <div className="wrap grid gap-6 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12">
        <div>
          <p className="eyebrow text-brand">Before you book</p>
          <h2 id="ticket-terms-title" className="section-title mt-3">Ticket conditions</h2>
        </div>
        <div className="border-y border-neutral-200">
          {terms.map(({ title, text, href }, index) => (
            <details key={title} name="ticket-terms" open={index === 0} className="group border-b border-neutral-200 last:border-b-0">
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 text-sm font-semibold hover:text-brand">{title}<ChevronDown className="shrink-0 text-brand transition-transform group-open:rotate-180" size={18} aria-hidden="true" /></summary>
              <p className="pb-4 text-sm leading-relaxed text-neutral-700">{text}
                {href && <a href={href} className="mt-2 flex w-fit items-center gap-1 font-semibold text-brand hover:underline">View cancellation policy <ArrowUpRight size={15} aria-hidden="true" /></a>}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
