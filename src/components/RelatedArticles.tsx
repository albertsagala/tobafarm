import Link from "next/link";

import {related,topics,editorialPath} from "@/lib/editorial";

export function RelatedArticles({ currentPath, locale = "en" }: { currentPath: string; locale?: "en" | "id" }) {
  const relatedArticles = related(currentPath,locale);
  return (
    <section className="border-t border-[var(--line)] bg-white">
      <div className="mx-auto max-w-5xl px-5 py-12 md:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-teal-deep">{locale === "en" ? "Continue reading" : "Baca selanjutnya"}</p>
        <h2 className="font-display mt-2 text-3xl text-forest-deep">{locale === "en" ? "Related articles" : "Artikel terkait"}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {relatedArticles.map((article) => <Link key={article.path} href={article.path} data-growth-action="related_article" className="rounded-2xl border border-[var(--line)] bg-cream-soft p-5 transition hover:border-teal/50 hover:bg-cream"><span className="text-xs uppercase tracking-wide text-teal-deep">{topics[article.topic]?.[locale]}</span><span className="font-display mt-2 block text-2xl leading-tight text-forest-deep">{article.title}</span></Link>)}
        </div>
        <Link href={editorialPath(locale)} className="mt-5 inline-block font-semibold text-teal-deep underline">{locale==="en"?"All articles":"Semua artikel"} →</Link>
      </div>
    </section>
  );
}
