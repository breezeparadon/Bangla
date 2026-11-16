import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard, ArticleMeta } from "@/components/article-card";
import { articlePath, articles } from "@/lib/articles";
import { stadium } from "@/lib/stadium";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: ArticlePageProps["params"]) {
  const { slug } = await params;
  const article = articles.find((post) => post.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle(params);
  const title = `${article.title} | Bangla Boxing Stadium`;
  return {
    title,
    description: article.description,
    openGraph: { title, description: article.description, type: "article", publishedTime: article.published },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle(params);
  const related = articles.filter((post) => post.slug !== article.slug);
  const recommended = [...related.filter((post) => post.category === article.category), ...related.filter((post) => post.category !== article.category)].slice(0, 2);

  return (
    <article aria-labelledby="article-title">
      <header className="bg-ink text-white">
        <div className="wrap grid items-center gap-7 py-12 sm:py-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 lg:py-16">
          <div>
            <Link href="/blog/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-neutral-300 hover:text-white hover:underline">
              <ArrowLeft size={16} aria-hidden="true" /> Back to Blog
            </Link>
            <p className="mt-3 text-sm font-semibold text-red-400">{article.category}</p>
            <h1 id="article-title" className="mt-3 max-w-[21ch] text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.08] font-extrabold tracking-[-0.06em]">{article.title}</h1>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-neutral-300">{article.description}</p>
            <div className="mt-4"><ArticleMeta article={article} dark /></div>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-carbon sm:aspect-[16/8] lg:aspect-[4/3]">
            <Image {...article.image} preload sizes="(min-width: 1024px) 45vw, 100vw" className="absolute inset-0 size-full object-cover" data-source="client" data-subject={article.image.alt} />
          </div>
        </div>
      </header>
      <div className="wrap grid items-start gap-8 py-12 sm:py-16 lg:grid-cols-[0.32fr_1fr] lg:gap-14">
        <nav aria-label="On this page" className="rounded-xl border border-neutral-200 bg-mist p-5 sm:p-6 lg:sticky lg:top-6">
          <p className="text-sm font-bold">On this page</p>
          <ul className="mt-3 space-y-2">
            {article.sections.map((section) => (
              <li key={section.id}><a href={`#${section.id}`} className="inline-flex min-h-8 items-center text-sm leading-snug font-medium text-neutral-700 hover:text-brand hover:underline">{section.title}</a></li>
            ))}
          </ul>
        </nav>
        <div className="max-w-[72ch]">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="border-b border-neutral-200 pb-7 not-first:pt-7 sm:pb-8 sm:not-first:pt-8">
              <h2 className="text-2xl leading-tight font-bold tracking-[-0.04em] sm:text-[1.8rem]">{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 text-base leading-[1.85] text-neutral-700">{paragraph}</p>)}
            </section>
          ))}
          <a href={`${stadium.website}${articlePath(article.slug)}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">
            Read the original article <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-mist p-5 sm:p-6">
            <p className="max-w-xs text-base font-semibold">See live Muay Thai in Patong</p>
            <Link href="/book-ticket/" prefetch={false} className="button button-primary">Book Tickets <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
      <section aria-labelledby="related-title" className="section-pad border-t border-neutral-200 bg-mist">
        <div className="wrap">
          <h2 id="related-title" className="section-title">Related guides</h2>
          <div className="mt-7 grid max-w-4xl gap-4 sm:grid-cols-2 sm:gap-5">
            {recommended.map((post) => <ArticleCard article={post} key={post.slug} />)}
          </div>
        </div>
      </section>
    </article>
  );
}
