"use client";

import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Ticket } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { bookingPath, bookingUrl, posterFor } from "@/lib/booking";
import { formatPrice, stadium, ticketTypes, type FightNight, type TicketType } from "@/lib/stadium";
import { Quantity } from "./booking-controls";
import { FightCalendar } from "./fight-calendar";
import { Hero } from "./hero";
import { SiteHeader } from "./site-header";

export function BookingExperience({ nights, children }: { nights: FightNight[]; children: ReactNode }) {
  const [selectedDate, setSelectedDate] = useState(nights[0].id);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [ticket, setTicket] = useState<TicketType>("standard");
  const [quantity, setQuantity] = useState(1);
  const dateField = useRef<HTMLDivElement>(null);
  const dateButton = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const selectedNight = nights.find((night) => night.id === selectedDate) ?? nights[0];
  const poster = posterFor(selectedNight);
  const pricePerPerson = ticketTypes[ticket].price;

  useEffect(() => {
    if (!calendarOpen) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !dateField.current?.contains(event.target)) {
        setCalendarOpen(false);
      }
    }

    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, [calendarOpen]);

  function closeCalendar() {
    setCalendarOpen(false);
    dateButton.current?.focus();
  }

  const continueToBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    router.push(bookingUrl(bookingPath, {
      date: String(fields.get("date")),
      ticket: fields.get("ticket") === "vip" ? "vip" : "standard",
      quantity,
    }));
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero next={nights[0]} />
        <section id="booking" aria-labelledby="booking-title" className="border-b border-neutral-200 bg-mist py-9 sm:py-11">
          <div className="wrap">
            <div className="grid gap-6 rounded-xl border border-neutral-200 bg-white p-5 shadow-[0_14px_40px_-25px_#0a0a0a45] sm:p-7 lg:grid-cols-[minmax(0,1fr)_14rem] lg:items-center lg:px-8">
              <div>
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="eyebrow text-brand">Quick Booking</p>
                    <h2 id="booking-title" className="mt-1.5 text-[1.65rem] leading-tight font-bold tracking-[-0.05em] sm:text-[2rem]">Book your fight night</h2>
                  </div>
                  <p className="text-xs text-neutral-600 sm:text-sm">Ticket price <strong className="ml-1 text-lg font-bold text-ink">{formatPrice(pricePerPerson)}</strong> / person</p>
                </div>
                <form action={bookingPath} method="get" onSubmit={continueToBooking} className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-[1.15fr_1fr_0.65fr_1.1fr] xl:items-end">
                  <input type="hidden" name="quantity" value={quantity} />
                  <input type="hidden" name="date" value={selectedNight.id} />
                  <div
                    ref={dateField}
                    className="relative grid min-w-0 gap-1.5"
                    onBlur={(event) => {
                      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                        setCalendarOpen(false);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (calendarOpen && event.key === "Escape") {
                        event.preventDefault();
                        event.stopPropagation();
                        closeCalendar();
                      }
                    }}
                  >
                    <label id="fight-date-label" htmlFor="fight-date" className="flex items-center gap-1.5 text-xs font-semibold">
                      <CalendarDays size={14} className="text-brand" aria-hidden="true" /> Fight date
                    </label>
                    <button
                      ref={dateButton}
                      id="fight-date"
                      type="button"
                      aria-labelledby="fight-date-label fight-date-value"
                      aria-expanded={calendarOpen}
                      aria-controls={calendarOpen ? "fight-date-calendar" : undefined}
                      onClick={() => setCalendarOpen(!calendarOpen)}
                      className="field flex items-center justify-between gap-2 text-left"
                    >
                      <span id="fight-date-value"><time dateTime={selectedNight.id}>{selectedNight.label}</time> · {stadium.start}</span>
                      <ChevronDown size={15} aria-hidden="true" className={`shrink-0 text-neutral-500 transition-transform ${calendarOpen ? "rotate-180" : ""}`} />
                    </button>
                    {calendarOpen && (
                      <div id="fight-date-calendar" className="absolute top-full left-0 z-20 mt-2 w-full rounded-xl bg-white shadow-lg sm:w-[21rem]">
                        <FightCalendar nights={nights} selected={selectedNight.id} compact onSelect={(date) => {
                          setSelectedDate(date);
                          closeCalendar();
                        }} />
                      </div>
                    )}
                  </div>
                  <div className="grid gap-1.5">
                    <label htmlFor="ticket-type" className="flex items-center gap-1.5 text-xs font-semibold"><Ticket size={14} className="text-brand" aria-hidden="true" /> Ticket type</label>
                    <div className="relative">
                      <select id="ticket-type" name="ticket" defaultValue="standard" onChange={(event) => setTicket(event.target.value as TicketType)} className="field appearance-none pr-8">
                        {Object.entries(ticketTypes).map(([key, ticket]) => (
                          <option value={key} key={key}>{ticket.name} · {formatPrice(ticket.price)}</option>
                        ))}
                      </select>
                      <ChevronDown size={15} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-neutral-500" />
                    </div>
                  </div>
                  <div className="grid gap-1.5">
                    <span className="text-xs font-semibold">Guests</span>
                    <Quantity value={quantity} onChange={setQuantity} />
                  </div>
                  <button type="submit" className="button button-primary self-end px-3">Continue to Booking <ArrowRight size={16} className="shrink-0" aria-hidden="true" /></button>
                </form>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-neutral-600">
                  <p>Preview dates · All times in Phuket</p>
                  <p aria-live="polite">Estimated total <strong className="ml-1 text-sm text-ink">{formatPrice(pricePerPerson * quantity)}</strong></p>
                </div>
              </div>
              <div className="w-full max-w-sm border-t border-neutral-200 pt-5 lg:max-w-none lg:border-t-0 lg:pt-0">
                {poster ? (
                  <a href={poster} target="_blank" rel="noreferrer" className="group block rounded-lg" aria-label={`View full fight poster for ${selectedNight.fullLabel} (opens in a new tab)`}>
                    <div className="relative h-44 overflow-hidden rounded-lg bg-carbon">
                      <Image src={poster} alt={`Fight poster for ${selectedNight.fullLabel}`} fill sizes="125px" className="object-contain" />
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand group-hover:underline">View full poster <ArrowUpRight size={14} aria-hidden="true" /></span>
                  </a>
                ) : (
                  <figure>
                    <div className="relative h-44 overflow-hidden rounded-lg bg-carbon">
                      <Image src="/media/fight-tonight.webp" alt="Muay Thai fighters at Bangla Boxing Stadium" fill sizes="(min-width: 1024px) 224px, (min-width: 480px) 384px, 85vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-2 text-xs text-neutral-600">Poster coming soon for {selectedNight.label}.</figcaption>
                  </figure>
                )}
              </div>
            </div>
          </div>
        </section>
        {children}
      </main>
    </>
  );
}
