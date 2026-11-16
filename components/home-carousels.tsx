"use client";

import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

const photos = [
  { src: "/media/wide.webp", label: "Fight night in Patong", alt: "A full arena looking down at the lit boxing ring" },
  { src: "/media/ring.webp", label: "In the ring", alt: "Two Muay Thai fighters exchange strikes at Bangla Boxing Stadium" },
  { src: "/media/arena.webp", label: "From the stands", alt: "Spectators watching the ring beneath the Bangla Boxing Stadium banner" },
];

const reviews = [
  { quote: "Watching the fights from ringside was the highlight of our time in Phuket. You feel every round.", name: "Sample visitor 1", initials: "01" },
  { quote: "My first time seeing Muay Thai live. The crowd got louder with each bout and we were cheering by the end.", name: "Sample visitor 2", initials: "02" },
  { quote: "We walked over after dinner in Patong. The view from the stands made it easy to follow all the action.", name: "Sample visitor 3", initials: "03" },
  { quote: "I loved seeing the fighters perform the Wai Kru before the opening bell. It made the evening feel special.", name: "Sample visitor 4", initials: "04" },
];

function ArrowControls({ label, onPrevious, onNext, dark = false }: {
  label: string;
  onPrevious: () => void;
  onNext: () => void;
  dark?: boolean;
}) {
  const color = dark ? "border-white/45 bg-ink/55 text-white hover:bg-white hover:text-ink" : "border-neutral-300 bg-white text-ink hover:border-ink hover:bg-ink hover:text-white";
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button type="button" aria-label={`Previous ${label}`} className={`icon-button ${color}`} onClick={onPrevious}><ArrowLeft size={17} /></button>
      <button type="button" aria-label={`Next ${label}`} className={`icon-button ${color}`} onClick={onNext}><ArrowRight size={17} /></button>
    </div>
  );
}

export function StadiumPhotos() {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const move = (direction: number) => setIndex((current) => (current + direction + photos.length) % photos.length);

  return (
    <figure className="relative isolate aspect-[5/4] overflow-hidden rounded-xl bg-ink sm:aspect-[16/10]">
      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-transparent to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white sm:p-6">
        <span aria-live="polite">
          <span className="block text-[0.64rem] font-medium tracking-[0.14em] text-neutral-300">{String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span>
          <span className="mt-1 block text-sm font-semibold">{photo.label}</span>
        </span>
        <ArrowControls label="stadium photo" dark onPrevious={() => move(-1)} onNext={() => move(1)} />
      </figcaption>
    </figure>
  );
}

export function ReviewCards() {
  const track = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const container = track.current;
    const card = container?.firstElementChild;
    if (!container || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(container).columnGap);
    const atEnd = container.scrollLeft >= container.scrollWidth - container.clientWidth - 2;
    const atStart = container.scrollLeft <= 2;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (direction === 1 && atEnd) container.scrollTo({ left: 0, behavior });
    else if (direction === -1 && atStart) container.scrollTo({ left: container.scrollWidth, behavior });
    else container.scrollBy({ left: direction * step, behavior });
  }

  return (
    <section aria-labelledby="reviews-title" className="section-pad bg-mist">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow text-brand">Reviews &amp; Testimonials</p>
            <h2 id="reviews-title" className="section-title mt-3">From the fight night crowd</h2>
          </div>
          <ArrowControls label="review" onPrevious={() => move(-1)} onNext={() => move(1)} />
        </div>
        <div ref={track} tabIndex={0} role="region" aria-label="Sample visitor reviews" className="mt-7 grid auto-cols-[min(88%,24rem)] grid-flow-col gap-4 overflow-x-auto scroll-pb-2 pb-3 [scroll-snap-type:x_mandatory] sm:mt-9 sm:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-2rem)/3)]">
          {reviews.map((review) => (
            <article key={review.name} className="flex min-h-[216px] snap-start flex-col rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="flex gap-0.5 text-brand" role="img" aria-label="Example rating, 5 stars">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" aria-hidden="true" />)}
                </span>
                <span className="rounded-md bg-mist px-2 py-1 text-[0.61rem] font-semibold text-neutral-600">Sample review</span>
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-neutral-800">“{review.quote}”</blockquote>
              <div className="mt-5 flex items-center gap-2.5 border-t border-neutral-100 pt-4">
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-red-50 text-[0.68rem] font-semibold text-brand">{review.initials}</span>
                <p className="text-xs font-semibold">{review.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
