const allowed = /^BTB-NODE-0[1-5]$/;
const response=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
export async function onRequestGet({env}){
 if(!env.DB||env.PUBLISH_LIVE!=="true")return response({source:"physical",available:false,readings:[]},503);
 try{const {results}=await env.DB.prepare("SELECT node_id, temperature, humidity, timestamp FROM (SELECT node_id, temperature, humidity, timestamp, ROW_NUMBER() OVER (PARTITION BY node_id ORDER BY timestamp DESC) AS rn FROM readings WHERE timestamp >= strftime('%Y-%m-%dT%H:%M:%fZ','now','-24 hours')) WHERE rn <= 60 ORDER BY timestamp ASC").all();return response({source:"physical",available:true,readings:results});}catch{return response({error:"database unavailable"},503);}
}
export async function onRequestPost({request,env}){
 if(!env.DB||!env.NODE_TOKENS)return response({error:"ingestion not configured"},503);
 if(!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))return response({error:"application/json required"},415);
 const auth=request.headers.get("authorization")||"";if(!auth.startsWith("Bearer "))return response({error:"unauthorized"},401);
 let tokens;try{tokens=JSON.parse(env.NODE_TOKENS);}catch{return response({error:"ingestion not configured"},503);}
 if(!tokens||typeof tokens!=="object")return response({error:"ingestion not configured"},503);
 const token=auth.slice(7);if(token.length<24||token.length>256||!Object.entries(tokens).some(([id,t])=>allowed.test(id)&&typeof t==="string"&&t===token))return response({error:"unauthorized"},401);
 const len=Number(request.headers.get("content-length")||0);if(len>1024)return response({error:"payload too large"},413);
 let body;try{const raw=await request.text();if(raw.length>1024)return response({error:"payload too large"},413);body=JSON.parse(raw);}catch{return response({error:"invalid JSON"},400);}
 const {node_id,temperature,humidity}=body||{};
 if(typeof node_id!=="string"||!allowed.test(node_id)||tokens[node_id]!==token)return response({error:"unauthorized node"},401);
 if(typeof temperature!=="number"||!Number.isFinite(temperature)||temperature < -40||temperature > 80||typeof humidity!=="number"||!Number.isFinite(humidity)||humidity<0||humidity>100)return response({error:"invalid sensor values"},400);
 try{
 const timestamp=new Date().toISOString();
 const r=await env.DB.prepare("INSERT INTO readings(node_id,temperature,humidity,timestamp) SELECT ?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM readings WHERE node_id=? AND timestamp > ?)").bind(node_id,temperature,humidity,timestamp,node_id,new Date(Date.now()-10000).toISOString()).run();
 if(!r.meta?.changes)return response({error:"minimum upload interval is 10 seconds"},429);
 return response({ok:true,node_id,timestamp},201);
 }catch{return response({error:"database unavailable"},503);}
}
