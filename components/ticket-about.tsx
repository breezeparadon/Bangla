import type { ReactNode } from "react";
import Link from "next/link";
import { articlePath } from "@/lib/articles";
import { formatPrice, stadium, ticketTypes } from "@/lib/stadium";

const { standard, vip } = ticketTypes;

function BlogLink({ slug, children }: { slug: string; children: ReactNode }) {
  return <Link href={articlePath(slug)} className="font-semibold text-brand hover:underline">{children}</Link>;
}

// Copy mirrors the "About your ticket" product content on the WordPress build.
// Seat names follow this draft's ticket data (Standard / VIP).
const sections: { title: string; body: ReactNode }[] = [
  {
    title: "What Your Muay Thai Ticket Includes",
    body: <>Muay Thai tickets at {stadium.name} cover the full fight card for that night, and a free stadium T-shirt comes with every seat. Two seating options are available. {standard.name} ({standard.seat.toLowerCase()}) gives you raised amphitheater views around the ring at {formatPrice(standard.price)}, while {vip.name} ({vip.seat.toLowerCase()}) puts you at the edge of the canvas at {formatPrice(vip.price)}. Both seats cost the same whether you book online through this page or pay at the gate, so reserving ahead simply secures your seat. Drinks and snacks are sold separately at the bars and vendor stands inside.</>,
  },
  {
    title: "What to Expect on Fight Night",
    body: <>Doors open at {stadium.doors} and the first bout starts at {stadium.start}. A typical card runs eight bouts and finishes around midnight. Muay Thai runs every night of the week, and mixed martial arts bouts join the card on Wednesday and Saturday. Each event opens with the <BlogLink slug="wai-kru">Wai Kru Ram Muay</BlogLink>, the ritual dance fighters perform before competing, accompanied by live Sarama music played at ringside. An English-speaking commentator calls the action through the night, so you can follow the scoring and the story of each fight even if this is your first time at a Thai stadium.</>,
  },
  {
    title: "Inside the Stadium",
    body: <>The stadium is an open-air, two-level arena seating around 900 spectators across the {standard.name} and {vip.name} sections. Natural ventilation and ceiling fans keep the air moving, so dress for a warm Phuket evening rather than an air-conditioned theatre. Amphitheater-style seating wraps the ring, which keeps sightlines clear from every section. The ground floor has bars and snack vendors. Families are welcome, and free child seating is available on request at the box office. Our <BlogLink slug="muay-thai-family">Muay Thai family</BlogLink> guide covers which seats suit kids and how to handle a late finish. Our <BlogLink slug="bangla-stadium-patong">Bangla Stadium Patong</BlogLink> guide walks through the venue section by section.</>,
  },
  {
    title: "How to Book Muay Thai Tickets and What Happens When You Arrive",
    body: <>Choose your fight date and Muay Thai ticket type on this page, then complete checkout. Your confirmation arrives by email. Bring that confirmation with you, printed or on your phone, and present it at the box office when you arrive. Aim to get there before the {stadium.start} start so you have time to collect your T-shirt and find your seat. Once tickets are sold, all sales are final. Refunds, exchanges and cancellations are not available, except when an event is cancelled or valid tickets cannot be delivered. For questions about an existing booking, contact the stadium by phone or WhatsApp before you travel.</>,
  },
  {
    title: "Getting to the Stadium",
    body: <>{stadium.name} sits at 155/16 Phang Muang Sai Kor Road in Patong, directly behind Jungceylon Shopping Center and across from Banzaan Fresh Market. Most Patong hotels are a 10 to 20 minute walk away, and Bangla Road is a few minutes on foot. A tuk-tuk within Patong usually runs 100 to 200 THB, and a taxi from Phuket International Airport is around 800 to 1,000 THB. For parking or drop-off, the box office team can point you to the nearest space when you arrive.</>,
  },
  {
    title: "Good to Know Before You Go",
    body: <>The stadium has hosted fight nights in Patong since 22 April 2004, growing from its original home on Bangla Road to the current arena behind Jungceylon. Cards feature Thai and international fighters, and the line-up changes nightly. Seats fill faster through the November to April high season, so booking a day or two ahead is worth it. For anything not covered here, including group Muay Thai ticket bookings, message the stadium on <a href={stadium.whatsapp} className="font-semibold text-brand hover:underline">WhatsApp at {stadium.phone}</a> or email <a href={`mailto:${stadium.email}`} className="font-semibold break-all text-brand hover:underline">{stadium.email}</a>.</>,
  },
];

export function TicketAbout() {
  return (
    <section aria-labelledby="ticket-about-title" className="border-t border-neutral-200 bg-white py-12 lg:py-16">
      <div className="wrap grid gap-6 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12">
        <div>
          <p className="eyebrow text-brand">Before you book</p>
          <h2 id="ticket-about-title" className="section-title mt-3">About your ticket</h2>
        </div>
        <div className="grid gap-8">
          {sections.map(({ title, body }) => (
            <article key={title}>
              <h3 className="text-lg leading-snug font-bold tracking-[-0.02em] sm:text-xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
