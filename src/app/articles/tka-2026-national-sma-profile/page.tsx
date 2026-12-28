import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/articles/tka-2026-national-sma-profile/";
const idPath = "/id/artikel/potret-tka-sma-nasional-2026/";
const title = "TKA 2026: The Numbers That Should Make Us Pause";
const description = "A closer look at Indonesia's 2026 national academic assessment results for senior high schools: English, Indonesian, and Mathematics.";
const sourceUrl = "https://dikmendiksus.kemendikdasmen.go.id/read/berita/hasil-tka-2026-diumumkan-jadi-peta-penguatan-kompetensi-akademik-dan-vokasional-murid-sma-dan-smk";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { en: path, id: idPath } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-28", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

const scores = [
  { subject: "English", score: "565.26", note: "Highest among the three compulsory subjects" },
  { subject: "Indonesian", score: "518.64", note: "Below English, above Mathematics" },
  { subject: "Mathematics", score: "495.08", note: "Lowest among the three compulsory subjects" },
];

export default function TkaNationalSmaArticle() {
  return (
    <div className="min-h-screen bg-cream-soft">
      <header className="border-b border-white/10 bg-navy">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/" className="text-cream" aria-label="Toba Smart Farming home"><Logo /></Link>
          <LanguageSwitch locale="en" enHref={path} idHref={idPath} />
          <Link href="/#articles" className="rounded-full border border-teal/50 px-4 py-2 text-sm text-teal-bright transition hover:bg-teal/10">All articles</Link>
        </div>
      </header>
      <main id="main">
        <article>
          <ArticleJsonLd headline={title} description={description} path={path} datePublished="2026-12-28" locale="en" />
          <section className="bg-navy text-cream">
            <div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-teal-bright">Education &amp; Human Capital Insight · 28 December 2026</p>
              <h1 className="font-display mt-5 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">The 2026 national academic assessment offers more than a set of scores. It raises a practical question: are students being equipped not only to understand information, but also to reason and solve problems?</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Toba Smart Farming Editorial</span><span>National SMA results</span></div>
            </div>
          </section>
          <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
            <section className="grid gap-4 sm:grid-cols-3">
              {scores.map((item) => <div key={item.subject} className="rounded-3xl bg-forest-deep p-6 text-cream"><p className="text-xs uppercase tracking-[0.18em] text-teal-bright">{item.subject}</p><p className="font-display mt-3 text-4xl tabular-nums">{item.score}</p><p className="mt-2 text-sm leading-6 text-cream/65">{item.note}</p></div>)}
            </section>
            <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
              <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">A national result worth examining</h2>
                  <p className="mt-4">The Ministry of Primary and Secondary Education (Kemendikdasmen) announced the 2026 Tes Kemampuan Akademik (TKA) results on 23 December 2026. In its report on senior high schools (SMA), the Directorate General of Secondary and Special Education reported average scores of 565.26 in English, 518.64 in Indonesian, and 495.08 in Mathematics.</p>
                  <p className="mt-4">Among these three compulsory subjects, English recorded the highest average and Mathematics the lowest. The difference between them is 70.18 points, calculated from the figures published by the Directorate. This is a useful signal for discussion—not a complete verdict on the quality of a school, teacher, student, or region.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">What do the numbers tell us?</h2>
                  <p className="mt-4">First, the three subjects show different patterns of achievement. Second, Mathematics deserves careful attention because it has the lowest average of the compulsory subjects reported here. The Directorate General also noted that Indonesian and Mathematics at SMA still require further attention, while English recorded a substantial year-on-year increase of 109.55 points.</p>
                  <p className="mt-4">These figures invite better questions. Are students given enough opportunities to explain their reasoning, interpret information, connect concepts, and solve unfamiliar problems? Are learning materials and classroom practices helping them apply knowledge rather than simply repeat procedures?</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Mathematics is about reasoning, not just calculation</h2>
                  <p className="mt-4">In its public explanation, the Directorate highlighted analytical thinking, understanding information, and problem-solving. For Mathematics, students need to recognise relationships between concepts and apply them to contextual problems. That requires practice in choosing a strategy and explaining why it works—not only carrying out calculations.</p>
                  <p className="mt-4">This matters beyond an assessment. Numeracy supports decisions in everyday life, further study, science, technology, business, and many forms of work. Strengthening it is a shared responsibility involving schools, teachers, families, education authorities, and the wider community.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Read the results in context</h2>
                  <p className="mt-4">TKA results are one source of information about students’ academic competencies. They should be read alongside school context, learning opportunities, participation, and other evidence. A national average does not describe every student, and it cannot by itself explain why a result occurred.</p>
                  <p className="mt-4">This article deliberately focuses on the national SMA figures published separately by the Directorate General. It does not combine SMA with SMK, Madrasah Aliyah, or other pathways. It also does not assign a provincial rank to North Sumatra: a valid comparison requires a consistent, verified SMA-only dataset for all provinces.</p>
                </section>
                <section className="border-t border-[var(--line)] pt-8">
                  <h2 className="font-display text-3xl text-forest-deep">A question for the next step</h2>
                  <p className="mt-4">The most important question is not simply which subject has the highest or lowest score. It is what schools and education stakeholders can learn from the evidence—and what they will improve next.</p>
                  <p className="mt-4">For North Sumatra, this national picture is a starting point. The next step is to examine provincial and district-level SMA data carefully, compare like with like, and identify where support is most needed. Until those figures are verified, any ranking should remain out of the story.</p>
                  <p className="mt-4 font-semibold text-forest-deep">The future of a region is shaped not only by the resources it has today, but also by the learning opportunities it builds for the next generation.</p>
                </section>
                <section className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">Sources &amp; notes</h2>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
                    <li><a className="text-teal-deep underline underline-offset-4" href={sourceUrl} target="_blank" rel="noreferrer">Directorate General of Secondary and Special Education, “Hasil TKA 2026 Diumumkan, Jadi Peta Penguatan Kompetensi Akademik dan Vokasional Murid SMA dan SMK,” 24 December 2026.</a> Source for the SMA-specific averages and the year-on-year English increase.</li>
                    <li><a className="text-teal-deep underline underline-offset-4" href="https://tka.kemendikdasmen.go.id/hasiltka/" target="_blank" rel="noreferrer">Official TKA results dashboard, Kemendikdasmen.</a> Reference portal for published TKA statistics; filters and scope should be checked before making regional comparisons.</li>
                  </ol>
                  <p className="mt-4 text-sm leading-6 text-muted">Editorial note: the 70.18-point difference is calculated by subtracting the reported Mathematics average from the reported English average. No overall three-subject average or provincial ranking is asserted in this article.</p>
                </section>
              </div>
              <aside className="lg:sticky lg:top-8 lg:self-start">
                <div className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">At a glance</h2>
                  <dl className="mt-5 divide-y divide-[var(--line)]">
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Assessment</dt><dd className="mt-1 font-medium text-forest-deep">TKA 2026</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Education level</dt><dd className="mt-1 font-medium text-forest-deep">Senior high school (SMA)</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Compulsory subjects</dt><dd className="mt-1 font-medium text-forest-deep">Indonesian, English, Mathematics</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Published</dt><dd className="mt-1 font-medium text-forest-deep">23 December 2026</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Article scope</dt><dd className="mt-1 font-medium text-forest-deep">National SMA averages only</dd></div>
                  </dl>
                </div>
                <p className="mt-5 text-sm leading-6 text-muted">TKA is an assessment signal and a resource for reflection. It is not, by itself, a complete measure of education quality.</p>
              </aside>
            </div>
          </div>
        </article>
        <RelatedArticles currentPath={path} locale="en" />
      </main>
      <footer className="border-t border-[var(--line)] bg-white"><div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted md:px-8"><p>© 2026 {site.name}. Education &amp; Human Capital Insight.</p><Link href="/" className="text-teal-deep underline underline-offset-4">Back to home</Link></div></footer>
    </div>
  );
}
