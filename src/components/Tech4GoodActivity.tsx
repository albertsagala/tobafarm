import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { tech4goodPhotos } from "@/lib/tech4good-photos";

type Locale = "id" | "en";

const paths = { id: "/id/kegiatan/ieee-tech4good/", en: "/activities/ieee-tech4good/" };
const copy = {
  id: {
    title: "IEEE Tech4Good 2025: Hidroponik Seledri di Banua Luhu",
    description: "Dokumentasi pemasangan hidroponik vertikal berbasis IoT dan energi surya, pelatihan petani, dan panen perdana seledri di Tapanuli Utara.",
    funding: "Proyek ini didanai oleh IEEE Humanitarian Technologies Board (HTB) melalui program IEEE Tech4Good Projects Call 2025.",
    project: "Tim Institut Teknologi Del yang dipimpin Albert Sagala bekerja sama dengan Kelompok Tani Roma Sejahtera Tani di Desa Banua Luhu, Kecamatan Pagaran, Tapanuli Utara. Kegiatan mencakup pemasangan sistem hidroponik vertikal, integrasi pemantauan IoT dan energi surya, serta pendampingan budidaya seledri.",
    milestone: "Pada 12 Desember 2025, mitra mengikuti pelatihan teknologi hidroponik, peresmian greenhouse, dan panen perdana seledri.",
    gallery: "Foto kegiatan",
    report: "Berita pelatihan dan panen perdana dari IT Del",
    back: "Publikasi dan pengabdian kepada masyarakat",
  },
  en: {
    title: "IEEE Tech4Good 2025: Celery Hydroponics in Banua Luhu",
    description: "Photos from the installation of solar-integrated IoT vertical hydroponics, farmer training, and the first celery harvest in North Tapanuli.",
    funding: "The IEEE Humanitarian Technologies Board (HTB) funded this project through the IEEE Tech4Good Projects Call 2025.",
    project: "The Institut Teknologi Del team, led by Albert Sagala, partnered with the Roma Sejahtera Tani farmers’ group in Banua Luhu, Pagaran, North Tapanuli. The project installed a vertical hydroponic system, integrated IoT monitoring and solar power, and supported farmers in growing celery.",
    milestone: "On 12 December 2025, the partners held a hydroponics training session, inaugurated the greenhouse, and harvested the first celery crop.",
    gallery: "Event photos",
    report: "IT Del report on the training and first harvest",
    back: "Publications and community engagement",
  },
};

export function tech4goodMetadata(locale: Locale): Metadata {
  const { title, description } = copy[locale];
  return { title, description, alternates: { canonical: paths[locale], languages: paths } };
}

export function Tech4GoodActivity({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <div className="min-h-screen bg-cream-soft">
      <Header locale={locale} enHref={paths.en} idHref={paths.id} />
      <main id="main">
        <header className="bg-navy pb-14 pt-32 text-cream md:pt-40">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h1 className="font-display max-w-4xl text-4xl leading-tight md:text-6xl">{text.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-cream/80">{text.funding}</p>
          </div>
        </header>
        <article className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <div className="max-w-3xl space-y-4 leading-8 text-muted">
            <p>{text.project}</p>
            <p>{text.milestone}</p>
            <a className="inline-block font-medium text-teal-deep underline underline-offset-4" href="https://www.del.ac.id/?p=17622">{text.report}</a>
          </div>
          <section className="mt-10" aria-labelledby="tech4good-photos">
            <h2 id="tech4good-photos" className="font-display text-3xl text-forest-deep">{text.gallery}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tech4goodPhotos.map(({ file, width, height, alt, caption }) => (
                <figure key={file} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
                  <a href={`/images/activities/ieee-tech4good/${file}.webp`} className="block">
                    <Image
                      src={`/images/activities/ieee-tech4good/${file}.webp`}
                      alt={alt[locale]}
                      width={width}
                      height={height}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </a>
                  <figcaption className="px-4 py-3 text-sm leading-6 text-muted">{caption[locale]}</figcaption>
                </figure>
              ))}
            </div>
          </section>
          <Link className="mt-8 inline-block font-medium text-teal-deep underline underline-offset-4" href={locale === "id" ? "/id/publikasi/#community-service" : "/publications/#community-service"}>{text.back}</Link>
        </article>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
