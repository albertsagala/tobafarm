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
] as const;

export function VirtualLab({ locale }: { locale: "en" | "id" }) {
  const id = locale === "id";
  return <div className="min-h-screen bg-cream-soft">
    <Header locale={locale} enHref="/virtual-lab/" idHref="/id/lab-virtual/" />
    <main id="main" className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-xs uppercase tracking-[0.22em] text-teal-deep">{id ? "Sumber belajar · Demonstrasi teknologi" : "Learning resources · Technology demonstrations"}</p>
        <h1 className="font-display mt-3 text-4xl text-forest-deep md:text-6xl">Electrical Engineering Virtual Laboratory</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{id ? "Eksplorasi empat belas eksperimen interaktif Teknik Elektro untuk siswa SMA/SMK, mahasiswa, dan guru. Ubah parameter, amati respons, dan hubungkan sensor, komunikasi, AI, energi, serta sistem kendali." : "Explore fourteen interactive electrical engineering experiments for school students, university students and teachers. Change parameters, observe responses and connect sensing, communications, AI, energy and control."}</p>
        <p className="mt-4 rounded-xl border border-[var(--line)] bg-white p-4 text-sm leading-6 text-muted">{id ? "Mode simulasi menggunakan data sintetis dan model edukatif, bukan digital twin tervalidasi. ESP32 Live IoT Lab juga mendukung pengukuran fisik melalui USB pada browser kompatibel dan Wi-Fi Remote jika feed publik diaktifkan. Antarmuka simulator menggunakan bahasa Indonesia." : "Simulation modes use educational synthetic data and models, not validated digital twins. ESP32 Live IoT Lab also supports physical measurements via USB on compatible browsers and a remote feed when enabled. The simulator interfaces are in Indonesian."}</p>
        <a href={base+"index.html"} className="mt-6 inline-flex rounded-full bg-forest px-6 py-3 font-medium text-white">{id ? "Buka 7 simulator awal (layar penuh)" : "Open 7 original simulators (full screen)"}</a>
        <a href={base+"explorer.html"} className="ml-2 mt-6 inline-flex rounded-full border border-forest bg-white px-6 py-3 font-medium text-forest-deep">{id ? "Buka 5 eksperimen baru (Explorer)" : "Open 5 new experiments (Explorer)"}</a>
        <section className="mt-8 rounded-2xl border border-[var(--line)] bg-white p-6" aria-labelledby="esp32-live">
          <p className="text-xs uppercase tracking-[0.22em] text-teal-deep">{id?"Eksperimen 14 · Perangkat fisik dan simulasi":"Experiment 14 · Physical hardware and simulation"}</p>
          <h2 id="esp32-live" className="font-display mt-2 text-3xl text-forest-deep">ESP32 Live IoT Laboratory</h2>
          <p className="mt-2 max-w-3xl text-muted">{id?"Monitor BH1750 dan DHT22 melalui tiga mode: simulasi, USB lokal, dan Wi-Fi Remote (setelah konfigurasi server). Firmware dan panduan tersedia.":"Monitor BH1750 and DHT22 in three modes: simulation, local USB and Wi-Fi Remote (after server configuration). Firmware and setup guide included."}</p>
          <a href={base+"esp32-live-iot.html"} className="mt-4 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-medium text-white">{id?"Buka ESP32 IoT Lab":"Open ESP32 IoT Lab"}</a>
        </section>
        <section className="mt-8 rounded-2xl border border-[var(--line)] bg-white p-6" aria-labelledby="electronics-bench">
          <p className="text-xs uppercase tracking-[0.22em] text-teal-deep">{id?"Eksperimen 13 · Rangkai dan ukur":"Experiment 13 · Build and measure"}</p>
          <h2 id="electronics-bench" className="font-display mt-2 text-3xl text-forest-deep">Virtual Electronics Bench</h2>
          <p className="mt-2 max-w-3xl text-muted">{id?"Rangkai sirkuit DC pada breadboard, ubah resistansi, nyalakan LED, ukur tegangan dengan probe virtual, dan selesaikan tiga misi engineering.":"Build DC circuits on a virtual breadboard, change resistance, light LEDs, measure voltage with virtual probes, and solve three engineering challenges."}</p>
          <a href={base+"electronics-bench.html"} className="mt-4 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-medium text-white">{id?"Mulai merangkai":"Start building"}</a>
        </section>
        <section className="mt-8 rounded-2xl border border-[var(--line)] bg-white p-6" aria-labelledby="lab-materials">
          <p className="text-xs uppercase tracking-[0.22em] text-teal-deep">{id?"Materi seminar":"Seminar materials"}</p>
          <h2 id="lab-materials" className="font-display mt-2 text-3xl text-forest-deep">Building Intelligent Systems</h2>
          <p className="mt-2 max-w-3xl text-muted">{id?"Baca atau unduh slide presentasi, modul peserta, lembar kerja dan kuis, cover, serta panduan pemateri.":"Read or download presentation slides, participant module, worksheets and quiz, cover, and presenter guide."}</p>
          <a href={id?"/id/lab-virtual/materi/":"/virtual-lab/materials/"} className="mt-4 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-medium text-white">{id?"Lihat dan unduh materi":"View and download materials"}</a>
        </section>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {labs.map(([en,ina,topic,descEn,descId,file],i)=><article key={en} className="flex flex-col rounded-2xl border border-[var(--line)] bg-white p-6">
            <p className="text-xs font-medium text-teal-deep">{String(i+1).padStart(2,"0")} · {topic}</p>
            <h2 className="font-display mt-3 text-2xl text-forest-deep">{id ? ina : en}</h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted">{id ? descId : descEn}</p>
            <a className="mt-4 text-sm font-medium text-teal-deep underline" href={file ? base+file : base+"index.html?tab="+["robot","solar","signal","motor","ai"][i-2]}>{id?"Buka simulator":"Open simulator"}</a>
          </article>)}
        </div>
      </section>
      <section id="interactive-lab" className="scroll-mt-28 mx-auto mt-12 max-w-7xl px-5 md:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl text-forest-deep">{id?"Laboratorium interaktif":"Interactive laboratory"}</h2>
          <a className="text-sm font-medium text-teal-deep underline" href={base+"index.html"}>{id?"Buka layar penuh":"Full-screen view"}</a>
        </div>
        <p className="mb-3 text-sm text-muted">{id?"Jika simulator tidak tampil di bawah, gunakan tautan Buka layar penuh untuk menjalankan laboratorium secara langsung.":"If the simulator does not appear below, use the full-screen link to launch the laboratory directly."}</p>
        <iframe src={base+"index.html"} title="Electrical Engineering Virtual Laboratory" className="w-full rounded-2xl border border-[var(--line)] bg-white" style={{height:"1050px"}} loading="lazy" />
      </section>
    </main>
    <Footer locale={locale} />
  </div>;
}
