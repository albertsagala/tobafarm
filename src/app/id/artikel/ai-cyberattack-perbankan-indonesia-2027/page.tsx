import type { Metadata } from "next";
import Link from "next/link";
import { ArticleJsonLd } from "@/components/ArticleJsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { RelatedArticles } from "@/components/RelatedArticles";
import { site } from "@/lib/site";

const path = "/id/artikel/ai-cyberattack-perbankan-indonesia-2027/";
const enPath = "/articles/ai-cyberattacks-banking-indonesia-2027/";
const title = "Ketika AI Mempercepat Serangan Siber: Seberapa Siap Perbankan Indonesia Menuju 2027?";
const description = "Membaca gelombang serangan siber perbankan dunia pada akhir 2026, peran AI dalam ancaman dan pertahanan, regulasi OJK, serta agenda ketahanan siber Indonesia.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path, languages: { id: path, en: enPath } },
  openGraph: { type: "article", url: path, title, description, publishedTime: "2026-12-31", authors: ["Toba Smart Farming"], images: [{ url: "/og.jpg", width: 1280, height: 720, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

const sources = [
  { label: "Reuters, 30 Desember 2026 — Banks tighten cyber defences amid wave of year-end attacks", url: "https://www.reuters.com/legal/government/wrapup-banks-tighten-cyber-defences-amid-wave-year-end-attacks-2026-12-30/", note: "Laporan rangkuman insiden dan respons bank di Asia dan Eropa." },
  { label: "Reuters, 30 Desember 2026 — Malta's biggest bank partially resumes services after suspected cyber attack", url: "https://www.reuters.com/technology/maltas-biggest-bank-keeps-online-services-suspended-third-day-over-cyber-fears-2026-12-30/", note: "Kasus Bank of Valletta: gangguan layanan dan paparan data dasar nasabah." },
  { label: "Reuters, 30 Desember 2026 — India asks banks to simulate cyberattacks as AI-powered threats mount", url: "https://www.reuters.com/world/india/india-asks-banks-simulate-cyberattacks-ai-powered-threats-mount-sources-say-2026-12-30/", note: "Pelaporan tentang arahan RBI kepada bank untuk menguji skenario serangan dan fraud." },
  { label: "OJK, 21 Desember 2026 — OJK Minta Bank Perkuat Keamanan Siber Jelang Libur Akhir Tahun", url: "https://ojk.go.id/id/berita-dan-kegiatan/siaran-pers/Pages/OJK-Minta-Bank-Perkuat-Keamanan-Siber-Jelang-Libur-Akhir-Tahun.aspx", note: "Arahan pengelolaan kerentanan, pemantauan 24/7, SOC, FDS, dan uji pemulihan." },
  { label: "OJK — PADK Nomor 1 Tahun 2026 tentang Penyelenggaraan Teknologi Informasi oleh Bank Umum", url: "https://ojk.go.id/id/regulasi/Pages/PADK-1-Tahun-2026-Penyelenggaraan-Teknologi-Informasi-oleh-Bank-Umum.aspx", note: "Pedoman tata kelola TI, risiko, keamanan, vendor, data, dan audit; berlaku 1 Maret 2026." },
  { label: "OJK — Tata Kelola Kecerdasan Artifisial Perbankan Indonesia, 29 April 2025", url: "https://ojk.go.id/id/Publikasi/Roadmap-dan-Pedoman/Perbankan/Pages/Tata-Kelola-Kecerdasan-Artifisial-Perbankan-Indonesia.aspx", note: "Panduan penggunaan AI secara bertanggung jawab di industri perbankan." },
  { label: "OJK — SEOJK Nomor 29/SEOJK.03/2022 tentang Ketahanan dan Keamanan Siber bagi Bank Umum", url: "https://ojk.go.id/id/regulasi/Pages/Ketahanan-dan-Keamanan-Siber-Bagi-Bank-Umum.aspx", note: "Kerangka ketahanan dan keamanan siber bagi bank umum." },
  { label: "FS-ISAC, Navigating Cyber: Annual Threat Review and Predictions 2025", url: "https://www.fsisac.com/newsroom/heightened-cyber-threats-are-testing-the-operational-resilience-of-the-financial-sector", note: "Risiko fraud berbantuan GenAI, serangan rantai pasok, DDoS, dan ransomware." },
  { label: "NIST, The Cybersecurity Framework (CSF) 2.0, 26 Februari 2024", url: "https://doi.org/10.6028/NIST.CSWP.29", note: "Enam fungsi: Govern, Identify, Protect, Detect, Respond, Recover." },
  { label: "NIST SP 800-61 Rev. 3, Incident Response Recommendations, April 2025", url: "https://doi.org/10.6028/NIST.SP.800-61r3", note: "Rekomendasi integrasi respons insiden ke manajemen risiko siber." },
  { label: "BIS Financial Stability Institute, FSI Insights 63, 12 Desember 2024", url: "https://www.bis.org/fsi/publ/insights63.htm", note: "Risiko AI di sektor keuangan: tata kelola, model, data, keterampilan, dan penyedia pihak ketiga." },
];

export default function AiCyberBankingIndonesiaArticle() {
  return (
    <div className="min-h-screen bg-cream-soft">
      <header className="border-b border-white/10 bg-navy">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/id/" className="text-cream" aria-label="Beranda Toba Smart Farming"><Logo /></Link>
          <LanguageSwitch locale="id" enHref={enPath} idHref={path} />
          <Link href="/id/wawasan/" className="rounded-full border border-teal/50 px-4 py-2 text-sm text-teal-bright transition hover:bg-teal/10">Semua wawasan</Link>
        </div>
      </header>
      <main id="main">
        <article>
          <ArticleJsonLd headline={title} description={description} path={path} datePublished="2026-12-31" locale="id" about={["Cybersecurity", "Artificial intelligence", "Banking", "Financial stability", "Indonesia"]} />
          <section className="bg-navy text-cream">
            <div className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-teal-bright">Technology &amp; Public Policy Insight · 31 Desember 2026</p>
              <h1 className="font-display mt-5 max-w-4xl text-4xl leading-tight md:text-6xl">{title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/75 md:text-xl">AI mempercepat kemampuan pelaku kejahatan siber, tetapi juga memberi bank alat baru untuk mendeteksi dan merespons ancaman. Tantangan Indonesia adalah memastikan pertahanan, tata kelola, dan koordinasi tumbuh secepat digitalisasi layanan keuangan.</p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/60"><span>Oleh Albert Sagala · Toba Smart Farming</span><span>Analisis berbasis sumber publik hingga 31 Desember 2026</span><span>Waktu baca sekitar 12 menit</span></div>
            </div>
          </section>
          <div className="mx-auto max-w-5xl px-5 py-14 md:px-8">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
              <div className="space-y-10 text-[1.05rem] leading-8 text-ink">
                <section className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <p className="text-sm font-semibold uppercase tracking-wide text-teal-deep">Pokok pembahasan</p>
                  <p className="mt-3">Gelombang gangguan perbankan pada akhir Desember 2026 memperlihatkan bahwa risiko siber dapat menjalar dari kebocoran data menjadi gangguan layanan dan persoalan kepercayaan. Namun, istilah “serangan berbasis AI” perlu digunakan secara hati-hati: tidak setiap insiden yang terjadi pada periode yang sama terbukti memakai AI, dan tidak setiap transaksi tidak sah merupakan hasil peretasan AI.</p>
                  <p className="mt-3 font-semibold text-forest-deep">Fokus kebijakan seharusnya bukan mengejar label AI, melainkan mengukur kemampuan bank mencegah, mendeteksi, membatasi dampak, memulihkan layanan, dan melindungi nasabah.</p>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">1. Mengapa isu ini menguat pada akhir 2026?</h2>
                  <p className="mt-4">Pada 30 Desember 2026, Reuters merangkum serangkaian insiden dan peningkatan kewaspadaan perbankan di Asia dan Eropa. Bank memperketat pertahanan, sebagian membatasi layanan digital, dan regulator meminta pengujian skenario serangan. Laporan itu menyebut penggunaan alat AI oleh sebagian pelaku sebagai salah satu faktor yang mempercepat pencarian kerentanan, di samping persoalan keamanan perangkat lunak, autentikasi, dan rantai pasok.</p>
                  <p className="mt-4">Salah satu contoh yang diberitakan adalah Bank of Valletta di Malta. Bank tersebut menyatakan layanan digitalnya terganggu setelah aktivitas mencurigakan terdeteksi. Menurut keterangan bank yang dikutip Reuters, data dasar nasabah terdampak, sedangkan kredensial akun, PIN, kata sandi, dan rincian transaksi tidak diakses; bank juga menyatakan tidak terjadi transaksi tanpa izin. Keterangan ini merupakan posisi awal bank yang diberitakan, bukan kesimpulan forensik independen yang dapat digeneralisasi ke insiden lain.</p>
                  <p className="mt-4">Di India, Reuters melaporkan bahwa Reserve Bank of India meminta bank melakukan simulasi lebih dari dua lusin skenario serangan siber dan fraud. Ini menunjukkan pergeseran dari sekadar pemeriksaan kepatuhan menuju pengujian kesiapan menghadapi skenario yang konkret. Rincian instruksi tersebut dilaporkan Reuters berdasarkan sumber yang mengetahui arahan regulator.</p>
                  <p className="mt-4">Di Singapura, insiden transfer tanpa izin pada Maybank Singapore juga menjadi pengingat penting. Laporan Reuters menyebut otoritas moneter Singapura mengaitkan insiden itu dengan kelemahan autentikasi internet banking konsumen. Tidak ada dasar untuk menyimpulkan bahwa kasus tersebut disebabkan AI. Pelajaran utamanya justru bahwa kelemahan kontrol autentikasi yang tampak konvensional masih dapat menimbulkan kerugian nyata.</p>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">2. Apa yang sebenarnya berubah ketika AI digunakan?</h2>
                  <p className="mt-4">AI bukan satu jenis senjata siber. Ia adalah seperangkat kemampuan yang dapat dipakai secara sah untuk pertahanan atau disalahgunakan untuk mempercepat aktivitas berbahaya. GenAI dapat membantu menyusun pesan penipuan yang lebih rapi, menerjemahkan pesan ke berbagai bahasa, membuat variasi konten dalam skala besar, dan meniru gaya komunikasi. Otomasi juga dapat membantu pelaku mengolah informasi publik dan menguji banyak variasi pendekatan.</p>
                  <p className="mt-4">Dalam penipuan identitas, suara tiruan dan video sintetis dapat membuat permintaan transfer tampak datang dari pimpinan, rekan kerja, atau anggota keluarga. Risiko ini bukan semata persoalan teknologi: prosedur persetujuan yang lemah, tekanan waktu, dan kebiasaan mempercayai pesan dari kanal yang dikenal dapat memperbesar dampaknya.</p>
                  <p className="mt-4">Di sisi teknis, AI dapat membantu penyerang membaca dokumentasi, memahami struktur aplikasi, atau memprioritaskan titik lemah yang sudah dapat dijangkau. Akan tetapi, klaim bahwa AI secara mandiri dapat menembus semua sistem perbankan adalah berlebihan. Serangan nyata tetap bergantung pada akses, konfigurasi, kerentanan, kredensial, proses bisnis, dan kesempatan yang tersedia.</p>
                  <p className="mt-4">FS-ISAC dalam laporan <em>Navigating Cyber 2025</em> menyoroti fraud dan penipuan yang dimungkinkan GenAI, serangan terhadap pemasok, DDoS, serta ransomware. Artinya, AI sering memperkuat pola ancaman yang telah dikenal, bukan menggantikan seluruh modus lama dengan jenis serangan yang sepenuhnya baru.</p>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">3. Peta ancaman bagi bank dan nasabah</h2>
                  <div className="mt-5 overflow-x-auto rounded-2xl border border-[var(--line)] bg-white">
                    <table className="w-full min-w-[620px] text-left text-sm">
                      <thead className="bg-cream-soft text-forest-deep"><tr><th className="p-4">Area risiko</th><th className="p-4">Contoh ancaman</th><th className="p-4">Dampak potensial</th></tr></thead>
                      <tbody>
                        <tr className="border-t"><td className="p-4 font-semibold">Identitas &amp; autentikasi</td><td className="p-4">Phishing personal, rekayasa sosial, suara/video tiruan, pencurian kredensial</td><td className="p-4">Pengambilalihan akun dan transaksi tidak sah</td></tr>
                        <tr className="border-t"><td className="p-4 font-semibold">Aplikasi &amp; infrastruktur</td><td className="p-4">Eksploitasi celah, salah konfigurasi cloud, perangkat lunak usang</td><td className="p-4">Kebocoran data dan gangguan kanal digital</td></tr>
                        <tr className="border-t"><td className="p-4 font-semibold">Pihak ketiga</td><td className="p-4">Kompromi vendor, penyedia layanan, atau rantai pasok software</td><td className="p-4">Gangguan meluas ke beberapa lembaga</td></tr>
                        <tr className="border-t"><td className="p-4 font-semibold">Pembayaran &amp; fraud</td><td className="p-4">Penyalahgunaan rekening penampung, perubahan rekening tujuan, anomali transaksi</td><td className="p-4">Kerugian nasabah dan sulitnya pemulihan dana</td></tr>
                        <tr className="border-t"><td className="p-4 font-semibold">Ketersediaan layanan</td><td className="p-4">DDoS, ransomware, gangguan pusat data atau konektivitas</td><td className="p-4">ATM, mobile banking, transfer, dan pembayaran terganggu</td></tr>
                        <tr className="border-t"><td className="p-4 font-semibold">Penggunaan AI internal</td><td className="p-4">Kebocoran data ke model publik, keluaran keliru, prompt injection, ketergantungan vendor</td><td className="p-4">Keputusan salah, kebocoran informasi, risiko model dan kepatuhan</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-4">Penting untuk membedakan kerahasiaan, integritas, dan ketersediaan. Kebocoran data menyentuh kerahasiaan; perubahan data atau instruksi pembayaran menyentuh integritas; layanan yang tidak dapat diakses menyentuh ketersediaan. Satu insiden dapat memengaruhi satu atau beberapa aspek sekaligus.</p>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">4. Seberapa siap kerangka Indonesia?</h2>
                  <p className="mt-4">Indonesia tidak memulai dari nol. OJK telah memiliki aturan teknologi informasi dan keamanan siber untuk bank umum. POJK Nomor 11/POJK.03/2022 mengatur penyelenggaraan teknologi informasi oleh bank umum. Ketentuan pelaksana terkait ketahanan dan keamanan siber tercantum dalam SEOJK Nomor 29/SEOJK.03/2022. Keduanya menempatkan tata kelola, manajemen risiko, pengamanan, dan ketahanan operasional sebagai bagian dari tanggung jawab bank.</p>
                  <p className="mt-4">Pada 2026, OJK menerbitkan PADK Nomor 1 Tahun 2026 tentang Penyelenggaraan Teknologi Informasi oleh Bank Umum, yang berlaku mulai 1 Maret 2026. Ruang lingkupnya mencakup tata kelola TI, arsitektur dan rencana strategis, manajemen risiko, keamanan informasi dan jaringan, penggunaan penyedia jasa TI, pemrosesan data, perlindungan data pribadi, pengendalian, serta audit intern.</p>
                  <p className="mt-4">OJK juga meluncurkan <em>Tata Kelola Kecerdasan Artifisial Perbankan Indonesia</em> pada 29 April 2025. Pedoman ini penting karena bank perlu mengelola AI yang digunakan sendiri: mulai dari tujuan dan akuntabilitas, kualitas data, risiko model, pengawasan manusia, sampai hubungan dengan penyedia teknologi. AI yang dipakai untuk mendeteksi fraud pun dapat menghasilkan alarm keliru atau gagal mengenali pola baru jika tidak diuji dan dipantau.</p>
                  <p className="mt-4">Menjelang libur akhir tahun 2026, OJK secara terbuka meminta bank memperkuat pengelolaan kerentanan, kontrol akses, pemantauan keamanan 24 jam setiap hari, SOC, Fraud Detection System, dan pengujian penanganan insiden serta pemulihan layanan. OJK juga menekankan mekanisme pengamanan transaksi berisiko tinggi dan penanganan rekening yang digunakan untuk menampung atau memindahkan hasil kejahatan.</p>
                  <p className="mt-4">Di sisi sistem pembayaran, Bank Indonesia menempatkan keamanan dan ketahanan sebagai bagian dari pengembangan ekosistem pembayaran. Pidato Pertemuan Tahunan Bank Indonesia 2026 menjelaskan pengembangan infrastruktur data sistem pembayaran untuk memperkuat integritas transaksi dan mitigasi fraud serta risiko siber. Ini memperlihatkan bahwa ketahanan keuangan memerlukan kerja lintas otoritas dan penyelenggara, bukan hanya pengamanan internal masing-masing bank.</p>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">5. Agenda pertahanan: dari teknologi menuju ketahanan menyeluruh</h2>
                  <p className="mt-4">Kerangka NIST Cybersecurity Framework 2.0 menyusun pengelolaan risiko ke dalam enam fungsi yang saling melengkapi: <strong>Govern, Identify, Protect, Detect, Respond,</strong> dan <strong>Recover</strong>. Kerangka ini berguna untuk memastikan bahwa keamanan siber bukan proyek pembelian perangkat, melainkan proses tata kelola yang terus berjalan.</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {[
                      ["GOVERN","Direksi menetapkan toleransi risiko, penanggung jawab, anggaran, kebijakan AI, dan pengawasan vendor."],
                      ["IDENTIFY","Inventarisasi aset, data, aplikasi, identitas, ketergantungan cloud, serta proses bisnis kritis."],
                      ["PROTECT","MFA tahan phishing, least privilege, segmentasi jaringan, enkripsi, patching, dan backup terisolasi."],
                      ["DETECT","SOC 24/7, korelasi log, deteksi anomali, threat intelligence, dan analisis fraud lintas kanal."],
                      ["RESPOND","Playbook insiden, isolasi sistem, penghentian transaksi berisiko, komunikasi nasabah, dan koordinasi regulator."],
                      ["RECOVER","Pemulihan dari backup yang diuji, layanan alternatif, prioritas sistem kritis, dan evaluasi pascainsiden."]
                    ].map(([name, detail]) => <div key={name} className="rounded-2xl border border-[var(--line)] bg-white p-5"><p className="text-sm font-bold tracking-widest text-teal-deep">{name}</p><p className="mt-2 text-base leading-7">{detail}</p></div>)}
                  </div>
                  <h3 className="mt-8 text-xl font-bold text-forest-deep">Prioritas teknis yang layak diuji</h3>
                  <ul className="mt-4 list-disc space-y-3 pl-6">
                    <li><strong>Autentikasi dan identitas:</strong> terapkan autentikasi multi-faktor yang tahan phishing untuk pegawai dan akses administratif; gunakan verifikasi tambahan berbasis risiko untuk transaksi yang tidak biasa. Perubahan rekening penerima bernilai besar harus memerlukan pemeriksaan independen.</li>
                    <li><strong>Zero Trust dan segmentasi:</strong> jangan menganggap akses internal otomatis tepercaya. Batasi hak akses berdasarkan tugas, perangkat, konteks, dan kebutuhan minimum. Pisahkan lingkungan pengembangan, jaringan kantor, kanal digital, dan sistem inti.</li>
                    <li><strong>Manajemen kerentanan:</strong> prioritaskan perbaikan berdasarkan tingkat keterpaparan dan dampak bisnis, bukan sekadar jumlah temuan. Uji patch sebelum penerapan dan pastikan aset yang terhubung internet tercatat.</li>
                    <li><strong>Deteksi berlapis:</strong> gabungkan sinyal perangkat, identitas, jaringan, dan transaksi. AI dapat membantu menyaring anomali, tetapi keputusan yang menghentikan transaksi penting harus memiliki ambang, pengawasan, dan jalur eskalasi yang jelas.</li>
                    <li><strong>Ketahanan pihak ketiga:</strong> petakan vendor kritis, hak akses mereka, lokasi dan alur data, subkontraktor, kewajiban pemberitahuan insiden, serta rencana keluar jika layanan vendor gagal.</li>
                    <li><strong>Backup dan pemulihan:</strong> simpan salinan yang terisolasi atau immutable, lindungi kredensial backup, dan lakukan latihan pemulihan sungguhan. Backup yang belum pernah diuji belum dapat dianggap sebagai kemampuan pemulihan.</li>
                    <li><strong>Red team dan tabletop exercise:</strong> lakukan simulasi phishing, deepfake, kompromi vendor, ransomware, kebocoran data, gangguan pembayaran, dan kegagalan pusat data. Latihan harus menguji keputusan manajemen serta koordinasi, bukan hanya tim teknis.</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">6. AI juga membawa risiko bagi bank yang menggunakannya</h2>
                  <p className="mt-4">Bank dapat memanfaatkan AI untuk deteksi fraud, analisis perilaku, layanan pelanggan, pemantauan jaringan, dan prioritas penanganan alert. Namun, model AI bukan pengganti kontrol dasar. Model dapat bias, salah mengklasifikasikan transaksi, mengalami drift, atau dimanipulasi melalui data dan masukan yang tidak tepercaya.</p>
                  <p className="mt-4">Bank sebaiknya memiliki inventaris sistem AI, klasifikasi tingkat risiko, pemilik model, dokumentasi sumber data, pengujian sebelum produksi, pemantauan performa, audit independen, serta prosedur penghentian atau fallback ketika model gagal. Data rahasia nasabah tidak boleh dimasukkan ke layanan AI publik tanpa dasar hukum, pengamanan, dan persetujuan tata kelola yang sesuai.</p>
                  <p className="mt-4">Kajian Financial Stability Institute di Bank for International Settlements (BIS) mengingatkan bahwa adopsi AI di sektor keuangan membawa isu tata kelola, kompetensi, risiko model, privasi data, serta ketergantungan pada penyedia AI pihak ketiga. Dengan kata lain, mengadopsi AI untuk keamanan harus diiringi pengendalian atas risiko AI itu sendiri.</p>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">7. Apa yang perlu dilakukan pada tingkat nasional?</h2>
                  <p className="mt-4">Serangan terhadap satu bank dapat memberi pelajaran bagi bank lain. Karena itu, pertukaran indikator ancaman yang cepat dan aman sangat penting. Indonesia perlu memperkuat mekanisme berbagi informasi insiden antara OJK, Bank Indonesia, BSSN, lembaga penegak hukum, asosiasi perbankan, dan penyelenggara infrastruktur pembayaran. Pembagian peran harus jelas: siapa memimpin koordinasi, siapa mengeluarkan peringatan, siapa menangani aspek sistem pembayaran, dan bagaimana bukti digital dipertahankan.</p>
                  <p className="mt-4">Agenda nasional juga perlu meliputi standar minimum pengujian ketahanan untuk bank berdasarkan profil risiko; penilaian ketergantungan sistemik pada penyedia cloud dan teknologi; latihan lintas lembaga; mekanisme pelaporan insiden yang konsisten; dan protokol komunikasi publik agar informasi yang belum terverifikasi tidak memicu kepanikan.</p>
                  <p className="mt-4">Tidak semua bank memiliki skala anggaran dan kemampuan yang sama. Regulator dapat mendorong pendekatan proporsional berdasarkan ukuran, kompleksitas, keterhubungan, dan kritikalitas layanan. Namun, layanan dasar seperti pengendalian akses, pencadangan, pemantauan, dan prosedur respons insiden tidak boleh diabaikan oleh bank mana pun.</p>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">8. Apa yang dapat dilakukan masyarakat?</h2>
                  <p className="mt-4">Keamanan perbankan bukan hanya urusan bank. Nasabah dapat mengurangi risiko dengan kebiasaan sederhana tetapi konsisten:</p>
                  <ul className="mt-4 list-disc space-y-3 pl-6">
                    <li>Jangan pernah membagikan PIN, kata sandi, kode OTP, atau kode pemulihan kepada siapa pun, termasuk orang yang mengaku petugas bank.</li>
                    <li>Jangan membuka tautan login dari pesan, iklan, atau akun media sosial yang tidak dapat diverifikasi. Akses aplikasi melalui kanal resmi.</li>
                    <li>Aktifkan notifikasi transaksi dan periksa mutasi rekening secara berkala.</li>
                    <li>Gunakan kata sandi unik dan autentikasi tambahan; amankan email serta nomor telepon yang terhubung ke rekening.</li>
                    <li>Waspadai permintaan transfer mendesak melalui telepon atau video. Hubungi kembali orang tersebut melalui nomor yang sudah tersimpan atau kanal resmi untuk verifikasi.</li>
                    <li>Jangan memasang aplikasi kendali jarak jauh atas arahan penelepon yang tidak dikenal.</li>
                    <li>Jika ada transaksi mencurigakan, segera hubungi bank melalui nomor resmi, minta pemblokiran kanal atau kartu bila diperlukan, dan simpan bukti komunikasi serta transaksi.</li>
                  </ul>
                  <p className="mt-4">Jika layanan bank terganggu, masyarakat sebaiknya memeriksa pengumuman resmi bank dan regulator. Hindari meneruskan tangkapan layar atau kabar yang belum terverifikasi. Gangguan aplikasi tidak otomatis berarti dana nasabah hilang, tetapi setiap dugaan transaksi tidak sah tetap perlu segera dilaporkan.</p>
                </section>

                <section>
                  <h2 className="font-display text-3xl text-forest-deep">9. Ukuran kesiapan yang dapat dipertanggungjawabkan</h2>
                  <p className="mt-4">Pernyataan bahwa bank “sudah aman” tidak cukup. Ketahanan perlu diukur melalui indikator yang diuji secara berkala. Beberapa ukuran yang dapat dipublikasikan regulator dalam bentuk agregat tanpa membuka detail sensitif antara lain:</p>
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    <li>Waktu rata-rata mendeteksi dan mengendalikan insiden (MTTD dan MTTC).</li>
                    <li>Persentase aset kritis yang tercatat, dipantau, dan menerima patch sesuai tingkat risiko.</li>
                    <li>Keberhasilan uji pemulihan serta pencapaian target RTO dan RPO.</li>
                    <li>Cakupan autentikasi kuat untuk akses administratif dan transaksi berisiko tinggi.</li>
                    <li>Persentase vendor kritis yang telah dinilai dan diuji rencana kontinuitasnya.</li>
                    <li>Hasil latihan lintas fungsi dan tindak lanjut temuan berulang.</li>
                    <li>Tren fraud, pengambilalihan akun, dan penyalahgunaan rekening penampung.</li>
                  </ul>
                  <p className="mt-4">Angka-angka tersebut harus ditafsirkan bersama konteks dan metode pengukuran. Penurunan jumlah insiden yang dilaporkan, misalnya, belum tentu berarti keamanan membaik jika pelaporan justru melemah.</p>
                </section>

                <section className="border-t border-[var(--line)] pt-8">
                  <h2 className="font-display text-3xl text-forest-deep">Penutup: kepercayaan adalah infrastruktur</h2>
                  <p className="mt-4">Perbankan digital dibangun di atas kepercayaan bahwa identitas nasabah benar, instruksi pembayaran sah, data terlindungi, dan layanan tersedia ketika dibutuhkan. Serangan siber menguji seluruh janji itu. AI mempercepat sebagian kemampuan penyerang, tetapi juga dapat membantu pertahanan jika digunakan dengan tata kelola yang baik.</p>
                  <p className="mt-4">Bagi Indonesia, pekerjaan rumah menuju 2027 bukan sekadar membeli teknologi keamanan terbaru. Kita perlu memastikan regulasi diterjemahkan menjadi praktik yang teruji, bank berbagi informasi ancaman, vendor ikut bertanggung jawab, pemulihan diuji, dan masyarakat memahami cara melindungi diri.</p>
                  <p className="mt-4 font-semibold text-forest-deep">Pertanyaan diskusinya: apakah ketahanan siber perbankan sebaiknya diperlakukan sebagai urusan internal setiap bank, atau sebagai infrastruktur kepentingan publik yang memerlukan koordinasi dan latihan nasional secara berkala?</p>
                </section>

                <section className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">Sumber berita, regulasi, dan literatur</h2>
                  <p className="mt-3 text-sm leading-6 text-muted">Sumber berikut menjadi dasar fakta dan kerangka analisis. Laporan media digunakan untuk kronologi kasus; regulasi dan publikasi lembaga digunakan untuk kerangka kebijakan. Informasi insiden dapat berubah setelah investigasi lebih lanjut.</p>
                  <ol className="mt-5 list-decimal space-y-4 pl-5 text-base leading-7">
                    {sources.map((source) => <li key={source.url}><a className="font-semibold text-teal-deep underline underline-offset-4" href={source.url} target="_blank" rel="noreferrer">{source.label}</a><span className="block text-sm text-muted">{source.note}</span></li>)}
                  </ol>
                  <p className="mt-5 text-sm leading-6 text-muted">Catatan metodologi: artikel ini merupakan analisis kebijakan berbasis sumber terbuka, bukan audit keamanan bank atau atribusi forensik. Istilah “berbantuan AI” hanya digunakan ketika sumber menyebutkannya; hubungan sebab-akibat antara AI dan setiap insiden tidak diasumsikan. Artikel tidak memberikan rincian teknis yang dapat digunakan untuk menyerang sistem.</p>
                </section>
              </div>
              <aside className="lg:sticky lg:top-8 lg:self-start">
                <div className="rounded-3xl border border-[var(--line)] bg-white p-6">
                  <h2 className="font-display text-2xl text-forest-deep">Ringkasan</h2>
                  <dl className="mt-5 divide-y divide-[var(--line)]">
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Isu utama</dt><dd className="mt-1 font-medium text-forest-deep">AI dan ketahanan siber perbankan</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Cakupan</dt><dd className="mt-1 font-medium text-forest-deep">Kasus internasional dan kebijakan Indonesia</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Tanggal analisis</dt><dd className="mt-1 font-medium text-forest-deep">31 Desember 2026</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Kerangka</dt><dd className="mt-1 font-medium text-forest-deep">OJK, NIST CSF 2.0, FS-ISAC, BIS</dd></div>
                    <div className="py-3"><dt className="text-xs uppercase tracking-wide text-muted">Fokus kebijakan</dt><dd className="mt-1 font-medium text-forest-deep">Governance, detection, response, recovery</dd></div>
                  </dl>
                </div>
                <p className="mt-5 text-sm leading-6 text-muted">Keamanan siber bukan hanya urusan teknologi. Ia menyangkut tata kelola, kesinambungan layanan, perlindungan konsumen, dan kepercayaan publik.</p>
              </aside>
            </div>
          </div>
        </article>
        <RelatedArticles currentPath={path} locale="id" />
      </main>
      <footer className="border-t border-[var(--line)] bg-white"><div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-muted md:px-8"><p>© 2026 {site.name}. Technology &amp; Public Policy Insight.</p><Link href="/id/" className="text-teal-deep underline underline-offset-4">Kembali ke beranda</Link></div></footer>
    </div>
  );
}
