"use client";
import {useEffect} from "react";
const allowed=new Set(["article_open","related_article","search_result","platform_launch","lab_open","offline_download","collaboration_open","academy_interest"]);
const measurementId=process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
type AnalyticsWindow=Window & {gtag?:(...args:unknown[])=>void};
export function GrowthAnalytics(){
 useEffect(()=>{
  if(!measurementId||!/^G-[A-Z0-9]+$/.test(measurementId))return;
  const onClick=(e:MouseEvent)=>{
   if(!(e.target instanceof Element))return;
   const link=e.target.closest<HTMLAnchorElement>("a[href]");if(!link)return;
   let url:URL;try{url=new URL(link.href,location.origin)}catch{return}
   const same=url.origin===location.origin;
   let action=link.dataset.growthAction;
   if(!action&&same){if(url.pathname.endsWith("/Toba-Virtual-Lab.zip"))action="offline_download";else if(url.pathname.startsWith("/virtual-lab-simulators/")||["/virtual-lab/","/id/lab-virtual/"].includes(url.pathname))action="lab_open";else if(["/collaboration/","/id/kolaborasi/"].includes(url.pathname))action="collaboration_open";else if(/^(\/articles\/|\/id\/artikel\/)/.test(url.pathname))action="article_open"}
   if(!action||!allowed.has(action))return;
   try{if(localStorage.getItem("tobafarm-analytics-choice")!=="accepted")return;}catch{return}
   // No search query, form values, query string or fragment is included in custom events.
   const gtag=(window as AnalyticsWindow).gtag;
   if(typeof gtag==="function")gtag("event",action,{destination_path:same?url.pathname:"external_platform",source_path:location.pathname});
  };
  document.addEventListener("click",onClick);
  return()=>document.removeEventListener("click",onClick);
 },[]);
 return null;
}
