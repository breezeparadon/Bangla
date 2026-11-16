"use client";

import { ArrowLeft, ArrowRight, Clock3, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { bookingPath, bookingUrl, posterFor, schedulePath } from "@/lib/booking";
import { formatPrice, stadium, ticketTypes, type FightNight } from "@/lib/stadium";

const photos = ["/media/kick.webp", "/media/wide.webp", "/media/fight-tonight.webp", "/media/ring.webp", "/media/crowd.webp", "/media/arena.webp", "/media/stadium-interior.webp"];

export function UpcomingFightNights({ nights }: { nights: FightNight[] }) {
  const track = useRef<HTMLUListElement>(null);

  function move(direction: number) {
    const rail = track.current;
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap);
    const end = rail.scrollWidth - rail.clientWidth;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (direction > 0 && rail.scrollLeft >= end - 2) rail.scrollTo({ left: 0, behavior });
    else if (direction < 0 && rail.scrollLeft <= 2) rail.scrollTo({ left: end, behavior });
    else rail.scrollBy({ left: step * direction, behavior });
  }

  return (
    <section id="upcoming-fights" aria-labelledby="upcoming-title" aria-roledescription="carousel" className="section-pad border-b border-neutral-200 bg-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow text-brand">Choose your night</p>
            <h2 id="upcoming-title" className="section-title mt-3">Upcoming fight nights</h2>
            <p className="mt-3 text-sm text-neutral-600">Preview dates · All times in Phuket</p>
          </div>
          <div className="flex items-center gap-5">
            <Link href={schedulePath} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-brand">View schedule <ArrowRight size={16} aria-hidden="true" /></Link>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous fight night" aria-controls="upcoming-track" onClick={() => move(-1)} className="icon-button border-neutral-300 hover:border-ink hover:bg-ink hover:text-white"><ArrowLeft size={18} /></button>
              <button type="button" aria-label="Next fight night" aria-controls="upcoming-track" onClick={() => move(1)} className="icon-button border-neutral-300 hover:border-ink hover:bg-ink hover:text-white"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
        <ul id="upcoming-track" ref={track} tabIndex={0} aria-label="Seven upcoming fight nights; use arrows or swipe to browse" onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }} className="mt-8 grid auto-cols-[88%] grid-flow-col gap-4 overflow-x-auto pb-4 [scroll-snap-type:x_mandatory] sm:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-2rem)/3)]">
          {nights.slice(0, 7).map((night, index) => {
            const poster = posterFor(night);
            return (
              <li key={night.id} className="min-w-0 snap-start">
                <Link href={bookingUrl(bookingPath, { date: night.id, ticket: "standard", quantity: 1 })} prefetch={false} aria-label={`Book ticket for ${night.fullLabel}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-[transform,border-color] hover:-translate-y-0.5 hover:border-neutral-400">
                  <div className="relative aspect-[4/3] overflow-hidden bg-carbon">
                    <Image src={poster ?? photos[index]} alt={poster ? `Fight poster for ${night.fullLabel}` : ""} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 85vw" className={`${poster ? "object-contain" : "object-cover"} transition-transform duration-300 group-hover:scale-[1.025]`} />
                    <span className="absolute top-4 left-4 rounded-lg bg-white px-3 py-2 text-center shadow-sm"><span className="block text-2xl leading-none font-bold">{night.day}</span><span className="mt-1 block text-xs font-semibold text-brand uppercase">{night.month}</span></span>
                    {!poster && <span className="absolute right-3 bottom-3 rounded bg-ink/80 px-2.5 py-1.5 text-xs font-medium text-white">Poster coming soon</span>}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-semibold text-brand">{index === 0 ? "Next fight night" : "Live Muay Thai"}</p>
                    <h3 className="mt-2 text-xl font-bold tracking-[-0.035em]"><time dateTime={night.id}>{night.label}</time></h3>
                    <p className="mt-3 flex items-center gap-2 text-sm text-neutral-600"><Clock3 size={15} aria-hidden="true" />{stadium.start} Phuket time</p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-neutral-600"><MapPin size={15} aria-hidden="true" />{stadium.location}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
                      <span className="text-xs text-neutral-600">From <strong className="text-base text-ink">{formatPrice(ticketTypes.standard.price)}</strong> / person</span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Book Ticket <ArrowRight size={16} aria-hidden="true" /></span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
