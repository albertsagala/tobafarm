// V3 portal navigation — existing routes remain canonical.
export type PortalLocale = "en" | "id";
export type PortalLink = { label: string; href: string; description?: string };
export type PortalGroup = { key: string; label: string; links: PortalLink[] };

export function portalGroups(locale: PortalLocale): PortalGroup[] {
  const id = locale === "id", home = id ? "/id/" : "/";
  const t = (en: string, ina: string) => id ? ina : en;
  const lab = id ? "/id/lab-virtual/" : "/virtual-lab/";
  const base = "/virtual-lab-simulators/";
  const link = (en: string, ina: string, href: string, enDesc?: string, idDesc?: string): PortalLink =>
    ({label:t(en,ina),href,description:enDesc && idDesc ? t(enDesc,idDesc) : undefined});
  return [
    {key:"about",label:t("About","Tentang"),links:[
      link("About TobaFarm","Profil TobaFarm",home+"#about","A research platform from North Sumatra.","Platform riset dari Sumatera Utara."),
      link("Research facility","Fasilitas riset",home+"#facility"),
      link("Documentation","Dokumentasi",home+"#gallery"),
      link("Collaboration","Kolaborasi",id?"/id/kolaborasi/":"/collaboration/")
    ]},
    {key:"research",label:t("Research","Riset"),links:[
      link("Research Hub","Pusat Riset",id?"/id/pusat-riset/":"/research/","Documented projects, publications and evidence.","Proyek terdokumentasi, publikasi, dan bukti."),
      link("Research directions","Bidang riset",home+"#projects"),
      link("Research stories","Cerita riset",home+"#research-stories"),
      link("Publications","Publikasi",id?"/id/publikasi/":"/publications/"),
      link("Research Grant Radar","Peluang hibah riset","/research-funding/")
    ]},
    {key:"innovation",label:t("Innovation","Inovasi"),links:[
      link("Innovation Ecosystem","Ekosistem Inovasi",id?"/id/ekosistem-inovasi/":"/innovation/","Platform profiles, access and research links.","Profil platform, akses dan keterkaitan riset."),
      link("JumaAI · restricted access","JumaAI · akses terbatas",id?"/id/ekosistem-inovasi/jumaai/":"/innovation/jumaai/"),
      link("TaniGram · in development","TaniGram · pengembangan",id?"/id/ekosistem-inovasi/tanigram/":"/innovation/tanigram/"),
      link("Smart farming systems","Sistem pertanian cerdas",home+"#facility"),
      link("Toba AgroClimate · pilot","Toba AgroClimate · prototipe","https://kalendertanam.tobasmartfarming.com/","Experimental crop calendar and water balance.","Kalender tanam dan neraca air eksperimental."),
      link("Applied technology","Teknologi terapan",home+"#projects"),
      link("Climate & monitoring","Cuaca & monitoring",home+"#climate"),
      link("Pilot services","Layanan penerapan",id?"/id/layanan/":"/services/")
    ]},
    {key:"education",label:t("Education","Pendidikan"),links:[
      link("TobaFarm Academy","TobaFarm Academy",id?"/id/akademi/":"/academy/","Proposed learning programmes.","Usulan program pembelajaran."),
      link("Institutional workshops","Workshop institusi",id?"/id/workshop/":"/workshops/"),
      link("Virtual Laboratory","Laboratorium Virtual",lab,"15 interactive experiments across six fields.","15 eksperimen interaktif dalam enam bidang."),
      link("Engineering Showcase","Engineering Showcase",base+"showcase.html"),
      link("Network Lab","Lab Jaringan",base+"network-lab/index.html"),
      link("ESP32 Live IoT","ESP32 Live IoT",base+"esp32-live-iot.html"),
      link("Teaching materials","Materi ajar",id?"/id/materi-ajar/":"/teaching/"),
      link("Supervision","Bimbingan mahasiswa",id?"/id/bimbingan/":"/supervision/")
    ]},
    {key:"insights",label:t("Insights","Wawasan"),links:[
      link("Articles & tutorials","Artikel & tutorial",id?"/id/wawasan/":"/insights/"),
      link("Content search","Pencarian konten",id?"/id/pencarian/":"/search/"),
      link("Latest articles","Artikel terbaru",home+"#latest-articles-title"),
      link("Technology & perspectives","Teknologi & perspektif",home+"#articles"),
      link("Research findings","Temuan riset",home+"#research-stories")
    ]},
    {key:"resources",label:t("Resources","Sumber daya"),links:[
      link("Learning resources","Sumber belajar",id?"/id/sumber-daya/":"/resources/"),
      link("Express interest","Pendaftaran minat",id?"/id/pendaftaran/":"/registration/"),
      link("Academic resources","Sumber akademik",home+"#resources"),
      link("IoT equipment","Peralatan IoT","/equipment/"),
      link("Services & training","Layanan & pelatihan",id?"/id/layanan/":"/services/"),
      link("Offline Virtual Lab (ZIP)","Lab Virtual offline (ZIP)",base+"offline/Toba-Virtual-Lab.zip")
    ]}
  ];
}
