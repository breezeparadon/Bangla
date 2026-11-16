import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { stadium } from "@/lib/stadium";
import { Wordmark } from "./site-header";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-ink text-white">
      <div className="wrap pt-12 pb-6 sm:pt-14">
        <div className="grid gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-[1fr_0.85fr_0.85fr_1.5fr] lg:gap-8">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-56 text-xs leading-relaxed text-neutral-300">Live Muay Thai in Patong, Phuket.</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-xs text-neutral-300 [&_a:hover]:text-white [&_a:hover]:underline">
              <li><Link href="/book-ticket/" prefetch={false}>Book Tickets</Link></li>
              <li><Link href="/about/">About the Stadium</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><Link href="/gallery/">Gallery</Link></li>
              <li><Link href="/#faq" prefetch={false}>FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold">Booking information</h2>
            <ul className="mt-4 space-y-2.5 text-xs text-neutral-300 [&_a:hover]:text-white [&_a:hover]:underline">
              <li><a href={`${stadium.website}/privacy-policy/`}>Privacy Policy</a></li>
              <li><a href={`${stadium.website}/product/bangla-boxing-stadium-tickets/#tab-description`}>Terms &amp; Conditions</a></li>
              <li><a href={`${stadium.website}/cancellation-policy/`}>Cancellation / Refund Policy</a></li>
              <li><a href={`${stadium.website}/payment-providers/`}>Payment Information</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold"><Link href="/contact/" className="hover:underline">Contact &amp; Location</Link></h2>
            <address className="mt-4 space-y-2.5 text-xs leading-relaxed text-neutral-300 not-italic [&_a:hover]:text-white [&_a:hover]:underline">
              <a href={stadium.map} className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0 text-red-400" />{stadium.address}</a>
              <a href={stadium.phoneHref} className="flex items-center gap-2"><Phone size={15} className="shrink-0 text-red-400" />{stadium.phone}</a>
              <a href={`mailto:${stadium.email}`} className="flex items-center gap-2 break-all"><Mail size={15} className="shrink-0 text-red-400" />{stadium.email}</a>
              <a href={stadium.whatsapp} className="flex items-center gap-2"><MessageCircle size={15} className="shrink-0 text-red-400" />WhatsApp</a>
            </address>
            <a href={stadium.map} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-white hover:underline">Get Directions <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <p className="border-t border-white/15 pt-5 text-xs text-neutral-400">© Bangla Boxing Stadium</p>
      </div>
    </footer>
  );
}
