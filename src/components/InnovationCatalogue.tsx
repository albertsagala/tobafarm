"use client";
import {useState} from "react";
import Link from "next/link";
import {areas,platforms,readiness,platformPath} from "@/lib/innovation";
import type {Locale} from "@/lib/research-hub";

export function InnovationCatalogue({locale}:{locale:Locale}){
 const id=locale==="id",t=(en:string,ina:string)=>id?ina:en;
 const [area,setArea]=useState("all"),[status,setStatus]=useState("all"),[query,setQuery]=useState("");
 const rows=platforms.filter(p=>(area==="all"||p.area===area)&&(status==="all"||p.status===status)&&[p.name,p.summary.en,p.summary.id].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
 return <section id="platforms" className="scroll-mt-32 bg-white py-14 md:py-20"><div className="mx-auto max-w-7xl px-5 md:px-8">
 <p className="text-xs font-bold uppercase tracking-widest text-teal-deep">{t("Platform directory","Direktori platform")}</p><h2 className="mt-3 text-3xl font-bold text-forest-deep">{t("Find an innovation","Temukan inovasi")}</h2>
 <div className="mt-6 grid gap-3 rounded-xl border border-[var(--line)] bg-cream-soft p-4 md:grid-cols-[2fr_1fr_1fr]">
 <label className="min-w-0 text-sm font-semibold">{t("Search platforms","Cari platform")}<input id="innovation-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} className="mt-2 block w-full rounded-md border border-[var(--line)] bg-white p-3 font-normal" placeholder="JumaAI, ESP32…"/></label>
 <label className="min-w-0 text-sm font-semibold">{t("Application area","Bidang penerapan")}<select id="innovation-area" value={area} onChange={e=>setArea(e.target.value)} className="mt-2 block w-full rounded-md border border-[var(--line)] bg-white p-3 font-normal"><option value="all">{t("All areas","Semua bidang")}</option>{Object.entries(areas).map(([k,v])=><option key={k} value={k}>{v[locale]}</option>)}</select></label>
 <label className="min-w-0 text-sm font-semibold">{t("Readiness / access","Kesiapan / akses")}<select id="innovation-status" value={status} onChange={e=>setStatus(e.target.value)} className="mt-2 block w-full rounded-md border border-[var(--line)] bg-white p-3 font-normal"><option value="all">{t("All statuses","Semua status")}</option>{Object.entries(readiness).map(([k,v])=><option key={k} value={k}>{v[locale]}</option>)}</select></label></div>
 <div className="mt-4 flex items-center justify-between gap-3"><p role="status" id="innovation-count" className="text-sm text-muted">{rows.length} / {platforms.length} {t("platforms","platform")}</p><button type="button" onClick={()=>{setArea("all");setStatus("all");setQuery("")}} className="font-semibold text-teal-deep underline">{t("Reset filters","Reset filter")}</button></div>
 <div id="innovation-results" className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{rows.map(p=><article key={p.slug} className="flex min-w-0 flex-col rounded-xl border border-[var(--line)] bg-white p-6"><p className="text-xs font-semibold text-teal-deep">{areas[p.area][locale]}</p><h3 className="mt-3 text-2xl font-bold text-forest-deep"><Link href={platformPath(locale,p.slug)} className="hover:underline">{p.name}</Link></h3><p className="mt-2 w-fit rounded-full border border-[var(--line)] bg-cream-soft px-3 py-1 text-xs font-semibold">{readiness[p.status][locale]}</p><p className="mt-4 flex-1 text-sm leading-6 text-muted">{p.summary[locale]}</p><div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-4"><Link href={platformPath(locale,p.slug)} className="font-semibold text-teal-deep underline">{t("Platform profile","Profil platform")} →</Link>{p.access?<a href={p.access[locale]} data-growth-action="platform_launch" className="rounded-md bg-forest px-3 py-2 text-sm font-semibold text-white">{p.accessLabel?.[locale]||t("Open platform","Buka platform")}</a>:<span className="text-sm text-muted">{t("Not released","Belum dirilis")}</span>}</div></article>)}</div>
 {!rows.length&&<p className="mt-4 rounded-lg bg-cream-soft p-5">{t("No matching platforms.","Tidak ada platform yang cocok.")}</p>}
 </div></section>
}
