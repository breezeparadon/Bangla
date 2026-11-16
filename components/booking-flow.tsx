"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3, CreditCard, MapPin, Ticket } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { bookingPath, bookingUrl, checkoutPath, posterFor, readCart, saveCart, schedulePath } from "@/lib/booking";
import { formatPrice, stadium, ticketTypes, type Booking, type FightNight } from "@/lib/stadium";
import { Quantity } from "./booking-controls";
import { CheckoutDetails, dialCodeFor, emptyDetails } from "./checkout-details";
import { FightCalendar } from "./fight-calendar";

const steps = [
  { key: "date", label: "Date", title: "Choose a fight night" },
  { key: "tickets", label: "Tickets & guests", title: "Tickets and guests" },
  { key: "contact", label: "Your details", title: "Your contact details" },
  { key: "review", label: "Review", title: "Check and book" },
] as const;

type BookingStep = (typeof steps)[number]["key"];
type Step = BookingStep | "payment" | "done" | "empty";

const seatPhotos = {
  standard: { src: "/media/wide.webp", alt: "Raised view over the Bangla Boxing Stadium ring" },
  vip: { src: "/media/kick.webp", alt: "View close to the ropes during a Muay Thai bout" },
};

const secondary = "button border border-neutral-300 bg-white hover:border-ink";

export function BookingFlow({ nights, selection, mode, unavailable }: {
  nights: FightNight[];
  selection: Booking | null;
  mode: "booking" | "checkout";
  unavailable: boolean;
}) {
  const router = useRouter();
  const [booking, setBooking] = useState<Booking>(selection ?? { date: nights[0].id, ticket: "standard", quantity: 1 });
  const [step, setStep] = useState<Step>(mode === "booking" ? (selection ? "tickets" : "date") : (selection ? "contact" : "empty"));
  const [details, setDetails] = useState(emptyDetails);
  const [reviewReady, setReviewReady] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStep = useRef(step);

  useEffect(() => {
    if (mode !== "checkout" || selection || unavailable) return;
    const saved = readCart();
    if (saved && nights.some((night) => night.id === saved.date)) {
      setBooking(saved);
      setStep("contact");
    }
  }, [mode, selection, unavailable, nights]);

  useEffect(() => {
    if (step !== lastStep.current) {
      heading.current?.focus();
      lastStep.current = step;
    }
  }, [step]);

  const night = nights.find((item) => item.id === booking.date) ?? nights[0];
  const price = ticketTypes[booking.ticket].price;
  const total = formatPrice(price * booking.quantity);
  const stepInfo = steps.find(({ key }) => key === step);
  const stepIndex = steps.findIndex(({ key }) => key === step);

  function continueFromTickets() {
    saveCart(booking);
    const url = bookingUrl(checkoutPath, booking);
    if (mode === "booking") {
      window.history.replaceState(null, "", bookingUrl(bookingPath, booking));
      router.push(url);
      return;
    }
    window.history.replaceState(null, "", url);
    setStep(reviewReady ? "review" : "contact");
  }

  function updateBooking(update: Partial<Booking>) {
    setBooking({ ...booking, ...update });
  }

  function continueToPayment() {
    saveCart(booking);
    window.history.replaceState(null, "", bookingUrl(checkoutPath, booking));
    setStep("payment");
  }

  function finishDemo() {
    saveCart(null);
    setDetails(emptyDetails);
    setReviewReady(false);
    setStep("done");
  }

  function removeTickets() {
    saveCart(null);
    setDetails(emptyDetails);
    setReviewReady(false);
    window.history.replaceState(null, "", checkoutPath);
    setStep("empty");
  }

  return (
    <>
      <section aria-labelledby="booking-page-title" className="relative isolate overflow-hidden bg-ink text-white">
        <Image src="/media/wide.webp" width={1920} height={1080} alt="" preload sizes="(min-width: 768px) 60vw, 100vw" className="absolute inset-y-0 right-0 -z-20 size-full object-cover object-[65%_56%] md:w-3/5 md:[mask-image:linear-gradient(to_right,transparent,black_25%)]" />
        <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap py-10 sm:py-13">
          <p className="eyebrow text-white">Bangla Boxing Stadium · Patong</p>
          <h1 id="booking-page-title" className="mt-3 text-[clamp(2.35rem,5.3vw,3.85rem)] leading-none font-extrabold tracking-[-0.065em]">{mode === "booking" ? "Book Tickets" : "Checkout"}</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-200 sm:text-base">{mode === "booking" ? `Choose a night for live Muay Thai. Tickets from ${formatPrice(ticketTypes.standard.price)} per person.` : "Check your fight night, tickets and contact details before payment preview."}</p>
        </div>
      </section>
      <section className="bg-mist py-8 sm:py-11">
        <div className="wrap">
          {step === "empty" ? (
            <div className="max-w-xl rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
              <Ticket size={24} className="text-brand" aria-hidden="true" />
              <h2 ref={heading} tabIndex={-1} className="mt-3 text-2xl font-bold tracking-tight outline-none">{unavailable ? "This fight night is unavailable" : "Choose your tickets"}</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{unavailable ? "Pick a future date to start a new booking." : "Select a fight night and your tickets to start checkout."}</p>
              <Link href={bookingPath} prefetch={false} className="button button-primary mt-5">Book Tickets <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          ) : (
            <>
              <ol aria-label="Booking progress" className="mb-5 grid grid-cols-4 gap-1.5 sm:mb-7 sm:gap-3">
                {steps.map(({ key, label }, index) => {
                  const current = key === step;
                  const done = index < stepIndex || step === "payment" || step === "done";
                  return <li key={key} aria-current={current ? "step" : undefined} className={`min-w-0 rounded-lg border p-2 text-[0.64rem] leading-tight font-semibold sm:flex sm:items-center sm:gap-2.5 sm:px-3 sm:py-2.5 sm:text-sm ${current ? "border-brand/50 bg-red-50 text-brand" : "border-neutral-200 bg-white text-neutral-600"}`}>
                    <span className={`mb-1 grid size-6 shrink-0 place-items-center rounded-full text-[0.7rem] sm:mb-0 sm:size-7 ${current ? "bg-brand text-white" : "bg-mist text-ink"}`}>{done ? <Check size={14} aria-hidden="true" /> : index + 1}</span>
                    <span>{label}</span>
                  </li>;
                })}
              </ol>
              <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)] lg:gap-6">
                <div className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 sm:p-7">
                  {stepInfo && <p className="eyebrow text-brand">Step {stepIndex + 1} of {steps.length}</p>}
                  <h2 ref={heading} tabIndex={-1} className="mt-2 text-[1.6rem] leading-tight font-bold tracking-[-0.045em] outline-none sm:text-[2rem]">
                    {stepInfo?.title ?? (step === "payment" ? "Payment gateway preview" : "Booking preview complete")}
                  </h2>
                  {step === "date" && (
                    <>
                      <p className="mt-2 text-sm text-neutral-600">{unavailable ? "That date is unavailable. Choose an upcoming fight night." : "Choose a highlighted date on the calendar."}</p>
                      <div className="mt-5"><FightCalendar nights={nights} selected={booking.date} onSelect={(date) => updateBooking({ date })} /></div>
                      <StepActions back={mode === "booking" ? <Link href={schedulePath} prefetch={false} className={secondary}><ArrowLeft size={16} aria-hidden="true" /> Fight Schedule</Link> : undefined} onBack={mode === "checkout" ? () => setStep(reviewReady ? "review" : "tickets") : undefined} onNext={() => setStep("tickets")} next="Continue to Tickets" />
                    </>
                  )}
                  {step === "tickets" && (
                    <>
                      <fieldset className="mt-5 min-w-0">
                        <legend className="mb-2 text-sm font-semibold">Choose your seating section</legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {(["standard", "vip"] as const).map((key) => {
                            const ticket = ticketTypes[key];
                            const photo = seatPhotos[key];
                            const selected = booking.ticket === key;
                            return (
                              <label key={key} className={`flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-xl border transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand ${selected ? "border-brand bg-red-50" : "border-neutral-200 hover:border-neutral-400"}`}>
                                <div className="relative aspect-[16/8] overflow-hidden bg-carbon">
                                  <Image {...photo} width={1920} height={1080} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" className="absolute inset-0 size-full object-cover" />
                                </div>
                                <div className="flex flex-1 items-start gap-2.5 p-3 sm:p-4">
                                  <input name="ticket" type="radio" value={key} checked={selected} onChange={() => updateBooking({ ticket: key })} className="mt-1 size-4 shrink-0 accent-brand" />
                                  <span className="min-w-0">
                                    <span className="block text-base font-bold">{ticket.name}</span>
                                    <span className="block text-xs leading-relaxed text-neutral-600">{ticket.seat}</span>
                                    <span className="mt-1 block text-sm font-semibold">{formatPrice(ticket.price)} <span className="text-xs font-medium text-neutral-600">/ person</span></span>
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-mist p-3 sm:p-4">
                        <div><p className="text-sm font-semibold">Guests</p><p className="mt-1 text-xs text-neutral-600">One ticket per guest</p></div>
                        <div className="w-36"><Quantity value={booking.quantity} onChange={(quantity) => updateBooking({ quantity })} /></div>
                      </div>
                      <StepActions onBack={() => setStep("date")} onNext={continueFromTickets} next={mode === "checkout" && reviewReady ? "Return to Review" : "Continue to Checkout"} />
                    </>
                  )}
                  {step === "contact" && (
                    <CheckoutDetails details={details} onChange={(draft) => { setDetails(draft); setReviewReady(false); }} onContinue={(validated) => { setDetails(validated); setReviewReady(true); setStep("review"); }} actions={<StepActions onBack={() => setStep("tickets")} next="Review Booking" />} />
                  )}
                  {step === "review" && (
                    <>
                      <div className="mt-5 divide-y divide-neutral-200 rounded-xl border border-neutral-200 px-4 sm:px-5">
                        <ReviewRow label="Fight night" onEdit={() => setStep("date")}><time dateTime={night.id}>{night.fullLabel}</time> · {stadium.start}</ReviewRow>
                        <ReviewRow label="Tickets and guests" onEdit={() => setStep("tickets")}>{booking.quantity} × {ticketTypes[booking.ticket].name} · {total}</ReviewRow>
                        <ReviewRow label="Contact details" onEdit={() => setStep("contact")}><span className="block">{details.name}</span><span className="block">{dialCodeFor(details)} {details.phone}</span><span className="block break-all">{details.email}</span></ReviewRow>
                      </div>
                      <p className="mt-4 text-sm text-neutral-600">Demo booking. The next step previews the payment gateway.</p>
                      <StepActions onBack={() => setStep("contact")} onNext={continueToPayment} next="Book" />
                    </>
                  )}
                  {step === "payment" && (
                    <>
                      <div className="mt-5 rounded-xl border border-neutral-200 bg-mist p-4 sm:p-5">
                        <CreditCard size={24} className="text-brand" aria-hidden="true" />
                        <p className="mt-3 font-semibold">Amount due in a live booking: {total} THB</p>
                        <p className="mt-2 text-sm leading-relaxed text-neutral-600">This is a payment simulation. Choose a method to preview the final step.</p>
                        <fieldset className="mt-4">
                          <legend className="text-sm font-semibold">Payment method</legend>
                          <div className="mt-2 grid gap-2 sm:grid-cols-2">
                            {[["card", "Credit or debit card"], ["paypal", "PayPal"]].map(([key, label]) => (
                              <label key={key} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium">
                                <input type="radio" name="payment-method" value={key} checked={paymentMethod === key} onChange={() => setPaymentMethod(key)} className="size-4 shrink-0 accent-brand" />
                                {label}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                      </div>
                      <StepActions onBack={() => setStep("review")} onNext={finishDemo} next="Finish Demo" />
                    </>
                  )}
                  {step === "done" && (
                    <div className="mt-5 rounded-xl bg-mist p-4 sm:p-5">
                      <Check size={24} className="text-brand" aria-hidden="true" />
                      <p className="mt-3 text-sm leading-relaxed text-neutral-700">The {paymentMethod === "card" ? "card" : "PayPal"} payment demo is complete. For real tickets, use the stadium’s live booking site.</p>
                      <Link href={schedulePath} prefetch={false} className="button button-primary mt-4">View Fight Schedule <ArrowRight size={16} aria-hidden="true" /></Link>
                    </div>
                  )}
                </div>
                <BookingSummary night={night} booking={booking} total={total} onRemove={mode === "checkout" && step === "contact" ? removeTickets : undefined} />
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}

function StepActions({ back, onBack, next, onNext }: { back?: React.ReactNode; onBack?: () => void; next: string; onNext?: () => void }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-neutral-200 pt-4">
      {back ?? (onBack && <button type="button" onClick={onBack} className={secondary}><ArrowLeft size={16} aria-hidden="true" /> Back</button>)}
      <button type={onNext ? "button" : "submit"} onClick={onNext} className="button button-primary ml-auto">{next} <ArrowRight size={16} aria-hidden="true" /></button>
    </div>
  );
}

function ReviewRow({ label, children, onEdit }: { label: string; children: React.ReactNode; onEdit: () => void }) {
  return (
    <div className="flex items-start justify-between gap-3 py-3.5">
      <div className="min-w-0">
        <p className="text-xs font-semibold text-neutral-600">{label}</p>
        <p className="mt-1 text-sm leading-relaxed font-medium">{children}</p>
      </div>
      <button type="button" onClick={onEdit} aria-label={`Edit ${label.toLowerCase()}`} className="min-h-11 shrink-0 px-1 text-sm font-semibold text-brand hover:underline">Edit</button>
    </div>
  );
}

function BookingSummary({ night, booking, total, onRemove }: { night: FightNight; booking: Booking; total: string; onRemove?: () => void }) {
  const poster = posterFor(night);
  const ticket = ticketTypes[booking.ticket];
  return (
    <aside aria-labelledby="selection-title" className="overflow-hidden rounded-xl border border-neutral-200 bg-white lg:sticky lg:top-5">
      <div className="bg-carbon px-4 py-4 text-white sm:px-6">
        <p className="eyebrow text-neutral-300">Booking summary</p>
        <h2 id="selection-title" className="mt-1.5 text-xl font-bold tracking-tight">Your fight night</h2>
      </div>
      <div className="p-4 sm:p-6">
        {poster ? (
          <a href={poster} target="_blank" rel="noreferrer" aria-label={`View full fight poster for ${night.fullLabel}`} className="group block rounded-lg">
            <div className="aspect-video overflow-hidden rounded-lg bg-carbon">
              <Image src={poster} width={724} height={1024} alt={`Fight poster for ${night.fullLabel}`} sizes="160px" className="mx-auto h-full w-auto max-w-full object-contain" />
            </div>
            <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand group-hover:underline">View full poster <ArrowUpRight size={14} aria-hidden="true" /></span>
          </a>
        ) : (
          <figure>
            <Image src="/media/fight-tonight.webp" width={1920} height={1080} alt="Muay Thai fighters in the ring at Bangla Boxing Stadium" sizes="(min-width: 1024px) 32vw, 90vw" className="aspect-video w-full rounded-lg object-cover" />
            <figcaption className="mt-2 text-xs text-neutral-600">Official fight poster pending for this date.</figcaption>
          </figure>
        )}
        <div className="mt-4 space-y-2.5 border-b border-neutral-200 pb-4">
          <p className="flex items-center gap-2 text-sm font-bold"><CalendarDays size={17} className="shrink-0 text-brand" aria-hidden="true" /><time dateTime={night.id}>{night.fullLabel}</time></p>
          <p className="flex items-center gap-2 text-sm text-neutral-700"><Clock3 size={17} className="shrink-0 text-brand" aria-hidden="true" /> {stadium.start} Phuket time · Doors {stadium.doors}</p>
          <p className="flex items-center gap-2 text-sm text-neutral-700"><MapPin size={17} className="shrink-0 text-brand" aria-hidden="true" /> {stadium.name}</p>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-1 pt-4 text-sm"><span>{ticket.name} · {booking.quantity} {booking.quantity === 1 ? "guest" : "guests"}</span><span className="font-semibold">{booking.quantity} × {formatPrice(ticket.price)}</span></div>
        <div aria-live="polite" className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-neutral-200 pt-4"><span className="text-sm font-semibold">Total</span><span className="text-[1.35rem] font-bold">{total} <span className="text-xs">THB</span></span></div>
        <p className="mt-3 text-xs text-neutral-600">Booking preview · No live reservation</p>
        {onRemove && <button type="button" onClick={onRemove} className="mt-2 min-h-11 text-xs font-semibold text-brand hover:underline">Remove tickets</button>}
      </div>
    </aside>
  );
}
