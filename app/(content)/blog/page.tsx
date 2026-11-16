import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard, ArticleMeta } from "@/components/article-card";
import { articlePath, articles } from "@/lib/articles";
import { schedulePath } from "@/lib/booking";
import { stadium } from "@/lib/stadium";

const title = "Muay Thai Guides and Fight Night Tips for Phuket | Bangla Boxing Stadium";
const description = "Plan a Muay Thai night in Phuket with guides to the rules, the Wai Kru ritual, seating and visiting Bangla Boxing Stadium in Patong.";

export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };

export default function BlogPage() {
  const [featured, ...latest] = articles;

  return (
    <>
      <section aria-labelledby="blog-title" className="bg-ink text-white">
        <div className="wrap grid items-center gap-8 py-12 sm:py-16 md:grid-cols-[0.86fr_1.14fr] lg:gap-16 lg:py-18">
          <div>
            <p className="eyebrow text-white">Bangla Boxing Blog</p>
            <h1 id="blog-title" className="mt-4 max-w-[10ch] text-[clamp(2.65rem,6vw,5rem)] leading-[0.99] font-extrabold tracking-[-0.065em]">Muay Thai in Phuket</h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-300 lg:text-lg">Fight night guides from Bangla Boxing Stadium in Patong. Get to know the sport, choose your seats and plan your visit.</p>
            <Link href={schedulePath} prefetch={false} className="button button-primary mt-6">Fight Schedule <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <Link href={articlePath(featured.slug)} className="group overflow-hidden rounded-xl border border-white/15 bg-carbon transition-[transform,border-color] hover:-translate-y-0.5 hover:border-white/50">
            <div className="relative aspect-[16/8] overflow-hidden">
              <Image {...featured.image} preload sizes="(min-width: 768px) 52vw, 100vw" className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.025]" data-source="client" data-subject={featured.image.alt} />
            </div>
            <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-xs font-semibold text-red-400">Featured guide · {featured.category}</p>
                <h2 className="mt-2 max-w-xl text-xl leading-tight font-bold tracking-[-0.035em] group-hover:underline group-hover:underline-offset-4 sm:text-[1.65rem]">{featured.title}</h2>
                <div className="mt-3"><ArticleMeta article={featured} dark /></div>
              </div>
              <ArrowUpRight size={20} className="mt-1 shrink-0 text-red-400" aria-hidden="true" />
            </div>
          </Link>
        </div>
      </section>
      <section id="all-guides" aria-labelledby="guides-title" className="section-pad bg-mist">
        <div className="wrap">
          <h2 id="guides-title" className="section-title">Fight night guides</h2>
          <div className="mt-7 grid gap-4 sm:mt-9 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {latest.map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
          <a href={`${stadium.website}/blog/`} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">Browse the original blog archive <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </section>
    </>
  );
}
