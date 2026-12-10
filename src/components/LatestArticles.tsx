import Link from "next/link";

const latest = [
  { date: "10 Desember 2026", iso: "2026-12-10", category: "Insights – Agricultural Policy", title: "Quo Vadis Transformasi Pertanian Indonesia?", description: "Lima agenda strategis menuju pertanian cerdas dan berkelanjutan.", href: "/id/artikel/quo-vadis-transformasi-pertanian-indonesia/" },
  { date: "7 November 2026", iso: "2026-11-07", category: "Keamanan Siber · Forensik", title: "Lawful Interception Management System (LIMS): Arsitektur, Kontrol Keamanan, dan Audit Forensik", description: "Mengenal arsitektur ETSI, kontrol akses, insider threat, dan audit digital berbasis panduan NIST.", href: "/id/artikel/lawful-interception-lims-keamanan-siber/" },
  { date: "7 November 2026", iso: "2026-11-07", category: "AI · Keselamatan sistem", title: "Passengers: Ketika Otomatisasi Gagal, Siapa yang Mengambil Kendali?", description: "Dari kapal antarbintang ke pertanian vertikal: fault detection, fail-safe, dan tanggung jawab manusia dalam sistem otomatis.", href: "/id/artikel/passengers-otomatisasi-fail-safe/" },
  { date: "28 Oktober 2026", iso: "2026-10-28", category: "Refleksi · Penelitian", title: "Bangkit Penelitian Indonesia: Semangat Sumpah Pemuda", description: "Refleksi tentang pemuda, integritas akademik, kemandirian ilmu pengetahuan, dan inovasi yang berdampak.", href: "/articles/bangkit-penelitian-indonesia-sumpah-pemuda-2026/" },
  { date: "20 Oktober 2026", iso: "2026-10-20", category: "Jaringan komputer · Tutorial", title: "Memahami VLAN, VTP, dan Inter-VLAN Routing melalui Cisco Packet Tracer", description: "Konsep, konfigurasi tiga switch dan satu router, serta pengujian konektivitas jaringan.", href: "/id/artikel/vtp-vlan-inter-vlan-routing/" },
];

export function LatestArticles({ locale = "id" }: { locale?: "id" | "en" }) {
  const id = locale === "id";
  const entries = [...latest].sort((a, b) => b.iso.localeCompare(a.iso)).slice(0, 3);
  return (
    <section aria-labelledby="latest-articles-title" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-deep">{id ? "Baru di TobaFarm" : "New on TobaFarm"}</p>
            <h2 id="latest-articles-title" className="font-display mt-2 text-3xl text-forest-deep md:text-4xl">{id ? "Berita & artikel terbaru" : "News & latest insights"}</h2>
            <p className="mt-2 text-sm text-muted">{id ? "Bacaan terbaru, diurutkan berdasarkan tanggal terbit." : "Most recent posts, ordered by publication date."}</p>
          </div>
          <Link href={id ? "/id/#articles" : "/#articles"} className="text-sm font-semibold text-teal-deep underline underline-offset-4">{id ? "Lihat semua artikel" : "Browse all articles"}</Link>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          {entries.map((article, i) => (
            <article key={article.href} className={i===0 ? "flex flex-col rounded-lg border border-[var(--line)] bg-navy p-7 text-white lg:row-span-2 lg:p-10" : "flex flex-col rounded-lg border border-[var(--line)] bg-cream-soft p-6"}>
              <p className={"text-xs font-semibold uppercase tracking-wider "+(i===0?"text-teal-bright":"text-teal-deep")}>{i === 0 ? (id ? "Terbaru · " : "Newest · ") : ""}{article.category}</p>
              <time dateTime={article.iso} className={"mt-3 text-sm "+(i===0?"text-cream/80":"text-muted")}>{article.date}</time>
              <h3 className={"font-display mt-3 leading-tight "+(i===0?"text-3xl text-white md:text-4xl":"text-xl text-forest-deep md:text-2xl")}><Link href={article.href} className="hover:underline">{article.title}</Link></h3>
              <p className={"mt-3 flex-1 leading-7 "+(i===0?"text-base text-cream/90":"text-sm text-muted")}>{article.description}</p>
              <Link href={article.href} className={"mt-6 w-fit rounded-md px-5 py-2.5 text-sm font-semibold "+(i===0?"bg-teal-bright text-navy hover:bg-white":"bg-forest text-white hover:bg-forest-mid")}>{id ? "Baca artikel" : "Read article"}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
