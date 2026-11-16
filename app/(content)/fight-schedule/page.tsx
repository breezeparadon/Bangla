import type { Metadata } from "next";
import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { bookingPath, bookingUrl, getBookingNights, posterFor } from "@/lib/booking";
import { formatPrice, stadium, ticketTypes } from "@/lib/stadium";

const title = "Fight Schedule | Bangla Boxing Stadium";
const description = "Find upcoming Muay Thai fight nights, published fight posters and tickets for Bangla Boxing Stadium in Patong, Phuket.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

const fightPhotos = ["/media/kick.webp", "/media/wide.webp", "/media/fight-tonight.webp"];

export default async function FightSchedulePage() {
  await connection();
  const nights = getBookingNights().slice(0, 6);
  return (
    <>
      <section aria-labelledby="schedule-title" className="relative isolate overflow-hidden bg-ink text-white">
        <Image src="/media/stadium-interior.webp" width={1920} height={1280} alt="" preload sizes="(min-width: 768px) 67vw, 100vw" className="absolute inset-y-0 right-0 -z-20 size-full object-cover object-[65%_55%] md:w-2/3 md:[mask-image:linear-gradient(to_right,transparent,black_25%)]" />
        <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap py-13 sm:py-18 lg:py-22">
          <p className="eyebrow text-white">Live Muay Thai · Patong, Phuket</p>
          <h1 id="schedule-title" className="mt-4 text-[clamp(2.4rem,6vw,4.75rem)] leading-none font-extrabold tracking-[-0.065em]">Fight Schedule</h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-neutral-200">See upcoming nights at Bangla Boxing Stadium and choose the one you want to attend.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
            <span className="flex items-center gap-2"><Clock3 size={17} aria-hidden="true" /> Doors {stadium.doors} · First fight {stadium.start}</span>
          </div>
        </div>
      </section>
      <section aria-labelledby="nights-title" className="border-b border-neutral-200 bg-mist py-12 lg:py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="nights-title" className="section-title">Upcoming fight nights</h2>
              <p className="mt-3 text-sm text-neutral-600">Preview dates · All times in Phuket</p>
            </div>
            <Link href={bookingPath} prefetch={false} className="button border border-neutral-300 bg-white hover:border-ink"><CalendarDays size={17} aria-hidden="true" /> View booking calendar</Link>
          </div>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {nights.map((night, index) => {
              const poster = posterFor(night);
              return (
                <li key={night.id} className="min-w-0">
                  <Link href={bookingUrl(bookingPath, { date: night.id, ticket: "standard", quantity: 1 })} prefetch={false} className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-[transform,border-color] hover:-translate-y-0.5 hover:border-neutral-400" aria-label={`Book ticket for ${night.fullLabel}`}>
                    <div className="relative isolate aspect-[16/9] overflow-hidden bg-carbon">
                      <Image src={fightPhotos[index % fightPhotos.length]} width={1920} height={1080} alt="" sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw" className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.025]" />
                      {poster && <div className="absolute inset-0 flex items-center justify-center bg-ink/70">
                        <Image src={poster} width={724} height={1024} alt={`Fight poster for ${night.fullLabel}`} sizes="160px" className="h-full w-auto max-w-[55%] object-contain" />
                      </div>}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-brand">
                        <span>{index === 0 ? "Next fight night" : "Live Muay Thai"}</span>
                        <span className="rounded bg-mist px-2 py-1 font-medium text-neutral-600">{poster ? "Poster available" : "Poster pending"}</span>
                      </div>
                      <h3 className="mt-2 text-xl leading-tight font-bold tracking-[-0.035em]"><time dateTime={night.id}>{night.fullLabel}</time></h3>
                      <p className="mt-3 flex items-center gap-2 text-sm text-neutral-700"><Clock3 size={15} className="shrink-0" aria-hidden="true" /> {stadium.start} Phuket time</p>
                      <p className="mt-1.5 flex items-center gap-2 text-sm text-neutral-700"><MapPin size={15} className="shrink-0" aria-hidden="true" /> {stadium.name}</p>
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
                        <span className="text-sm">From <strong>{formatPrice(ticketTypes.standard.price)}</strong></span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-brand">Book Ticket <ArrowRight size={16} aria-hidden="true" /></span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
