"use strict";
const $ = id => document.getElementById(id);
const colors=["#087e83","#d18724","#6754b0","#2582b9","#c24675"];
const locations=["Depan","Tengah","Belakang","Jendela","Pintu"];
const nodes=Array.from({length:5},(_,i)=>({node_id:"BTB-NODE-0"+(i+1),t:26+i*.6,rh:70-i*3,noise:false,fault:false,offline:false}));
const maxHistory=60;
let records=[],mode="demo",time=0,timer=null,liveTimer=null,requestId=0,busy=false;
const activeNodes=()=>mode==="demo"?nodes.slice(0,Number($("count").value)):nodes;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const round=v=>Math.round(v*10)/10;
const vpd=(t,rh)=>.6108*Math.exp(17.27*t/(t+237.3))*(1-rh/100);
function status(s){$("status").textContent=s;}
function controls(){
 $("controls").innerHTML=activeNodes().map((n,i)=>'<div class="node-control"><h3 style="color:'+colors[i]+'">'+n.node_id+' · '+locations[i]+'</h3><label for="t'+i+'">Suhu <span id="tv'+i+'">'+n.t.toFixed(1)+' °C</span></label><input id="t'+i+'" type="range" min="18" max="38" step=".1" value="'+n.t+'"><label for="h'+i+'">RH <span id="hv'+i+'">'+n.rh+'%</span></label><input id="h'+i+'" type="range" min="20" max="100" step="1" value="'+n.rh+'"><label class="check"><input id="n'+i+'" type="checkbox" '+(n.noise?'checked':'')+'> Noise sintetis</label><label class="check"><input id="f'+i+'" type="checkbox" '+(n.fault?'checked':'')+'> Sensor gagal</label><label class="check"><input id="o'+i+'" type="checkbox" '+(n.offline?'checked':'')+'> Jaringan putus</label></div>').join("");
 activeNodes().forEach((n,i)=>{ $("t"+i).oninput=e=>{n.t=+e.target.value;$("tv"+i).textContent=n.t.toFixed(1)+" °C";};$("h"+i).oninput=e=>{n.rh=+e.target.value;$("hv"+i).textContent=n.rh+"%";};for(const [prefix,key] of [["n","noise"],["f","fault"],["o","offline"]])$(prefix+i).onchange=e=>n[key]=e.target.checked;});
 $("controls").querySelectorAll("input").forEach(x=>x.disabled=mode!=="demo");
}
function last(id){return records.filter(r=>r.node_id===id).at(-1);}
function accepted(id){return records.filter(r=>r.node_id===id&&r.received).at(-1);}
function sample(){
 if(mode!=="demo")return;
 time+=Number($("interval").value);
 for(const n of activeNodes()){
  const t=n.fault?null:round(clamp(n.t+(n.noise?(Math.random()-.5)*1.6:0),-40,80));
  const rh=n.fault?null:round(clamp(n.rh+(n.noise?(Math.random()-.5)*5:0),0,100));
  records.push({node_id:n.node_id,time,temperature:t,humidity:rh,received:!n.fault&&!n.offline,status:n.fault?"SENSOR_INVALID":n.offline?"NETWORK_DOWN":"RECEIVED"});
 }
 records=nodes.flatMap(n=>records.filter(r=>r.node_id===n.node_id).slice(-maxHistory)).sort((a,b)=>a.time-b.time);
 status("Waktu simulasi "+time+" detik · data lokal di browser.");render();
}
function plot(key){
 const ns=activeNodes(),ids=new Set(ns.map(n=>n.node_id)),rows=records.filter(r=>ids.has(r.node_id));const vals=rows.filter(x=>x.received&&Number.isFinite(x[key])).map(x=>x[key]);const min=key==="temperature"?Math.min(15,Math.floor(Math.min(...vals)/5)*5):0,max=key==="temperature"?Math.max(40,Math.ceil(Math.max(...vals)/5)*5):100;
 const w=620,h=190,l=47,r=12,top=12,bottom=35,pw=w-l-r,ph=h-top-bottom;
 const times=rows.map(x=>x.time),start=times.length?Math.min(...times):0,end=times.length?Math.max(...times):1;
 const xx=t=>l+(t-start)/Math.max(1,end-start)*pw,yy=v=>top+(max-v)/(max-min)*ph;
 let svg='<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+(key==="temperature"?"Grafik temperatur":"Grafik kelembapan")+'">';
 for(let i=0;i<=5;i++){const val=min+(max-min)*i/5,y=yy(val);svg+='<path d="M'+l+' '+y+'H'+(w-r)+'" stroke="#dce9e3"/><text x="'+(l-6)+'" y="'+(y+4)+'" text-anchor="end" fill="#526d68" font-size="11">'+val+'</text>';}
 ns.forEach(n=>{const i=nodes.indexOf(n),arr=rows.filter(x=>x.node_id===n.node_id).sort((a,b)=>a.time-b.time);let d="",prev=false;for(const p of arr){const val=p[key];if(!p.received||!Number.isFinite(val)){prev=false;continue;}const x=xx(p.time),y=yy(clamp(val,min,max));d+=(prev?" L":" M")+x.toFixed(1)+" "+y.toFixed(1);prev=true;svg+='<circle cx="'+x+'" cy="'+y+'" r="2.4" fill="'+colors[i]+'"/>';}svg+='<path d="'+d+'" stroke="'+colors[i]+'" stroke-width="2" fill="none"/>';});
 const tf=t=>mode==="demo"?Math.round(t)+" s":new Date(t).toLocaleTimeString("id-ID",{timeZone:"Asia/Jakarta",hour:"2-digit",minute:"2-digit"});
 if(!rows.length)svg+='<text x="320" y="84" text-anchor="middle" fill="#526d68" font-size="13">Belum ada data</text>';
 else {svg+='<text x="'+l+'" y="175" fill="#526d68" font-size="11">'+tf(start)+'</text>';if(end!==start)svg+='<text x="'+(w-r)+'" y="175" text-anchor="end" fill="#526d68" font-size="11">'+tf(end)+'</text>';}
 return svg+'</svg>';
}
function render(){
 const ns=activeNodes();
 $("metrics").innerHTML=ns.map(n=>{const i=nodes.indexOf(n),p=last(n.node_id),a=accepted(n.node_id);const stale=mode==="live"&&a&&Date.now()-a.time>180000;const msg=!p?"BELUM ADA DATA":stale?"DATA LAMA":p.status==="RECEIVED"?(mode==="demo"?"SIMULASI DITERIMA":"DATA FISIK DITERIMA"):p.status;return '<article class="panel metric" style="--c:'+colors[i]+'"><small>'+n.node_id+' · '+(mode==="demo"?locations[i]:"Sensor fisik")+'</small><div class="values"><div><small>Suhu °C</small><strong>'+(a?a.temperature.toFixed(1):"—")+'</strong></div><div><small>RH %</small><strong>'+(a?a.humidity.toFixed(1):"—")+'</strong></div></div><small>'+msg+'</small><small>VPD udara: '+(a?vpd(a.temperature,a.humidity).toFixed(2)+" kPa":"—")+'</small><small>Data terakhir: '+(a?(mode==="demo"?a.time+" s":new Date(a.time).toLocaleString("id-ID",{timeZone:"Asia/Jakarta"})):"—")+'</small></article>';}).join("");
 $("tempChart").innerHTML=plot("temperature");$("rhChart").innerHTML=plot("humidity");
 const good=ns.map(n=>last(n.node_id)).filter(r=>r&&r.received&&(mode==="demo"||Date.now()-r.time<=180000));const temperatures=good.map(r=>r.temperature);
 const spread=temperatures.length>1?(Math.max(...temperatures)-Math.min(...temperatures)).toFixed(1)+" °C":"—";
 $("summary").innerHTML='<div><small>Node dengan data terakhir valid</small><b>'+good.length+' / '+ns.length+'</b></div><div><small>Selisih suhu antar-node</small><b>'+spread+'</b></div><div><small>Riwayat data (maks. 60/node)</small><b>'+records.filter(r=>r.received&&ns.some(n=>n.node_id===r.node_id)).length+'</b></div>';
 $("csv").disabled=!records.some(r=>ns.some(n=>n.node_id===r.node_id));
}
function stop(){clearInterval(timer);timer=null;$("run").textContent="Mulai otomatis";}
function run(){if(timer){stop();return;}sample();timer=setInterval(sample,Number($("interval").value)*1000);$("run").textContent="Hentikan otomatis";}
async function live(){
 if(mode!=="live"||busy)return;const id=++requestId;busy=true;
 try{const res=await fetch("/api/readings",{cache:"no-store"});const json=await res.json();if(id!==requestId||mode!=="live")return;
 if(!res.ok||json.source!=="physical"||!Array.isArray(json.readings))throw Error("unavailable");
 records=json.readings.filter(x=>nodes.some(n=>n.node_id===x.node_id)&&Number.isFinite(x.temperature)&&x.temperature>=-40&&x.temperature<=80&&Number.isFinite(x.humidity)&&x.humidity>=0&&x.humidity<=100&&Number.isFinite(Date.parse(x.timestamp))).map(x=>({node_id:x.node_id,time:Date.parse(x.timestamp),temperature:x.temperature,humidity:x.humidity,received:true,status:"RECEIVED"})).sort((a,b)=>a.time-b.time);
 status(records.length?"Data fisik dari API · waktu ditampilkan dalam WIB.":"API tersedia, belum ada pengukuran fisik.");render();
 }catch{if(id===requestId&&mode==="live"){records=[];status("Data fisik belum tersedia atau akses belum diaktifkan. Tidak ada data simulasi yang ditampilkan sebagai data nyata.");render();}}finally{if(id===requestId)busy=false;}
}
function changeMode(){
 stop();clearInterval(liveTimer);liveTimer=null;requestId++;busy=false;records=[];time=0;mode=$("mode").value;
 const demo=mode==="demo";$("modeBadge").textContent=demo?"DATA SIMULASI":"MODE SENSOR FISIK";for(const id of ["count","interval","sample","run","reset"])$(id).disabled=!demo;controls();render();
 if(demo){sample();}else{status("Memeriksa API sensor fisik…");live();liveTimer=setInterval(live,15000);}
}
$("mode").onchange=changeMode;
$("count").onchange=()=>{controls();render();if(!records.length)sample();};
$("interval").onchange=()=>{if(timer){stop();run();}};
$("sample").onclick=sample;$("run").onclick=run;
$("reset").onclick=()=>{stop();records=[];time=0;nodes.forEach((n,i)=>Object.assign(n,{t:26+i*.6,rh:70-i*3,noise:false,fault:false,offline:false}));controls();sample();};
$("csv").onclick=()=>{const ids=new Set(activeNodes().map(n=>n.node_id));const header="source,node_id,time,temperature_C,humidity_RH,vpd_air_kPa,received,status";const lines=records.filter(r=>ids.has(r.node_id)).map(r=>[mode==="demo"?"SIMULASI":"PHYSICAL",r.node_id,mode==="demo"?r.time:new Date(r.time).toISOString(),r.temperature??"",r.humidity??"",r.temperature===null?"":vpd(r.temperature,r.humidity).toFixed(3),r.received,r.status].join(","));const url=URL.createObjectURL(new Blob([[header,...lines].join("\n")],{type:"text/csv"}));const a=document.createElement("a");a.href=url;a.download="BTB-"+(mode==="demo"?"SIMULASI":"PHYSICAL")+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
changeMode();
