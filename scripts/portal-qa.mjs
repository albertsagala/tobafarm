import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base=process.env.QA_BASE_URL || "http://127.0.0.1:8765";
const output=resolve("qa-artifacts");
await mkdir(output,{recursive:true});
const browser=await chromium.launch({headless:true});
const issues=[];
let count=0;
async function test(name,fn){try{await fn();count++;console.log("PASS",name)}catch(e){issues.push(name+": "+e.message);console.error("FAIL",name,e.message)}}
async function fresh(width,height){const p=await browser.newPage({viewport:{width,height}});p.setDefaultTimeout(10000);p.on("pageerror",e=>issues.push("Browser error: "+e.message));return p}
async function ready(p,url){const r=await p.goto(base+url,{waitUntil:"domcontentloaded"});assert.ok(r?.ok(),"HTTP "+r?.status()+" "+url);await p.locator("main").first().waitFor();await p.evaluate(()=>document.fonts.ready);}
async function noOverflow(p){const sizes=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:window.innerWidth}));assert.ok(sizes.scroll<=sizes.width+2,JSON.stringify(sizes))}
for(const locale of ["en","id"]){
 const url=locale==="en"?"/":"/id/", name=locale==="en"?"Education":"Pendidikan", searchLabel=locale==="en"?"Search navigation":"Cari navigasi", mobileLabel=locale==="en"?"Open menu":"Buka menu", keyword=locale==="en"?"Network":"Jaringan";
 for(const [w,h] of [[1440,900],[1024,768],[768,1024],[390,844]]){
   const page=await fresh(w,h);
   await test(locale+" viewport "+w,async()=>{await ready(page,url);await page.screenshot({path:resolve(output,locale+"-"+w+".png"),fullPage:false});const css=await page.evaluate(()=>{const nav=document.querySelector("header nav");const hero=document.querySelector("#top");return {navDisplay:getComputedStyle(nav).display,heroPadding:getComputedStyle(hero).paddingTop,headerBackground:getComputedStyle(document.querySelector("header")).backgroundColor}});assert.equal(css.navDisplay,w>=1024?"flex":"none",JSON.stringify(css));assert.ok(parseFloat(css.heroPadding)>=72,JSON.stringify(css));await noOverflow(page);assert.equal(await page.locator("h1").count(),1);assert.ok(await page.locator("h1").isVisible());const visible=await page.locator("h1").evaluate(el=>{const r=el.getBoundingClientRect();const x=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),y=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));return r.top<innerHeight&&r.bottom>0&&el.contains(document.elementFromPoint(x,y))});assert.ok(visible,"Hero headline obscured");});
   if(w===1440||w===1024){await test(locale+" desktop menu "+w,async()=>{const trigger=page.getByRole("button",{name,exact:true});await trigger.click();await page.locator("#portal-dropdown").waitFor({state:"visible"});assert.equal(await trigger.getAttribute("aria-expanded"),"true");assert.ok(await page.locator("#portal-dropdown a").count()>=6);await page.waitForFunction(()=>document.activeElement?.matches("#portal-dropdown a"));await page.keyboard.press("Escape");await page.locator("#portal-dropdown").waitFor({state:"hidden"});assert.equal(await trigger.getAttribute("aria-expanded"),"false");assert.ok(await trigger.evaluate(e=>e===document.activeElement));});}
   else{await test(locale+" mobile menu "+w,async()=>{const trigger=page.getByRole("button",{name:mobileLabel,exact:true});await trigger.click();await page.locator("#portal-mobile").waitFor({state:"visible"});await page.locator("#portal-mobile summary").filter({hasText:name}).click();assert.ok(await page.locator('#portal-mobile a[href="/virtual-lab-simulators/network-lab/index.html"]').isVisible());await page.keyboard.press("Escape");await page.locator("#portal-mobile").waitFor({state:"hidden"});});}
   if(w===1440||w===390){await test(locale+" navigation search "+w,async()=>{const trigger=page.getByRole("button",{name:searchLabel,exact:true});await trigger.click();const input=page.locator("#portal-search");await input.waitFor();await input.fill(keyword);assert.ok(await page.locator('#portal-dropdown a[href="/virtual-lab-simulators/network-lab/index.html"]').isVisible());await input.fill("zzzz-no-match-zzzz");assert.equal(await page.locator("#portal-dropdown a").count(),0);await page.keyboard.press("Escape");await page.locator("#portal-dropdown").waitFor({state:"hidden"});});}
   await page.close();
 }
 const page=await fresh(1440,900);
 await test(locale+" canonical and anchors",async()=>{await ready(page,url);const canonical=await page.locator('link[rel="canonical"]').getAttribute("href");assert.equal(new URL(canonical).pathname,url);for(const id of ["about","facility","gallery","projects","articles","research-stories","climate","resources","latest-articles-title","portal-access"])assert.ok(await page.locator('[id="'+id+'"]').count()>0,"missing #"+id)});
 await test(locale+" local navigation destinations",async()=>{await ready(page,url);const hrefs=await page.locator('footer a[href],#portal-access a[href],header a[href]').evaluateAll(nodes=>[...new Set(nodes.map(n=>n.getAttribute("href")))]);for(const href of hrefs){if(!href?.startsWith("/"))continue;const u=new URL(href,base);const p=decodeURIComponent(u.pathname);const file=resolve("out","."+p+(p.endsWith("/")?"index.html":""));assert.ok((await stat(file)).isFile(),p);if(u.hash&&file.endsWith(".html")){const html=await readFile(file,"utf8");const id=decodeURIComponent(u.hash.slice(1));assert.ok(html.includes('id="'+id+'"'),href)}}});
 await page.close();
}
const lab=await fresh(1280,800);
await test("Virtual Lab catalog and showcase",async()=>{await ready(lab,"/id/lab-virtual/");assert.ok(await lab.locator('a[href="/virtual-lab-simulators/showcase.html"]').count());assert.ok(await lab.locator('a[href="/virtual-lab-simulators/offline/Toba-Virtual-Lab.zip"]').count());const r=await lab.goto(base+"/virtual-lab-simulators/showcase.html");assert.ok(r?.ok());assert.equal(await lab.locator("#lab option").count(),15);await lab.locator("#qrCatalog").click();assert.ok(await lab.locator("#qrDialog svg").isVisible());await lab.locator("#closeQr").click();});
await test("Network Lab browser smoke",async()=>{const r=await lab.goto(base+"/virtual-lab-simulators/network-lab/index.html");assert.ok(r?.ok());await lab.locator("#ping").click();assert.match(await lab.locator("#result").innerText(),/PING BERHASIL/);});
await test("Offline ZIP header",async()=>{const r=await lab.request.get(base+"/virtual-lab-simulators/offline/Toba-Virtual-Lab.zip");assert.ok(r.ok());const b=await r.body();assert.equal(b.subarray(0,4).toString("hex"),"504b0304");});
await lab.close();await browser.close();
console.log("Passed:",count,"Issues:",issues.length);for(const i of issues)console.error(i);
if(issues.length)process.exitCode=1;
