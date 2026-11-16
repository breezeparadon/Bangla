import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { articlePath, formatArticleDate, type Article } from "@/lib/articles";

export function ArticleMeta({ article, dark = false }: { article: Article; dark?: boolean }) {
  const words = article.sections.flatMap(({ paragraphs }) => paragraphs).join(" ").split(/\s+/).length;
  const minutes = Math.ceil(words / 180);
  return (
    <div className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
      <time dateTime={article.published}>{formatArticleDate(article.published)}</time>
      <span aria-hidden="true">·</span>
      <span>{minutes} min read</span>
    </div>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="min-w-0">
      <Link href={articlePath(article.slug)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-[transform,border-color] hover:-translate-y-0.5 hover:border-neutral-400">
        <div className="relative aspect-[16/10] overflow-hidden bg-carbon">
          <Image {...article.image} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw" className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.025]" data-source="client" data-subject={article.image.alt} />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-xs font-semibold text-brand">{article.category}</p>
          <h3 className="mt-2 text-xl leading-tight font-bold tracking-[-0.035em] group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">{article.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-700">{article.description}</p>
          <div className="mt-5 flex items-center justify-between gap-2 border-t border-neutral-200 pt-4">
            <ArticleMeta article={article} />
            <ArrowUpRight size={17} className="shrink-0 text-brand" aria-hidden="true" />
          </div>
        </div>
      </Link>
    </article>
  );
}
