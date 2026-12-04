"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookOpen, Download, ExternalLink, FileImage, FileText, GraduationCap, Presentation } from "lucide-react";

const materials = [
  { id:"12QRtlHnKffMS5nMnQNJfaa5iFt43KF0w", file:"Building_Intelligent_Systems_Final.pdf", en:"Building Intelligent Systems — Slides", ina:"Slide Building Intelligent Systems", descEn:"Technical lecture on AI, IoT, ESP32, DHT22 and conversational programming.", descId:"Presentasi teknikal AI, IoT, ESP32, DHT22 dan conversational programming.", size:"2.5 MB", format:"PDF", icon:Presentation, teacher:false },
  { id:"1oyYRzj9iiIL20x_AcSYH-h1yWOMB-IXt", file:"Modul_Peserta_AI_IoT.pdf", en:"Participant learning module", ina:"Modul Pembelajaran Peserta", descEn:"Reading material on sensors, networks, signal processing and intelligent systems.", descId:"Materi bacaan sensor, jaringan, pengolahan sinyal dan sistem cerdas.", size:"2.4 MB", format:"PDF", icon:BookOpen, teacher:false },
  { id:"1-OIs-Dm5-g2xKUOqtF7xfimkF2jyZX-4", file:"Lembar_Kerja_dan_Kuis.pdf", en:"Worksheets and quiz", ina:"Lembar Kerja dan Kuis", descEn:"Hands-on experiments, observation tables and quiz for students.", descId:"Eksperimen, tabel pengamatan dan kuis untuk siswa.", size:"186 KB", format:"PDF", icon:FileText, teacher:false },
  { id:"1ZjL55vzJmHYchcOoTnJqHLQNzZm_-vuH", file:"Building_Intelligent_Systems_Cover.png", en:"Presentation cover", ina:"Cover Presentasi", descEn:"Presentation cover with the IT Del logo.", descId:"Cover presentasi dengan logo IT Del.", size:"1.7 MB", format:"PNG", icon:FileImage, teacher:false },
  { id:"12-fnL-k7YjBBuNuS_ow0GBgpri8AswEd", file:"Panduan_Pemateri_Final.pdf", en:"Presenter guide", ina:"Panduan Pemateri", descEn:"Facilitator notes, demonstration instructions and answer key. For teachers and presenters.", descId:"Narasi pemateri, petunjuk demonstrasi dan kunci jawaban. Untuk guru dan pemateri.", size:"183 KB", format:"PDF", icon:GraduationCap, teacher:true },
] as const;
const view = (id: string) => "https://drive.google.com/file/d/"+id+"/view?usp=drivesdk";
const download = (id: string) => "https://drive.google.com/uc?export=download&id="+id;
const preview = (id: string) => "https://drive.google.com/file/d/"+id+"/preview";

export function VirtualLabMaterials({locale}: {locale:"en"|"id"}) {
  const id = locale === "id";
  const [selected, setSelected] = useState(0);
  const active = materials[selected];
  const lab = id ? "/id/lab-virtual/" : "/virtual-lab/";
  const card = (m: typeof materials[number], i: number) => {
    const Icon = m.icon;
    return <article key={m.id} className="flex flex-col rounded-2xl border border-[var(--line)] bg-white p-5">
      <div className="flex items-start justify-between gap-3"><Icon className="h-7 w-7 text-teal-deep" aria-hidden/><span className="text-xs text-muted">{m.format} · {m.size}</span></div>
      <h3 className="font-display mt-3 text-2xl text-forest-deep">{id?m.ina:m.en}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{id?m.descId:m.descEn}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={()=>{setSelected(i);document.getElementById("material-viewer")?.scrollIntoView({behavior:"smooth",block:"start"});}} aria-pressed={selected===i} className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium text-forest-deep">{id?"Lihat di laman":"Preview here"}</button>
        <a href={download(m.id)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-sm font-medium text-white"><Download size={16} aria-hidden/>{id?"Unduh":"Download"}</a>
        <a href={view(m.id)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2 py-2 text-sm text-teal-deep underline">{id?"Buka file":"Open file"}<ExternalLink size={14} aria-hidden/></a>
      </div>
    </article>;
  };
  return <div className="min-h-screen bg-cream-soft">
    <Header locale={locale} enHref="/virtual-lab/materials/" idHref="/id/lab-virtual/materi/"/>
    <main id="main" className="mx-auto max-w-7xl px-5 pb-16 pt-28 md:px-8">
      <a href={lab} className="text-sm font-medium text-teal-deep underline">{id?"Kembali ke Lab Virtual":"Back to Virtual Lab"}</a>
      <p className="mt-7 text-xs uppercase tracking-[0.22em] text-teal-deep">{id?"Sumber belajar · Materi seminar":"Learning resources · Seminar materials"}</p>
      <h1 className="font-display mt-3 text-4xl text-forest-deep md:text-6xl">Building Intelligent Systems</h1>
      <p className="mt-3 text-lg text-muted">Artificial Intelligence, Internet of Things, and Conversational Programming</p>
      <p className="mt-4 max-w-3xl leading-7 text-muted">{id?"Baca materi di laman ini atau unduh file asli untuk belajar offline. Gunakan Virtual Lab untuk mencoba eksperimen tanpa perangkat keras.":"Read the materials here or download the original files for offline study. Use the Virtual Lab to try experiments without hardware."}</p>
      <a href={lab} className="mt-5 inline-flex rounded-full bg-forest px-5 py-3 text-sm font-medium text-white">{id?"Buka tujuh simulator":"Open seven simulators"}</a>
      <section className="mt-10" aria-labelledby="participant-materials"><h2 id="participant-materials" className="font-display text-3xl text-forest-deep">{id?"Materi peserta":"Participant materials"}</h2><div className="mt-4 grid gap-4 md:grid-cols-2">{materials.map((m,i)=>!m.teacher?card(m,i):null)}</div></section>
      <section id="material-viewer" className="mt-10 scroll-mt-28 rounded-2xl border border-[var(--line)] bg-white p-4 md:p-6">
        <h2 className="font-display text-3xl text-forest-deep">{id?"Pratinjau materi":"Material preview"}</h2>
        <p className="mt-2 text-sm text-muted">{id?active.ina:active.en} · {active.format}</p>
        <div className="mt-4 flex flex-wrap gap-4"><a className="text-sm font-medium text-teal-deep underline" href={view(active.id)} target="_blank" rel="noopener noreferrer">{id?"Buka di tab baru jika pratinjau gagal":"Open in a new tab if preview fails"}</a><a className="text-sm font-medium text-teal-deep underline" href={download(active.id)} target="_blank" rel="noopener noreferrer">{id?"Unduh file ini":"Download this file"}</a></div>
        <iframe key={active.id} src={preview(active.id)} title={id?active.ina:active.en} className="mt-4 w-full rounded-lg border border-[var(--line)] bg-cream-soft" style={{height:"clamp(440px, 75vh, 850px)"}} loading="lazy" allowFullScreen/>
        <p className="mt-3 text-xs leading-6 text-muted">{id?"File dilayani oleh Google Drive. Akses internet diperlukan untuk pratinjau dan pengunduhan; file yang telah diunduh dapat dibuka offline.":"Files are hosted by Google Drive. Internet access is required for previews and downloads; downloaded files can be opened offline."}</p>
      </section>
      <section className="mt-10" aria-labelledby="teacher-materials"><h2 id="teacher-materials" className="font-display text-3xl text-forest-deep">{id?"Khusus guru dan pemateri":"Teacher and presenter materials"}</h2><p className="mt-2 text-sm text-muted">{id?"Panduan ini memuat kunci jawaban. Bagian ini terpisah dari materi peserta, tetapi file tetap dapat diakses melalui tautan publik.":"This guide includes the answer key. It is listed separately from participant materials, but remains accessible through its public link."}</p><div className="mt-4 max-w-2xl">{materials.map((m,i)=>m.teacher?card(m,i):null)}</div></section>
    </main>
    <Footer locale={locale}/>
  </div>;
}
