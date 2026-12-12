// Cloudflare Pages Function. Separate private D1 binding; disabled unless explicitly enabled.
const programs=new Set(["esp32-iot","iot-aws","networking","smart-farming","iot-review","institutional-workshop","research-partnership"]);
const json=(value,status=200)=>Response.json(value,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const enabled=env=>env.ACADEMY_INTEREST_ENABLED==="true"&&!!env.ACADEMY_INTEREST_DB
 && /^[a-f0-9]{32}$/i.test(env.ACADEMY_CF_ACCOUNT_ID||"") && !!env.ACADEMY_EMAIL_TOKEN
 && [env.ACADEMY_EMAIL_FROM,env.ACADEMY_EMAIL_TO].every(x=>typeof x==="string"&&/^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(x));

async function notify(env,id,program){
 let status="failed",reason="network";
 try{
  const response=await fetch("https://api.cloudflare.com/client/v4/accounts/"+env.ACADEMY_CF_ACCOUNT_ID+"/email/sending/send",{
   method:"POST",redirect:"manual",
   headers:{"User-Agent":"TobaFarm-Contact/1.0",Authorization:"Bearer "+env.ACADEMY_EMAIL_TOKEN.trim(),"Content-Type":"application/json"},
   body:JSON.stringify({from:env.ACADEMY_EMAIL_FROM,to:env.ACADEMY_EMAIL_TO,
    subject:"TobaFarm - Permintaan baru #"+id,
    text:"Program: "+program+"\nBuka D1 TobaFarm, tabel academy_interest, ID "+id+" untuk menindaklanjuti permintaan."})
  });
  reason="http_"+response.status;
  const data=await response.json();
  if(Number.isInteger(data.errors?.[0]?.code))reason+="_"+data.errors[0].code;
  if(response.ok){
   if(data.success===true){
    for(const key of ["delivered","queued"]){
     if(data.result?.[key]?.some(address=>address.toLowerCase()===env.ACADEMY_EMAIL_TO.toLowerCase())){status=key;break}
    }
   }
  }
    if(data.result?.permanent_bounces?.length)reason="bounced";
    if(data.result?.suppressed_recipients?.length)reason="suppressed";
 }catch(e){if(reason==="network"){
   const kind=["TypeError","RangeError","ReferenceError","Error","TimeoutError"].includes(e?.name)?e.name:"other";
   const tag=["redirect","header","fetch","network","connection","subrequest","token","permission","internal","timeout","limit","invalid","TLS","request","DNS"].find(k=>String(e?.message).toLowerCase().includes(k.toLowerCase()));
   reason=kind+"_"+(tag||"unknown");
  }}
 try{
  await env.ACADEMY_INTEREST_DB.prepare("UPDATE academy_interest SET notification_status=? WHERE id=?").bind(status,id).run();
 }catch{console.error("Academy notification status update failed")}
 if(status==="failed"){
  console.error("Academy notification failed",reason);
  try{
   await env.ACADEMY_INTEREST_DB.prepare("INSERT INTO academy_email_failures (interest_id,reason) VALUES (?,?)").bind(id,reason).run();
  }catch{console.error("Academy notification diagnostics unavailable")}
 }
}
export async function onRequestGet({env}){
 if(!enabled(env))return json({available:false});
 try{await env.ACADEMY_INTEREST_DB.prepare("SELECT id,message,notification_status FROM academy_interest LIMIT 1").first();return json({available:true})}catch{return json({available:false})}
}
export async function onRequestPost({request,env,waitUntil}){
 if(!enabled(env))return json({accepted:false},503);
 const origin=request.headers.get("Origin");
 if(origin!==new URL(request.url).origin||!request.headers.get("Content-Type")?.toLowerCase().startsWith("application/json"))return json({accepted:false},403);
 let p;try{const reader=request.body?.getReader();if(!reader)return json({accepted:false},400);const decoder=new TextDecoder();let bytes=0,raw="";while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>4096){await reader.cancel();return json({accepted:false},413)}raw+=decoder.decode(value,{stream:true})}raw+=decoder.decode();p=JSON.parse(raw)}catch{return json({accepted:false},400)}
 if(!p||typeof p!=="object"||Array.isArray(p)||p.consent!==true||p.website||!programs.has(p.program)||!["en","id"].includes(p.locale)||typeof p.name!=="string"||typeof p.email!=="string")return json({accepted:false},400);
 const message=p.message??"";
 if(typeof message!=="string"||message.length>1000||message.includes("\0"))return json({accepted:false},400);
 const name=p.name.trim(),email=p.email.trim().toLowerCase();
 if(!name||name.length>100||/[\x00-\x1f\x7f]/.test(name)||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return json({accepted:false},400);
 try{
 const r=await env.ACADEMY_INTEREST_DB.prepare("INSERT INTO academy_interest (name,email,program,locale,message,consent_version) SELECT ?,?,?,?,?,'2026-12-12' WHERE (SELECT COUNT(*) FROM academy_interest WHERE created_at >= datetime('now','start of day')) < 100 ON CONFLICT(email,program) DO NOTHING").bind(name,email,p.program,p.locale,message.trim()).run();
 if(r.success&&r.meta?.changes===1){
  const task=notify(env,r.meta.last_row_id,p.program);
  if(waitUntil)waitUntil(task);else await task;
  return json({accepted:true},201);
 }
 return json({accepted:false},429);
 }catch{return json({accepted:false},503)}
}
