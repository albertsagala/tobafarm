import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/id/artikel/profil-tka-2026-sumatera-utara/";
const enPath = "/articles/2026-tka-north-sumatra-profile/";
const title = "TKA 2026: Profil Capaian Sumatera Utara—Posisi Nasional dan Nilai per Mata Pelajaran";
const description = "Data TKA 2026 Sumatera Utara: posisi ke-18 pada kompilasi skor gabungan, serta nilai dan urutan provinsi per mata pelajaran dari kompilasi dashboard.";
const dashboardUrl = "https://tka.kemendikdasmen.go.id/hasiltka/";
const ministryUrl = "https://www.kemendikdasmen.go.id/siaran-pers/16720-hasil-tka-2026-meningkat-di-sebagian-besar-provinsi-bahasa-inggris-catat-capaian-tertinggi";
const aggregateSourceUrl = "https://www.kalderanews.com/2026/12/daftar-nilai-tka-sma-2026-di-38-provinsi-diy-peringkat-pertama/";
const subjectSourceUrl = "https://targetlulus.com/artikel/statistik-tka";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { id: path, en: enPath } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-29", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

const subjects = [
  { name: "Bahasa Indonesia", score: "471,79", national: "500,29", gap: "−28,50", rank: "22 dari 38" },
  { name: "Matematika", score: "485,20", national: "492,21", gap: "−7,01", rank: "13 dari 38" },
  { name: "Bahasa Inggris", score: "536,04", national: "547,96", gap: "−11,92", rank: "15 dari 38" },
];

export default function NorthSumatraTkaArticleId() {
  return (
    <div className="min-h-screen bg-cream-soft">
      <header className="border-b border-white/10 bg-navy"><div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8"><Link href="/id/" className="text-cream" aria-label="Beranda Toba Smart Farming"><Logo /></Link><LanguageSwitch locale="id" enHref={enPath} idHref={path} /><Link href="/id/#articles" className="rounded-full border border-teal/50 px-4 py-2 text-sm text-teal-bright transition hover:bg-teal/10">Semua artikel</Link></div></header>
      <main id="main"><article>
        <ArticleJsonLd headline={title} description={description} path={path} datePublished="2026-12-29" locale="id" />
        <section className="bg-navy text-cream"><div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-teal-bright">Pendidikan &amp; Sumber Daya Manusia · 29 Desember 2026</p>
          <h1 className="font-display mt-5 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">Ringkasan angka TKA 2026 untuk Sumatera Utara, dengan pembanding nasional dan catatan sumber agar setiap angka dapat ditelusuri.</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Redaksi Toba Smart Farming</span><span>TKA 2026 · Sumatera Utara</span></div>
        </div></section>
        <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
          <section className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Posisi skor gabungan</p><p className="font-display mt-2 text-3xl text-forest-deep">18 / 38</p><p className="mt-1 text-sm text-muted">kompilasi nilai gabungan provinsi</p></div>
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Skor gabungan tercatat</p><p className="font-display mt-2 text-3xl text-forest-deep">1.497,54</p><p className="mt-1 text-sm text-muted">tiga mata pelajaran wajib</p></div>
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Rerata Matematika</p><p className="font-display mt-2 text-3xl text-forest-deep">485,20</p><p className="mt-1 text-sm text-muted">urutan ke-13 dalam kompilasi per mata pelajaran</p></div>
          </section>
          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
              <section><h2 className="font-display text-3xl text-forest-deep">Posisi Sumatera Utara dalam kompilasi skor gabungan</h2>
                <p className="mt-4">Dalam daftar nilai gabungan tiga mata pelajaran wajib TKA 2026 untuk 38 provinsi yang dipublikasikan KalderaNews berdasarkan data Kemendikdasmen, Sumatera Utara tercantum pada urutan ke-18 dengan skor 1.497,54.</p>
                <p className="mt-4">Pada daftar yang sama, Kalimantan Barat berada satu posisi di atas Sumatera Utara dengan 1.500,11. Jambi berada satu posisi di bawahnya dengan 1.497,45. Selisih skor yang tercantum antara Sumatera Utara dan Jambi adalah 0,09 poin.</p>
                <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white"><table className="w-full min-w-[24rem] text-sm"><thead className="bg-forest-deep text-cream"><tr><th className="px-4 py-3 text-left">Urutan</th><th className="px-4 py-3 text-left">Provinsi</th><th className="px-4 py-3 text-right">Skor gabungan</th></tr></thead><tbody className="divide-y divide-[var(--line)]">
                  <tr><td className="px-4 py-3">17</td><td className="px-4 py-3">Kalimantan Barat</td><td className="px-4 py-3 text-right tabular-nums">1.500,11</td></tr>
                  <tr className="bg-teal/5 font-semibold"><td className="px-4 py-3">18</td><td className="px-4 py-3">Sumatera Utara</td><td className="px-4 py-3 text-right tabular-nums">1.497,54</td></tr>
                  <tr><td className="px-4 py-3">19</td><td className="px-4 py-3">Jambi</td><td className="px-4 py-3 text-right tabular-nums">1.497,45</td></tr>
                </tbody></table></div>
                <p className="mt-4">Sebagai pembanding, DI Yogyakarta tercatat pada urutan pertama dengan skor gabungan 1.740,73. Angka-angka ini merupakan urutan hasil pengolahan daftar skor gabungan yang dipublikasikan media, bukan penetapan peringkat resmi Kemendikdasmen.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Nilai Sumatera Utara per mata pelajaran</h2>
                <p className="mt-4">Kompilasi lain yang menyalin nilai rata-rata provinsi dari dashboard hasil TKA memuat rincian tiga mata pelajaran wajib untuk Sumatera Utara. Dengan mengurutkan 38 provinsi pada masing-masing kolom, posisi Sumatera Utara adalah sebagai berikut.</p>
                <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-white"><table className="w-full min-w-[35rem] text-sm"><thead className="bg-forest-deep text-cream"><tr><th className="px-3 py-3 text-left">Mata pelajaran</th><th className="px-3 py-3 text-right">Sumut</th><th className="px-3 py-3 text-right">Rerata nasional dashboard</th><th className="px-3 py-3 text-right">Selisih</th><th className="px-3 py-3 text-right">Urutan provinsi</th></tr></thead><tbody className="divide-y divide-[var(--line)]">
                  {subjects.map((item) => <tr key={item.name}><td className="px-3 py-3">{item.name}</td><td className="px-3 py-3 text-right tabular-nums">{item.score}</td><td className="px-3 py-3 text-right tabular-nums">{item.national}</td><td className="px-3 py-3 text-right tabular-nums">{item.gap}</td><td className="px-3 py-3 text-right">{item.rank}</td></tr>)}
                </tbody></table></div>
                <p className="mt-4">Dalam kompilasi tersebut, nilai Bahasa Indonesia Sumatera Utara berada pada urutan ke-22, Matematika urutan ke-13, dan Bahasa Inggris urutan ke-15 dari 38 provinsi. Selisih terhadap rerata nasional dashboard dihitung dari nilai provinsi dikurangi nilai nasional pada sumber kompilasi yang sama.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Dua jenis rekapitulasi, dua cara membaca</h2>
                <p className="mt-4">Skor gabungan 1.497,54 pada daftar peringkat dan tiga nilai mata pelajaran 471,79, 485,20, serta 536,04 pada kompilasi dashboard merupakan angka dari dua publikasi kompilasi yang berbeda. Jika tiga nilai mata pelajaran dari kompilasi dashboard dijumlahkan, hasilnya 1.493,03, bukan 1.497,54.</p>
                <p className="mt-4">Karena perbedaan tersebut belum dapat direkonsiliasi dari dokumen yang dirujuk, artikel ini tidak menggabungkan kedua set angka menjadi satu perhitungan. Posisi ke-18 hanya merujuk pada daftar skor gabungan KalderaNews; nilai dan urutan per mata pelajaran merujuk pada kompilasi dashboard Target Lulus. Keduanya ditampilkan terpisah agar sumber dan batas penggunaannya jelas.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Cakupan data</h2>
                <p className="mt-4">Kemendikdasmen mengumumkan hasil TKA 2026 untuk jenjang SMA, SMK, Madrasah Aliyah (MA), dan Madrasah Aliyah Kejuruan (MAK). Angka provinsi yang digunakan dalam kompilasi dashboard merupakan agregat lintas jenis satuan pendidikan sebagaimana disajikan sumber tersebut. Angka ini tidak boleh dibaca sebagai nilai khusus SMA negeri, SMA swasta, atau SMK secara terpisah.</p>
                <p className="mt-4">Rerata provinsi juga tidak menunjukkan sebaran nilai peserta, jumlah peserta pada tiap kelompok, ataupun variasi antarsekolah. Karena itu, data ini tidak cukup untuk menyimpulkan penyebab perbedaan nilai atau menilai mutu seluruh sekolah di suatu provinsi.</p>
              </section>
              <section className="border-t border-[var(--line)] pt-8"><h2 className="font-display text-3xl text-forest-deep">Ringkasan angka</h2>
                <ul className="mt-4 list-disc space-y-2 pl-6">
                  <li>Urutan Sumatera Utara pada daftar skor gabungan: ke-18 dari 38 provinsi; skor 1.497,54.</li>
                  <li>Bahasa Indonesia: 471,79; urutan ke-22 pada kompilasi nilai per mata pelajaran.</li>
                  <li>Matematika: 485,20; urutan ke-13.</li>
                  <li>Bahasa Inggris: 536,04; urutan ke-15.</li>
                </ul>
                <p className="mt-4 font-semibold text-forest-deep">Angka-angka di atas disajikan bersama sumber dan metode masing-masing. Perbedaan antarkompilasi tetap dicatat dan tidak ditutup-tutupi.</p>
              </section>
              <section className="rounded-3xl border border-[var(--line)] bg-white p-6"><h2 className="font-display text-2xl text-forest-deep">Sumber data</h2>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
                  <li><a className="text-teal-deep underline underline-offset-4" href={ministryUrl} target="_blank" rel="noreferrer">Kemendikdasmen, “Hasil TKA 2026 Meningkat di Sebagian Besar Provinsi, Bahasa Inggris Catat Capaian Tertinggi” (23 Desember 2026).</a> Sumber resmi mengenai jenjang, pengumuman, dan tujuan penggunaan hasil TKA.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href={dashboardUrl} target="_blank" rel="noreferrer">Dashboard Hasil TKA Kemendikdasmen.</a> Portal resmi hasil TKA.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href={aggregateSourceUrl} target="_blank" rel="noreferrer">KalderaNews, “Daftar Nilai TKA SMA 2026 di 38 Provinsi, DIY Peringkat Pertama” (28 Desember 2026).</a> Sumber daftar skor gabungan dan urutan 38 provinsi.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href={subjectSourceUrl} target="_blank" rel="noreferrer">Target Lulus, “Statistik TKA 2026: Rata-rata Nilai SMA, SMP, SD, per Provinsi, dan Perbandingan 2025”.</a> Kompilasi nilai provinsi per mata pelajaran yang ditranskripsikan dari dashboard; urutan per mata pelajaran dihitung ulang oleh redaksi.</li>
                </ol>
                <p className="mt-4 text-sm leading-6 text-muted">Catatan: artikel ini adalah penyajian data, bukan pemeringkatan resmi kementerian. Nilai dari kompilasi yang berbeda tidak dijumlahkan atau dipertukarkan.</p>
              </section>
            </div>
            <aside className="lg:sticky lg:top-8 lg:self-start"><div className="rounded-3xl border border-[var(--line)] bg-white p-6"><h2 className="font-display text-2xl text-forest-deep">Data utama</h2><dl className="mt-5 divide-y divide-[var(--line)]">
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Daftar skor gabungan</dt><dd className="mt-1 font-medium text-forest-deep">18 dari 38 · 1.497,54</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Bahasa Indonesia</dt><dd className="mt-1 font-medium text-forest-deep">471,79 · urutan 22</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Matematika</dt><dd className="mt-1 font-medium text-forest-deep">485,20 · urutan 13</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Bahasa Inggris</dt><dd className="mt-1 font-medium text-forest-deep">536,04 · urutan 15</dd></div>
            </dl></div><p className="mt-5 text-sm leading-6 text-muted">Setiap angka ditampilkan dengan rujukan kompilasi yang digunakan.</p></aside>
          </div>
        </div>
      </article><RelatedArticles currentPath={path} locale="id" /></main>
      <footer className="border-t border-[var(--line)] bg-white"><div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted md:px-8"><p>© 2026 {site.name}. Education &amp; Human Capital Insight.</p><Link href="/id/" className="text-teal-deep underline underline-offset-4">Kembali ke beranda</Link></div></footer>
    </div>
  );
}
