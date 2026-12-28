import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/id/artikel/potret-tka-sma-nasional-2026/";
const enPath = "/articles/tka-2026-national-sma-profile/";
const title = "TKA 2026: Angka yang Seharusnya Membuat Kita Berhenti Sejenak";
const description = "Membaca hasil Tes Kemampuan Akademik 2026 khusus SMA: Bahasa Inggris, Bahasa Indonesia, dan Matematika—serta pekerjaan rumah penguatan numerasi.";
const sourceUrl = "https://dikmendiksus.kemendikdasmen.go.id/read/berita/hasil-tka-2026-diumumkan-jadi-peta-penguatan-kompetensi-akademik-dan-vokasional-murid-sma-dan-smk";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { en: enPath, id: path } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-28", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

const scores = [
  { subject: "Bahasa Inggris", score: "565,26", note: "Tertinggi di antara tiga mata pelajaran wajib" },
  { subject: "Bahasa Indonesia", score: "518,64", note: "Di bawah Bahasa Inggris, di atas Matematika" },
  { subject: "Matematika", score: "495,08", note: "Terendah di antara tiga mata pelajaran wajib" },
];

export default function TkaNationalSmaArticleId() {
  return (
    <div className="min-h-screen bg-cream-soft">
      <header className="border-b border-white/10 bg-navy">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/id/" className="text-cream" aria-label="Beranda Toba Smart Farming"><Logo /></Link>
          <LanguageSwitch locale="id" enHref={enPath} idHref={path} />
          <Link href="/id/#articles" className="rounded-full border border-teal/50 px-4 py-2 text-sm text-teal-bright transition hover:bg-teal/10">Semua artikel</Link>
        </div>
      </header>
      <main id="main">
        <article>
          <ArticleJsonLd headline={title} description={description} path={path} datePublished="2026-12-28" locale="id" />
          <section className="bg-navy text-cream">
            <div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-teal-bright">Education &amp; Human Capital Insight · 28 Desember 2026</p>
              <h1 className="font-display mt-5 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">Hasil TKA nasional memberi lebih dari sekadar deretan nilai. Ia mengundang kita bertanya: apakah siswa telah dibekali kemampuan memahami informasi, bernalar, dan memecahkan persoalan?</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Redaksi Toba Smart Farming</span><span>Hasil nasional jenjang SMA</span></div>
            </div>
          </section>
          <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
            <section className="grid gap-4 sm:grid-cols-3">
              {scores.map((item) => <div key={item.subject} className="rounded-3xl bg-forest-deep p-6 text-cream"><p className="text-xs uppercase tracking-[0.18em] text-teal-bright">{item.subject}</p><p className="font-display mt-3 text-4xl tabular-nums">{item.score}</p><p className="mt-2 text-sm leading-6 text-cream/65">{item.note}</p></div>)}
            </section>
            <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
              <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Hasil nasional yang patut kita cermati</h2>
                  <p className="mt-4">Kementerian Pendidikan Dasar dan Menengah (Kemendikdasmen) mengumumkan hasil Tes Kemampuan Akademik (TKA) 2026 pada 23 Desember 2026. Dalam laporan khusus jenjang Sekolah Menengah Atas (SMA), Direktorat Jenderal Pendidikan Menengah dan Pendidikan Khusus mencatat rerata Bahasa Inggris sebesar 565,26, Bahasa Indonesia 518,64, dan Matematika 495,08.</p>
                  <p className="mt-4">Di antara tiga mata pelajaran wajib tersebut, Bahasa Inggris mencatat rerata tertinggi, sedangkan Matematika terendah. Selisih keduanya mencapai 70,18 poin, berdasarkan pengurangan dari angka yang dipublikasikan Direktorat. Ini merupakan sinyal yang layak dibahas—bukan vonis menyeluruh terhadap sekolah, guru, siswa, ataupun daerah.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Apa yang bisa kita baca dari angka ini?</h2>
                  <p className="mt-4">Pertama, capaian tiga mata pelajaran wajib memperlihatkan pola yang berbeda. Kedua, Matematika perlu mendapat perhatian karena memiliki rerata terendah di antara mata pelajaran wajib yang dilaporkan. Direktorat Jenderal juga menyampaikan bahwa capaian Bahasa Indonesia dan Matematika pada jenjang SMA masih memerlukan perhatian lebih lanjut. Sementara itu, Bahasa Inggris meningkat 109,55 poin dibandingkan tahun sebelumnya.</p>
                  <p className="mt-4">Angka-angka ini mengajak kita mengajukan pertanyaan yang lebih baik. Apakah siswa memperoleh cukup kesempatan untuk menjelaskan penalaran, menafsirkan informasi, menghubungkan konsep, dan memecahkan persoalan yang belum pernah ditemui? Apakah bahan ajar dan praktik pembelajaran membantu mereka menerapkan pengetahuan, bukan sekadar mengulang prosedur?</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Matematika bukan sekadar berhitung</h2>
                  <p className="mt-4">Dalam penjelasan publiknya, Direktorat menyoroti pentingnya kemampuan berpikir analitis, memahami informasi, dan memecahkan masalah. Pada Matematika, siswa perlu mengenali hubungan antarkonsep dan menerapkannya dalam persoalan kontekstual. Hal ini membutuhkan latihan memilih strategi dan menjelaskan alasan di baliknya—bukan hanya melakukan perhitungan.</p>
                  <p className="mt-4">Kemampuan numerasi juga dibutuhkan jauh di luar ruang ujian. Numerasi mendukung pengambilan keputusan sehari-hari, pendidikan lanjutan, sains, teknologi, bisnis, dan berbagai bidang pekerjaan. Penguatannya merupakan tanggung jawab bersama sekolah, guru, keluarga, pemerintah daerah, dan masyarakat.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Membaca hasil dengan konteks yang tepat</h2>
                  <p className="mt-4">Hasil TKA merupakan salah satu sumber informasi mengenai kompetensi akademik siswa. Hasil ini perlu dibaca bersama konteks sekolah, kesempatan belajar, partisipasi, dan bukti lainnya. Rata-rata nasional tidak menggambarkan setiap siswa dan tidak cukup untuk menjelaskan penyebab suatu capaian.</p>
                  <p className="mt-4">Artikel ini sengaja berfokus pada angka nasional jenjang SMA yang dipublikasikan secara terpisah oleh Direktorat Jenderal. Data SMA tidak dicampur dengan SMK, Madrasah Aliyah, atau jalur pendidikan lainnya. Artikel ini juga tidak menetapkan peringkat provinsi Sumatera Utara: perbandingan yang sahih membutuhkan dataset khusus SMA untuk seluruh provinsi dengan cakupan dan metode yang konsisten serta terverifikasi.</p>
                </section>
                <section className="border-t border-[var(--line)] pt-8">
                  <h2 className="font-display text-3xl text-forest-deep">Pertanyaan untuk langkah berikutnya</h2>
                  <p className="mt-4">Pertanyaan terpenting bukan sekadar mata pelajaran mana yang memperoleh nilai tertinggi atau terendah. Pertanyaan yang lebih penting adalah apa yang dapat dipelajari sekolah dan pemangku kepentingan pendidikan dari data ini—serta perbaikan apa yang akan dilakukan sesudahnya.</p>
                  <p className="mt-4">Bagi Sumatera Utara, potret nasional ini adalah titik awal. Langkah selanjutnya ialah memeriksa data SMA tingkat provinsi dan kabupaten/kota secara cermat, membandingkan data yang setara, dan mengidentifikasi wilayah yang paling membutuhkan dukungan. Sebelum angka-angka itu terverifikasi, klaim pemeringkatan sebaiknya tidak dimasukkan ke dalam artikel.</p>
                  <p className="mt-4 font-semibold text-forest-deep">Masa depan suatu daerah tidak hanya ditentukan oleh sumber daya yang dimilikinya hari ini, tetapi juga oleh kesempatan belajar yang dibangun bagi generasi berikutnya.</p>
                </section>
                <section className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">Sumber &amp; catatan</h2>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
                    <li><a className="text-teal-deep underline underline-offset-4" href={sourceUrl} target="_blank" rel="noreferrer">Direktorat Jenderal Pendidikan Menengah dan Pendidikan Khusus, “Hasil TKA 2026 Diumumkan, Jadi Peta Penguatan Kompetensi Akademik dan Vokasional Murid SMA dan SMK,” 24 Desember 2026.</a> Sumber angka rerata khusus SMA dan kenaikan Bahasa Inggris dibandingkan tahun sebelumnya.</li>
                    <li><a className="text-teal-deep underline underline-offset-4" href="https://tka.kemendikdasmen.go.id/hasiltka/" target="_blank" rel="noreferrer">Dashboard resmi hasil TKA, Kemendikdasmen.</a> Portal rujukan statistik TKA; filter dan cakupan data perlu diperiksa sebelum membuat perbandingan antardaerah.</li>
                  </ol>
                  <p className="mt-4 text-sm leading-6 text-muted">Catatan redaksi: selisih 70,18 poin dihitung dari rerata Bahasa Inggris dikurangi rerata Matematika yang dilaporkan. Artikel ini tidak menyatakan rerata gabungan tiga mata pelajaran maupun peringkat provinsi.</p>
                </section>
              </div>
              <aside className="lg:sticky lg:top-8 lg:self-start">
                <div className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">Ringkasan</h2>
                  <dl className="mt-5 divide-y divide-[var(--line)]">
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Asesmen</dt><dd className="mt-1 font-medium text-forest-deep">TKA 2026</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Jenjang</dt><dd className="mt-1 font-medium text-forest-deep">Sekolah Menengah Atas (SMA)</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Mata pelajaran wajib</dt><dd className="mt-1 font-medium text-forest-deep">Bahasa Indonesia, Inggris, Matematika</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Pengumuman</dt><dd className="mt-1 font-medium text-forest-deep">23 Desember 2026</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Cakupan artikel</dt><dd className="mt-1 font-medium text-forest-deep">Rerata nasional SMA saja</dd></div>
                  </dl>
                </div>
                <p className="mt-5 text-sm leading-6 text-muted">TKA merupakan sinyal asesmen dan bahan refleksi. Hasilnya bukan satu-satunya ukuran mutu pendidikan.</p>
              </aside>
            </div>
          </div>
        </article>
        <RelatedArticles currentPath={path} locale="id" />
      </main>
      <footer className="border-t border-[var(--line)] bg-white"><div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted md:px-8"><p>© 2026 {site.name}. Education &amp; Human Capital Insight.</p><Link href="/id/" className="text-teal-deep underline underline-offset-4">Kembali ke beranda</Link></div></footer>
    </div>
  );
}
