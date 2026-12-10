// Cloudflare Pages Function. Separate private D1 binding; disabled unless explicitly enabled.
const programs=new Set(["esp32-iot","iot-aws","networking","smart-farming","iot-review","institutional-workshop","research-partnership"]);
const json=(value,status=200)=>Response.json(value,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const enabled=env=>env.ACADEMY_INTEREST_ENABLED==="true"&&!!env.ACADEMY_INTEREST_DB;
export async function onRequestGet({env}){
 if(!enabled(env))return json({available:false});
 try{await env.ACADEMY_INTEREST_DB.prepare("SELECT id FROM academy_interest LIMIT 1").first();return json({available:true})}catch{return json({available:false})}
}
export async function onRequestPost({request,env}){
 if(!enabled(env))return json({accepted:false},503);
 const origin=request.headers.get("Origin");
 if(origin!==new URL(request.url).origin||!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json"))return json({accepted:false},403);
 let p;try{const reader=request.body?.getReader();if(!reader)return json({accepted:false},400);const decoder=new TextDecoder();let bytes=0,raw="";while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>4096){await reader.cancel();return json({accepted:false},413)}raw+=decoder.decode(value,{stream:true})}raw+=decoder.decode();p=JSON.parse(raw)}catch{return json({accepted:false},400)}
 if(!p||typeof p!=="object"||Array.isArray(p)||p.consent!==true||p.website||!programs.has(p.program)||!["en","id"].includes(p.locale)||typeof p.name!=="string"||typeof p.email!=="string")return json({accepted:false},400);
 const name=p.name.trim(),email=p.email.trim().toLowerCase();
 if(!name||name.length>100||/[\x00-\x1f\x7f]/.test(name)||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return json({accepted:false},400);
 try{
 const r=await env.ACADEMY_INTEREST_DB.prepare("INSERT INTO academy_interest (name,email,program,locale,consent_version) SELECT ?1,?2,?3,?4,'2026-12-10' WHERE (SELECT COUNT(*) FROM academy_interest WHERE created_at >= datetime('now','start of day')) < 100 ON CONFLICT(email,program) DO NOTHING").bind(name,email,p.program,p.locale).run();
 if(r.success&&r.meta?.changes===1)return json({accepted:true},201);
 return json({accepted:false},429);
 }catch{return json({accepted:false},503)}
}
