import Link from "next/link";
import { ArrowUpRight, FlaskConical, Network, Presentation, Download, GraduationCap, BookOpen, CloudSun, Cpu, Handshake } from "lucide-react";

export function PortalQuickAccess({locale}:{locale:"en"|"id"}){
  const id=locale==="id", t=(en:string,ina:string)=>id?ina:en, home=id?"/id/":"/", lab=id?"/id/lab-virtual/":"/virtual-lab/", base="/virtual-lab-simulators/";
  const access=[
    {icon:GraduationCap,title:"TobaFarm Academy",desc:t("Proposed practical training programmes","Usulan program pelatihan praktik"),href:id?"/id/akademi/":"/academy/"},
    {icon:FlaskConical,title:t("Innovation Ecosystem","Ekosistem Inovasi"),desc:t("Seven platform profiles and access routes","Tujuh profil platform dan jalur akses"),href:id?"/id/ekosistem-inovasi/":"/innovation/"},
    {icon:BookOpen,title:t("Research Hub","Pusat Riset"),desc:t("Projects, evidence and publications","Proyek, bukti dan publikasi"),href:id?"/id/pusat-riset/":"/research/"},
    {icon:FlaskConical,title:t("Virtual Laboratory","Laboratorium Virtual"),desc:t("15 browser-based experiments","15 eksperimen berbasis browser"),href:lab},
    {icon:Presentation,title:"Engineering Showcase",desc:t("Six demos in 35 minutes","Enam demo dalam 35 menit"),href:base+"showcase.html"},
    {icon:Network,title:"Toba Network Lab",desc:t("Interactive network simulation","Simulasi jaringan interaktif"),href:base+"network-lab/index.html"},
    {icon:Cpu,title:"ESP32 Live IoT",desc:t("Simulation and real sensors","Simulasi dan sensor fisik"),href:base+"esp32-live-iot.html"},
    {icon:Download,title:t("Offline Virtual Lab","Lab Virtual Offline"),desc:t("Download the ZIP package","Unduh paket ZIP"),href:base+"offline/Toba-Virtual-Lab.zip"},
    {icon:BookOpen,title:t("Publications","Publikasi"),desc:t("Scholarly work and community engagement","Karya ilmiah dan pengabdian"),href:id?"/id/publikasi/":"/publications/"},
    {icon:GraduationCap,title:t("Research Grant Radar","Radar Hibah Riset"),desc:t("Research funding opportunities","Peluang pendanaan penelitian"),href:"/research-funding/"},
    {icon:CloudSun,title:t("Weather & monitoring","Cuaca & monitoring"),desc:t("BMKG forecast and labelled simulation","Prakiraan BMKG dan simulasi berlabel"),href:home+"#climate"},
    {icon:CloudSun,title:"Toba AgroClimate",desc:t("Experimental crop-calendar pilot","Prototipe kalender tanam eksperimental"),href:"https://kalendertanam.tobasmartfarming.com/"},
    {icon:Handshake,title:t("Services & training","Layanan & pelatihan"),desc:t("Practical pilots and workshops","Pilot terapan dan workshop"),href:id?"/id/layanan/":"/services/"}
  ];
  return <section id="portal-access" className="bg-cream-soft py-14 md:py-20">
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.15em] text-teal-deep">{t("Quick access","Akses cepat")}</p><h2 className="mt-3 text-3xl font-bold tracking-tight text-forest-deep md:text-4xl">{t("Digital platforms & services","Platform digital & layanan")}</h2><p className="mt-3 max-w-2xl text-muted">{t("Choose a resource and start exploring, learning or collaborating.","Pilih sumber daya untuk mulai menjelajah, belajar atau berkolaborasi.")}</p></div><Link href={lab} className="rounded-md bg-forest px-5 py-3 text-sm font-semibold text-white hover:bg-forest-mid">{t("Explore all experiments","Jelajahi semua eksperimen")} →</Link></div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{access.map(({icon:Icon,title,desc,href})=><a key={href} href={href} className="group flex items-start gap-4 rounded-lg border border-[var(--line)] bg-white p-5 transition hover:border-teal hover:shadow-sm"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-cream-soft text-teal-deep"><Icon size={24} aria-hidden/></span><span className="min-w-0 flex-1"><span className="block font-semibold text-forest-deep">{title}</span><span className="mt-1 block text-sm leading-5 text-muted">{desc}</span></span><ArrowUpRight size={17} className="shrink-0 text-teal-deep" aria-hidden/></a>)}</div>
    </div>
  </section>;
}
