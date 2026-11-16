"use client";

import { ArrowLeft, ArrowRight, CalendarDays, Clock3, MapPin, ShieldCheck, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { bookingPath, bookingUrl, checkoutPath, posterFor, readCart, saveCart, schedulePath, subscribeToCart } from "@/lib/booking";
import { formatPrice, stadium, ticketTypes, type Booking, type FightNight, type TicketType } from "@/lib/stadium";
import { Quantity } from "./booking-controls";

type CartState = { status: "loading" } | { status: "empty"; expired: boolean } | { status: "ready"; booking: Booking };

const secondary = "button border border-neutral-300 bg-white hover:border-ink";

export function CartView({ nights }: { nights: FightNight[] }) {
  const router = useRouter();
  const [cart, setCart] = useState<CartState>({ status: "loading" });

  useEffect(() => {
    function sync() {
      const saved = readCart();
      if (!saved) setCart({ status: "empty", expired: false });
      else if (!nights.some((night) => night.id === saved.date)) setCart({ status: "empty", expired: true });
      else setCart({ status: "ready", booking: saved });
    }
    sync();
    return subscribeToCart(sync);
  }, [nights]);

  function update(change: Partial<Booking>) {
    if (cart.status !== "ready") return;
    saveCart({ ...cart.booking, ...change });
  }

  function remove() {
    saveCart(null);
    document.getElementById("cart-title")?.focus();
  }

  const booking = cart.status === "ready" ? cart.booking : null;
  const night = booking ? nights.find((item) => item.id === booking.date) : undefined;
  const ticket = booking ? ticketTypes[booking.ticket] : undefined;
  const total = booking && ticket ? formatPrice(ticket.price * booking.quantity) : formatPrice(0);
  const count = booking?.quantity ?? 0;

  return (
    <>
      <section aria-labelledby="cart-page-title" className="relative isolate overflow-hidden bg-ink text-white">
        <Image src="/media/wide.webp" width={1920} height={1080} alt="" preload sizes="(min-width: 768px) 60vw, 100vw" className="absolute inset-y-0 right-0 -z-20 size-full object-cover object-[65%_56%] md:w-3/5 md:[mask-image:linear-gradient(to_right,transparent,black_25%)]" />
        <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap py-10 sm:py-13">
          <p className="eyebrow text-white">Bangla Boxing Stadium · Patong</p>
          <h1 id="cart-page-title" className="mt-3 text-[clamp(2.35rem,5.3vw,3.85rem)] leading-none font-extrabold tracking-[-0.065em]">Cart</h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-200 sm:text-base">Check your fight night and tickets, then continue to checkout.</p>
        </div>
      </section>
      <section className="bg-mist py-8 sm:py-11">
        <div className="wrap">
          {cart.status === "loading" ? (
            <div className="h-64 animate-pulse rounded-xl border border-neutral-200 bg-white" aria-hidden="true" />
          ) : !booking || !night || !ticket ? (
            <div className="max-w-xl rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
              <ShoppingBag size={24} className="text-brand" aria-hidden="true" />
              <h2 id="cart-title" tabIndex={-1} className="mt-3 text-2xl font-bold tracking-tight outline-none">{cart.status === "empty" && cart.expired ? "This fight night has passed" : "Your cart is empty"}</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{cart.status === "empty" && cart.expired ? "The tickets in your cart were for a past date. Choose an upcoming fight night." : "Choose a fight night and tickets to start your booking."}</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href={bookingPath} prefetch={false} className="button button-primary">Book Tickets <ArrowRight size={16} aria-hidden="true" /></Link>
                <Link href={schedulePath} prefetch={false} className={secondary}>Fight Schedule</Link>
              </div>
            </div>
          ) : (
            <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)] lg:gap-6">
              <div className="min-w-0 rounded-xl border border-neutral-200 bg-white p-4 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 id="cart-title" tabIndex={-1} className="text-[1.6rem] leading-tight font-bold tracking-[-0.045em] outline-none sm:text-[2rem]">Your tickets</h2>
                  <p className="text-sm text-neutral-600">{count} {count === 1 ? "ticket" : "tickets"}</p>
                </div>
                <article aria-label={`${ticket.name} tickets for ${night.fullLabel}`} className="mt-5 grid gap-4 rounded-xl border border-neutral-200 p-3 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:p-4">
                  <CartPoster night={night} />
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1.5">
                        <p className="flex items-center gap-2 text-base font-bold"><CalendarDays size={17} className="shrink-0 text-brand" aria-hidden="true" /><time dateTime={night.id}>{night.fullLabel}</time></p>
                        <p className="flex items-center gap-2 text-sm text-neutral-700"><Clock3 size={17} className="shrink-0 text-brand" aria-hidden="true" /> {stadium.start} Phuket time · Doors {stadium.doors}</p>
                        <p className="flex items-center gap-2 text-sm text-neutral-700"><MapPin size={17} className="shrink-0 text-brand" aria-hidden="true" /> {stadium.name}</p>
                      </div>
                      <button type="button" onClick={remove} aria-label="Remove tickets from cart" className="grid size-11 shrink-0 place-items-center rounded-lg text-neutral-600 hover:bg-mist hover:text-brand"><Trash2 size={18} aria-hidden="true" /></button>
                    </div>
                    <div className="mt-4 grid gap-3 border-t border-neutral-200 pt-4 sm:grid-cols-2">
                      <div className="grid gap-1.5">
                        <label htmlFor="cart-ticket" className="text-xs font-semibold">Ticket type</label>
                        <select id="cart-ticket" value={booking.ticket} onChange={(event) => update({ ticket: event.target.value as TicketType })} className="field">
                          {Object.entries(ticketTypes).map(([key, option]) => (
                            <option value={key} key={key}>{option.name} · {formatPrice(option.price)}</option>
                          ))}
                        </select>
                      </div>
                      <div className="grid gap-1.5">
                        <span className="text-xs font-semibold">Guests</span>
                        <Quantity value={booking.quantity} onChange={(quantity) => update({ quantity })} />
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                      <span className="text-neutral-600">{booking.quantity} × {formatPrice(ticket.price)} / person</span>
                      <span className="text-base font-bold">{total} <span className="text-xs">THB</span></span>
                    </div>
                  </div>
                </article>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-neutral-200 pt-4">
                  <Link href={bookingUrl(bookingPath, booking)} prefetch={false} className={secondary}><ArrowLeft size={16} aria-hidden="true" /> Change Date</Link>
                  <Link href={schedulePath} prefetch={false} className="min-h-11 content-center text-sm font-semibold text-brand hover:underline">View Fight Schedule</Link>
                </div>
              </div>
              <aside aria-labelledby="cart-summary-title" className="overflow-hidden rounded-xl border border-neutral-200 bg-white lg:sticky lg:top-5">
                <div className="bg-carbon px-4 py-4 text-white sm:px-6">
                  <p className="eyebrow text-neutral-300">Order summary</p>
                  <h2 id="cart-summary-title" className="mt-1.5 text-xl font-bold tracking-tight">Cart total</h2>
                </div>
                <div className="p-4 sm:p-6">
                  <dl className="space-y-2.5 text-sm">
                    <div className="flex flex-wrap justify-between gap-2"><dt>{ticket.name} · {booking.quantity} {booking.quantity === 1 ? "guest" : "guests"}</dt><dd className="font-semibold">{total}</dd></div>
                  </dl>
                  <div aria-live="polite" className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-neutral-200 pt-4"><span className="text-sm font-semibold">Total</span><span className="text-[1.35rem] font-bold">{total} <span className="text-xs">THB</span></span></div>
                  <button type="button" onClick={() => router.push(bookingUrl(checkoutPath, booking))} className="button button-primary mt-5 w-full">Proceed to Checkout <ArrowRight size={16} aria-hidden="true" /></button>
                  <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-neutral-600"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> No account needed. Your booking confirmation is sent by email.</p>
                  <p className="mt-2 text-xs text-neutral-600">Booking preview · Sample prices · No live reservation</p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function CartPoster({ night }: { night: FightNight }) {
  const poster = posterFor(night);
  return (
    <div className="relative aspect-video overflow-hidden rounded-lg bg-carbon sm:aspect-[3/4]">
      {poster ? (
        <Image src={poster} fill alt={`Fight poster for ${night.fullLabel}`} sizes="(min-width: 640px) 136px, 90vw" className="object-contain" />
      ) : (
        <>
          <Image src="/media/fight-tonight.webp" fill alt="Muay Thai fighters in the ring at Bangla Boxing Stadium" sizes="(min-width: 640px) 136px, 90vw" className="object-cover" />
          <span className="absolute inset-x-0 bottom-0 bg-ink/75 px-2 py-1.5 text-center text-[0.7rem] font-semibold text-white">Poster coming soon</span>
        </>
      )}
    </div>
  );
}
