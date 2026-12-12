import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

type Locale = "id" | "en";
const paths = { id: "/id/kegiatan/irigasi-tetes-pardomuan/", en: "/activities/pardomuan-drip-irrigation/" };
const source = "https://www.del.ac.id/?p=14185";
const copy = {
  id: {
    title: "Pelatihan Irigasi Tetes dan Pupuk Organik Cair di Pardomuan",
    description: "Pengabdian kepada masyarakat di kebun stroberi Desa Pardomuan, Kecamatan Onanrunggu, Samosir, pada 27 September 2022.",
    team: "Albert Sagala memimpin kegiatan pengabdian kepada masyarakat ini bersama tim IT Del, Irvan Saragih dan Dohar Manik. Tim bekerja sama dengan Dr. Tumiur Gultom dan Dinas Ketahanan Pangan dan Pertanian, dengan dukungan LPPM IT Del dan Program Studi Teknik Elektro.",
    practice: "Petani berlatih memasang irigasi tetes gravitasi untuk menggantikan penyiraman manual di kebun stroberi. Tangki setinggi dua meter menyalurkan air melalui filter, sementara timer mengatur jadwal penyiraman. IT Del mencatat 90 titik penetes pada instalasi dan 300 bibit stroberi di kebun. Tim dinas juga melatih kelompok tani dan warga membuat pupuk organik cair.",
    gallery: "Dokumentasi kegiatan",
    photos: [
      "Kegiatan di kebun stroberi dengan jaringan irigasi tetes.",
      "Tangki air di sisi kebun stroberi.",
      "Foto bersama perwakilan tim dan mitra.",
      "Foto bersama peserta dan tim pelaksana.",
    ],
    credit: "Sumber berita dan foto: Institut Teknologi Del",
    back: "Publikasi dan pengabdian kepada masyarakat",
  },
  en: {
    title: "Drip Irrigation and Liquid Organic Fertiliser Training in Pardomuan",
    description: "Community engagement at a strawberry garden in Pardomuan Village, Onanrunggu, Samosir, on 27 September 2022.",
    team: "Albert Sagala led the community project with IT Del team members Irvan Saragih and Dohar Manik. They worked with Dr. Tumiur Gultom and the Food Security and Agriculture Office, with support from IT Del’s research and community engagement office and Electrical Engineering programme.",
    practice: "Farmers practised installing gravity-fed drip irrigation to replace manual watering in the strawberry garden. A water tank elevated two metres fed the system through a filter, and a timer scheduled watering. IT Del reported 90 emitters and 300 strawberry seedlings at the site. The agriculture office also taught farmers and residents how to make liquid organic fertiliser.",
    gallery: "Event photos",
    photos: [
      "Participants working in the strawberry garden among drip irrigation lines.",
      "Water tank beside the strawberry garden.",
      "Group photo with representatives of the project team and partners.",
      "Group photo with participants and the project team.",
    ],
    credit: "Report and photo credit: Institut Teknologi Del",
    back: "Publications and community engagement",
  },
};
const dimensions = [[1024, 471], [1024, 596], [300, 226], [300, 226]];

export function pardomuanMetadata(locale: Locale): Metadata {
  const { title, description } = copy[locale];
  return { title, description, alternates: { canonical: paths[locale], languages: paths } };
}

export function PardomuanActivity({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <div className="min-h-screen bg-cream-soft">
      <Header locale={locale} enHref={paths.en} idHref={paths.id} />
      <main id="main">
        <header className="bg-navy pb-14 pt-32 text-cream md:pt-40">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h1 className="font-display max-w-4xl text-4xl leading-tight md:text-6xl">{text.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-cream/80">{text.description}</p>
          </div>
        </header>
        <article className="mx-auto max-w-6xl px-5 py-12 md:px-8">
          <div className="max-w-3xl space-y-4 leading-8 text-muted">
            <p>{text.team}</p>
            <p>{text.practice}</p>
          </div>
          <section className="mt-10" aria-labelledby="pardomuan-photos">
            <h2 id="pardomuan-photos" className="font-display text-3xl text-forest-deep">{text.gallery}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {text.photos.map((caption, index) => {
                const [width, height] = dimensions[index];
                return (
                  <figure key={caption} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white">
                    <Image src={`/images/activities/irigasi-pardomuan/${index + 1}.webp`} width={width} height={height} alt={caption} className="mx-auto h-auto max-w-full" />
                    <figcaption className="px-4 py-3 text-sm leading-6 text-muted">{caption}</figcaption>
                  </figure>
                );
              })}
            </div>
            <a href={source} className="mt-5 inline-block font-medium text-teal-deep underline underline-offset-4">{text.credit}</a>
          </section>
          <Link className="mt-8 block font-medium text-teal-deep underline underline-offset-4" href={locale === "id" ? "/id/publikasi/#community-service" : "/publications/#community-service"}>{text.back}</Link>
        </article>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
