import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const base = "/virtual-lab-simulators/";
const labs = [
  ["Classroom monitoring", "Monitoring ruang kelas", "ESP32 · DHT22 · Wireless sensor networks", "1–5 sensor nodes, temperature, humidity, filtering and network faults.", "1–5 node sensor, suhu, kelembapan, filtering dan gangguan jaringan.", "Classroom_Simulator_Final.html"],
  ["Intelligent indoor farming", "Indoor farming cerdas", "Precision agriculture · Feedback control", "Three sensor locations, AC hysteresis, LED heat and air VPD.", "Tiga lokasi sensor, hysteresis AC, panas LED dan VPD udara.", "Intelligent_Indoor_Farming_Simulator.html"],
  ["Autonomous robot navigation", "Navigasi robot otonom", "Robotics · BFS", "Place obstacles and calculate a shortest path.", "Tempatkan rintangan dan hitung jalur terpendek.", ""],
  ["Smart solar energy", "Energi surya cerdas", "Renewable energy · Storage", "Explore PV capacity, battery storage and household demand.", "Eksplorasi kapasitas panel surya, baterai dan beban rumah.", ""],
  ["Digital signal processing", "Pengolahan sinyal digital", "Electronics · Filtering", "Compare noisy signals with moving average filtering.", "Bandingkan sinyal bernoise dengan moving average.", ""],
  ["Motor speed control", "Kendali kecepatan motor", "Automation · PI control", "Compare open-loop and closed-loop responses to a load disturbance.", "Bandingkan respons open-loop dan closed-loop terhadap gangguan beban.", ""],
  ["AI machine condition monitoring", "AI untuk monitoring kondisi mesin", "Machine learning · Instrumentation", "Train and test a nearest-centroid classifier with synthetic data.", "Latih dan uji klasifikasi nearest centroid menggunakan data sintetis.", ""],
  ["Basic electronics", "Elektronika dasar", "Circuits · Ohm's law", "Choose a resistor and supply voltage to light an LED safely.", "Atur resistor dan tegangan untuk menyalakan LED dengan arus aman.", "explorer.html?tab=electronics"],
  ["Smart traffic control", "Kendali lalu lintas cerdas", "Automation · Traffic capacity", "Allocate green time to reduce queues in two directions.", "Atur durasi hijau untuk mengurangi antrean dari dua arah.", "explorer.html?tab=traffic"],
  ["Telecommunication systems", "Sistem telekomunikasi", "Radio · Link budget", "Explore distance, frequency, transmit power and signal quality.", "Eksplorasi jarak, frekuensi, daya pancar dan kualitas sinyal.", "explorer.html?tab=telecom"],
  ["IoT cybersecurity", "Keamanan siber IoT", "Instrumentation · Anomaly detection", "Detect anomalous synthetic sensor readings using redundant references.", "Deteksi anomali data sensor sintetis dengan referensi redundan.", "explorer.html?tab=cyber"],
  ["Smart grid and electrical power", "Smart grid dan tenaga listrik", "Power systems · Microgrid", "Balance solar power, battery power and electrical demand.", "Seimbangkan daya surya, baterai dan kebutuhan listrik.", "explorer.html?tab=grid"],
  ["Virtual Electronics Bench", "Virtual Electronics Bench", "Breadboard · DC circuits · Virtual multimeter", "Build your own circuit with wires, resistors, LEDs and switches; measure node voltages and component currents.", "Rangkai jumper, resistor, LED dan sakelar pada breadboard virtual; ukur tegangan dan arus komponen.", "electronics-bench.html"],
  ["ESP32 Live IoT Laboratory", "ESP32 Live IoT Laboratory", "BH1750 · DHT22 · USB · Wi-Fi", "Explore light, temperature and humidity in simulation, over local USB, or via the public remote sensor feed when enabled.", "Eksplorasi cahaya, suhu dan kelembapan melalui simulasi, USB lokal, atau feed ESP32 jarak jauh jika diaktifkan.", "esp32-live-iot.html"],
  ["Toba Network Lab V1.0", "Toba Network Lab V1.0", "IPv4 · Ethernet · Static routing · CLI", "Build a topology with PCs, switches, routers and servers; configure IP, ping, trace and inspect packet events.", "Bangun topologi PC, switch, router, dan server; konfigurasi IPv4, static route, ping, traceroute, CLI dan animasi paket.", "network-lab/index.html"],
  ["Packet journey (Indonesian)", "Perjalanan paket web", "DNS · TCP/TLS · MPLS · Spine-leaf", "Follow a web request and compare packet headers across 28 steps.", "Ikuti permintaan dan respons web dalam 28 langkah. Bandingkan header, label MPLS dan jalur spine.", "packet-journey/index.html"],
] as const;

const groups = [
  { slug: "iot", en: "Sensors, IoT & communications", ina: "Sensor, IoT & komunikasi", descEn: "Measure, connect and protect data.", descId: "Ukur, kirim, dan lindungi data sensor.", indices: [0,13,9,10] },
  { slug: "electronics", en: "Electronics & signal processing", ina: "Elektronika & pengolahan sinyal", descEn: "Build circuits and improve measurement quality.", descId: "Rangkai sirkuit dan tingkatkan kualitas pengukuran.", indices: [7,12,4] },
  { slug: "automation", en: "Control, automation & robotics", ina: "Kendali, otomasi & robotika", descEn: "Observe feedback, motion and decision making.", descId: "Amati umpan balik, gerak, dan pengambilan keputusan.", indices: [5,2,8] },
  { slug: "energy", en: "Energy & electrical power", ina: "Energi & sistem tenaga listrik", descEn: "Balance generation, storage and demand.", descId: "Seimbangkan pembangkitan, penyimpanan, dan beban.", indices: [3,11] },
  { slug: "ai-farming", en: "AI & smart farming", ina: "AI & pertanian cerdas", descEn: "Explore intelligent monitoring and agricultural control.", descId: "Eksplorasi monitoring cerdas dan kendali pertanian.", indices: [6,1] },
  { slug: "networking", en: "Computer networking & internetworking", ina: "Jaringan Komputer & Antar Jaringan", descEn: "Build, configure and troubleshoot Ethernet and IPv4 networks.", descId: "Rancang, konfigurasi dan telusuri gangguan jaringan Ethernet dan IPv4.", indices: [14,15] },
] as const;

const urlFor = (i: number) => base + (labs[i][5] || "index.html?tab=" + ["robot","solar","signal","motor","ai"][i-2]);

export function VirtualLab({ locale }: { locale: "en" | "id" }) {
  const id = locale === "id";
  const t = (ina: string, en: string) => id ? ina : en;
  return <div className="min-h-screen bg-[#f0f4f8]">
    <Header locale={locale} enHref="/virtual-lab/" idHref="/id/lab-virtual/" />
    <main id="main" className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-sm font-bold uppercase tracking-wide text-[#075b65]">{t("Sumber belajar · Teknik Elektro","Learning resources · Electrical engineering")}</p>
        <h1 className="mt-3 font-sans text-4xl font-bold leading-tight text-[#10243a] md:text-5xl">{t("Laboratorium Virtual Teknik Elektro","Electrical Engineering Virtual Laboratory")}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[#34465a]">{t("Pilih bidang yang ingin dipelajari, jalankan eksperimen, ubah parameter, lalu amati hasilnya. Untuk siswa SMA/SMK, mahasiswa, dan guru.","Choose a subject, launch an experiment, adjust parameters and observe the results. For school students, university students and teachers.")}</p>
        <div className="mt-5 flex flex-wrap gap-3 text-base font-semibold text-[#10243a]">
          <span className="rounded-lg border border-[#9caebf] bg-white px-4 py-2">{labs.length} {t("eksperimen","experiments")}</span>
          <span className="rounded-lg border border-[#9caebf] bg-white px-4 py-2">{groups.length} {t("bidang","subjects")}</span>
          <span className="rounded-lg border border-[#9caebf] bg-white px-4 py-2">{t("Simulasi · USB · Wi-Fi","Simulation · USB · Wi-Fi")}</span>
        </div>
        <section className="mt-6 rounded-xl border border-[#8295a8] bg-[#102b43] p-5 text-white">
          <p className="text-sm font-bold uppercase tracking-wide text-[#bcebe8]">Engineering Technology Showcase</p>
          <h2 className="mt-1 text-2xl font-bold">{t("Demonstrasi dan akses peserta","Demonstrations and participant access")}</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[#e4f2fc]">{t("Enam demo utama dalam 35 menit, navigasi 15 eksperimen, QR Code peserta dan paket lokal tanpa internet.","Six main demos in 35 minutes, navigation across 15 experiments, participant QR codes and an offline package.")}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a className="rounded-lg bg-white px-5 py-3 text-base font-bold text-[#10243a]" href={base+"showcase.html"}>{t("Mulai Demonstration Mode","Start Demonstration Mode")}</a>
            <a className="rounded-lg border border-white px-5 py-3 text-base font-semibold text-white" href={base+"offline/Toba-Virtual-Lab.zip"} download>{t("Unduh paket offline ZIP","Download offline ZIP")}</a>
          </div>
        </section>
        <div className="mt-5 rounded-xl border border-[#8295a8] bg-white p-4 text-base leading-7 text-[#10243a]">
          <strong>{t("Siap untuk demonstrasi proyektor.","Projector-ready demonstrations.")}</strong>{" "}{t("Setiap simulator menggunakan tampilan kontras tinggi secara default. Gunakan tombol Proyektor, Ringkas, atau Layar penuh pada halaman eksperimen.","Each simulator uses a high-contrast display by default. Use Projector, Compact, or Full screen on the experiment page.")}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-[#9caebf] bg-white p-5">
            <p className="text-sm font-bold uppercase tracking-wide text-[#075b65]">{t("Praktikum perangkat nyata","Physical hardware lab")}</p>
            <h2 className="mt-2 font-sans text-2xl font-bold text-[#10243a]">ESP32 Live IoT Laboratory</h2>
            <p className="mt-2 text-base leading-7 text-[#34465a]">{t("BH1750 dan DHT22: pilih simulasi, USB lokal, atau Wi-Fi Remote. Firmware dan panduan tersedia.","BH1750 and DHT22: choose simulation, local USB or Wi-Fi Remote. Firmware and guide included.")}</p>
            <a href={urlFor(13)} className="mt-4 inline-flex rounded-lg bg-[#075b65] px-5 py-3 text-base font-semibold text-white">{t("Mulai praktikum ESP32","Start ESP32 lab")} →</a>
            <p className="mt-4 text-base leading-7 text-[#34465a]">{t("Ingin mengajarkan cara menampilkan data sensor di Grafana?", "Teaching a class how to display sensor data in Grafana?")}{" "}<Link className="font-bold text-[#075b65] underline underline-offset-4" href={id ? "/id/workshop/monitoring-iot/" : "/workshops/iot-monitoring/"}>{t("Lihat workshop ESP32 untuk institusi", "Explore the ESP32 workshop for institutions")}</Link></p>
          </article>
          <article className="rounded-2xl border border-[#9caebf] bg-white p-5">
            <p className="text-sm font-bold uppercase tracking-wide text-[#075b65]">{t("Panduan & materi","Guides & materials")}</p>
            <h2 className="mt-2 font-sans text-2xl font-bold text-[#10243a]">Building Intelligent Systems</h2>
            <p className="mt-2 text-base leading-7 text-[#34465a]">{t("Slide presentasi, modul peserta, lembar kerja, kuis, dan panduan pemateri.","Presentation slides, participant module, worksheets, quiz and presenter guide.")}</p>
            <a href={id?"/id/lab-virtual/materi/":"/virtual-lab/materials/"} className="mt-4 inline-flex rounded-lg border border-[#637b90] px-5 py-3 text-base font-semibold text-[#10243a]">{t("Lihat materi","View materials")} →</a>
          </article>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
          <aside className="rounded-2xl border border-[#9caebf] bg-white p-4 lg:sticky lg:top-28">
            <h2 className="text-base font-bold text-[#10243a]">{t("Bidang eksperimen","Experiment subjects")}</h2>
            <nav aria-label={t("Bidang eksperimen","Experiment subjects")} className="mt-3 flex flex-wrap gap-2 lg:flex-col">
              {groups.map((g)=><a key={g.slug} href={"#"+g.slug} className="flex items-center justify-between gap-3 rounded-lg border border-[#9caebf] px-3 py-2 text-base font-medium text-[#10243a] hover:bg-[#e6eef6]"><span>{id?g.ina:g.en}</span><span className="text-sm text-[#34465a]">{g.indices.length}</span></a>)}
            </nav>
            <div className="mt-4 border-t border-[#9caebf] pt-3 text-sm leading-6 text-[#34465a]">{t("Pilih kategori, buka eksperimen, atur parameter, amati hasil, lalu kerjakan tantangan.","Choose a category, open an experiment, adjust parameters, observe results, then complete the challenge.")}</div>
          </aside>
          <div className="min-w-0 space-y-9">
            {groups.map((g, groupIndex)=><section key={g.slug} id={g.slug} aria-labelledby={g.slug+"-title"} className="scroll-mt-28">
              <div className="mb-4 border-b border-[#9caebf] pb-3">
                <p className="text-sm font-bold uppercase tracking-wide text-[#075b65]">{t("Bidang","Subject")} {String(groupIndex+1).padStart(2,"0")} · {g.indices.length} {t("eksperimen","experiments")}</p>
                <h2 id={g.slug+"-title"} className="mt-1 font-sans text-2xl font-bold text-[#10243a] md:text-3xl">{id?g.ina:g.en}</h2>
                <p className="mt-1 text-base leading-7 text-[#34465a]">{id?g.descId:g.descEn}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {g.indices.map((i)=>{const [en,ina,topic,descEn,descId]=labs[i];return <article key={en} className="flex min-w-0 flex-col rounded-xl border border-[#9caebf] bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold"><span className="text-[#075b65]">{t("Eksperimen","Experiment")} {String(i+1).padStart(2,"0")}</span><span className="rounded-md bg-[#e6eef6] px-2 py-1 text-[#34465a]">{i===13?t("Simulasi + perangkat nyata","Simulation + hardware"):t("Simulasi","Simulation")}</span></div>
                  <h3 className="mt-3 font-sans text-xl font-bold text-[#10243a]">{id?ina:en}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#075b65]">{topic}</p>
                  <p className="mt-2 flex-1 text-base leading-7 text-[#34465a]">{id?descId:descEn}</p>
                  <a className="mt-4 inline-flex items-center justify-between rounded-lg border border-[#9caebf] px-3 py-2.5 text-base font-bold text-[#10243a] hover:bg-cream-soft" href={urlFor(i)}>{t("Buka eksperimen","Open experiment")} <span aria-hidden="true">→</span></a>
                </article>;})}
              </div>
            </section>)}
            <section className="rounded-xl border border-[#9caebf] bg-white p-5">
              <h2 className="font-sans text-xl font-bold text-[#10243a]">{t("Catatan penggunaan","Usage notes")}</h2>
              <p className="mt-2 text-base leading-7 text-[#34465a]">{t("Simulasi memakai data sintetis dan model edukatif, bukan digital twin tervalidasi. ESP32 mendukung USB pada browser kompatibel dan Wi-Fi Remote jika feed publik aktif. Antarmuka simulator berbahasa Indonesia.","Simulations use synthetic data and educational models, not validated digital twins. ESP32 supports USB on compatible browsers and Wi-Fi Remote when the public feed is enabled. Simulator interfaces are in Indonesian.")}</p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm text-[#075b65]"><a className="underline" href={base+"index.html"}>{t("Simulator interaktif","Interactive simulators")}</a><a className="underline" href={base+"explorer.html"}>Lab Explorer</a></div>
            </section>
          </div>
        </div>
      </section>
    </main>
    <Footer locale={locale} />
  </div>;
}
