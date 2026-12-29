import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/articles/2026-tka-north-sumatra-profile/";
const idPath = "/id/artikel/profil-tka-2026-sumatera-utara/";
const title = "2026 TKA: North Sumatra Profile—National Position and Subject Scores";
const description = "2026 TKA data for North Sumatra: 18th in a published combined-score compilation, alongside subject averages and provincial orders from a separate dashboard compilation.";
const dashboardUrl = "https://tka.kemendikdasmen.go.id/hasiltka/";
const ministryUrl = "https://www.kemendikdasmen.go.id/siaran-pers/16720-hasil-tka-2026-meningkat-di-sebagian-besar-provinsi-bahasa-inggris-catat-capaian-tertinggi";
const aggregateSourceUrl = "https://www.kalderanews.com/2026/12/daftar-nilai-tka-sma-2026-di-38-provinsi-diy-peringkat-pertama/";
const subjectSourceUrl = "https://targetlulus.com/artikel/statistik-tka";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { en: path, id: idPath } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-29", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

const subjects = [
  { name: "Indonesian", score: "471.79", national: "500.29", gap: "−28.50", rank: "22 of 38" },
  { name: "Mathematics", score: "485.20", national: "492.21", gap: "−7.01", rank: "13 of 38" },
  { name: "English", score: "536.04", national: "547.96", gap: "−11.92", rank: "15 of 38" },
];

export default function NorthSumatraTkaArticle() {
  return (
    <div className="min-h-screen bg-cream-soft">
      <header className="border-b border-white/10 bg-navy"><div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8"><Link href="/" className="text-cream" aria-label="Toba Smart Farming home"><Logo /></Link><LanguageSwitch locale="en" enHref={path} idHref={idPath} /><Link href="/#articles" className="rounded-full border border-teal/50 px-4 py-2 text-sm text-teal-bright transition hover:bg-teal/10">All articles</Link></div></header>
      <main id="main"><article>
        <ArticleJsonLd headline={title} description={description} path={path} datePublished="2026-12-29" locale="en" />
        <section className="bg-navy text-cream"><div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-teal-bright">Education &amp; Human Capital · 29 December 2026</p>
          <h1 className="font-display mt-5 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">A source-labelled statistical profile of North Sumatra’s 2026 TKA results, with national comparisons and explicit notes on the limits of each compilation.</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Toba Smart Farming Editorial</span><span>2026 TKA · North Sumatra</span></div>
        </div></section>
        <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
          <section className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Combined-score position</p><p className="font-display mt-2 text-3xl text-forest-deep">18 / 38</p><p className="mt-1 text-sm text-muted">published provincial score compilation</p></div>
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Reported combined score</p><p className="font-display mt-2 text-3xl text-forest-deep">1,497.54</p><p className="mt-1 text-sm text-muted">three compulsory subjects</p></div>
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Mathematics average</p><p className="font-display mt-2 text-3xl text-forest-deep">485.20</p><p className="mt-1 text-sm text-muted">13th in the subject-score compilation</p></div>
          </section>
          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
              <section><h2 className="font-display text-3xl text-forest-deep">North Sumatra in the combined-score compilation</h2>
                <p className="mt-4">In KalderaNews’ published list of combined scores for the three compulsory 2026 TKA subjects across 38 provinces, based on Ministry data, North Sumatra is listed 18th with a score of 1,497.54.</p>
                <p className="mt-4">In the same list, West Kalimantan is one position above North Sumatra at 1,500.11. Jambi is one position below at 1,497.45. The listed difference between North Sumatra and Jambi is 0.09 points.</p>
                <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white"><table className="w-full min-w-[24rem] text-sm"><thead className="bg-forest-deep text-cream"><tr><th className="px-4 py-3 text-left">Position</th><th className="px-4 py-3 text-left">Province</th><th className="px-4 py-3 text-right">Combined score</th></tr></thead><tbody className="divide-y divide-[var(--line)]">
                  <tr><td className="px-4 py-3">17</td><td className="px-4 py-3">West Kalimantan</td><td className="px-4 py-3 text-right tabular-nums">1,500.11</td></tr>
                  <tr className="bg-teal/5 font-semibold"><td className="px-4 py-3">18</td><td className="px-4 py-3">North Sumatra</td><td className="px-4 py-3 text-right tabular-nums">1,497.54</td></tr>
                  <tr><td className="px-4 py-3">19</td><td className="px-4 py-3">Jambi</td><td className="px-4 py-3 text-right tabular-nums">1,497.45</td></tr>
                </tbody></table></div>
                <p className="mt-4">For comparison, DI Yogyakarta is listed first with a combined score of 1,740.73. These positions are derived from a media-published ordering of combined provincial scores; they are not an official Ministry ranking.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">North Sumatra’s scores by subject</h2>
                <p className="mt-4">A separate compilation transcribing provincial averages from the official TKA results dashboard provides subject-level figures for North Sumatra. Ranking the 38 provinces in each subject column gives the following positions.</p>
                <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white"><table className="w-full min-w-[35rem] text-sm"><thead className="bg-forest-deep text-cream"><tr><th className="px-3 py-3 text-left">Subject</th><th className="px-3 py-3 text-right">North Sumatra</th><th className="px-3 py-3 text-right">Dashboard national average</th><th className="px-3 py-3 text-right">Difference</th><th className="px-3 py-3 text-right">Provincial order</th></tr></thead><tbody className="divide-y divide-[var(--line)]">
                  {subjects.map((item) => <tr key={item.name}><td className="px-3 py-3">{item.name}</td><td className="px-3 py-3 text-right tabular-nums">{item.score}</td><td className="px-3 py-3 text-right tabular-nums">{item.national}</td><td className="px-3 py-3 text-right tabular-nums">{item.gap}</td><td className="px-3 py-3 text-right">{item.rank}</td></tr>)}
                </tbody></table></div>
                <p className="mt-4">In this compilation, North Sumatra ranks 22nd in Indonesian, 13th in Mathematics, and 15th in English among 38 provinces. Differences from the dashboard national averages are calculated as the provincial value minus the national value in the same compilation.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Two compilations, two ways of reading the figures</h2>
                <p className="mt-4">The combined score of 1,497.54 in the published ranking list and the three subject averages of 471.79, 485.20, and 536.04 in the dashboard compilation come from two different published compilations. Adding the three subject averages from the dashboard compilation gives 1,493.03, not 1,497.54.</p>
                <p className="mt-4">Because the difference cannot be reconciled from the cited documents, this article does not combine the two sets of figures into a single calculation. The 18th position refers only to KalderaNews’ combined-score list; subject averages and subject positions refer to the Target Lulus dashboard compilation. They are presented separately so that each figure’s source and limitations remain clear.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Data coverage</h2>
                <p className="mt-4">The Ministry announced the 2026 TKA results for senior secondary levels, including SMA, SMK, Madrasah Aliyah (MA), and Madrasah Aliyah Kejuruan (MAK). Provincial figures in the dashboard compilation are aggregates across institution types as presented by that source. They should not be read as separate scores for public SMA, private SMA, or SMK.</p>
                <p className="mt-4">Provincial averages also do not show participant score distributions, participant counts for each subgroup, or variation between schools. These figures alone cannot establish the causes of score differences or assess every school in a province.</p>
              </section>
              <section className="border-t border-[var(--line)] pt-8"><h2 className="font-display text-3xl text-forest-deep">Figures at a glance</h2>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>North Sumatra’s position in the combined-score list: 18th of 38 provinces; score 1,497.54.</li>
                  <li>Indonesian: 471.79; 22nd in the subject-score compilation.</li>
                  <li>Mathematics: 485.20; 13th.</li>
                  <li>English: 536.04; 15th.</li>
                </ul>
                <p className="mt-4 font-semibold text-forest-deep">Each figure is shown with the source and method used. Differences between compilations are explicitly retained.</p>
              </section>
              <section className="rounded-3xl border border-[var(--line)] bg-white p-6"><h2 className="font-display text-2xl text-forest-deep">Data sources</h2>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
                  <li><a className="text-teal-deep underline underline-offset-4" href={ministryUrl} target="_blank" rel="noreferrer">Ministry of Primary and Secondary Education, “2026 TKA Results Improve in Most Provinces, English Records the Highest Average” (23 December 2026).</a> Official context on levels, publication, and use of TKA results.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href={dashboardUrl} target="_blank" rel="noreferrer">Ministry TKA Results Dashboard.</a> Official TKA results portal.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href={aggregateSourceUrl} target="_blank" rel="noreferrer">KalderaNews, “2026 SMA TKA Scores in 38 Provinces; DI Yogyakarta Ranks First” (28 December 2026).</a> Source for the combined-score list and provincial ordering.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href={subjectSourceUrl} target="_blank" rel="noreferrer">Target Lulus, “2026 TKA Statistics: Average SMA, SMP, SD Scores by Province and 2025 Comparison”.</a> Compilation of subject-level provincial figures transcribed from the dashboard; subject positions were recalculated by the editorial team.</li>
                </ol>
                <p className="mt-4 text-sm leading-6 text-muted">Note: this article presents data and does not claim an official Ministry ranking. Figures from different compilations are not added together or treated as interchangeable.</p>
              </section>
            </div>
            <aside className="lg:sticky lg:top-8 lg:self-start"><div className="rounded-3xl border border-[var(--line)] bg-white p-6"><h2 className="font-display text-2xl text-forest-deep">Key figures</h2><dl className="mt-5 divide-y divide-[var(--line)]">
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Combined-score list</dt><dd className="mt-1 font-medium text-forest-deep">18 of 38 · 1,497.54</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Indonesian</dt><dd className="mt-1 font-medium text-forest-deep">471.79 · rank 22</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Mathematics</dt><dd className="mt-1 font-medium text-forest-deep">485.20 · rank 13</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">English</dt><dd className="mt-1 font-medium text-forest-deep">536.04 · rank 15</dd></div>
            </dl></div><p className="mt-5 text-sm leading-6 text-muted">Each figure is labelled with the compilation it comes from.</p></aside>
          </div>
        </div>
      </article><RelatedArticles currentPath={path} locale="en" /></main>
      <footer className="border-t border-[var(--line)] bg-white"><div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted md:px-8"><p>© 2026 {site.name}. Education &amp; Human Capital Insight.</p><Link href="/" className="text-teal-deep underline underline-offset-4">Back to home</Link></div></footer>
    </div>
  );
}
