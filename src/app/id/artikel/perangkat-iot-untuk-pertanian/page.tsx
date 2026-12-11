import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RelatedArticles } from "@/components/RelatedArticles";

const title = "Dari Bedengan ke Dashboard: Panduan Memilih Perangkat IoT untuk Pertanian";
const description = "Panduan memilih sensor, ESP32, koneksi, dan katup irigasi untuk pertanian, dengan contoh pemasangan satu zona dan tautan perangkat di Amazon.";
const path = "/id/artikel/perangkat-iot-untuk-pertanian/";
const publishedTime = "2026-12-11";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "article",
    title,
    description,
    url: path,
    locale: "id_ID",
    publishedTime,
    images: [{ url: "/og.jpg", width: 1280, height: 720 }],
  },
};

export default function Page() {
  return (
    <>
      <Header locale="id" />
      <main id="main" className="mx-auto max-w-4xl px-5 pb-16 pt-32 md:px-8 lg:pt-40">
        <Link href="/id/wawasan/" className="text-sm font-semibold text-teal-deep underline">
          ← Semua artikel
        </Link>
        <article className="mt-8">
          <h1 className="font-display text-4xl leading-tight text-forest-deep md:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-muted"><time dateTime={publishedTime}>11 Desember 2026</time></p>
          <div className="mt-8 space-y-5 leading-8 text-muted">
            <p>Pagi hari, dua bedengan terlihat sama. Daunnya masih segar, permukaan tanahnya gelap, dan keduanya disiram kemarin sore. Tetapi setelah diperiksa setinggi zona akar, bedengan di pinggir greenhouse sudah lebih kering. Bedengan di tengah masih cukup lembap. Kalau keduanya disiram dengan jadwal yang sama, yang satu mungkin kekurangan air sementara yang lain terus mendapat tambahan.</p>
            <p>Di sinilah IoT pertanian mulai berguna. Sensor membantu kita melihat perbedaan yang mudah terlewat saat berkeliling. Pengendali kecil seperti ESP32 membaca sensor dan mengirim data ke dashboard. Setelah pola di lapangan dipahami, pengendali yang sama bisa membuka katup atau menyalakan pompa. Pertanyaan pertama yang perlu dijawab sederhana. <strong>Keputusan apa yang ingin kita ambil dengan data itu?</strong></p>
            <h2 className="mt-12 font-display text-2xl text-forest-deep md:text-3xl">1. Pilih sensor sesuai keputusan yang ingin diambil</h2>
            <p>Untuk irigasi, mulailah dari kondisi zona akar dan ketersediaan air. Untuk greenhouse, perhatikan suhu dan kelembapan udara di sekitar tajuk. Untuk hidroponik, pantau larutan yang benar-benar bersirkulasi ke tanaman. Pilihan itu menentukan tempat sensor dipasang dan seberapa sering datanya perlu dibaca.</p>
            <p className="text-sm leading-6">
              <strong>Tautan afiliasi Amazon.</strong> TobaFarm dapat memperoleh komisi dari pembelian yang memenuhi syarat.
              {" "}<Link href="/affiliate-disclosure/" className="text-teal-deep underline">Transparansi afiliasi</Link>.
            </p>
            <div className="overflow-x-auto rounded-xl border border-[var(--line)]" role="region" aria-label="Yang ingin diketahui" tabIndex={0}>
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-6">
                <thead className="bg-cream text-forest-deep">
                  <tr>
                    <th scope="col" className="px-4 py-3">Yang ingin diketahui</th>
                    <th scope="col" className="px-4 py-3">Perangkat yang bisa dipakai</th>
                    <th scope="col" className="px-4 py-3">Catatan sebelum membeli</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Kapan media tanam mulai kering?</td>
                    <td className="px-4 py-3 align-top">Sensor kelembapan media kapasitif analog, misalnya <a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=DFRobot+SEN0193&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">DFRobot SEN0193 di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Cocok untuk prototipe. Kalibrasi pada media sendiri dan lindungi bagian elektronik dari air.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Bagaimana kondisi zona akar di beberapa bedengan?</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=RS485+Modbus+soil+moisture+temperature+sensor+register+map&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Probe kelembapan dan suhu tanah RS485 Modbus di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Untuk instalasi lapangan, cari probe dengan dokumentasi register, rating perlindungan, dan jenis pengukuran yang jelas.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Apakah udara di sekitar tanaman terlalu panas atau lembap?</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=SHT31+I2C+temperature+humidity+sensor+breakout&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Modul SHT31 I²C di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Pasang di sekitar tinggi tajuk, terlindung dari radiasi langsung dan percikan, dengan aliran udara yang cukup.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Apakah area tanaman menerima cahaya yang merata?</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=BH1750+light+sensor+module&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Modul BH1750 di Amazon</a> atau <a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=PAR+quantum+sensor+PPFD&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">sensor kuantum PAR di Amazon</a></td>
                    <td className="px-4 py-3 align-top">BH1750 membaca lux dan berguna untuk membandingkan lokasi dengan jenis lampu yang sama. Gunakan sensor kuantum saat perlu mengukur PPFD di tajuk.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Bagaimana kondisi larutan hidroponik?</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=hydroponic+pH+EC+probe+temperature+kit&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Kit pH, EC, dan sensor suhu larutan di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Cari kit dengan rangkaian pembaca yang sesuai, larutan kalibrasi, dan petunjuk penyimpanan probe. EC menunjukkan daya hantar larutan secara keseluruhan.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Apakah tandon cukup dan air benar-benar mengalir?</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=water+tank+float+switch&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Sakelar pelampung di Amazon</a> dan <a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=water+flow+sensor+pulse+irrigation&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">sensor debit di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Pelampung cocok untuk batas level minimum. Pilih sensor debit sesuai diameter pipa, rentang aliran, tekanan, dan level tegangan sinyal.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Apakah tanaman di lahan mendapat hujan?</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=tipping+bucket+rain+gauge+pulse+output&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Penakar hujan tipping bucket di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Pilih keluaran pulsa yang terdokumentasi. Pasang alat rata di lokasi terbuka dan bersihkan corong secara berkala.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p><strong>Mulailah dari penempatan sensor.</strong> Di irigasi tetes, probe tepat di bawah emiter bisa membaca area yang lebih basah dibandingkan zona akar secara umum. Di vertical farm, satu sensor udara di tengah ruangan bisa melewatkan perbedaan antar-rak atau antar-tingkat. Pilih titik yang mewakili kondisi tanaman. Saat membandingkan titik, catat kedalaman atau tinggi pemasangannya agar hasilnya bisa ditafsirkan.</p>
            <p><strong>Kalibrasikan probe sebelum angka masuk dashboard.</strong> Untuk sensor kapasitif analog, rekam nilai mentah pada media yang relatif kering dan pada media basah setelah air berlebih terdrainase. Gunakan kedua titik itu untuk membentuk indeks kelembapan relatif. Jika ditampilkan dalam skala 0–100, labeli sebagai <em>indeks kelembapan media</em>. Kadar air volumetrik membutuhkan kalibrasi terhadap pengukuran acuan pada media yang digunakan. Untuk probe pH dan EC, ikuti prosedur produsen dan catat kapan kalibrasi terakhir dilakukan.</p>
            <h2 className="mt-12 font-display text-2xl text-forest-deep md:text-3xl">2. Pilih pengendali dan cara data berjalan</h2>
            <p>Untuk greenhouse dengan Wi-Fi yang stabil, <a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=ESP32+DevKitC+ESP32-WROOM-32&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">ESP32 DevKit berbasis ESP32-WROOM-32 di Amazon</a> adalah titik awal yang praktis. Board ini bisa membaca sensor analog lewat ADC, membaca modul digital lewat I²C, dan mengirim data melalui Wi-Fi. Untuk ESP32 klasik yang menjalankan Wi-Fi, gunakan kanal <strong>ADC1</strong> untuk sensor analog. Cocokkan rentang keluaran sensor dengan rentang pengukuran ADC yang dikonfigurasi dan hubungkan ground bersama pada rangkaian sensor lokal.</p>
            <p>Saat kabel sensor harus membentang antarzona, pertimbangkan <strong>RS485 dengan Modbus RTU</strong>. RS485 menangani sambungan listrik di kabel, sedangkan Modbus RTU menentukan cara pengendali meminta data. Untuk menghubungkannya ke ESP32, gunakan <a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=3.3V+RS485+transceiver+ESP32+isolated&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">transceiver RS485 dengan logika 3,3 V di Amazon</a>. Cocokkan catu probe, baud rate, paritas, alamat perangkat, dan peta register. Cek juga satuan, faktor skala, serta terminasi di ujung jalur sesuai dokumentasi. Uji satu probe di meja sebelum memasang beberapa probe pada satu bus.</p>
            <div className="overflow-x-auto rounded-xl border border-[var(--line)]" role="region" aria-label="Kondisi lokasi" tabIndex={0}>
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-6">
                <thead className="bg-cream text-forest-deep">
                  <tr>
                    <th scope="col" className="px-4 py-3">Kondisi lokasi</th>
                    <th scope="col" className="px-4 py-3">Pilihan koneksi</th>
                    <th scope="col" className="px-4 py-3">Yang perlu dibuktikan di lapangan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Greenhouse atau indoor farm dengan jaringan lokal</td>
                    <td className="px-4 py-3 align-top">Wi-Fi dari ESP32 ke router</td>
                    <td className="px-4 py-3 align-top">Sinyal stabil di lokasi kotak perangkat saat pintu tertutup dan peralatan beroperasi.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Beberapa zona dengan jalur kabel yang memungkinkan</td>
                    <td className="px-4 py-3 align-top">Sensor RS485 ke pengendali, lalu Wi-Fi atau Ethernet ke dashboard</td>
                    <td className="px-4 py-3 align-top">Seluruh probe dapat dibaca dengan alamat unik dan hasil tetap stabil saat pompa beroperasi.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Petak tersebar dan hanya perlu mengirim data kecil berkala</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=LoRaWAN+outdoor+gateway+AS923-2&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Node dan gateway LoRaWAN di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Node, gateway, dan server memakai rencana frekuensi yang sama. Untuk Indonesia, periksa dukungan AS923-2 serta ketentuan setempat sebelum membeli. Uji jangkauan di lokasi.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Kebun jauh dari jaringan lokal tetapi mendapat sinyal seluler</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=4G+LTE+router+unlocked+SIM+external+antenna&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Router 4G LTE dengan slot SIM di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Pita LTE didukung operator setempat, sinyal stabil, dan konsumsi daya sesuai catu lapangan.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>Gateway LoRaWAN biasanya masih memerlukan jalur ke server jaringan, misalnya lewat Ethernet atau seluler. Untuk satu greenhouse, ESP32 juga bisa langsung mengirim data ke broker MQTT lokal. Contohnya, <a className="text-teal-deep underline underline-offset-4" href="https://mosquitto.org/">Mosquitto</a> menerima pesan dan <a className="text-teal-deep underline underline-offset-4" href="https://nodered.org/">Node-RED</a> mengolahnya untuk grafik dan alarm. Simpan waktu pengukuran, ID zona, satuan, serta status sensor. Beri indikator ketika data sudah kedaluwarsa agar angka terakhir yang tersimpan mudah dibedakan dari pembacaan baru. Gunakan kredensial per perangkat dan hindari membuka broker anonim ke internet.</p>
            <h2 className="mt-12 font-display text-2xl text-forest-deep md:text-3xl">3. Siapkan katup, catu daya, dan perlindungan lapangan</h2>
            <p>Setelah grafik kelembapan cukup konsisten, kita bisa menambahkan satu katup. Bayangkan tandon gravitasi di ujung greenhouse. Sebelum memilih katup, periksa tekanan air yang benar-benar tersedia. Beberapa katup memerlukan tekanan minimum untuk membuka. Untuk tandon dengan tekanan rendah, cari tipe <em>direct-acting</em> yang spesifikasinya cocok dengan tekanan sistem dan uji debit di ujung jalur tetes.</p>
            <div className="overflow-x-auto rounded-xl border border-[var(--line)]" role="region" aria-label="Komponen" tabIndex={0}>
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-6">
                <thead className="bg-cream text-forest-deep">
                  <tr>
                    <th scope="col" className="px-4 py-3">Komponen</th>
                    <th scope="col" className="px-4 py-3">Pilihan di Amazon</th>
                    <th scope="col" className="px-4 py-3">Yang harus cocok</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Katup irigasi</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=12V+DC+normally+closed+direct+acting+water+solenoid+valve&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Solenoid 12 V DC normally closed</a></td>
                    <td className="px-4 py-3 align-top">Tegangan, arus, tekanan operasi, debit, dan ulir pipa. Tipe <em>normally closed</em> menutup saat catu aktuator hilang dalam operasi normal.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Driver katup DC</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=3.3V+logic+MOSFET+driver+module+12V+solenoid&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Modul MOSFET kompatibel dengan logika 3,3 V</a></td>
                    <td className="px-4 py-3 align-top">Pastikan driver benar-benar dapat dipicu oleh GPIO 3,3 V, mampu membawa arus katup, dan dilengkapi proteksi <em>flyback</em> sesuai beban induktif.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Catu dan proteksi cabang</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=12V+DC+power+supply+adapter&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Adaptor 12 V DC</a> dan <a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=inline+DC+fuse+holder+low+voltage&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">dudukan sekring DC</a></td>
                    <td className="px-4 py-3 align-top">Ukur kebutuhan arus. Jika satu catu memberi daya ke katup dan node, gunakan konverter DC-DC yang sesuai untuk masukan board.</td>
                  </tr>
                  <tr className="border-t border-[var(--line)]">
                    <td className="px-4 py-3 align-top">Pelindung rangkaian</td>
                    <td className="px-4 py-3 align-top"><a className="text-teal-deep underline underline-offset-4" href="https://www.amazon.com/s?k=IP65+enclosure+cable+glands&amp;tag=tobasmartfarm-20" rel="sponsored nofollow">Kotak IP65 dengan cable gland di Amazon</a></td>
                    <td className="px-4 py-3 align-top">Cocokkan gland dengan diameter kabel. Posisikan kotak di atas titik genangan, buat lengkung tetes pada kabel, dan periksa kondensasi setelah pemasangan.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>GPIO ESP32 memberikan sinyal kendali ke driver. Catu aktuator menyediakan energi untuk katup atau pompa. Untuk pompa bertegangan PLN, serahkan pemilihan proteksi dan pemasangan rangkaian daya kepada teknisi listrik yang kompeten.</p>
            <p>Di lahan tanpa listrik, ukur konsumsi sistem selama siklus kerja nyata sebelum membeli baterai dan panel surya. Hitung energi harian dari daya dan lama kerja setiap komponen. Pisahkan kebutuhan node sensor dari kebutuhan katup atau pompa. Sertakan rugi konversi, cadangan hari mendung, dan konsumsi perangkat jaringan yang menyala terus.</p>
            <h2 className="mt-12 font-display text-2xl text-forest-deep md:text-3xl">4. Contoh implementasi satu zona irigasi</h2>
            <p>Bayangkan satu bedengan, satu tandon, dan Wi-Fi yang menjangkau greenhouse. Paket awalnya cukup berisi satu ESP32, satu sensor kelembapan media, satu modul SHT31 jika kondisi udara juga ingin dipantau, serta catu dan kotak pelindung. Mulai dengan pemantauan. Tambahkan pelampung, katup 12 V, driver, serta catu aktuator setelah pembacaan masuk akal.</p>
            <ol className="list-decimal space-y-3 pl-6">
              <li><strong>Uji di meja.</strong> Baca sensor kelembapan melalui ADC1 dan SHT31 melalui I²C. Periksa pinout modul, tegangan suplai, dan perubahan angka saat sensor dipindahkan antara media yang lebih kering dan lebih basah.</li>
              <li><strong>Pasang dan amati beberapa siklus.</strong> Catat waktu penyiraman manual, perubahan kelembapan setelah air masuk, dan kecepatan media mengering. Sebagai titik awal untuk pemantauan, rekam setiap lima menit dan sesuaikan setelah melihat perubahan di lapangan.</li>
              <li><strong>Tentukan aturan dari data.</strong> Untuk satu zona, gunakan dua ambang agar katup tidak bolak-balik membuka dan menutup di sekitar satu angka. Jika bacaan valid dan media melewati ambang kering, buka katup selama satu pulsa pendek, lalu tunggu air meresap sebelum membaca ulang. Hentikan rangkaian pulsa ketika ambang lembap tercapai atau batas durasi kumulatif terpenuhi.</li>
              <li><strong>Simpan aturan di pengendali setempat.</strong> Atur keluaran katup tertutup saat ESP32 baru menyala. Tutup saat sensor gagal atau tandon berada di bawah batas minimum. Tetapkan apa yang terjadi ketika internet putus. Untuk skenario ini, kendali lokal bisa berjalan selama data sensor dan proteksi tandon masih valid.</li>
              <li><strong>Uji respons fisik.</strong> Putuskan Wi-Fi, cabut sensor, simulasikan tandon kosong, dan nyalakan ulang ESP32 dengan pengawasan. Lihat posisi katup dan periksa apakah air benar-benar berhenti. Jika ada sensor debit, catat alarm ketika katup diperintah buka namun aliran tidak terdeteksi.</li>
            </ol>
            <p>Sesudah uji itu, dashboard mulai punya nilai praktis. Operator bisa melihat kapan media mengering, berapa kali katup membuka, dan apakah kelembapan naik setelah penyiraman. Ketika pola dari satu bedengan sudah bisa dijelaskan, gunakan proses yang sama pada zona berikutnya. Tambahkan sensor di tempat yang memengaruhi keputusan, misalnya rak paling atas yang lebih hangat atau ujung jalur tetes yang debitnya paling rendah.</p>
            <h2 className="mt-12 font-display text-2xl text-forest-deep md:text-3xl">Dokumentasi teknis</h2>
            <ul className="list-disc space-y-3 pl-6">
              <li><a className="text-teal-deep underline underline-offset-4" href="https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html#adc">Espressif — ESP32 Hardware Design Guidelines, bagian ADC</a></li>
              <li><a className="text-teal-deep underline underline-offset-4" href="https://wiki.dfrobot.com/sen0193/">DFRobot — Spesifikasi dan kalibrasi dasar SEN0193</a></li>
              <li><a className="text-teal-deep underline underline-offset-4" href="https://sensirion.com/products/catalog/SHT31-DIS-B">Sensirion — Dokumentasi SHT31-DIS</a></li>
              <li><a className="text-teal-deep underline underline-offset-4" href="https://www.modbus.org/docs/Modbus_over_serial_line_V1.pdf">Modbus Organization — MODBUS over Serial Line</a></li>
              <li><a className="text-teal-deep underline underline-offset-4" href="https://lora-alliance.org/resource_hub/rp2-101-lorawan-regional-parameters-2/">LoRa Alliance — LoRaWAN Regional Parameters dan AS923-2</a></li>
            </ul>
            <p><em>Tautan belanja mengarah ke hasil pencarian Amazon.com. Periksa spesifikasi varian, ongkos kirim, dan ketersediaan pengiriman ke Indonesia sebelum membeli.</em></p>
          </div>
        </article>
        <RelatedArticles currentPath={path} locale="id" />
      </main>
      <Footer locale="id" />
    </>
  );
}
