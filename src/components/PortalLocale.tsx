"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function PortalLocale(){
  const pathname=usePathname() || "/";
  const id=pathname==="/id"||pathname.startsWith("/id/")||pathname.startsWith("/articles/bangkit-penelitian-indonesia-sumpah-pemuda-2026");
  useEffect(()=>{document.documentElement.lang=id?"id":"en";},[id]);
  return <a href="#main" onClick={event=>{
    const main=document.querySelector("main");
    if(!main)return;
    event.preventDefault();
    main.tabIndex=-1;
    main.focus({preventScroll:true});
    main.scrollIntoView({block:"start"});
  }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-md focus:bg-cream focus:px-4 focus:py-2 focus:text-forest">{id?"Lewati ke konten utama":"Skip to content"}</a>;
}
