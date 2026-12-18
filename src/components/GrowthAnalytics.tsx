"use client";
import {useEffect} from "react";
import {analyticsConfigured,trackLink} from "@/lib/analytics-client";
export function GrowthAnalytics(){
 useEffect(()=>{
  if(!analyticsConfigured)return;
  const click=(e:MouseEvent)=>{if(e.button!==0&&e.type!=="auxclick")return;if(e.type==="auxclick"&&e.button!==1)return;if(!(e.target instanceof Element))return;const link=e.target.closest<HTMLAnchorElement>("a[href]");if(link)trackLink(link)};
  // Capture before Next.js navigation / native link default; no navigation blocking.
  document.addEventListener("click",click,true);document.addEventListener("auxclick",click,true);
  return()=>{document.removeEventListener("click",click,true);document.removeEventListener("auxclick",click,true)};
 },[]);
 return null;
}
