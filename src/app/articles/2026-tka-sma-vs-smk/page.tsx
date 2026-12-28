import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/articles/2026-tka-sma-vs-smk/";
const idPath = "/id/artikel/tka-sma-vs-smk-2026/";
const title = "SMA vs SMK: What Do Indonesia’s 2026 Academic Assessment Results Reveal?";
const description = "A comparison of Indonesia’s 2026 TKA results for senior and vocational high schools in Indonesian, English, and Mathematics—and what the findings mean for academic and vocational education.";
const sourceUrl = "https://dikmendiksus.kemendikdasmen.go.id/read/berita/hasil-tka-2026-diumumkan-jadi-peta-penguatan-kompetensi-akademik-dan-vokasional-murid-sma-dan-smk";
const dashboardUrl = "https://tka.kemendikdasmen.go.id/hasiltka/";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { en: path, id: idPath } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-28", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

const comparison = [
  { subject: "Indonesian", sma: "518.64", smk: "485.93", gap: "32.71" },
  { subject: "English", sma: "565.26", smk: "532.37", gap: "32.89" },
  { subject: "Mathematics", sma: "495.08", smk: "493.33", gap: "1.75" },
];

export default function TkaSmaVsSmkArticle() {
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
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">SMA and SMK serve different educational purposes. Yet both require strong foundations in literacy, numeracy, communication, and problem-solving. What can the 2026 TKA results tell us?</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Toba Smart Farming Editorial</span><span>National SMA and SMK comparison</span></div>
            </div>
          </section>
          <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
            <section className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white">
              <div className="grid grid-cols-4 bg-forest-deep px-5 py-4 text-xs font-semibold uppercase tracking-wide text-cream">
                <span>Subject</span><span className="text-right">SMA</span><span className="text-right">SMK</span><span className="text-right">Gap</span>
              </div>
              {comparison.map((item) => <div key={item.subject} className="grid grid-cols-4 items-center border-t border-[var(--line)] px-5 py-5 text-sm sm:text-base"><span className="font-medium text-forest-deep">{item.subject}</span><span className="text-right tabular-nums">{item.sma}</span><span className="text-right tabular-nums">{item.smk}</span><span className="text-right font-semibold tabular-nums text-teal-deep">{item.gap}</span></div>)}
              <p className="px-5 pb-5 text-xs leading-5 text-muted">2026 TKA averages reported by the Directorate General of Secondary and Special Education. Gaps are calculated as SMA minus SMK.</p>
            </section>
            <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
              <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Two pathways, one essential foundation</h2>
                  <p className="mt-4">Senior high schools (SMA) and vocational high schools (SMK) are designed with different, though not entirely separate, priorities. SMA places greater emphasis on academic development and preparation for further study. SMK prepares students through occupational competencies and learning connected to the world of work.</p>
                  <p className="mt-4">Different missions do not mean that either pathway can neglect foundational abilities. In higher education and at work, people still need to understand texts, process information, communicate, use numbers, and solve problems. The Tes Kemampuan Akademik (TKA) results can therefore provide one source of reflection on students’ academic foundations across both pathways.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">What do the national figures show?</h2>
                  <p className="mt-4">In a publication dated 24 December 2026, the Ministry of Primary and Secondary Education’s Directorate General of Secondary and Special Education reported SMA averages of 518.64 in Indonesian, 565.26 in English, and 495.08 in Mathematics. For SMK, the corresponding averages were 485.93, 532.37, and 493.33.</p>
                  <p className="mt-4">The SMA–SMK gap is therefore 32.71 points in Indonesian and 32.89 points in English. In Mathematics, the difference is only 1.75 points. This pattern is more informative than simply declaring one pathway better: the distance between the averages varies by subject.</p>
                  <p className="mt-4">These are national group averages, not descriptions of every student or school. Nor do averages explain the causes of a difference. Learning opportunities, participant composition, school support, prior learning experiences, and regional context require further examination before causal conclusions can be drawn.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Why is the Mathematics gap so small?</h2>
                  <p className="mt-4">The SMA and SMK Mathematics averages are close. A 1.75-point difference indicates that the two pathways have relatively similar aggregate results in the figures published. It is a reminder that numeracy is not exclusive to an academic pathway. SMK students need it to read measurements and tolerances, calculate costs, understand production data, monitor quality, and make technical decisions.</p>
                  <p className="mt-4">However, similar averages do not prove that all SMA and SMK students have the same mathematical abilities. Averages can conceal variation across schools, vocational programmes, and regions. More detailed analysis is still necessary.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Literacy is also a vocational competency</h2>
                  <p className="mt-4">The wider gaps in Indonesian and English deserve discussion. At work, reading instructions, understanding safety standards, writing reports, communicating findings, and speaking with customers are part of professional competence. English can also help workers access manuals, technical documentation, training, and new knowledge.</p>
                  <p className="mt-4">This is not an argument for turning SMK into SMA. It is an argument for making literacy relevant to vocational contexts. Culinary students can read recipes and sanitation standards; engineering students can interpret manuals; agriculture students can understand input labels, weather data, and cultivation guidance. Language skills become more meaningful when used to solve real problems.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">TKA is not the sole measure of SMK success</h2>
                  <p className="mt-4">Vocational education cannot be evaluated through three compulsory academic subjects alone. Practical competence, project-based learning, work placements, certification, workplace safety, industry partnerships, and graduates’ transition into employment or entrepreneurship also matter. TKA provides information about part of the academic foundation, not the full range of vocational competence.</p>
                  <p className="mt-4">The Directorate also emphasised that vocational skills should be integrated with literacy, numeracy, communication, and problem-solving. Its official publication describes vocational learning in which students analyse needs, identify causes, consider alternatives, and choose appropriate improvements. This is where knowledge, practical skill, and reasoning meet.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">What should schools do?</h2>
                  <p className="mt-4">First, use assessment results to identify competencies that need support, not to stigmatise students or schools. Second, connect literacy and numeracy to subject and vocational learning. Third, give students more opportunities to explain their reasoning, read data, test solutions, and reflect on their work. Fourth, evaluate progress through multiple forms of evidence, including classroom assessment and demonstrations of practical skill.</p>
                  <p className="mt-4">For local education authorities, national comparisons should be a starting point for examining school- and region-level data in greater detail. Teacher support, learning materials, practical facilities, and workplace partnerships should respond to identified needs—not be determined by a single average score.</p>
                </section>
                <section className="border-t border-[var(--line)] pt-8">
                  <h2 className="font-display text-3xl text-forest-deep">The conclusion: not SMA against SMK</h2>
                  <p className="mt-4">The 2026 TKA results show higher SMA averages than SMK averages in the three compulsory subjects reported, but the size of the gap differs: around 33 points in the two language subjects and fewer than 2 points in Mathematics. These findings invite questions about how foundational academic competencies are developed in each pathway.</p>
                  <p className="mt-4">This is not a contest to find a winner between SMA and SMK. Indonesia needs both. The challenge is to ensure that SMA graduates have strong academic foundations and reasoning skills, while SMK graduates combine technical expertise with literacy, numeracy, communication, and problem-solving.</p>
                  <p className="mt-4 font-semibold text-forest-deep">Strong education does not choose between knowledge and skills. It connects them.</p>
                </section>
                <section className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">Sources &amp; methodological notes</h2>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
                    <li><a className="text-teal-deep underline underline-offset-4" href={sourceUrl} target="_blank" rel="noreferrer">Directorate General of Secondary and Special Education, Ministry of Primary and Secondary Education, “Hasil TKA 2026 Diumumkan, Jadi Peta Penguatan Kompetensi Akademik dan Vokasional Murid SMA dan SMK,” 24 December 2026.</a> Primary source for all SMA and SMK averages and the guidance on strengthening academic and vocational competencies.</li>
                    <li><a className="text-teal-deep underline underline-offset-4" href={dashboardUrl} target="_blank" rel="noreferrer">Official TKA results dashboard, Kemendikdasmen.</a> Portal for exploring assessment results; check the data scope and filters before conducting school- or region-level analysis.</li>
                  </ol>
                  <p className="mt-4 text-sm leading-6 text-muted">Note: each gap is calculated by subtracting the SMK average from the SMA average for the same subject. This article makes no causal claims, school rankings, or claims that TKA measures the full range of vocational competencies.</p>
                </section>
              </div>
              <aside className="lg:sticky lg:top-8 lg:self-start">
                <div className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">At a glance</h2>
                  <dl className="mt-5 divide-y divide-[var(--line)]">
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Assessment</dt><dd className="mt-1 font-medium text-forest-deep">TKA 2026</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Scope</dt><dd className="mt-1 font-medium text-forest-deep">National SMA and SMK averages</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Language subject gaps</dt><dd className="mt-1 font-medium text-forest-deep">32.71–32.89 points</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Mathematics gap</dt><dd className="mt-1 font-medium text-forest-deep">1.75 points</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Announced</dt><dd className="mt-1 font-medium text-forest-deep">23 December 2026</dd></div>
                  </dl>
                </div>
                <p className="mt-5 text-sm leading-6 text-muted">TKA is one source of information about academic competencies. Vocational success requires additional evidence of practical skills and work readiness.</p>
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
