import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/id/artikel/peta-tka-2026-kesenjangan-antarprovinsi/";
const enPath = "/articles/2026-tka-provincial-gap/";
const title = "Peta TKA 2026: Jarak 182 Poin Antarprovinsi—Apa Artinya bagi Pendidikan Indonesia?";
const description = "Membaca sebaran hasil TKA 2026 di 38 provinsi, menyoroti posisi Sumatera Utara, dan memahami mengapa angka provinsi harus dibaca dengan hati-hati.";
const dashboardUrl = "https://tka.kemendikdasmen.go.id/hasiltka/";
const sourceUrl = "https://targetlulus.com/artikel/statistik-tka";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { en: enPath, id: path } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-28", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export default function TkaProvincialGapId() {
  return (
    <div className="min-h-screen bg-cream-soft">
      <header className="border-b border-white/10 bg-navy"><div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8"><Link href="/id/" className="text-cream" aria-label="Beranda Toba Smart Farming"><Logo /></Link><LanguageSwitch locale="id" enHref={enPath} idHref={path} /><Link href="/id/#articles" className="rounded-full border border-teal/50 px-4 py-2 text-sm text-teal-bright transition hover:bg-teal/10">Semua artikel</Link></div></header>
      <main id="main"><article>
        <ArticleJsonLd headline={title} description={description} path={path} datePublished="2026-12-28" locale="id" />
        <section className="bg-navy text-cream"><div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-teal-bright">Education &amp; Human Capital Insight · 28 Desember 2026</p>
          <h1 className="font-display mt-5 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">Dari DI Yogyakarta hingga Papua Pegunungan, hasil TKA memperlihatkan rentang capaian yang lebar. Tetapi apakah perbedaan skor otomatis berarti perbedaan mutu pendidikan? Mari membaca datanya lebih cermat.</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Redaksi Toba Smart Farming</span><span>38 provinsi · TKA 2026</span></div>
        </div></section>
        <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
          <section className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Rentang Bahasa Indonesia</p><p className="font-display mt-2 text-3xl text-forest-deep">182,45</p><p className="mt-1 text-sm text-muted">poin antara nilai tertinggi dan terendah</p></div>
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Matematika tertinggi</p><p className="font-display mt-2 text-3xl text-forest-deep">541,08</p><p className="mt-1 text-sm text-muted">DI Yogyakarta</p></div>
            <div className="rounded-3xl border border-[var(--line)] bg-white p-6"><p className="text-xs uppercase tracking-wide text-muted">Sumatera Utara</p><p className="font-display mt-2 text-3xl text-forest-deep">485,20</p><p className="mt-1 text-sm text-muted">rerata Matematika</p></div>
          </section>
          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
              <section><h2 className="font-display text-3xl text-forest-deep">Satu peta, banyak cerita pendidikan</h2>
                <p className="mt-4">Hasil Tes Kemampuan Akademik (TKA) 2026 memberi gambaran capaian akademik murid pada skala nasional. Ketika data dibaca per provinsi, muncul rentang nilai yang patut diperhatikan. Pada Bahasa Indonesia, rerata provinsi tertinggi tercatat di DI Yogyakarta sebesar 578,40, sedangkan yang terendah di Papua Pegunungan sebesar 395,95. Selisih keduanya mencapai 182,45 poin.</p>
                <p className="mt-4">Angka ini menarik perhatian, tetapi bukan vonis terhadap sekolah, guru, murid, atau pemerintah daerah. Skor agregat adalah sinyal untuk mengajukan pertanyaan lebih baik: apakah kesempatan belajar sudah merata? Apakah dukungan guru, akses bahan bacaan, fasilitas, konektivitas, dan lingkungan belajar sudah memadai? Data TKA sendiri tidak menjawab seluruh pertanyaan tersebut.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Apa yang terlihat dari tiga mata pelajaran wajib?</h2>
                <p className="mt-4">DI Yogyakarta mencatat rerata tertinggi pada Bahasa Indonesia (578,40) dan Matematika (541,08). DKI Jakarta berada di posisi tertinggi untuk Bahasa Inggris dengan 627,47. Pada sisi lain, Papua Pegunungan memiliki rerata terendah pada ketiga mata pelajaran dalam tabel provinsi yang dihimpun dari dashboard resmi: 395,95 untuk Bahasa Indonesia, 452,28 untuk Matematika, dan 488,40 untuk Bahasa Inggris.</p>
                <p className="mt-4">Tidak semua provinsi memiliki pola yang sama. Kepulauan Riau, misalnya, berada di posisi ketiga untuk rerata Matematika (505,72), sedangkan Sumatera Utara berada di posisi ke-13 berdasarkan urutan Matematika yang dihitung dari 38 provinsi. Ini menunjukkan bahwa peta capaian dapat berbeda menurut mata pelajaran; satu angka tidak cukup untuk menggambarkan keseluruhan kondisi pendidikan suatu daerah.</p>
                <p className="mt-4">Secara nasional, rerata dashboard yang dikutip dalam kompilasi data adalah 500,29 untuk Bahasa Indonesia, 492,21 untuk Matematika, dan 547,96 untuk Bahasa Inggris. Angka dashboard ini sedikit berbeda dari angka siaran pers Kemendikdasmen karena basis peserta atau agregasi yang digunakan tidak sepenuhnya sama. Karena itu, perbandingan di artikel ini menggunakan satu set data dashboard secara konsisten.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Bagaimana posisi Sumatera Utara?</h2>
                <p className="mt-4">Dalam data yang sama, Sumatera Utara mencatat 471,79 pada Bahasa Indonesia, 485,20 pada Matematika, dan 536,04 pada Bahasa Inggris. Untuk Matematika, posisinya berada di urutan ke-13 dari 38 provinsi; nilainya sedikit di bawah rerata dashboard nasional 492,21.</p>
                <p className="mt-4">Pembacaan ini dapat menjadi titik awal diskusi pendidikan di Sumatera Utara, bukan kesimpulan bahwa seluruh sekolah di provinsi ini memiliki kondisi yang sama. Perlu ditelusuri lebih lanjut variasi antarkabupaten/kota, jenis satuan pendidikan, latar belakang peserta, ketersediaan guru, dan sumber daya belajar. Analisis kabupaten/kota akan menjadi pembahasan lanjutan setelah peta provinsi ini.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Mengapa peringkat harus dibaca hati-hati?</h2>
                <p className="mt-4">Pertama, angka provinsi dalam kompilasi dashboard mencakup gabungan berbagai jenis satuan pendidikan, bukan hanya SMA atau hanya SMK. Komposisi SMA, SMK, MA, dan jalur pendidikan lain dapat berbeda antardaerah. Perbedaan komposisi tersebut dapat memengaruhi rerata agregat.</p>
                <p className="mt-4">Kedua, jarak yang sangat kecil antara dua provinsi yang berdekatan dalam tabel tidak otomatis menunjukkan perbedaan mutu yang bermakna. Rata-rata tidak menunjukkan sebaran nilai, tingkat ketidakpastian, ataupun konteks peserta. Urutan juga dapat berubah jika indikator atau kelompok peserta yang dipilih berbeda.</p>
                <p className="mt-4">Ketiga, TKA merupakan asesmen kompetensi akademik, bukan evaluasi menyeluruh terhadap kualitas sekolah. Ia tidak secara langsung mengukur seluruh aspek karakter, kreativitas, keterampilan praktik, kualitas pengajaran, atau kesiapan kerja. Karena itu, hasil TKA sebaiknya dipakai sebagai salah satu bahan refleksi dan perbaikan pembelajaran.</p>
              </section>
              <section><h2 className="font-display text-3xl text-forest-deep">Dari angka menuju tindakan</h2>
                <p className="mt-4">Pemerintah daerah dan sekolah dapat menggunakan temuan ini untuk menyusun pertanyaan diagnostik: kompetensi mana yang perlu diperkuat? Kelompok murid mana yang membutuhkan dukungan tambahan? Apakah pembelajaran literasi dan numerasi sudah terhubung dengan konteks kehidupan dan pekerjaan? Apakah guru memiliki bahan ajar dan kesempatan pengembangan profesional yang memadai?</p>
                <p className="mt-4">Langkah berikutnya bukan sekadar mengejar posisi dalam tabel, melainkan memperbaiki fondasi belajar. Sekolah dapat memperbanyak kegiatan membaca kritis, interpretasi data, pemecahan masalah kontekstual, serta umpan balik formatif. Pemerintah daerah dapat menggabungkan hasil TKA dengan data pendidikan lain sebelum menentukan prioritas intervensi.</p>
              </section>
              <section className="border-t border-[var(--line)] pt-8"><h2 className="font-display text-3xl text-forest-deep">Kesimpulan: peta untuk memahami, bukan menghakimi</h2>
                <p className="mt-4">Sebaran hasil TKA 2026 memperlihatkan perbedaan rerata antarprovinsi yang cukup lebar, terutama pada Bahasa Indonesia. DI Yogyakarta dan DKI Jakarta menonjol pada sejumlah indikator, sementara Papua Pegunungan berada pada posisi terendah dalam ketiga mata pelajaran wajib pada tabel yang dirujuk. Sumatera Utara berada di kelompok tengah untuk Matematika.</p>
                <p className="mt-4">Namun, peta ini tidak boleh menjadi daftar juara dan pecundang. Nilai agregat membantu menunjukkan di mana pertanyaan perlu diajukan dan data lanjutan perlu dibuka. Tujuan akhirnya bukan mempermalukan daerah, melainkan memastikan setiap anak—di mana pun tinggal dan apa pun jenis sekolahnya—mendapat kesempatan belajar yang bermutu.</p>
                <p className="mt-4 font-semibold text-forest-deep">Perbedaan angka seharusnya mendorong pemerataan kesempatan belajar, bukan pelabelan.</p>
              </section>
              <section className="overflow-hidden rounded-3xl border border-[var(--line)] bg-white">
                <div className="p-6"><h2 className="font-display text-2xl text-forest-deep">Data 38 provinsi</h2><p className="mt-2 text-sm leading-6 text-muted">Rerata skor TKA 2026, skala 200–800. Tabel diurutkan mengikuti urutan Matematika dalam kompilasi sumber; bukan peringkat resmi yang diterbitkan Kemendikdasmen.</p></div>
                <div className="overflow-x-auto"><table className="w-full min-w-[34rem] border-collapse text-sm"><thead className="bg-forest-deep text-cream"><tr><th className="px-3 py-3 text-left">Provinsi</th><th className="px-3 py-3 text-right">B. Indonesia</th><th className="px-3 py-3 text-right">Matematika</th><th className="px-3 py-3 text-right">B. Inggris</th></tr></thead><tbody className="divide-y divide-[var(--line)]">
              <tr key="DI Yogyakarta"><td className="px-3 py-3 text-left font-medium">DI Yogyakarta</td><td className="px-3 py-3 text-right tabular-nums">578,40</td><td className="px-3 py-3 text-right tabular-nums">541,08</td><td className="px-3 py-3 text-right tabular-nums">608,28</td></tr>
              <tr key="DKI Jakarta"><td className="px-3 py-3 text-left font-medium">DKI Jakarta</td><td className="px-3 py-3 text-right tabular-nums">558,82</td><td className="px-3 py-3 text-right tabular-nums">524,94</td><td className="px-3 py-3 text-right tabular-nums">627,47</td></tr>
              <tr key="Kepulauan Riau"><td className="px-3 py-3 text-left font-medium">Kepulauan Riau</td><td className="px-3 py-3 text-right tabular-nums">529,89</td><td className="px-3 py-3 text-right tabular-nums">505,72</td><td className="px-3 py-3 text-right tabular-nums">589,33</td></tr>
              <tr key="Jawa Tengah"><td className="px-3 py-3 text-left font-medium">Jawa Tengah</td><td className="px-3 py-3 text-right tabular-nums">524,26</td><td className="px-3 py-3 text-right tabular-nums">504,99</td><td className="px-3 py-3 text-right tabular-nums">554,34</td></tr>
              <tr key="Kalimantan Timur"><td className="px-3 py-3 text-left font-medium">Kalimantan Timur</td><td className="px-3 py-3 text-right tabular-nums">526,08</td><td className="px-3 py-3 text-right tabular-nums">500,96</td><td className="px-3 py-3 text-right tabular-nums">577,90</td></tr>
              <tr key="Bali"><td className="px-3 py-3 text-left font-medium">Bali</td><td className="px-3 py-3 text-right tabular-nums">519,14</td><td className="px-3 py-3 text-right tabular-nums">499,85</td><td className="px-3 py-3 text-right tabular-nums">574,87</td></tr>
              <tr key="Jawa Timur"><td className="px-3 py-3 text-left font-medium">Jawa Timur</td><td className="px-3 py-3 text-right tabular-nums">513,63</td><td className="px-3 py-3 text-right tabular-nums">499,39</td><td className="px-3 py-3 text-right tabular-nums">551,25</td></tr>
              <tr key="Bangka Belitung"><td className="px-3 py-3 text-left font-medium">Bangka Belitung</td><td className="px-3 py-3 text-right tabular-nums">522,36</td><td className="px-3 py-3 text-right tabular-nums">498,44</td><td className="px-3 py-3 text-right tabular-nums">563,82</td></tr>
              <tr key="Sumatera Barat"><td className="px-3 py-3 text-left font-medium">Sumatera Barat</td><td className="px-3 py-3 text-right tabular-nums">506,27</td><td className="px-3 py-3 text-right tabular-nums">493,43</td><td className="px-3 py-3 text-right tabular-nums">539,28</td></tr>
              <tr key="Jawa Barat"><td className="px-3 py-3 text-left font-medium">Jawa Barat</td><td className="px-3 py-3 text-right tabular-nums">503,41</td><td className="px-3 py-3 text-right tabular-nums">491,61</td><td className="px-3 py-3 text-right tabular-nums">551,18</td></tr>
              <tr key="Kalimantan Selatan"><td className="px-3 py-3 text-left font-medium">Kalimantan Selatan</td><td className="px-3 py-3 text-right tabular-nums">505,38</td><td className="px-3 py-3 text-right tabular-nums">490,98</td><td className="px-3 py-3 text-right tabular-nums">546,86</td></tr>
              <tr key="Banten"><td className="px-3 py-3 text-left font-medium">Banten</td><td className="px-3 py-3 text-right tabular-nums">494,82</td><td className="px-3 py-3 text-right tabular-nums">488,55</td><td className="px-3 py-3 text-right tabular-nums">552,72</td></tr>
              <tr key="Sumatera Utara"><td className="px-3 py-3 text-left font-medium">Sumatera Utara</td><td className="px-3 py-3 text-right tabular-nums">471,79</td><td className="px-3 py-3 text-right tabular-nums">485,20</td><td className="px-3 py-3 text-right tabular-nums">536,04</td></tr>
              <tr key="Riau"><td className="px-3 py-3 text-left font-medium">Riau</td><td className="px-3 py-3 text-right tabular-nums">491,00</td><td className="px-3 py-3 text-right tabular-nums">484,95</td><td className="px-3 py-3 text-right tabular-nums">538,44</td></tr>
              <tr key="Kalimantan Utara"><td className="px-3 py-3 text-left font-medium">Kalimantan Utara</td><td className="px-3 py-3 text-right tabular-nums">501,42</td><td className="px-3 py-3 text-right tabular-nums">484,52</td><td className="px-3 py-3 text-right tabular-nums">551,12</td></tr>
              <tr key="Bengkulu"><td className="px-3 py-3 text-left font-medium">Bengkulu</td><td className="px-3 py-3 text-right tabular-nums">490,78</td><td className="px-3 py-3 text-right tabular-nums">483,34</td><td className="px-3 py-3 text-right tabular-nums">533,36</td></tr>
              <tr key="Aceh"><td className="px-3 py-3 text-left font-medium">Aceh</td><td className="px-3 py-3 text-right tabular-nums">469,52</td><td className="px-3 py-3 text-right tabular-nums">482,97</td><td className="px-3 py-3 text-right tabular-nums">534,28</td></tr>
              <tr key="Sumatera Selatan"><td className="px-3 py-3 text-left font-medium">Sumatera Selatan</td><td className="px-3 py-3 text-right tabular-nums">477,20</td><td className="px-3 py-3 text-right tabular-nums">482,48</td><td className="px-3 py-3 text-right tabular-nums">533,08</td></tr>
              <tr key="Jambi"><td className="px-3 py-3 text-left font-medium">Jambi</td><td className="px-3 py-3 text-right tabular-nums">480,04</td><td className="px-3 py-3 text-right tabular-nums">482,37</td><td className="px-3 py-3 text-right tabular-nums">533,25</td></tr>
              <tr key="Kalimantan Tengah"><td className="px-3 py-3 text-left font-medium">Kalimantan Tengah</td><td className="px-3 py-3 text-right tabular-nums">491,91</td><td className="px-3 py-3 text-right tabular-nums">481,84</td><td className="px-3 py-3 text-right tabular-nums">535,82</td></tr>
              <tr key="Sulawesi Selatan"><td className="px-3 py-3 text-left font-medium">Sulawesi Selatan</td><td className="px-3 py-3 text-right tabular-nums">474,59</td><td className="px-3 py-3 text-right tabular-nums">481,79</td><td className="px-3 py-3 text-right tabular-nums">531,87</td></tr>
              <tr key="Lampung"><td className="px-3 py-3 text-left font-medium">Lampung</td><td className="px-3 py-3 text-right tabular-nums">483,22</td><td className="px-3 py-3 text-right tabular-nums">480,36</td><td className="px-3 py-3 text-right tabular-nums">526,86</td></tr>
              <tr key="Kalimantan Barat"><td className="px-3 py-3 text-left font-medium">Kalimantan Barat</td><td className="px-3 py-3 text-right tabular-nums">489,02</td><td className="px-3 py-3 text-right tabular-nums">480,05</td><td className="px-3 py-3 text-right tabular-nums">532,70</td></tr>
              <tr key="Sulawesi Tenggara"><td className="px-3 py-3 text-left font-medium">Sulawesi Tenggara</td><td className="px-3 py-3 text-right tabular-nums">468,18</td><td className="px-3 py-3 text-right tabular-nums">478,42</td><td className="px-3 py-3 text-right tabular-nums">523,51</td></tr>
              <tr key="Nusa Tenggara Barat"><td className="px-3 py-3 text-left font-medium">Nusa Tenggara Barat</td><td className="px-3 py-3 text-right tabular-nums">465,52</td><td className="px-3 py-3 text-right tabular-nums">477,21</td><td className="px-3 py-3 text-right tabular-nums">528,11</td></tr>
              <tr key="Sulawesi Utara"><td className="px-3 py-3 text-left font-medium">Sulawesi Utara</td><td className="px-3 py-3 text-right tabular-nums">464,23</td><td className="px-3 py-3 text-right tabular-nums">477,15</td><td className="px-3 py-3 text-right tabular-nums">533,61</td></tr>
              <tr key="Sulawesi Barat"><td className="px-3 py-3 text-left font-medium">Sulawesi Barat</td><td className="px-3 py-3 text-right tabular-nums">457,32</td><td className="px-3 py-3 text-right tabular-nums">473,77</td><td className="px-3 py-3 text-right tabular-nums">514,49</td></tr>
              <tr key="Gorontalo"><td className="px-3 py-3 text-left font-medium">Gorontalo</td><td className="px-3 py-3 text-right tabular-nums">465,81</td><td className="px-3 py-3 text-right tabular-nums">473,06</td><td className="px-3 py-3 text-right tabular-nums">520,12</td></tr>
              <tr key="Sulawesi Tengah"><td className="px-3 py-3 text-left font-medium">Sulawesi Tengah</td><td className="px-3 py-3 text-right tabular-nums">465,32</td><td className="px-3 py-3 text-right tabular-nums">470,52</td><td className="px-3 py-3 text-right tabular-nums">517,29</td></tr>
              <tr key="Maluku"><td className="px-3 py-3 text-left font-medium">Maluku</td><td className="px-3 py-3 text-right tabular-nums">453,07</td><td className="px-3 py-3 text-right tabular-nums">468,92</td><td className="px-3 py-3 text-right tabular-nums">517,94</td></tr>
              <tr key="Maluku Utara"><td className="px-3 py-3 text-left font-medium">Maluku Utara</td><td className="px-3 py-3 text-right tabular-nums">441,64</td><td className="px-3 py-3 text-right tabular-nums">466,70</td><td className="px-3 py-3 text-right tabular-nums">514,67</td></tr>
              <tr key="Papua Barat Daya"><td className="px-3 py-3 text-left font-medium">Papua Barat Daya</td><td className="px-3 py-3 text-right tabular-nums">455,97</td><td className="px-3 py-3 text-right tabular-nums">466,45</td><td className="px-3 py-3 text-right tabular-nums">512,89</td></tr>
              <tr key="Papua Tengah"><td className="px-3 py-3 text-left font-medium">Papua Tengah</td><td className="px-3 py-3 text-right tabular-nums">459,90</td><td className="px-3 py-3 text-right tabular-nums">466,41</td><td className="px-3 py-3 text-right tabular-nums">516,86</td></tr>
              <tr key="Papua"><td className="px-3 py-3 text-left font-medium">Papua</td><td className="px-3 py-3 text-right tabular-nums">462,89</td><td className="px-3 py-3 text-right tabular-nums">466,13</td><td className="px-3 py-3 text-right tabular-nums">518,81</td></tr>
              <tr key="Papua Barat"><td className="px-3 py-3 text-left font-medium">Papua Barat</td><td className="px-3 py-3 text-right tabular-nums">451,51</td><td className="px-3 py-3 text-right tabular-nums">465,62</td><td className="px-3 py-3 text-right tabular-nums">515,91</td></tr>
              <tr key="Nusa Tenggara Timur"><td className="px-3 py-3 text-left font-medium">Nusa Tenggara Timur</td><td className="px-3 py-3 text-right tabular-nums">453,42</td><td className="px-3 py-3 text-right tabular-nums">463,71</td><td className="px-3 py-3 text-right tabular-nums">508,14</td></tr>
              <tr key="Papua Selatan"><td className="px-3 py-3 text-left font-medium">Papua Selatan</td><td className="px-3 py-3 text-right tabular-nums">452,79</td><td className="px-3 py-3 text-right tabular-nums">462,47</td><td className="px-3 py-3 text-right tabular-nums">504,76</td></tr>
              <tr key="Papua Pegunungan"><td className="px-3 py-3 text-left font-medium">Papua Pegunungan</td><td className="px-3 py-3 text-right tabular-nums">395,95</td><td className="px-3 py-3 text-right tabular-nums">452,28</td><td className="px-3 py-3 text-right tabular-nums">488,40</td></tr>
            </tbody></table></div>
                <p className="p-5 text-xs leading-5 text-muted">Nasional (dashboard): Bahasa Indonesia 500,29 · Matematika 492,21 · Bahasa Inggris 547,96. Sumber angka per provinsi: ekstraksi dashboard resmi oleh Target Lulus; perhitungan selisih dan urutan merupakan olahan redaksi sumber tersebut.</p>
              </section>
              <section className="rounded-3xl border border-[var(--line)] bg-white p-6"><h2 className="font-display text-2xl text-forest-deep">Sumber &amp; catatan metodologis</h2>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-base">
                  <li><a className="text-teal-deep underline underline-offset-4" href={dashboardUrl} target="_blank" rel="noreferrer">Dashboard Hasil TKA, Pusat Asesmen Pendidikan, Kemendikdasmen.</a> Sumber data resmi yang menjadi dasar angka per provinsi.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href={sourceUrl} target="_blank" rel="noreferrer">Target Lulus, “Statistik TKA 2026: Rata-rata Nilai SMA, SMP, SD, per Provinsi, dan Perbandingan 2025” (diperbarui 26 Desember 2026).</a> Referensi kompilasi tabel provinsi dan penjelasan ekstraksi dashboard. Perhitungan rentang dan pembacaan posisi Sumatera Utara merujuk pada tabel ini.</li>
                  <li><a className="text-teal-deep underline underline-offset-4" href="https://www.kemendikdasmen.go.id/siaran-pers/16720-hasil-tka-2026-meningkat-di-sebagian-besar-provinsi-bahasa-inggris-catat-capaian-tertinggi" target="_blank" rel="noreferrer">Siaran Pers Kemendikdasmen, 23 Desember 2026.</a> Konteks nasional, partisipasi, dan tujuan pemanfaatan hasil TKA.</li>
                </ol>
                <p className="mt-4 text-sm leading-6 text-muted">Batasan: data provinsi yang ditampilkan merupakan agregat lintas jenis satuan pendidikan sebagaimana disajikan sumber kompilasi. Tabel bukan peringkat resmi Kemendikdasmen. Perbedaan skor tidak menjelaskan penyebab dan tidak dapat digunakan sendirian untuk menilai mutu suatu daerah.</p>
              </section>
            </div>
            <aside className="lg:sticky lg:top-8 lg:self-start"><div className="rounded-3xl border border-[var(--line)] bg-white p-6"><h2 className="font-display text-2xl text-forest-deep">Ringkasan</h2><dl className="mt-5 divide-y divide-[var(--line)]">
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Cakupan</dt><dd className="mt-1 font-medium text-forest-deep">38 provinsi</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Skala skor</dt><dd className="mt-1 font-medium text-forest-deep">200–800</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Rentang B. Indonesia</dt><dd className="mt-1 font-medium text-forest-deep">182,45 poin</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Sumut · Matematika</dt><dd className="mt-1 font-medium text-forest-deep">485,20 · urutan 13</dd></div>
              <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Jenis data</dt><dd className="mt-1 font-medium text-forest-deep">Agregat lintas satuan pendidikan</dd></div>
            </dl></div><p className="mt-5 text-sm leading-6 text-muted">Gunakan angka ini sebagai pintu masuk untuk analisis lebih rinci, bukan sebagai label kualitas suatu provinsi.</p></aside>
          </div>
        </div>
      </article><RelatedArticles currentPath={path} locale="id" /></main>
      <footer className="border-t border-[var(--line)] bg-white"><div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted md:px-8"><p>© 2026 {site.name}. Education &amp; Human Capital Insight.</p><Link href="/id/" className="text-teal-deep underline underline-offset-4">Kembali ke beranda</Link></div></footer>
    </div>
  );
}
