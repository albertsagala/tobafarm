import {readFileSync} from "node:fs";
import {resolve} from "node:path";
export type EditorialRecord={path:string;title:string;description:string;date:string|null;lang:"en"|"id";topic:string;translation:string|null;kind:"article"|"activity"};
export const topics:Record<string,{en:string;id:string}>={microclimate:{en:"Microclimate & farming",id:"Mikroklimat & pertanian"},iot:{en:"IoT & cloud",id:"IoT & cloud"},cybersecurity:{en:"Cybersecurity",id:"Keamanan siber"},networking:{en:"Networking",id:"Jaringan komputer"},"ai-control":{en:"AI & control",id:"AI & kendali"},agriculture:{en:"Agriculture",id:"Pertanian"},perspective:{en:"Perspectives",id:"Perspektif"}};
export function editorialRecords():EditorialRecord[]{return JSON.parse(readFileSync(resolve("src/generated/editorial.json"),"utf8"))}
export const editorialPath=(locale:"en"|"id")=>locale==="id"?"/id/wawasan/":"/insights/";
export const searchPath=(locale:"en"|"id")=>locale==="id"?"/id/pencarian/":"/search/";
export function recent(locale:"en"|"id"){const rows=editorialRecords().filter(r=>r.kind==="article");return rows.filter(r=>r.lang===locale).slice(0,3)}
export function related(path:string,locale:"en"|"id"){const rows=editorialRecords();const current=rows.find(r=>r.path===path);return rows.filter(r=>r.lang===locale&&r.kind==="article"&&r.path!==path&&r.path!==current?.translation).sort((a,b)=>Number(b.topic===current?.topic)-Number(a.topic===current?.topic)).slice(0,4)}
