import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const root=resolve("out"), origin="https://www.tobasmartfarming.com";
const langFor=path=>path.startsWith("/id/")||path==="/articles/bangkit-penelitian-indonesia-sumpah-pemuda-2026/"?"id":"en";
const decode=s=>s.replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const attrs=tag=>Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m=>[m[1].toLowerCase(),decode(m[2]??m[3])]));
async function walk(dir){const files=[];for(const e of await readdir(dir,{withFileTypes:true})){if(e.name.startsWith(".")||["_next","virtual-lab-simulators","images"].includes(e.name))continue;const p=join(dir,e.name);if(e.isDirectory())files.push(...await walk(p));else if(e.name==="index.html")files.push(p)}return files}
function upsertMeta(head,key,value,kind="property"){const tags=[...head.matchAll(/<meta\b[^>]*>/gi)].map(m=>m[0]);const found=tags.filter(t=>attrs(t)[kind]===key);const tag='<meta '+kind+'="'+esc(key)+'" content="'+esc(value)+'"/>';if(found.length){head=head.replace(found[0],tag);for(const duplicate of found.slice(1))head=head.replace(duplicate,"");return head}return head+tag}
const pages=[], skipped=[], changes=[];
for(const file of await walk(root)){
 const path="/"+relative(root,file).replaceAll("\\","/").replace(/index\.html$/,"");
 if(path.startsWith("/_")||path==="/404/")continue;
 let html=await readFile(file,"utf8");
 const match=html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);if(!match)continue;
 let head=match[1];
 const tags=[...head.matchAll(/<(?:link|meta)\b[^>]*>/gi)].map(m=>attrs(m[0]));
 const canon=tags.find(a=>a.rel==="canonical")?.href;
 const robots=tags.find(a=>a.name==="robots")?.content||"";
 const canonical=canon?new URL(canon,origin):null;
 const lang=langFor(path);
 html=html.replace(/<html\b([^>]*?)\blang=(["'])[^"']*\2/i,(_m,p)=>'<html'+p+'lang="'+lang+'"');
 const description=tags.find(a=>a.name==="description")?.content;
 const title=decode(head.match(/<title>([\s\S]*?)<\/title>/i)?.[1]||"");
 if(canonical?.origin===origin&&canonical.pathname===path&&!canonical.search&&!canonical.hash&&!/\bnoindex\b/i.test(robots)){
   head=upsertMeta(head,"og:url",canonical.href);
   head=upsertMeta(head,"og:locale",lang==="id"?"id_ID":"en_US");
   if(title){head=upsertMeta(head,"og:title",title);head=upsertMeta(head,"twitter:title",title,"name")}
   if(description){head=upsertMeta(head,"og:description",description);head=upsertMeta(head,"twitter:description",description,"name")}
   const alts=tags.filter(a=>a.rel==="alternate"&&a.hreflang&&a.href).map(a=>({lang:a.hreflang,url:new URL(a.href,origin).href}));
   const modified=tags.find(a=>a.property==="article:modified_time")?.content;
   const dates={"/":"2026-12-09","/id/":"2026-12-09","/supervision/":"2026-12-09","/id/bimbingan/":"2026-12-09"};
   pages.push({path,url:canonical.href,lang,alts,lastmod:modified&&/^\d{4}-\d\d-\d\d/.test(modified)?modified.slice(0,10):dates[path]});
 }else skipped.push({path,canonical:canon||null,reason:/\bnoindex\b/i.test(robots)?"noindex":"non-self or absent canonical"});
 html=html.replace(match[0],match[0].replace(match[1],head));
 await writeFile(file,html);
 changes.push({path,lang});
}
const byUrl=new Map(pages.map(p=>[p.url,p]));
// Emit only reciprocal, indexable translations. Existing canonical aliases remain accessible.
const entries=pages.sort((a,b)=>a.path.localeCompare(b.path)).map(p=>{
 const alternates=p.alts.filter(a=>{
  if(a.lang==="x-default")return byUrl.has(a.url)&&p.alts.some(b=>b.url===a.url&&b.lang!=="x-default");
  const other=byUrl.get(a.url);return other&&other.lang===a.lang&&other.alts.some(b=>b.url===p.url&&b.lang===p.lang);
 });
 return "  <url><loc>"+esc(p.url)+"</loc>"+(p.lastmod?"<lastmod>"+esc(p.lastmod)+"</lastmod>":"")+alternates.map(a=>'<xhtml:link rel="alternate" hreflang="'+esc(a.lang)+'" href="'+esc(a.url)+'"/>').join("")+"</url>";
});
if(!byUrl.has(origin+"/")||!byUrl.has(origin+"/id/"))throw Error("Both canonical home pages required");
const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+entries.join("\n")+"\n</urlset>\n";
await writeFile(join(root,"sitemap.xml"),xml);
await mkdir("qa-artifacts",{recursive:true});
await writeFile("qa-artifacts/seo-export.json",JSON.stringify({indexable:pages.length,localized:changes,skipped,entries:pages},null,2));
console.log("SEO export:",pages.length,"canonical pages;",skipped.length,"aliases or non-indexable pages excluded;",changes.length,"HTML pages localized");
for(const s of skipped)console.log("SEO excluded",s.path,s.reason,s.canonical);
