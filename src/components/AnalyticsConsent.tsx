"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {analyticsConfigured,savedChoice,saveChoice,stopAnalytics,trackPage} from "@/lib/analytics-client";
export function AnalyticsConsent(){
 const pathname=usePathname(),[choice,setChoice]=useState<"accepted"|"rejected"|null>(null),[ready,setReady]=useState(false),[settings,setSettings]=useState(false);
 useEffect(()=>{setChoice(savedChoice());setReady(true)},[]);
 useEffect(()=>{if(ready&&choice==="accepted")trackPage(pathname||location.pathname)},[ready,choice,pathname]);
 function decide(v:"accepted"|"rejected"){saveChoice(v);setChoice(v);setSettings(false);if(v==="accepted"){trackPage(location.pathname)}else{stopAnalytics();window.location.reload()}}
 if(!analyticsConfigured||!ready)return null;
 const id=pathname==="/id/"||pathname?.startsWith("/id/"),t=(en:string,ina:string)=>id?ina:en;
 return <><button type="button" onClick={()=>setSettings(true)} className="fixed bottom-3 left-3 z-40 rounded-full border border-white/30 bg-navy px-3 py-2 text-xs text-white shadow-lg" aria-label={t("Analytics settings","Pengaturan analytics")}>{t("Privacy settings","Pengaturan privasi")}</button>{(choice===null||settings)&&<aside role="dialog" aria-label={t("Analytics consent","Persetujuan analytics")} className="fixed bottom-16 left-3 right-3 z-50 max-w-xl rounded-2xl border bg-white p-5 text-ink shadow-xl"><h2 className="font-semibold">{t("Website traffic measurement","Pengukuran trafik website")}</h2><p className="mt-2 text-sm leading-6">{t("Google Analytics loads only if you consent. You can reject or change your choice; the website remains usable.","Google Analytics dimuat hanya jika Anda menyetujui. Anda dapat menolak atau mengubah pilihan; website tetap dapat digunakan.")} <a href="/privacy-policy/" className="underline">{t("Privacy policy","Kebijakan privasi")}</a>.</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" className="rounded-full border px-4 py-2 text-sm" onClick={()=>decide("rejected")}>{t("Reject","Tolak")}</button><button type="button" className="rounded-full bg-forest px-4 py-2 text-sm text-white" onClick={()=>decide("accepted")}>{t("Allow Analytics","Izinkan Analytics")}</button>{choice!==null&&<button type="button" onClick={()=>setSettings(false)}>{t("Close","Tutup")}</button>}</div></aside>}</>;
}
