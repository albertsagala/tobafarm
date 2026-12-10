import assert from "node:assert/strict";
import {createRequire} from "node:module";
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||"playwright");
const base=process.env.QA_BASE_URL||"http://127.0.0.1:8765",browser=await chromium.launch({headless:true}),context=await browser.newContext({viewport:{width:1440,height:900}});
let loaders=0,commands=[],externalRequests=0;
const stub=`(()=>{const q=window.dataLayer||[];const capture=(entry)=>{const a=Array.from(entry);window.__gaTestCommands=(window.__gaTestCommands||[]);window.__gaTestCommands.push(a);};q.forEach(capture);const push=q.push.bind(q);q.push=function(...entries){entries.forEach(capture);return push(...entries)}})();`;
await context.route(/https:\/\/[^/]*(googletagmanager\.com|google-analytics\.com|analytics\.google\.com)\//,async r=>{if(r.request().url().includes("/gtag/js?")){loaders++;assert.match(r.request().url(),/G-TESTONLY01/);return r.fulfill({contentType:"application/javascript",body:stub})}externalRequests++;return r.abort()});
const page=await context.newPage();page.setDefaultTimeout(12000);const errors=[];page.on("pageerror",e=>errors.push(e.message));
const read=()=>page.evaluate(()=>window.__gaTestCommands||[]);
const waitEvent=(name,n=1)=>page.waitForFunction(({name,n})=>(window.__gaTestCommands||[]).filter(a=>a[0]==="event"&&a[1]===name).length>=n,{name,n});
try{
 await page.goto(base+"/id/?ga_debug=1&private=synthetic%40example.invalid#private");await page.getByRole("dialog",{name:"Persetujuan analytics"}).waitFor();
 assert.equal(loaders,0);assert.equal(await page.evaluate(()=>!!window.gtag),false);
 await page.getByRole("button",{name:"Tolak",exact:true}).click();await page.waitForFunction(()=>localStorage.getItem("tobafarm-analytics-choice")==="rejected");await page.waitForLoadState("load");await page.locator("button[aria-label='Pengaturan analytics']").waitFor();assert.equal(loaders,0);
 await page.getByRole("button",{name:"Pengaturan analytics"}).click();await page.getByRole("button",{name:"Izinkan Analytics"}).click();await waitEvent("page_view");
 commands=await read();assert.equal(loaders,1);assert.deepEqual(commands.slice(0,4).map(a=>a[0]==="js"?["js","date"]:[a[0],a[1]]),[["consent","default"],["consent","update"],["js","date"],["config","G-TESTONLY01"]]);assert.equal(commands[0][2].analytics_storage,"denied");assert.equal(commands[1][2].analytics_storage,"granted");assert.equal(commands[3][2].send_page_view,false);assert.equal(commands[3][2].allow_google_signals,false);
 assert.ok(!JSON.stringify(commands).includes("synthetic"));assert.ok(!JSON.stringify(commands).includes("ga_debug"));assert.ok(commands.find(a=>a[1]==="page_view")[2].debug_mode);
 // Test event classification against real tagged links, in place by preventing default navigation only in the test.
 async function clickLink(selector,name){const before=(await read()).filter(a=>a[0]==="event"&&a[1]===name).length;const link=page.locator(selector).first();await link.waitFor({state:"attached"});await link.evaluate(el=>el.addEventListener("click",e=>e.preventDefault(),{once:true}));await link.dispatchEvent("click",{button:0});await waitEvent(name,before+1);const a=(await read()).filter(a=>a[0]==="event"&&a[1]===name).at(-1);assert.equal(a[2].send_to,"G-TESTONLY01");assert.ok(!/[?#]/.test(a[2].destination_path));return a[2]}
 await page.goto(base+"/id/wawasan/");await waitEvent("page_view");await clickLink('#editorial-results a[href^="/id/artikel/"]',"article_open");
 await page.goto(base+"/articles/vpd-container-farm/");await waitEvent("page_view");await clickLink('a[data-growth-action="related_article"]',"related_article");
 await page.goto(base+"/search/");await waitEvent("page_view");await page.locator("#content-count").waitFor();await page.locator("#content-query").fill("ESP32");await clickLink('#content-results a[data-growth-action="search_result"]',"search_result");
 await page.goto(base+"/innovation/jumaai/");await waitEvent("page_view");assert.equal((await clickLink("#platform-launch","platform_launch")).platform_id,"jumaai");
 await page.goto(base+"/id/");await waitEvent("page_view");await clickLink('a[href="/id/lab-virtual/"]:not([data-growth-action])',"lab_open");await clickLink('a[href="/id/kolaborasi/"]:not([data-growth-action])',"collaboration_open");
 await page.goto(base+"/id/sumber-daya/");await waitEvent("page_view");await clickLink('a[href$="Toba-Virtual-Lab.zip"]',"offline_download");
 await page.goto(base+"/id/akademi/esp32-iot/");await waitEvent("page_view");const interest=await clickLink('a[data-growth-action="academy_interest"]',"academy_interest");assert.equal(interest.interest_stage,"registration_click");assert.equal(interest.program_id,"esp32-iot");
 // Real Next Link SPA transition: exactly one page_view for the new pathname.
 const views= (await read()).filter(a=>a[0]==="event"&&a[1]==="page_view").length;await page.locator('main a[href="/id/akademi/"]').first().click();await page.waitForURL("**/id/akademi/");await waitEvent("page_view",views+1);assert.equal((await read()).filter(a=>a[0]==="event"&&a[1]==="page_view").length,views+1);
 await page.getByRole("button",{name:"Pengaturan analytics"}).click();await page.getByRole("button",{name:"Tolak",exact:true}).click();await page.waitForFunction(()=>localStorage.getItem("tobafarm-analytics-choice")==="rejected"&&!window.gtag);assert.equal(await page.locator("script[data-tobafarm-ga]").count(),0);assert.equal(externalRequests,0);assert.deepEqual(errors,[]);
 console.log("GA4 QA PASS: basic consent, queue ordering, sanitized URLs, eight click events, SPA page views, revocation; Google requests mocked, no live ingestion tested.");
}finally{await context.close();await browser.close()}
