import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BookingCallout } from "@/components/booking-callout";
import { ContentHero } from "@/components/content-hero";
import { stadium } from "@/lib/stadium";

const title = "About Bangla Boxing Stadium | Live Muay Thai in Patong";
const description = "Discover the history of Bangla Boxing Stadium, its open-air arena and the traditions you can see at a live Muay Thai fight night in Phuket.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

export default function AboutPage() {
  return (
    <>
      <ContentHero
        section="About the Stadium"
        title="Bangla Boxing Stadium"
        description="Live Muay Thai in the heart of Patong, Phuket. Bangla has hosted fight nights for local and international fans since 2004."
        image={{ src: "/media/stadium-interior.webp", alt: "Boxing ring and tiered seats inside Bangla Boxing Stadium", width: 1920, height: 1280 }}
      >
        <Link href="/book-ticket/" prefetch={false} className="button button-primary">Book Tickets <ArrowRight size={16} aria-hidden="true" /></Link>
      </ContentHero>
      <section aria-labelledby="story-title" className="section-pad bg-white">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div>
            <p className="eyebrow text-brand">Our Story</p>
            <h2 id="story-title" className="section-title mt-3">From Bangla Road to today</h2>
            <div className="mt-5 space-y-4 text-base leading-[1.8] text-neutral-700">
              <p>Bangla Boxing Stadium opened on 22 April 2004 on Bangla Road. As the audience grew, it moved to a larger arena on Phang Muang Sai Kor Road, behind Jungceylon.</p>
              <p>Between 2016 and 2018, the venue worked with the Yokkao Next Generation series. Today, Thai and international fighters compete on the same cards, and spectators can watch from the raised stands or beside the ring.</p>
            </div>
            <Link href="/contact/" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">Find the stadium <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-carbon">
            <Image src="/media/stadium-exterior.webp" alt="Bangla Boxing Stadium entrance with its red signs and fighter statues" width={1024} height={576} sizes="(min-width: 1024px) 55vw, 100vw" className="absolute inset-0 size-full object-cover" data-source="client" data-subject="stadium exterior" />
          </div>
        </div>
      </section>
      <section aria-labelledby="culture-title" className="section-pad border-t border-neutral-200 bg-mist">
        <div className="wrap">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="order-2 relative aspect-[16/10] overflow-hidden rounded-xl bg-carbon lg:order-1">
              <Image src="/media/wai-kru.webp" alt="A Muay Thai fighter bows in the ring during Wai Kru" width={1920} height={1080} sizes="(min-width: 1024px) 52vw, 100vw" className="absolute inset-0 size-full object-cover" data-source="client" data-subject="Wai Kru ceremony" />
            </div>
            <div className="order-1 lg:order-2">
              <p className="eyebrow text-brand">The Fight Night Experience</p>
              <h2 id="culture-title" className="section-title mt-3">Muay Thai from your seat</h2>
              <div className="mt-5 space-y-4 text-base leading-[1.8] text-neutral-700">
                <p>The evening starts with Wai Kru Ram Muay. Fighters pay respect to their teachers while Sarama musicians play ringside. An English-speaking commentator helps visitors follow the action as the card builds toward the headline bouts.</p>
                <p>The open-air arena has two levels. Watch the whole ring from the Stadium section or choose Ringside to get closer to the exchanges and hear the corners between rounds.</p>
              </div>
              <Link href="/blog/what-is-muay-thai/" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">Read the first-time guide <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200 sm:grid-cols-3">
            <div className="bg-white p-5 sm:p-6"><dt className="flex items-center gap-2 text-sm font-medium text-neutral-600"><CalendarDays size={17} className="text-brand" aria-hidden="true" /> Fight nights</dt><dd className="mt-2 text-lg font-bold">Seven nights a week</dd></div>
            <div className="bg-white p-5 sm:p-6"><dt className="flex items-center gap-2 text-sm font-medium text-neutral-600"><Clock3 size={17} className="text-brand" aria-hidden="true" /> First bout</dt><dd className="mt-2 text-lg font-bold">{stadium.start} Phuket time</dd></div>
            <div className="bg-white p-5 sm:p-6"><dt className="flex items-center gap-2 text-sm font-medium text-neutral-600"><MapPin size={17} className="text-brand" aria-hidden="true" /> Venue</dt><dd className="mt-2 text-lg font-bold">{stadium.location}</dd></div>
          </dl>
        </div>
      </section>
      <BookingCallout quote="Next fight, new triumph." />
    </>
  );
}
