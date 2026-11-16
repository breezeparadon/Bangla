import { ArrowRight, Clock3 } from "lucide-react";
import Link from "next/link";

export function BookingCallout({ quote }: { quote?: string }) {
  return (
    <section aria-labelledby="final-cta" className="relative isolate overflow-hidden bg-brand py-13 text-white sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-10 -z-10 size-72 -rotate-[24deg] border-[36px] border-white/10 sm:right-14 sm:size-[23rem]" />
      <div className="wrap flex flex-wrap items-center justify-between gap-5">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold"><Clock3 size={15} aria-hidden="true" /> Fight nights in Patong, Phuket</p>
          <h2 id="final-cta" className="section-title mt-2">Your Fight Night Starts Here</h2>
          {quote && <blockquote className="mt-3 text-base font-medium">“{quote}”</blockquote>}
        </div>
        <Link href="/book-ticket/" prefetch={false} className="button bg-white text-ink hover:bg-mist">Book Tickets Now <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
