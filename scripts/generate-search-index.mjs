// Search index from public canonical static HTML, not source files or external services.
import {readFile,writeFile,stat} from "node:fs/promises";
import {resolve} from "node:path";
const root=resolve("out"),origin="https://www.tobasmartfarming.com";
const report=JSON.parse(await readFile("qa-artifacts/seo-export.json","utf8"));
const decode=s=>s.replace(/&#(x[0-9a-f]+|\d+);/gi,(m,n)=>{const v=n[0].toLowerCase()==="x"?parseInt(n.slice(1),16):Number(n);return v>0&&v<=0x10ffff?String.fromCodePoint(v):m}).replace(/&(?:amp|quot|apos|lt|gt|nbsp);/g,m=>({"&amp;":"&","&quot;":'"',"&apos;":"'","&lt;":"<","&gt;":">","&nbsp;":" "}[m]));
const clean=s=>decode(s.replace(/<!--[^]*?-->/g," ").replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1>/gi," ").replace(/<[^>]*>/g," ")).replace(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g,"[email omitted]").replace(/\s+/g," ").trim();
const attr=(tag,k)=>{const m=tag.match(new RegExp('\\b'+k+'=(?:"([^"]*)"|\'([^\']*)\')','i'));return m?decode(m[1]??m[2]):""};
const type=path=>/^(\/articles\/|\/id\/artikel\/)/.test(path)?"article":/^(\/research\/|\/id\/pusat-riset\/)/.test(path)?"research":/^(\/innovation\/|\/id\/ekosistem-inovasi\/)/.test(path)?"innovation":/virtual-lab|lab-virtual|teaching|materi-ajar|academy|akademi|workshops|workshop|resources|sumber-daya/.test(path)?"education":/activities|kegiatan/.test(path)?"activity":"portal";
const rows=[];
for(const entry of report.entries){
 const p=entry.path;
 if(/(^|\/)(quiz[^/]*|kuis[^/]*|search|pencarian)(\/|$)/i.test(p))continue;
 const html=await readFile(resolve(root,"."+p+"index.html"),"utf8");
 const head=html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1]||"";
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
 if(!main)continue;
 const description=[...head.matchAll(/<meta\b[^>]*>/gi)].map(x=>x[0]).find(t=>attr(t,"name")==="description");
 const title=clean(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]||head.match(/<title>([\s\S]*?)<\/title>/i)?.[1]||"");
 if(!title)continue;
 rows.push({path:p,title,description:description?clean(attr(description,"content")):"",lang:entry.lang,kind:type(p),text:clean(main).slice(0,20000)});
}
if(rows.length<60||!rows.some(r=>r.path==="/research/aws-farming-monitoring/"))throw Error("Incomplete search index");
await writeFile(resolve(root,"content-index.json"),JSON.stringify({version:1,records:rows}));
const bytes=(await stat(resolve(root,"content-index.json"))).size;
console.log("SEARCH_INDEX",JSON.stringify({records:rows.length,bytes}));
await writeFile("qa-artifacts/search-index-summary.json",JSON.stringify({records:rows.length,bytes,paths:rows.map(r=>r.path)},null,2));

const editorial=JSON.parse(await readFile("src/generated/editorial.json","utf8"));
const canonicalPaths=new Set(report.entries.map(r=>r.path));
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
for(const locale of ["en","id"]){
 const hub=locale==="id"?"/id/wawasan/":"/insights/",feed=locale==="id"?"feed-id.xml":"feed.xml";
 const items=editorial.filter(r=>r.lang===locale&&r.kind==="article"&&r.date&&canonicalPaths.has(r.path)&&!Number.isNaN(Date.parse(r.date))).map(r=>"<item><title>"+esc(r.title)+"</title><link>"+esc(origin+r.path)+"</link><guid isPermaLink=\"true\">"+esc(origin+r.path)+"</guid><description>"+esc(r.description)+"</description><pubDate>"+new Date(r.date+"T00:00:00Z").toUTCString()+"</pubDate></item>");
 await writeFile(resolve(root,feed),'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Toba Smart Farming — '+(locale==="id"?"Artikel dan Wawasan":"Articles and Insights")+'</title><link>'+origin+hub+'</link><description>Research, engineering and agriculture articles</description><language>'+locale+'</language>'+items.join("")+'</channel></rss>');
 console.log("RSS_FEED",locale,items.length);
}
