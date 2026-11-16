import type { Metadata } from "next";
import { ArrowUpRight, Clock3, Footprints, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ContentHero } from "@/components/content-hero";
import { stadium } from "@/lib/stadium";

const title = "Contact & Location | Bangla Boxing Stadium, Patong";
const description = "Find Bangla Boxing Stadium behind Jungceylon in Patong, Phuket. Get directions or contact the venue by phone, email or WhatsApp.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

const contactMethods = [
  { icon: MapPin, label: "Stadium address", text: stadium.address, href: stadium.map },
  { icon: Phone, label: "Phone", text: stadium.phone, href: stadium.phoneHref },
  { icon: Mail, label: "Email", text: stadium.email, href: `mailto:${stadium.email}` },
  { icon: MessageCircle, label: "WhatsApp", text: "Chat with the stadium", href: stadium.whatsapp },
];

export default function ContactPage() {
  return (
    <>
      <ContentHero
        section="Contact & Location"
        title="Contact Us"
        description="Find Bangla Boxing Stadium in Patong, Phuket, or get in touch with our team about tickets and your visit."
        image={{ src: "/media/stadium-exterior.webp", alt: "The entrance to Bangla Boxing Stadium in Patong at night", width: 1024, height: 576 }}
      >
        <a href={stadium.map} target="_blank" rel="noreferrer" className="button button-primary">
          Get Directions <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </ContentHero>
      <section aria-labelledby="message-title" className="border-t border-neutral-200 bg-mist py-12 lg:py-16">
        <div className="wrap grid items-start gap-6 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12">
          <div>
            <p className="eyebrow text-brand">Contact the stadium</p>
            <h2 id="message-title" className="section-title mt-3">Send us a message</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-700">Ask about your fight night, seats or getting here. The form prepares a message you can send from your email app.</p>
          </div>
          <ContactForm />
        </div>
      </section>
      <section aria-labelledby="visit-title" className="section-pad bg-white">
        <div className="wrap">
          <h2 id="visit-title" className="section-title">Find the stadium</h2>
          <div className="mt-7 grid gap-5 lg:mt-9 lg:grid-cols-[0.86fr_1.14fr] lg:gap-6">
            <address className="overflow-hidden rounded-xl border border-neutral-200 bg-white not-italic">
              <ul className="divide-y divide-neutral-200">
                {contactMethods.map(({ icon: Icon, label, text, href }) => (
                  <li key={label}>
                    <a href={href} className="group flex items-center gap-3 p-4 transition-colors hover:bg-mist focus-visible:outline-offset-[-4px] sm:gap-4 sm:px-6 sm:py-5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-red-50 text-brand"><Icon size={19} aria-hidden="true" /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold text-neutral-600">{label}</span>
                        <span className="mt-0.5 block text-sm leading-relaxed font-semibold break-words group-hover:underline">{text}</span>
                      </span>
                      <ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-brand" />
                    </a>
                  </li>
                ))}
              </ul>
            </address>
            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-mist">
              <iframe
                title="Google Maps location for Bangla Boxing Stadium"
                src={stadium.mapEmbed}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="block min-h-[320px] size-full border-0 sm:min-h-[360px]"
              />
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="arrival-title" className="section-pad border-t border-neutral-200 bg-mist">
        <div className="wrap">
          <h2 id="arrival-title" className="section-title">Getting to Bangla</h2>
          <div className="mt-7 grid gap-3 sm:mt-9 sm:grid-cols-3 sm:gap-4">
            <TravelTip icon={MapPin} title="Nearby landmarks">The entrance is behind Jungceylon Shopping Center and across from Banzaan Fresh Market.</TravelTip>
            <TravelTip icon={Footprints} title="On foot or by taxi">Walk from central Patong, or ask your taxi or tuk-tuk driver for Bangla Boxing Stadium on Phang Muang Sai Kor Road.</TravelTip>
            <TravelTip icon={Clock3} title="When to arrive">Doors open at {stadium.doors}. Arrive before the first bout at {stadium.start} to find your seat.</TravelTip>
          </div>
          <a href={stadium.map} target="_blank" rel="noreferrer" className="button button-primary mt-6">
            Get Directions <Navigation size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}

function TravelTip({ icon: Icon, title, children }: { icon: typeof MapPin; title: string; children: React.ReactNode }) {
  return (
    <article className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
      <Icon size={22} className="text-brand" aria-hidden="true" />
      <h3 className="mt-3 text-base font-bold tracking-[-0.025em]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-700">{children}</p>
    </article>
  );
}
