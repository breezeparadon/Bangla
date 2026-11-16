import Image from "next/image";
import type { ReactNode } from "react";

export function ContentHero({ section, title, description, image, children }: {
  section: string;
  title: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number };
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="border-b border-white/10 bg-ink text-white">
      <div className="wrap grid items-center gap-8 py-12 sm:py-16 md:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-18">
        <div>
          <p className="eyebrow text-white">{section}</p>
          <h1 id="page-title" className="mt-4 max-w-[12ch] text-[clamp(2.35rem,5.1vw,4.75rem)] leading-[1.02] font-extrabold tracking-[-0.065em]">{title}</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-300 lg:text-lg">{description}</p>
          {children && <div className="mt-6">{children}</div>}
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-carbon md:aspect-[5/4] lg:aspect-[16/10]">
          <Image {...image} preload sizes="(min-width: 768px) 51vw, 100vw" className="absolute inset-0 size-full object-cover" data-source="client" data-subject={image.alt} />
        </div>
      </div>
    </section>
  );
}
