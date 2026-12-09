import Link from "next/link";

import {recent, topics, editorialPath} from "@/lib/editorial";

export function LatestArticles({ locale = "id" }: { locale?: "id" | "en" }) {
  const id = locale === "id";
  const entries = recent(locale);
  return (
    <section aria-labelledby="latest-articles-title" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-deep">{id ? "Baru di TobaFarm" : "New on TobaFarm"}</p>
            <h2 id="latest-articles-title" className="font-display mt-2 text-3xl text-forest-deep md:text-4xl">{id ? "Berita & artikel terbaru" : "News & latest insights"}</h2>
            <p className="mt-2 text-sm text-muted">{id ? "Bacaan terbaru, diurutkan berdasarkan tanggal terbit." : "Most recent posts, ordered by publication date."}</p>
          </div>
          <Link href={editorialPath(locale)} className="text-sm font-semibold text-teal-deep underline underline-offset-4">{id ? "Lihat semua artikel" : "Browse all articles"}</Link>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          {entries.map((article, i) => (
            <article key={article.path} className={i===0 ? "flex flex-col rounded-lg border border-[var(--line)] bg-navy p-7 text-white lg:row-span-2 lg:p-10" : "flex flex-col rounded-lg border border-[var(--line)] bg-cream-soft p-6"}>
              <p className={"text-xs font-semibold uppercase tracking-wider "+(i===0?"text-teal-bright":"text-teal-deep")}>{i === 0 ? (id ? "Terbaru · " : "Newest · ") : ""}{topics[article.topic]?.[locale]} · {article.lang.toUpperCase()}</p>
              {article.date&&<time dateTime={article.date} className={"mt-3 text-sm "+(i===0?"text-cream/80":"text-muted")}>{article.date}</time>}
              <h3 className={"font-display mt-3 leading-tight "+(i===0?"text-3xl text-white md:text-4xl":"text-xl text-forest-deep md:text-2xl")}><Link href={article.path} className="hover:underline">{article.title}</Link></h3>
              <p className={"mt-3 flex-1 leading-7 "+(i===0?"text-base text-cream/90":"text-sm text-muted")}>{article.description}</p>
              <Link href={article.path} data-growth-action="article_open" className={"mt-6 w-fit rounded-md px-5 py-2.5 text-sm font-semibold "+(i===0?"bg-teal-bright text-navy hover:bg-white":"bg-forest text-white hover:bg-forest-mid")}>{id ? "Baca artikel" : "Read article"}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
