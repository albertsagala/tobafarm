import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/id/artikel/tka-sma-vs-smk-2026/";
const enPath = "/articles/2026-tka-sma-vs-smk/";
const title = "SMA vs SMK: Apa yang Diungkap Hasil TKA 2026 tentang Kesenjangan Kompetensi?";
const description = "Membandingkan hasil TKA 2026 SMA dan SMK pada Bahasa Indonesia, Bahasa Inggris, dan Matematika—serta membaca maknanya bagi pendidikan akademik dan vokasi.";
const sourceUrl = "https://dikmendiksus.kemendikdasmen.go.id/read/berita/hasil-tka-2026-diumumkan-jadi-peta-penguatan-kompetensi-akademik-dan-vokasional-murid-sma-dan-smk";
const dashboardUrl = "https://tka.kemendikdasmen.go.id/hasiltka/";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { en: enPath, id: path } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-28", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

const comparison = [
  { subject: "Bahasa Indonesia", sma: "518,64", smk: "485,93", gap: "32,71" },
  { subject: "Bahasa Inggris", sma: "565,26", smk: "532,37", gap: "32,89" },
  { subject: "Matematika", sma: "495,08", smk: "493,33", gap: "1,75" },
];

export default function TkaSmaVsSmkArticleId() {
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
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">SMA dan SMK memiliki misi pendidikan yang berbeda. Namun, keduanya tetap membutuhkan fondasi literasi, numerasi, komunikasi, dan kemampuan memecahkan masalah. Apa yang dapat kita pelajari dari hasil TKA 2026?</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Redaksi Toba Smart Farming</span><span>Perbandingan nasional SMA dan SMK</span></div>
            </div>
          </section>
          <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
            <section className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white">
              <div className="grid grid-cols-4 bg-forest-deep px-5 py-4 text-xs font-semibold uppercase tracking-wide text-cream sm:grid-cols-4">
                <span className="col-span-1">Mata pelajaran</span><span className="text-right">SMA</span><span className="text-right">SMK</span><span className="text-right">Selisih</span>
              </div>
              {comparison.map((item) => <div key={item.subject} className="grid grid-cols-4 items-center border-t border-[var(--line)] px-5 py-5 text-sm sm:text-base"><span className="font-medium text-forest-deep">{item.subject}</span><span className="text-right tabular-nums">{item.sma}</span><span className="text-right tabular-nums">{item.smk}</span><span className="text-right font-semibold tabular-nums text-teal-deep">{item.gap}</span></div>)}
              <p className="px-5 pb-5 text-xs leading-5 text-muted">Rerata skor TKA 2026 yang dilaporkan Ditjen Pendidikan Menengah dan Pendidikan Khusus. Selisih dihitung dari skor SMA dikurangi skor SMK.</p>
            </section>
            <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
              <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Dua jalur pendidikan, satu fondasi penting</h2>
                  <p className="mt-4">Sekolah Menengah Atas (SMA) dan Sekolah Menengah Kejuruan (SMK) dirancang dengan orientasi yang tidak sepenuhnya sama. SMA memberi ruang lebih besar bagi penguatan akademik dan persiapan studi lanjut. SMK menyiapkan peserta didik melalui kompetensi keahlian dan pembelajaran yang dekat dengan kebutuhan dunia kerja.</p>
                  <p className="mt-4">Perbedaan misi itu tidak berarti salah satu jalur boleh mengabaikan kemampuan dasar. Di perguruan tinggi maupun tempat kerja, seseorang tetap perlu memahami bacaan, mengolah informasi, berkomunikasi, menggunakan angka, dan menyelesaikan masalah. Karena itu, hasil Tes Kemampuan Akademik (TKA) dapat menjadi salah satu bahan refleksi untuk melihat fondasi akademik siswa di kedua jalur.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Apa yang ditunjukkan angka nasional?</h2>
                  <p className="mt-4">Dalam publikasi 24 Desember 2026, Direktorat Jenderal Pendidikan Menengah dan Pendidikan Khusus Kemendikdasmen melaporkan rerata TKA SMA sebesar 518,64 untuk Bahasa Indonesia, 565,26 untuk Bahasa Inggris, dan 495,08 untuk Matematika. Pada SMK, reratanya masing-masing 485,93, 532,37, dan 493,33.</p>
                  <p className="mt-4">Dengan demikian, selisih SMA dan SMK mencapai 32,71 poin pada Bahasa Indonesia dan 32,89 poin pada Bahasa Inggris. Pada Matematika, jaraknya hanya 1,75 poin. Pola ini lebih menarik daripada sekadar menyatakan satu jenjang lebih unggul: jarak capaian tidak sama pada setiap mata pelajaran.</p>
                  <p className="mt-4">Angka tersebut merupakan rerata kelompok nasional, bukan gambaran setiap siswa atau setiap sekolah. Rerata juga tidak menjelaskan dengan sendirinya penyebab perbedaan. Faktor kesempatan belajar, komposisi peserta, dukungan sekolah, pengalaman belajar, dan konteks wilayah perlu diteliti sebelum menarik kesimpulan sebab-akibat.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Mengapa selisih pada Matematika begitu kecil?</h2>
                  <p className="mt-4">Pada Matematika, rerata SMA dan SMK hampir berimpit. Selisih 1,75 poin menunjukkan bahwa dalam hasil agregat yang dipublikasikan, capaian dua jenjang relatif berdekatan. Ini dapat menjadi pengingat bahwa numerasi bukan kebutuhan eksklusif jalur akademik. Siswa SMK memerlukannya untuk membaca ukuran dan toleransi, menghitung biaya, memahami data produksi, mengendalikan kualitas, serta mengambil keputusan teknis.</p>
                  <p className="mt-4">Namun, kita tidak boleh membaca kedekatan skor sebagai bukti bahwa kemampuan matematika seluruh siswa SMA dan SMK sama. Rata-rata dapat menyembunyikan variasi antarsekolah, program keahlian, dan wilayah. Analisis lebih rinci tetap diperlukan.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Literasi juga merupakan kompetensi vokasional</h2>
                  <p className="mt-4">Selisih yang lebih lebar pada Bahasa Indonesia dan Bahasa Inggris patut menjadi bahan diskusi. Di tempat kerja, kemampuan membaca instruksi, memahami standar keselamatan, menulis laporan, menyampaikan temuan, dan berkomunikasi dengan pelanggan merupakan bagian dari profesionalisme. Bahasa Inggris juga dapat membantu pekerja mengakses manual, dokumentasi teknis, pelatihan, dan pengetahuan baru.</p>
                  <p className="mt-4">Ini bukan alasan untuk mengubah SMK menjadi SMA. Justru sebaliknya: pembelajaran literasi akan lebih bermakna ketika dihubungkan dengan konteks keahlian. Siswa tata boga dapat membaca resep dan standar sanitasi; siswa teknik dapat menafsirkan manual; siswa pertanian dapat memahami label input, data cuaca, dan panduan budidaya. Kompetensi bahasa tumbuh kuat ketika digunakan untuk menyelesaikan persoalan nyata.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">TKA bukan ukuran tunggal keberhasilan SMK</h2>
                  <p className="mt-4">Keberhasilan pendidikan vokasi tidak cukup dinilai dari tiga mata pelajaran wajib. Kompetensi praktik, kualitas pembelajaran berbasis proyek, pengalaman magang, sertifikasi, keselamatan kerja, kemitraan industri, serta transisi lulusan ke pekerjaan atau wirausaha juga penting. TKA memberi informasi tentang sebagian fondasi akademik, bukan keseluruhan kompetensi vokasional.</p>
                  <p className="mt-4">Direktorat juga menekankan bahwa keterampilan vokasional perlu terintegrasi dengan literasi, numerasi, komunikasi, dan pemecahan masalah. Contoh pembelajaran vokasi yang disampaikan dalam publikasi resmi menunjukkan bahwa siswa perlu menganalisis kebutuhan, mengidentifikasi penyebab masalah, mempertimbangkan alternatif, dan menentukan langkah perbaikan. Itulah perpaduan pengetahuan, keterampilan, dan penalaran.</p>
                </section>
                <section>
                  <h2 className="font-display text-3xl text-forest-deep">Apa yang sebaiknya dilakukan sekolah?</h2>
                  <p className="mt-4">Pertama, gunakan hasil asesmen untuk menemukan kompetensi yang perlu diperkuat, bukan untuk memberi stigma kepada siswa atau sekolah. Kedua, hubungkan literasi dan numerasi dengan bidang pembelajaran. Ketiga, berikan lebih banyak kesempatan bagi siswa untuk menjelaskan alasan, membaca data, menguji solusi, dan merefleksikan hasil kerja. Keempat, evaluasi kemajuan dengan beberapa sumber bukti, termasuk asesmen kelas dan demonstrasi keterampilan praktik.</p>
                  <p className="mt-4">Bagi pemerintah daerah, perbandingan nasional sebaiknya menjadi pintu masuk untuk memeriksa data sekolah dan wilayah secara lebih rinci. Dukungan guru, bahan ajar, fasilitas praktik, serta kemitraan dunia kerja perlu disesuaikan dengan kebutuhan yang ditemukan, bukan ditentukan hanya dari satu angka rata-rata.</p>
                </section>
                <section className="border-t border-[var(--line)] pt-8">
                  <h2 className="font-display text-3xl text-forest-deep">Kesimpulan: bukan SMA melawan SMK</h2>
                  <p className="mt-4">Hasil TKA 2026 memperlihatkan bahwa rerata SMA lebih tinggi daripada SMK pada tiga mata pelajaran wajib yang dilaporkan, tetapi besarnya selisih berbeda: sekitar 33 poin pada dua mata pelajaran bahasa dan kurang dari 2 poin pada Matematika. Temuan ini mengundang pertanyaan tentang bagaimana fondasi akademik dibangun di setiap jalur pendidikan.</p>
                  <p className="mt-4">Kita tidak sedang mencari pemenang antara SMA dan SMK. Indonesia membutuhkan keduanya. Tantangannya adalah memastikan lulusan SMA memiliki kemampuan bernalar dan fondasi akademik yang kuat, sementara lulusan SMK memiliki keterampilan teknis yang ditopang literasi, numerasi, komunikasi, dan kemampuan memecahkan masalah.</p>
                  <p className="mt-4 font-semibold text-forest-deep">Pendidikan yang kuat bukan memilih antara pengetahuan dan keterampilan. Pendidikan yang kuat menghubungkan keduanya.</p>
                </section>
                <section className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">Sumber &amp; catatan metodologis</h2>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
                    <li><a className="text-teal-deep underline underline-offset-4" href={sourceUrl} target="_blank" rel="noreferrer">Direktorat Jenderal Pendidikan Menengah dan Pendidikan Khusus, Kemendikdasmen, “Hasil TKA 2026 Diumumkan, Jadi Peta Penguatan Kompetensi Akademik dan Vokasional Murid SMA dan SMK,” 24 Desember 2026.</a> Sumber utama seluruh rerata SMA dan SMK serta arahan penguatan kompetensi akademik dan vokasional.</li>
                    <li><a className="text-teal-deep underline underline-offset-4" href={dashboardUrl} target="_blank" rel="noreferrer">Dashboard resmi hasil TKA, Kemendikdasmen.</a> Portal untuk menelusuri hasil asesmen; periksa cakupan dan filter sebelum melakukan analisis wilayah atau sekolah.</li>
                  </ol>
                  <p className="mt-4 text-sm leading-6 text-muted">Catatan: selisih dihitung dengan mengurangkan rerata SMK dari rerata SMA untuk mata pelajaran yang sama. Artikel ini tidak menyimpulkan sebab-akibat, tidak membuat peringkat sekolah, dan tidak menyamakan TKA dengan pengukuran seluruh kompetensi vokasional.</p>
                </section>
              </div>
              <aside className="lg:sticky lg:top-8 lg:self-start">
                <div className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">Ringkasan</h2>
                  <dl className="mt-5 divide-y divide-[var(--line)]">
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Asesmen</dt><dd className="mt-1 font-medium text-forest-deep">TKA 2026</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Cakupan</dt><dd className="mt-1 font-medium text-forest-deep">Rerata nasional SMA dan SMK</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Selisih bahasa</dt><dd className="mt-1 font-medium text-forest-deep">32,71–32,89 poin</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Selisih Matematika</dt><dd className="mt-1 font-medium text-forest-deep">1,75 poin</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Pengumuman</dt><dd className="mt-1 font-medium text-forest-deep">24 Desember 2026</dd></div>
                  </dl>
                </div>
                <p className="mt-5 text-sm leading-6 text-muted">TKA merupakan salah satu sumber informasi tentang kompetensi akademik. Keberhasilan pendidikan vokasi membutuhkan bukti tambahan tentang keterampilan praktik dan kesiapan kerja.</p>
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
