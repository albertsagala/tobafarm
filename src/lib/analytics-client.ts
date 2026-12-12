// Basic consent mode: no Google script or commands until analytics consent.
// This module is called only in the browser, never during server rendering.
export const measurementId=process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
export const analyticsConfigured=!!measurementId&&/^G-[A-Z0-9]+$/.test(measurementId);
const consentKey="tobafarm-analytics-choice";
type Choice="accepted"|"rejected";
type GAWindow=Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;[key:`ga-disable-${string}`]:boolean|undefined};
let started=false,lastPath="",debug=false,memoryChoice:Choice|null=null;
const denied={analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
const courses=new Set(["esp32-iot","iot-aws","networking","smart-farming","iot-review","institutional-workshop","research-partnership"]);
const actions=new Set(["article_open","related_article","search_result","platform_launch","lab_open","offline_download","collaboration_open","academy_interest"]);
export function savedChoice():Choice|null{try{const v=localStorage.getItem(consentKey);return v==="accepted"||v==="rejected"?v:memoryChoice}catch{return memoryChoice}}
export function saveChoice(v:Choice){memoryChoice=v;try{localStorage.setItem(consentKey,v)}catch{}}
export function safePath(path:string):string{
 // Public route slugs only; reject encoded strings, emails, unexpected characters and excessive length.
 return /^\/[a-zA-Z0-9/_\-.]*$/.test(path)&&path.length<=220?path:"/other/";
}
function pageLocation(path:string){return location.origin+safePath(path)}
function safeReferrer(value:string){try{const u=new URL(value);if(!["http:","https:"].includes(u.protocol))return "";return u.origin===location.origin?pageLocation(u.pathname):u.origin+"/"}catch{return ""}}
function debugEnabled(){try{if(new URLSearchParams(location.search).get("ga_debug")==="1")sessionStorage.setItem("tobafarm-ga-debug","1");if(new URLSearchParams(location.search).get("ga_debug")==="0")sessionStorage.removeItem("tobafarm-ga-debug");return sessionStorage.getItem("tobafarm-ga-debug")==="1"}catch{return false}}
export function startAnalytics(){
 if(!analyticsConfigured||savedChoice()!=="accepted")return false;
 if(started)return true;
 const w=window as unknown as GAWindow;
 debug=debugEnabled();
 w[`ga-disable-${measurementId}` as `ga-disable-${string}`]=false;
 w.dataLayer=w.dataLayer||[];
 // Queue initialization synchronously before loading the external script.
 w.gtag=function(){w.dataLayer!.push(arguments)};
 w.gtag("consent","default",denied);
 w.gtag("consent","update",{...denied,analytics_storage:"granted"});
 w.gtag("js",new Date());
 w.gtag("config",measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:pageLocation(location.pathname),page_referrer:safeReferrer(document.referrer),...(debug?{debug_mode:true}:{})});
 started=true;
 const script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(measurementId!);script.dataset.tobafarmGa="true";
 script.addEventListener("load",()=>{script.dataset.gaStatus="loaded"},{once:true});
 script.addEventListener("error",()=>{script.dataset.gaStatus="failed"},{once:true});
 document.head.appendChild(script);
 return true;
}
export function stopAnalytics(){
 const w=window as unknown as GAWindow;if(measurementId)w[`ga-disable-${measurementId}` as `ga-disable-${string}`]=true;
 // Immediately stop custom collection; reload clears the tag instance.
 if(started)w.gtag?.("consent","update",denied);
}
export function trackPage(path:string){
 if(!startAnalytics())return;
 const clean=safePath(path);if(lastPath===clean)return;
 const previous=lastPath?pageLocation(lastPath):safeReferrer(document.referrer);
 lastPath=clean;
 const w=window as unknown as GAWindow;
 const context={page_location:pageLocation(clean),page_referrer:previous,page_title:document.title.slice(0,180)};
 w.gtag?.("set",context);
 w.gtag?.("event","page_view",{...context,send_to:measurementId,...(debug?{debug_mode:true}:{})});
}
export function describeLink(link:HTMLAnchorElement,origin:string,source:string){
 let url:URL;try{url=new URL(link.href,origin)}catch{return null}
 if(!["http:","https:"].includes(url.protocol))return null;
 const same=url.origin===origin,path=safePath(url.pathname);
 let action=link.dataset.growthAction;
 if(!action&&same){
  if(/^\/(?:academy|id\/akademi)\/(?:esp32-iot|iot-aws|networking|smart-farming)\/$/.test(path))action="academy_interest";
  else if(path.endsWith("/Toba-Virtual-Lab.zip"))action="offline_download";
  else if(path.startsWith("/virtual-lab-simulators/")||["/virtual-lab/","/id/lab-virtual/"].includes(path))action="lab_open";
  else if(["/collaboration/","/id/kolaborasi/"].includes(path))action="collaboration_open";
  else if(/^(\/articles\/|\/id\/artikel\/)/.test(path))action="article_open";
 }
 if(!action||!actions.has(action))return null;
 const params:Record<string,string>={destination_path:same?path:"external_platform",source_path:safePath(source)};
 if(action==="academy_interest"){
  const candidate=path.split("/").filter(Boolean).at(-1)||"",fragment=url.hash.slice(1);
  params.interest_stage=/^\/(registration|id\/pendaftaran)\/$/.test(path)?"registration_click":"syllabus_click";
  if(courses.has(candidate))params.program_id=candidate;
  else if(courses.has(fragment))params.program_id=fragment;
 }
 if(action==="platform_launch"){
  const slug=source.split("/").filter(Boolean).at(-1)||"";
  if(["jumaai","agroclimate","virtual-lab","network-lab","esp32-live-iot","grant-radar"].includes(slug))params.platform_id=slug;
 }
 return {action,params};
}
export function trackLink(link:HTMLAnchorElement){
 if(savedChoice()!=="accepted"||!startAnalytics())return;
 const d=describeLink(link,location.origin,location.pathname);if(!d)return;
 (window as unknown as GAWindow).gtag?.("event",d.action,{...d.params,send_to:measurementId,transport_type:"beacon",page_location:pageLocation(location.pathname),...(debug?{debug_mode:true}:{})});
}
