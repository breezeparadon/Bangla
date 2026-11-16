import { ArrowDown, ArrowUpRight, CalendarDays, ChevronDown, MapPin, Swords, Ticket } from "lucide-react";
import Image from "next/image";
import { stadium } from "@/lib/stadium";
import { ReviewCards, StadiumPhotos } from "./home-carousels";
import { BookingCallout } from "./booking-callout";

const reasons = [
  { icon: Swords, title: "Authentic Live Muay Thai Experience", description: "Watch Thai and international fighters compete in the ring." },
  { icon: MapPin, title: "Located in the Heart of Patong", description: "Find us behind Jungceylon, across from Banzaan Fresh Market." },
  { icon: CalendarDays, title: "Exciting Fight Nights", description: "Catch a full fight card, from the first bell to the main event." },
  { icon: Ticket, title: "Easy Online Ticket Booking", description: "Pick a fight night, choose your seat type and see the total upfront." },
];

const faqs = [
  { question: "How do I book a Muay Thai ticket?", answer: "Choose a date, ticket type and number of guests in Quick Booking. Continue to see your fight night and review your ticket selection." },
  { question: "What is the difference between VIP and Standard?", answer: "VIP is the ringside option, with seats closer to the canvas. Standard seating gives you a raised view of the ring and the crowd." },
  { question: "What time should I arrive?", answer: `Doors open at ${stadium.doors} and the first fight starts at ${stadium.start} Phuket time. Arrive early to find your seat before the first bell.` },
  { question: "Can I book tickets for tonight?", answer: "Same-day tickets depend on availability. Check the stadium’s live ticket page or contact the venue before heading over.", href: `${stadium.website}/product/bangla-boxing-stadium-tickets/`, label: "Check live tickets" },
  { question: "Will I receive an e-ticket?", answer: "The stadium emails your booking confirmation after payment through its live booking site. Show the confirmation at the box office on your phone or in print." },
  { question: "Can I cancel or change my booking?", answer: "Check the stadium’s cancellation policy before booking. For an existing booking, contact the venue with your booking reference.", href: `${stadium.website}/cancellation-policy/`, label: "Read the cancellation policy" },
  { question: "How do I get to the stadium?", answer: "The stadium is on Phang Muang Sai Kor Road, behind Jungceylon and across from Banzaan Fresh Market in Patong.", href: stadium.map, label: "Get directions" },
];

export function HomeSections() {
  return (
    <>
      <section id="about" aria-labelledby="about-title" className="section-pad bg-mist">
        <div className="wrap">
          <div className="grid items-center gap-8 lg:grid-cols-[1.12fr_1fr] lg:gap-16">
            <StadiumPhotos />
            <div>
              <p className="eyebrow text-brand">The Stadium</p>
              <h2 id="about-title" className="section-title mt-3 max-w-md">Bangla Boxing Stadium</h2>
              <p className="mt-4 max-w-xl text-sm leading-[1.85] text-neutral-700 sm:text-base">
                Get ready for a night of heart-pounding Muay Thai action! Watch elite fighters go head-to-head in electrifying bouts, showcasing raw power, lightning speed, and unmatched skill — all in the authentic atmosphere of Bangla Boxing Stadium, right in the vibrant heart of Patong, Phuket.
              </p>
              <a href="#experience" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">
                Explore the experience <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-4 lg:mt-10">
            {[["65", "Experts"], ["5,340", "Fights"], ["20", "Years"]].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-neutral-200 bg-white px-2 py-4 text-center sm:p-6">
                <dt className="text-[0.65rem] font-semibold tracking-[0.11em] text-neutral-600 uppercase sm:text-xs">{label}</dt>
                <dd className="mt-1 text-[clamp(1.4rem,4.6vw,2.4rem)] font-bold tracking-[-0.055em]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section aria-labelledby="why-title" className="section-pad border-t border-neutral-200 bg-white">
        <div className="wrap">
          <p className="eyebrow text-brand">Why Bangla</p>
          <h2 id="why-title" className="section-title mt-3">Why Bangla Boxing Stadium?</h2>
          <div className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {reasons.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-xl border border-neutral-200 bg-mist p-5 lg:p-6">
                <div className="grid size-11 place-items-center rounded-lg bg-brand text-white"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></div>
                <h3 className="mt-4 text-base leading-snug font-bold tracking-[-0.025em]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="experience" aria-labelledby="experience-title" className="section-pad bg-ink text-white">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow text-neutral-300">Inside the Arena</p>
              <h2 id="experience-title" className="section-title mt-3">The Fight Night Experience</h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-300 sm:text-base">See the pre-fight rituals, hear the crowd rise, and feel how close you are to the action.</p>
            </div>
            <a href="/gallery/" className="button button-outline">View gallery <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="mt-8 grid auto-rows-fr gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[1.65fr_1fr]">
            <GalleryPhoto src="/media/kick.webp" alt="A Muay Thai fighter lands a high kick in the ring" label="The action" className="min-h-[220px] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:min-h-[404px]" sizes="(min-width: 1024px) 58vw, 100vw" />
            <GalleryPhoto src="/media/crowd.webp" alt="Spectators cheering and filming a Muay Thai fight" label="The crowd" className="min-h-[170px] lg:min-h-[194px]" sizes="(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw" />
            <GalleryPhoto src="/media/arena.webp" alt="The ring and seating inside Bangla Boxing Stadium" label="The stadium" className="min-h-[170px] lg:min-h-[194px]" sizes="(min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw" />
          </div>
        </div>
      </section>
      <ReviewCards />
      <section id="faq" aria-labelledby="faq-title" className="section-pad">
        <div className="wrap grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div>
            <p className="eyebrow text-brand">Before you go</p>
            <h2 id="faq-title" className="section-title mt-3">Frequently asked questions</h2>
            <a href={stadium.whatsapp} className="button mt-4 bg-[#075e54] text-white hover:bg-[#064b43]">
              <Image src="/media/whatsapp.svg" width={18} height={18} alt="" className="shrink-0 invert" />
              Ask us on WhatsApp
            </a>
          </div>
          <div className="border-y border-neutral-200">
            {faqs.map(({ question, answer, href, label }, index) => (
              <details key={question} name="home-faq" open={index === 0} className="group border-b border-neutral-200 last:border-b-0">
                <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 text-sm font-semibold hover:text-brand sm:text-base">
                  {question} <ChevronDown size={19} aria-hidden="true" className="shrink-0 text-brand transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-xl pb-4 text-sm leading-relaxed text-neutral-600">
                  {answer}
                  {href && <a href={href} className="mt-2 block w-fit font-semibold text-brand underline underline-offset-4">{label}</a>}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <BookingCallout />
    </>
  );
}

function GalleryPhoto({ src, alt, label, className, sizes }: { src: string; alt: string; label: string; className: string; sizes: string }) {
  return (
    <figure className={`relative isolate overflow-hidden rounded-xl bg-carbon ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />
      <figcaption className="absolute bottom-4 left-4 text-sm font-semibold sm:bottom-5 sm:left-5">{label}</figcaption>
    </figure>
  );
}
