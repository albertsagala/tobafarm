"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ArrowUpRight, Menu, Search, X } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { portalGroups } from "@/lib/portal-nav";

export function Header({locale="en",enHref="/",idHref="/id/"}:{
  locale?: "en" | "id"; enHref?: string; idHref?: string;
}) {
  const id=locale==="id", home=id?"/id/":"/", lab=id?"/id/lab-virtual/":"/virtual-lab/";
  const collaboration=id?"/id/kolaborasi/":"/collaboration/";
  const t=(en:string,ina:string)=>id?ina:en;
  const groups=portalGroups(locale);
  const [panel,setPanel]=useState<string|null>(null);
  const [mobile,setMobile]=useState(false);
  const [query,setQuery]=useState("");
  const root=useRef<HTMLElement>(null), toggle=useRef<HTMLButtonElement>(null), trigger=useRef<HTMLButtonElement|null>(null), search=useRef<HTMLInputElement>(null);
  const close=()=>{setPanel(null);setMobile(false);trigger.current=null};
  useEffect(()=>{
    const onPointer=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node)){setPanel(null);setMobile(false);trigger.current=null}};
    const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape"&&trigger.current){const previous=trigger.current;trigger.current=null;setPanel(null);setMobile(false);previous.focus()}};
    const onResize=()=>{setPanel(null);setMobile(false);trigger.current=null};
    const bp=window.matchMedia("(min-width: 1024px)");
    document.addEventListener("pointerdown",onPointer);document.addEventListener("keydown",onKey);bp.addEventListener("change",onResize);
    return()=>{document.removeEventListener("pointerdown",onPointer);document.removeEventListener("keydown",onKey);bp.removeEventListener("change",onResize)};
  },[]);
  useEffect(()=>{if(panel==="search")search.current?.focus();else if(panel)root.current?.querySelector<HTMLAnchorElement>("#portal-dropdown a")?.focus();},[panel]);
  const selected=groups.find(g=>g.key===panel);
  const results=groups.flatMap(g=>g.links.map(l=>({...l,group:g.label}))).filter(l=>(l.label+" "+l.group+" "+(l.description||"")).toLowerCase().includes(query.trim().toLowerCase())).filter((l,i,a)=>a.findIndex(x=>x.href===l.href)===i);
  return (
    <header ref={root} style={{position:"fixed",top:0,left:0,right:0,zIndex:70,isolation:"isolate"}} className="fixed inset-x-0 top-0 z-[70] isolate border-b border-[var(--line)] bg-white shadow-sm">
      <div className="hidden bg-navy text-cream lg:block">
        <div className="mx-auto flex min-h-9 max-w-7xl items-center justify-between gap-5 px-8">
          <div className="flex items-center gap-5 text-xs font-medium">
            <a href={home+"#projects"} onClick={close}>{t("Researchers","Peneliti")}</a>
            <a href={lab} onClick={close}>{t("Students & educators","Mahasiswa & pengajar")}</a>
            <a href={collaboration} onClick={close}>{t("Industry & community","Industri & masyarakat")}</a>
          </div>
          <div className="flex items-center gap-4 text-xs"><a href="/research-funding/" onClick={close}>{t("Research grants","Hibah riset")}</a><LanguageSwitch locale={locale} enHref={enHref} idHref={idHref}/></div>
        </div>
      </div>
      <div className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-5 md:px-8">
        <a href={home} className="shrink-0 text-forest-deep" aria-label="Toba Smart Farming" onClick={close}><Logo/></a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label={t("Main navigation","Navigasi utama")}>
          {groups.map(g=><button key={g.key} type="button" aria-expanded={panel===g.key} aria-controls={panel===g.key?"portal-dropdown":undefined} onClick={e=>{if(panel===g.key){close();return}trigger.current=e.currentTarget;setMobile(false);setPanel(g.key)}} className={"inline-flex items-center gap-1 rounded-md px-2.5 py-3 text-sm font-semibold transition hover:bg-cream-soft hover:text-teal-deep "+(panel===g.key?"bg-cream-soft text-teal-deep":"text-forest-deep")}>{g.label}<ChevronDown size={14} aria-hidden/></button>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" aria-label={t("Search navigation","Cari navigasi")} aria-expanded={panel==="search"} aria-controls={panel==="search"?"portal-dropdown":undefined} onClick={e=>{if(panel==="search"){close();return}trigger.current=e.currentTarget;setMobile(false);setQuery("");setPanel("search")}} className="grid h-11 w-11 place-items-center rounded-md text-forest-deep hover:bg-cream-soft"><Search size={21} aria-hidden/></button>
          <a href={collaboration} onClick={close} className="hidden rounded-md bg-forest px-4 py-3 text-sm font-semibold text-white transition hover:bg-forest-mid xl:inline-flex">{t("Collaborate","Kolaborasi")}</a>
          <button ref={toggle} type="button" aria-expanded={mobile} aria-controls={mobile?"portal-mobile":undefined} aria-label={mobile?t("Close menu","Tutup menu"):t("Open menu","Buka menu")} onClick={()=>{if(mobile){close();return}trigger.current=toggle.current;setPanel(null);setMobile(true)}} className="grid h-11 w-11 place-items-center rounded-md text-forest-deep hover:bg-cream-soft lg:hidden">{mobile?<X aria-hidden/>:<Menu aria-hidden/>}</button>
        </div>
      </div>
      {panel&&<div id="portal-dropdown" className="absolute inset-x-0 top-full max-h-[min(calc(100dvh-116px),560px)] overflow-y-auto border-t border-[var(--line)] bg-white shadow-xl">
        <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
          {selected&&<div className="grid gap-6 md:grid-cols-[1fr_3fr]">
            <div className="border-l-4 border-teal pl-5"><p className="text-xs font-semibold uppercase tracking-wider text-teal-deep">TobaFarm</p><h2 className="mt-2 text-2xl font-bold text-forest-deep">{selected.label}</h2><p className="mt-2 text-sm leading-6 text-muted">{t("Explore the portal by topic.","Jelajahi portal berdasarkan topik.")}</p></div>
            <div className="grid gap-2 sm:grid-cols-2">{selected.links.map(l=><a key={l.href} href={l.href} onClick={close} className="group flex items-start justify-between gap-4 rounded-md border border-[var(--line)] p-4 hover:border-teal hover:bg-cream-soft"><span><span className="block font-semibold text-forest-deep">{l.label}</span>{l.description&&<span className="mt-1 block text-sm text-muted">{l.description}</span>}</span><ArrowUpRight size={16} className="shrink-0 text-teal-deep" aria-hidden/></a>)}</div>
          </div>}
          {panel==="search"&&<div>
            <label htmlFor="portal-search" className="block font-semibold text-forest-deep">{t("Find a portal section","Temukan bagian portal")}</label>
            <input ref={search} id="portal-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("Search navigation links…","Cari tautan navigasi…")} className="mt-3 w-full rounded-md border border-[var(--line)] px-4 py-3"/>
            <p className="mt-2 text-xs text-muted">{t("Searches navigation links. For article text and other public content, use the full search.","Mencari tautan navigasi. Untuk isi artikel dan konten publik lainnya, gunakan pencarian lengkap.")}</p><button type="button" className="mt-3 rounded-md bg-forest px-4 py-2 font-semibold text-white" onClick={()=>{try{sessionStorage.setItem("tobafarm-search-handoff",query.slice(0,150))}catch{}window.location.assign(id?"/id/pencarian/":"/search/")}}>{t("Search all content","Cari seluruh konten")} →</button>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{results.map(l=><a key={l.href} href={l.href} onClick={close} className="rounded-md border border-[var(--line)] p-3 hover:bg-cream-soft"><span className="block text-xs text-teal-deep">{l.group}</span><span className="font-semibold">{l.label}</span></a>)}</div>
            {!results.length&&<p className="mt-4 text-muted">{t("No matching links.","Tidak ada tautan yang cocok.")}</p>}
          </div>}
        </div>
      </div>}
      {mobile&&<nav id="portal-mobile" className="max-h-[calc(100svh-72px)] overflow-y-auto border-t border-[var(--line)] bg-white px-5 py-4 lg:hidden" aria-label={t("Mobile menu","Menu seluler")}>
        <div className="mb-4 flex items-center justify-between rounded-md bg-navy p-3 text-cream"><LanguageSwitch locale={locale} enHref={enHref} idHref={idHref}/><a href={collaboration} onClick={close} className="text-sm font-semibold">{t("Collaborate","Kolaborasi")}</a></div>
        {groups.map(g=><details key={g.key} className="border-b border-[var(--line)] py-2"><summary className="cursor-pointer py-2 font-semibold text-forest-deep">{g.label}</summary><div className="grid gap-1 pb-2">{g.links.map(l=><a key={l.href} href={l.href} onClick={close} className="rounded-md px-3 py-2 text-sm text-muted hover:bg-cream-soft hover:text-teal-deep">{l.label}</a>)}</div></details>)}
      </nav>}
    </header>
  );
}
