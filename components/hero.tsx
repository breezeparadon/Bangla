"use client";

import { ArrowRight, CalendarDays, Clock3, MapPin, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { bookingPath, bookingUrl, schedulePath } from "@/lib/booking";
import { useEffect, useRef, useState } from "react";
import { formatPrice, stadium, ticketTypes, type FightNight } from "@/lib/stadium";

function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowed(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <>
      <Image src="/media/hero.webp" alt="" fill preload sizes="100vw" className="object-cover object-[57%_center]" />
      {allowed && !failed && (
        <video
          ref={video} src="/media/hero.mp4" aria-hidden="true" tabIndex={-1} muted loop playsInline autoPlay
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}
          className={`pointer-events-none absolute inset-0 size-full object-cover object-[77%_center] brightness-125 transition-opacity duration-500 md:object-[65%_center] ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
      <div className="hero-shade absolute inset-0" aria-hidden="true" />
      {allowed && !failed && (
        <button
          type="button" aria-label={playing ? "Pause background video" : "Play background video"}
          onClick={() => playing ? video.current?.pause() : void video.current?.play().catch(() => setFailed(true))}
          className="icon-button absolute right-5 bottom-6 z-10 border-white/40 bg-black/40 text-white hover:bg-black/75 sm:right-8 lg:right-12"
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </>
  );
}

export function Hero({ next }: { next: FightNight }) {
  const nextBookingHref = bookingUrl(bookingPath, { date: next.id, ticket: "standard", quantity: 1 });

  return (
    <section aria-labelledby="home-title" className="relative isolate overflow-hidden bg-ink text-white">
      <HeroVideo />
      <div className="wrap relative grid gap-7 pt-12 pb-20 sm:pt-16 md:min-h-[510px] md:grid-cols-[minmax(0,1fr)_238px] md:items-center md:gap-6 md:py-14 lg:min-h-[568px] lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10 lg:py-16">
        <div>
          <p className="eyebrow text-white">Live Muay Thai · Patong, Phuket</p>
          <h1 id="home-title" className="mt-5 text-[clamp(2.25rem,8.5vw,4.25rem)] leading-[0.98] font-extrabold tracking-[-0.065em] md:text-[clamp(2.8rem,6.15vw,5.1rem)]">
            BANGLA BOXING <span className="block">STADIUM</span>
          </h1>
          <p className="mt-5 max-w-[31rem] text-sm leading-relaxed text-neutral-200 sm:mt-6 sm:text-lg">
            Watch live Muay Thai in the heart of Patong. Pick your fight night and book your seat.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
            <Link href={nextBookingHref} prefetch={false} className="button button-primary">Book Your Fight Night <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href={schedulePath} prefetch={false} className="button button-outline">Fight Schedule <CalendarDays size={16} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="w-full max-w-sm rounded-xl border border-white/25 bg-ink/80 p-4 backdrop-blur-sm lg:max-w-none lg:p-5">
          <p className="mb-4 flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.17em] uppercase">
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" /> Next Fight Night
          </p>
          <div className="flex items-center gap-3.5">
            <div aria-hidden="true" className="flex min-w-[3.65rem] flex-col items-center rounded-md bg-brand px-2 py-1.5 leading-tight">
              <span className="text-[1.65rem] font-bold tabular-nums">{next.day}</span>
              <span className="text-[0.65rem] font-semibold tracking-[0.12em] uppercase">{next.month}</span>
            </div>
            <div>
              <time dateTime={next.id} className="block text-sm leading-snug font-semibold">{next.fullLabel}</time>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-300"><Clock3 size={13} className="shrink-0" aria-hidden="true" /> {stadium.start} Phuket time</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-neutral-300"><MapPin size={13} className="shrink-0" aria-hidden="true" /> {stadium.location}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/20 pt-3.5">
            <p className="text-[0.7rem] text-neutral-300">From <strong className="ml-0.5 text-base font-bold text-white">{formatPrice(ticketTypes.standard.price)}</strong> / person</p>
            <Link href={nextBookingHref} prefetch={false} aria-label="Select tickets for the next fight night" className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30 hover:bg-white/15"><ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
