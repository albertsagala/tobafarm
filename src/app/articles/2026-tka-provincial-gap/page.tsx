import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/articles/2026-tka-provincial-gap/";
const idPath = "/id/artikel/peta-tka-2026-kesenjangan-antarprovinsi/";
const title = "Indonesia’s 2026 TKA Map: A 182-Point Provincial Gap—What Does It Mean?";
const description = "A careful look at 2026 TKA results across 38 Indonesian provinces, including North Sumatra, and why provincial averages must be interpreted with care.";
const dashboardUrl = "https://tka.kemendikdasmen.go.id/hasiltka/";
const sourceUrl = "https://targetlulus.com/artikel/statistik-tka";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { en: path, id: idPath } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-28", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export default function TkaProvincialGapArticle() {
  return (
    <div className="min-h-screen bg-cream-soft">
      <header className="border-b border-white/10 bg-navy"><div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8"><Link href="/" className="text-cream" aria-label="Toba Smart Farming home"><Logo /></Link><LanguageSwitch locale="en" enHref={path} idHref={idPath} /><Link href="/#articles" className="rounded-full border border-teal/50 px-4 py-2 text-sm text-teal-bright transition hover:bg-teal/10">All articles</Link></div></header>
      <main id="main"><article>
        <ArticleJsonLd headline={title} description={description} path={path} datePublished="2026-12-28" locale="en" />
        <section className="bg-navy text-cream"><div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-teal-bright">Education &amp; Human Capital Insight · 28 December 2026</p>
          <h1 className="font-display mt-5 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">From DI Yogyakarta to Papua Pegunungan, the TKA results reveal a wide range of provincial averages. But does a score gap automatically mean a difference in education quality? Let’s read the evidence more carefully.</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Toba Smart Farming Editorial</span><span>38 provinces · 2026 TKA</span></div>
        </div></section>
        <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
          <section className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Indonesian range</p><p className="font-display mt-2 text-3xl text-forest-deep">182.45</p><p className="mt-1 text-sm text-muted">points between highest and lowest</p></div>
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Top Mathematics average</p><p className="font-display mt-2 text-3xl text-forest-deep">541.08</p><p className="mt-1 text-sm text-muted">DI Yogyakarta</p></div>
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">North Sumatra</p><p className="font-display mt-2 text-3xl text-forest-deep">485.20</p><p className="mt-1 text-sm text-muted">Mathematics average</p></div>
          </section>
          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
              <section><h2 className="font-display text-3xl text-forest-deep">One map, many education stories</h2>
                <p className="mt-4">The 2026 Tes Kemampuan Akademik (TKA) results provide a national picture of students’ academic performance. Looking at the data by province reveals a range worth examining. In Indonesian, the highest provincial average was recorded in DI Yogyakarta at 578.40, while the lowest was in Papua Pegunungan at 395.95—a difference of 182.45 points.</p>
                <p className="mt-4">That figure is striking, but it is not a verdict on schools, teachers, students, or local governments. Aggregate scores are signals that should lead to better questions: Are learning opportunities equitable? Are teacher support, reading materials, facilities, connectivity, and learning environments adequate? TKA data alone cannot answer all of these questions.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">What do the three compulsory subjects reveal?</h2>
                <p className="mt-4">DI Yogyakarta recorded the highest averages in Indonesian (578.40) and Mathematics (541.08). DKI Jakarta had the highest English average at 627.47. At the other end, Papua Pegunungan recorded the lowest average in all three subjects in the provincial table compiled from the official dashboard: 395.95 in Indonesian, 452.28 in Mathematics, and 488.40 in English.</p>
                <p className="mt-4">Not every province follows the same pattern. The Riau Islands, for example, ranked third in Mathematics with 505.72, while North Sumatra ranked 13th among 38 provinces based on the calculated Mathematics order. Provincial patterns therefore vary by subject; one number cannot describe the whole education picture of a region.</p>
                <p className="mt-4">The dashboard national averages cited in the data compilation are 500.29 for Indonesian, 492.21 for Mathematics, and 547.96 for English. These differ slightly from the Ministry’s press-release figures because the participant bases or aggregation methods are not fully identical. This article therefore uses one dashboard dataset consistently for the provincial comparison.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Where does North Sumatra stand?</h2>
                <p className="mt-4">In the same dataset, North Sumatra recorded 471.79 in Indonesian, 485.20 in Mathematics, and 536.04 in English. Its Mathematics average ranked 13th among 38 provinces and sat slightly below the dashboard national average of 492.21.</p>
                <p className="mt-4">This reading can serve as a starting point for education discussions in North Sumatra, not as a conclusion that all schools in the province share the same conditions. Further analysis should examine variation across regencies and cities, school types, participant backgrounds, teacher availability, and learning resources. A closer look at regency- and city-level data is planned as a follow-up to this provincial overview.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Why should rankings be treated carefully?</h2>
                <p className="mt-4">First, the provincial figures in the dashboard compilation combine different types of educational institutions; they do not represent only SMA or only SMK. The mix of general high schools, vocational schools, Islamic senior high schools, and other pathways may differ across provinces. Such differences in composition can affect aggregate averages.</p>
                <p className="mt-4">Second, a small difference between neighbouring provinces in the table does not automatically indicate a meaningful difference in education quality. Averages do not show score distributions, uncertainty, or participant context. The order can also change when the indicator or participant group changes.</p>
                <p className="mt-4">Third, TKA is an assessment of academic competencies, not a comprehensive evaluation of school quality. It does not directly measure every aspect of character, creativity, practical skills, teaching quality, or work readiness. Results should therefore be used as one input for reflection and learning improvement.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">From numbers to action</h2>
                <p className="mt-4">Local governments and schools can use these findings to develop diagnostic questions: Which competencies need strengthening? Which student groups need additional support? Are literacy and numeracy connected to real-life and workplace contexts? Do teachers have adequate learning materials and opportunities for professional development?</p>
                <p className="mt-4">The next step is not simply to chase a position in a table, but to strengthen the foundations of learning. Schools can provide more opportunities for critical reading, data interpretation, contextual problem-solving, and formative feedback. Local governments can combine TKA results with other education data before setting intervention priorities.</p>
              </section>
              <section className="border-t border-[var(--line)] pt-8"><h2 className="font-display text-3xl text-forest-deep">Conclusion: a map for understanding, not judging</h2>
                <p className="mt-4">The 2026 TKA results show a wide range of provincial averages, particularly in Indonesian. DI Yogyakarta and DKI Jakarta stand out on several indicators, while Papua Pegunungan has the lowest averages in all three compulsory subjects in the referenced table. North Sumatra sits in the middle group for Mathematics.</p>
                <p className="mt-4">This map should not become a list of winners and losers. Aggregate scores help identify where questions should be asked and where more detailed data is needed. The ultimate goal is not to shame regions, but to ensure that every child—wherever they live and whatever school they attend—has access to quality learning opportunities.</p>
                <p className="mt-4 font-semibold text-forest-deep">Differences in scores should drive more equitable learning opportunities, not labels.</p>
              </section>
              <section className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white">
                <div className="p-6"><h2 className="font-display text-2xl text-forest-deep">Data for all 38 provinces</h2><p className="mt-2 text-sm leading-6 text-muted">2026 TKA average scores, on a 200–800 scale. The table follows the Mathematics order in the compiled source; it is not an official ranking published by the Ministry.</p></div>
                <div className="overflow-x-auto"><table className="w-full min-w-[34rem] border-collapse text-sm"><thead className="bg-forest-deep text-cream"><tr><th className="px-3 py-3 text-left">Province</th><th className="px-3 py-3 text-right">Indonesian</th><th className="px-3 py-3 text-right">Mathematics</th><th className="px-3 py-3 text-right">English</th></tr></thead><tbody className="divide-y divide-[var(--line)]">
              <tr key="DI Yogyakarta"><td className="px-3 py-3 text-left font-medium">DI Yogyakarta</td><td className="px-3 py-3 text-right tabular-nums">578.40</td><td className="px-3 py-3 text-right tabular-nums">541.08</td><td className="px-3 py-3 text-right tabular-nums">608.28</td></tr>
              <tr key="DKI Jakarta"><td className="px-3 py-3 text-left font-medium">DKI Jakarta</td><td className="px-3 py-3 text-right tabular-nums">558.82</td><td className="px-3 py-3 text-right tabular-nums">524.94</td><td className="px-3 py-3 text-right tabular-nums">627.47</td></tr>
              <tr key="Kepulauan Riau"><td className="px-3 py-3 text-left font-medium">Kepulauan Riau</td><td className="px-3 py-3 text-right tabular-nums">529.89</td><td className="px-3 py-3 text-right tabular-nums">505.72</td><td className="px-3 py-3 text-right tabular-nums">589.33</td></tr>
              <tr key="Jawa Tengah"><td className="px-3 py-3 text-left font-medium">Jawa Tengah</td><td className="px-3 py-3 text-right tabular-nums">524.26</td><td className="px-3 py-3 text-right tabular-nums">504.99</td><td className="px-3 py-3 text-right tabular-nums">554.34</td></tr>
              <tr key="Kalimantan Timur"><td className="px-3 py-3 text-left font-medium">Kalimantan Timur</td><td className="px-3 py-3 text-right tabular-nums">526.08</td><td className="px-3 py-3 text-right tabular-nums">500.96</td><td className="px-3 py-3 text-right tabular-nums">577.90</td></tr>
              <tr key="Bali"><td className="px-3 py-3 text-left font-medium">Bali</td><td className="px-3 py-3 text-right tabular-nums">519.14</td><td className="px-3 py-3 text-right tabular-nums">499.85</td><td className="px-3 py-3 text-right tabular-nums">574.87</td></tr>
              <tr key="Jawa Timur"><td className="px-3 py-3 text-left font-medium">Jawa Timur</td><td className="px-3 py-3 text-right tabular-nums">513.63</td><td className="px-3 py-3 text-right tabular-nums">499.39</td><td className="px-3 py-3 text-right tabular-nums">551.25</td></tr>
              <tr key="Bangka Belitung"><td className="px-3 py-3 text-left font-medium">Bangka Belitung</td><td className="px-3 py-3 text-right tabular-nums">522.36</td><td className="px-3 py-3 text-right tabular-nums">498.44</td><td className="px-3 py-3 text-right tabular-nums">563.82</td></tr>
              <tr key="Sumatera Barat"><td className="px-3 py-3 text-left font-medium">Sumatera Barat</td><td className="px-3 py-3 text-right tabular-nums">506.27</td><td className="px-3 py-3 text-right tabular-nums">493.43</td><td className="px-3 py-3 text-right tabular-nums">539.28</td></tr>
              <tr key="Jawa Barat"><td className="px-3 py-3 text-left font-medium">Jawa Barat</td><td className="px-3 py-3 text-right tabular-nums">503.41</td><td className="px-3 py-3 text-right tabular-nums">491.61</td><td className="px-3 py-3 text-right tabular-nums">551.18</td></tr>
              <tr key="Kalimantan Selatan"><td className="px-3 py-3 text-left font-medium">Kalimantan Selatan</td><td className="px-3 py-3 text-right tabular-nums">505.38</td><td className="px-3 py-3 text-right tabular-nums">490.98</td><td className="px-3 py-3 text-right tabular-nums">546.86</td></tr>
              <tr key="Banten"><td className="px-3 py-3 text-left font-medium">Banten</td><td className="px-3 py-3 text-right tabular-nums">494.82</td><td className="px-3 py-3 text-right tabular-nums">488.55</td><td className="px-3 py-3 text-right tabular-nums">552.72</td></tr>
              <tr key="Sumatera Utara"><td className="px-3 py-3 text-left font-medium">Sumatera Utara</td><td className="px-3 py-3 text-right tabular-nums">471.79</td><td className="px-3 py-3 text-right tabular-nums">485.20</td><td className="px-3 py-3 text-right tabular-nums">536.04</td></tr>
              <tr key="Riau"><td className="px-3 py-3 text-left font-medium">Riau</td><td className="px-3 py-3 text-right tabular-nums">491.00</td><td className="px-3 py-3 text-right tabular-nums">484.95</td><td className="px-3 py-3 text-right tabular-nums">538.44</td></tr>
              <tr key="Kalimantan Utara"><td className="px-3 py-3 text-left font-medium">Kalimantan Utara</td><td className="px-3 py-3 text-right tabular-nums">501.42</td><td className="px-3 py-3 text-right tabular-nums">484.52</td><td className="px-3 py-3 text-right tabular-nums">551.12</td></tr>
              <tr key="Bengkulu"><td className="px-3 py-3 text-left font-medium">Bengkulu</td><td className="px-3 py-3 text-right tabular-nums">490.78</td><td className="px-3 py-3 text-right tabular-nums">483.34</td><td className="px-3 py-3 text-right tabular-nums">533.36</td></tr>
              <tr key="Aceh"><td className="px-3 py-3 text-left font-medium">Aceh</td><td className="px-3 py-3 text-right tabular-nums">469.52</td><td className="px-3 py-3 text-right tabular-nums">482.97</td><td className="px-3 py-3 text-right tabular-nums">534.28</td></tr>
              <tr key="Sumatera Selatan"><td className="px-3 py-3 text-left font-medium">Sumatera Selatan</td><td className="px-3 py-3 text-right tabular-nums">477.20</td><td className="px-3 py-3 text-right tabular-nums">482.48</td><td className="px-3 py-3 text-right tabular-nums">533.08</td></tr>
              <tr key="Jambi"><td className="px-3 py-3 text-left font-medium">Jambi</td><td className="px-3 py-3 text-right tabular-nums">480.04</td><td className="px-3 py-3 text-right tabular-nums">482.37</td><td className="px-3 py-3 text-right tabular-nums">533.25</td></tr>
              <tr key="Kalimantan Tengah"><td className="px-3 py-3 text-left font-medium">Kalimantan Tengah</td><td className="px-3 py-3 text-right tabular-nums">491.91</td><td className="px-3 py-3 text-right tabular-nums">481.84</td><td className="px-3 py-3 text-right tabular-nums">535.82</td></tr>
              <tr key="Sulawesi Selatan"><td className="px-3 py-3 text-left font-medium">Sulawesi Selatan</td><td className="px-3 py-3 text-right tabular-nums">474.59</td><td className="px-3 py-3 text-right tabular-nums">481.79</td><td className="px-3 py-3 text-right tabular-nums">531.87</td></tr>
              <tr key="Lampung"><td className="px-3 py-3 text-left font-medium">Lampung</td><td className="px-3 py-3 text-right tabular-nums">483.22</td><td className="px-3 py-3 text-right tabular-nums">480.36</td><td className="px-3 py-3 text-right tabular-nums">526.86</td></tr>
              <tr key="Kalimantan Barat"><td className="px-3 py-3 text-left font-medium">Kalimantan Barat</td><td className="px-3 py-3 text-right tabular-nums">489.02</td><td className="px-3 py-3 text-right tabular-nums">480.05</td><td className="px-3 py-3 text-right tabular-nums">532.70</td></tr>
              <tr key="Sulawesi Tenggara"><td className="px-3 py-3 text-left font-medium">Sulawesi Tenggara</td><td className="px-3 py-3 text-right tabular-nums">468.18</td><td className="px-3 py-3 text-right tabular-nums">478.42</td><td className="px-3 py-3 text-right tabular-nums">523.51</td></tr>
              <tr key="Nusa Tenggara Barat"><td className="px-3 py-3 text-left font-medium">Nusa Tenggara Barat</td><td className="px-3 py-3 text-right tabular-nums">465.52</td><td className="px-3 py-3 text-right tabular-nums">477.21</td><td className="px-3 py-3 text-right tabular-nums">528.11</td></tr>
              <tr key="Sulawesi Utara"><td className="px-3 py-3 text-left font-medium">Sulawesi Utara</td><td className="px-3 py-3 text-right tabular-nums">464.23</td><td className="px-3 py-3 text-right tabular-nums">477.15</td><td className="px-3 py-3 text-right tabular-nums">533.61</td></tr>
              <tr key="Sulawesi Barat"><td className="px-3 py-3 text-left font-medium">Sulawesi Barat</td><td className="px-3 py-3 text-right tabular-nums">457.32</td><td className="px-3 py-3 text-right tabular-nums">473.77</td><td className="px-3 py-3 text-right tabular-nums">514.49</td></tr>
              <tr key="Gorontalo"><td className="px-3 py-3 text-left font-medium">Gorontalo</td><td className="px-3 py-3 text-right tabular-nums">465.81</td><td className="px-3 py-3 text-right tabular-nums">473.06</td><td className="px-3 py-3 text-right tabular-nums">520.12</td></tr>
              <tr key="Sulawesi Tengah"><td className="px-3 py-3 text-left font-medium">Sulawesi Tengah</td><td className="px-3 py-3 text-right tabular-nums">465.32</td><td className="px-3 py-3 text-right tabular-nums">470.52</td><td className="px-3 py-3 text-right tabular-nums">517.29</td></tr>
              <tr key="Maluku"><td className="px-3 py-3 text-left font-medium">Maluku</td><td className="px-3 py-3 text-right tabular-nums">453.07</td><td className="px-3 py-3 text-right tabular-nums">468.92</td><td className="px-3 py-3 text-right tabular-nums">517.94</td></tr>
              <tr key="Maluku Utara"><td className="px-3 py-3 text-left font-medium">Maluku Utara</td><td className="px-3 py-3 text-right tabular-nums">441.64</td><td className="px-3 py-3 text-right tabular-nums">466.70</td><td className="px-3 py-3 text-right tabular-nums">514.67</td></tr>
              <tr key="Papua Barat Daya"><td className="px-3 py-3 text-left font-medium">Papua Barat Daya</td><td className="px-3 py-3 text-right tabular-nums">455.97</td><td className="px-3 py-3 text-right tabular-nums">466.45</td><td className="px-3 py-3 text-right tabular-nums">512.89</td></tr>
              <tr key="Papua Tengah"><td className="px-3 py-3 text-left font-medium">Papua Tengah</td><td className="px-3 py-3 text-right tabular-nums">459.90</td><td className="px-3 py-3 text-right tabular-nums">466.41</td><td className="px-3 py-3 text-right tabular-nums">516.86</td></tr>
              <tr key="Papua"><td className="px-3 py-3 text-left font-medium">Papua</td><td className="px-3 py-3 text-right tabular-nums">462.89</td><td className="px-3 py-3 text-right tabular-nums">466.13</td><td className="px-3 py-3 text-right tabular-nums">518.81</td></tr>
              <tr key="Papua Barat"><td className="px-3 py-3 text-left font-medium">Papua Barat</td><td className="px-3 py-3 text-right tabular-nums">451.51</td><td className="px-3 py-3 text-right tabular-nums">465.62</td><td className="px-3 py-3 text-right tabular-nums">515.91</td></tr>
              <tr key="Nusa Tenggara Timur"><td className="px-3 py-3 text-left font-medium">Nusa Tenggara Timur</td><td className="px-3 py-3 text-right tabular-nums">453.42</td><td className="px-3 py-3 text-right tabular-nums">463.71</td><td className="px-3 py-3 text-right tabular-nums">508.14</td></tr>
              <tr key="Papua Selatan"><td className="px-3 py-3 text-left font-medium">Papua Selatan</td><td className="px-3 py-3 text-right tabular-nums">452.79</td><td className="px-3 py-3 text-right tabular-nums">462.47</td><td className="px-3 py-3 text-right tabular-nums">504.76</td></tr>
              <tr key="Papua Pegunungan"><td className="px-3 py-3 text-left font-medium">Papua Pegunungan</td><td className="px-3 py-3 text-right tabular-nums">395.95</td><td className="px-3 py-3 text-right tabular-nums">452.28</td><td className="px-3 py-3 text-right tabular-nums">488.40</td></tr>
            </tbody></table></div>
                <p className="p-5 text-xs leading-5 text-muted">Dashboard national averages: Indonesian 500.29 · Mathematics 492.21 · English 547.96. Provincial figures originate from the official dashboard and are reproduced in the Target Lulus compilation; range calculations and ordering are the compiler’s analysis.</p>
              </section>
              <section className="rounded-3xl border border-[var(--line)] bg-white p-6"><h2 className="font-display text-2xl text-forest-deep">Sources &amp; methodological notes</h2>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
                  <li><a className="text-teal-deep underline underline-offset-4" href={dashboardUrl} target="_blank" rel="noreferrer">Official TKA Results Dashboard, Center for Educational Assessment, Ministry of Primary and Secondary Education.</a> Official data source underlying the provincial figures.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href={sourceUrl} target="_blank" rel="noreferrer">Target Lulus, “Statistik TKA 2026: Rata-rata Nilai SMA, SMP, SD, per Provinsi, dan Perbandingan 2025” (updated 26 December 2026).</a> Reference for the compiled provincial table and dashboard extraction notes. The range calculation and North Sumatra position refer to this table.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href="https://www.kemendikdasmen.go.id/siaran-pers/16720-hasil-tka-2026-meningkat-di-sebagian-besar-provinsi-bahasa-inggris-catat-capaian-tertinggi" target="_blank" rel="noreferrer">Ministry of Primary and Secondary Education press release, 23 December 2026.</a> National context, participation, and the intended use of TKA results.</li>
                </ol>
                <p className="mt-4 text-sm leading-6 text-muted">Limitations: provincial figures are aggregates across educational institution types as presented in the compilation. This is not an official Ministry ranking. Score differences do not explain causes and should not be used alone to assess a region’s education quality.</p>
              </section>
            </div>
            <aside className="lg:sticky lg:top-8 lg:self-start"><div className="rounded-3xl border border-[var(--line)] bg-white p-6"><h2 className="font-display text-2xl text-forest-deep">At a glance</h2><dl className="mt-5 divide-y divide-[var(--line)]">
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Coverage</dt><dd className="mt-1 font-medium text-forest-deep">38 provinces</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Score scale</dt><dd className="mt-1 font-medium text-forest-deep">200–800</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Indonesian range</dt><dd className="mt-1 font-medium text-forest-deep">182.45 points</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">North Sumatra · Math</dt><dd className="mt-1 font-medium text-forest-deep">485.20 · rank 13</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Data type</dt><dd className="mt-1 font-medium text-forest-deep">Aggregate across institution types</dd></div>
            </dl></div><p className="mt-5 text-sm leading-6 text-muted">Use these figures as a starting point for more detailed analysis, not as a label for a province’s education quality.</p></aside>
          </div>
        </div>
      </article><RelatedArticles currentPath={path} locale="en" /></main>
      <footer className="border-t border-[var(--line)] bg-white"><div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted md:px-8"><p>© 2026 {site.name}. Education &amp; Human Capital Insight.</p><Link href="/" className="text-teal-deep underline underline-offset-4">Back to home</Link></div></footer>
    </div>
  );
}
