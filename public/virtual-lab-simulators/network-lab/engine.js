"use strict";
const NetworkEngine = (function createEngine(){
  const ipNum=s=>{if(typeof s!=="string"||!/^\d{1,3}(\.\d{1,3}){3}$/.test(s))return null;const a=s.split(".").map(Number);return a.some(n=>n>255)?null:a.reduce((v,n)=>(v*256+n)>>>0,0)};
  const ipStr=n=>[24,16,8,0].map(i=>(n>>>i)&255).join(".");
  const prefixOk=p=>Number.isInteger(p)&&p>=0&&p<=32;
  const mask=p=>p===0?0:(0xffffffff<<(32-p))>>>0;
  const inNet=(a,b,p)=>ipNum(a)!==null&&ipNum(b)!==null&&prefixOk(p)&&((ipNum(a)&mask(p))>>>0)===((ipNum(b)&mask(p))>>>0);
  const network=(a,p)=>ipStr((ipNum(a)&mask(p))>>>0);
  const get=(t,id)=>t.devices.find(d=>d.id===id);
  const port=(d,n)=>d?.ports.find(p=>p.name===n);
  const active=p=>p&&p.up===true;
  const addressed=p=>active(p)&&ipNum(p.ip)!==null&&prefixOk(p.prefix);
  const mac=(t,d,p)=>"02:00:"+[Math.floor((t.devices.indexOf(d)+1)/256),(t.devices.indexOf(d)+1)%256,0,d.ports.indexOf(p)+1].map(n=>n.toString(16).padStart(2,"0")).join(":");
  function neighbor(t,id,p){const l=t.links.find(l=>(l.a===id&&l.ap===p)||(l.b===id&&l.bp===p));if(!l||l.up===false)return null;const a=l.a===id&&l.ap===p;const d=get(t,a?l.b:l.a),q=port(d,a?l.bp:l.ap);return active(q)?{d,p:q}:null}
  function l2(t,start,egress,target){
    const queue=[{d:start,p:egress,path:[start.id],edges:[],seen:new Set([start.id])}],found=[];
    while(queue.length){const s=queue.shift(),n=neighbor(t,s.d.id,s.p.name);if(!n||s.seen.has(n.d.id))continue;const path=[...s.path,n.d.id],edges=[...s.edges,{from:s.d.id,out:s.p.name,to:n.d.id,in:n.p.name}];
      if(n.d.type!=="switch"){if(addressed(n.p)&&n.p.ip===target)found.push({d:n.d,p:n.p,path,edges});continue}
      const seen=new Set([...s.seen,n.d.id]);for(const p of n.d.ports)if(active(p)&&p.name!==n.p.name)queue.push({d:n.d,p,path,edges,seen});
      if(queue.length>10000)return{error:"Topologi L2 terlalu kompleks; STP belum tersedia."};
    }
    const unique=[...new Map(found.map(x=>[x.d.id+"/"+x.p.name,x])).values()];
    return unique.length===1?unique[0]:{error:unique.length?"Konflik IP pada segmen L2: "+target:"ARP gagal: "+target+" tidak terjangkau pada segmen Ethernet."};
  }
  function route(d,dst){
    const connected=d.ports.filter(addressed).map(p=>({p,net:network(p.ip,p.prefix),prefix:p.prefix,via:"",kind:"C"}));
    if(d.type!=="router"){
      const direct=connected.filter(r=>inNet(dst,r.net,r.prefix)).sort((a,b)=>b.prefix-a.prefix)[0];if(direct)return direct;
      const r=connected.find(r=>inNet(d.gateway,r.net,r.prefix));return r?{...r,via:d.gateway,kind:"G"}:null;
    }
    const statics=d.routes.filter(r=>ipNum(r.network)!==null&&prefixOk(r.prefix)&&ipNum(r.via)!==null).map(r=>({...r,net:network(r.network,r.prefix),kind:"S"}));
    const best=[...connected,...statics].filter(r=>inNet(dst,r.net,r.prefix)).sort((a,b)=>b.prefix-a.prefix||(a.kind==="C"?-1:b.kind==="C"?1:0))[0];
    if(!best)return null;if(best.kind==="C")return best;
    const e=connected.filter(r=>inNet(best.via,r.net,r.prefix)).sort((a,b)=>b.prefix-a.prefix)[0];
    return e?{...best,p:e.p}:{...best,error:"Next hop "+best.via+" tidak berada pada subnet interface aktif."};
  }
  function forward(t,src,dst,phase="Request"){
    const events=[],routers=[],arp=[],fdb=[];let d=get(t,src),sourceIp="",seen=new Set(),ttl=32;
    const log=(kind,node,detail,edge)=>events.push({phase,kind,node,detail,...(edge?{edge}: {})});
    const fail=reason=>{log("DROP",d?.id||src,reason);return{ok:false,reason,events,routers,arp,fdb,sourceIp}};
    if(!d||d.type==="switch"||ipNum(dst)===null)return fail("Sumber atau IP tujuan tidak valid.");
    while(ttl-->0){
      const local=d.ports.find(p=>addressed(p)&&p.ip===dst);
      if(local){if(!sourceIp)sourceIp=local.ip;log("DELIVER",d.id,"IPv4 tujuan diterima: "+dst);return{ok:true,events,routers,arp,fdb,sourceIp,target:d.id}}
      if(seen.has(d.id))return fail("Routing loop terdeteksi (TTL).");seen.add(d.id);
      const r=route(d,dst);if(!r)return fail(d.type==="router"?"Tidak ada route menuju "+dst:"Default gateway kosong/tidak satu subnet atau interface down.");
      if(r.error)return fail(r.error);if(!sourceIp)sourceIp=r.p.ip;
      if(d.type==="router")routers.push({id:d.id,ip:r.p.ip});
      const next=r.via||dst;if(next===r.p.ip)return fail("Next hop mengarah ke interface sendiri.");
      log("ROUTE",d.id,r.kind+" "+r.net+"/"+r.prefix+" via "+next+" ("+r.p.name+")");
      log("ARP",d.id,"Who has "+next+"?");const found=l2(t,d,r.p,next);if(found.error)return fail(found.error);
      const srcMac=mac(t,d,r.p),dstMac=mac(t,found.d,found.p);arp.push({id:d.id,ip:next,mac:dstMac});
      log("ARP",d.id,next+" is at "+dstMac);
      for(const e of found.edges){const sw=get(t,e.to);if(sw.type==="switch")fdb.push({id:sw.id,mac:srcMac,port:e.in});const from=get(t,e.from);if(from.type==="switch")fdb.push({id:from.id,mac:dstMac,port:e.out});log("ICMP",e.to,"Frame "+e.from+" "+e.out+" → "+e.to+" "+e.in,e)}
      d=found.d;if(d.type!=="router"&&!d.ports.some(p=>addressed(p)&&p.ip===dst))return fail("Next hop adalah host, bukan router.");
    }return fail("TTL habis.");
  }
  function ping(t,src,dst){
    const f=forward(t,src,dst);if(!f.ok)return{...f,forward:f,reply:null};
    const b=forward(t,f.target,f.sourceIp,"Reply");return{ok:b.ok,reason:b.ok?"ICMP Echo Request dan Reply berhasil.":"Request sampai, tetapi reply gagal: "+b.reason,events:[...f.events,...b.events],routers:f.routers,arp:[...f.arp,...b.arp],fdb:[...f.fdb,...b.fdb],forward:f,reply:b};
  }
  function device(type,id,name,x,y){const count=type==="router"?3:type==="switch"?8:1;return{id,type,name,x,y,gateway:"",routes:[],ports:Array.from({length:count},(_,i)=>({name:type==="router"?"g0/"+i:type==="switch"?"fa0/"+(i+1):"eth0",ip:"",prefix:24,up:true}))}}
  function demo(kind="routing"){const a=device("pc","pc1","PC1",100,340),b=device("pc","pc2","PC2",660,340),s=device("switch","sw1","SW1",100,205),q=device("switch","sw2","SW2",660,205),r=device("router","r1","R1",100,75),u=device("router","r2","R2",660,75);const ip=(d,i,addr,p)=>Object.assign(d.ports[i],{ip:addr,prefix:p});ip(a,0,"192.168.1.10",24);ip(b,0,kind==="lan"?"192.168.1.20":"192.168.2.10",24);a.gateway="192.168.1.1";b.gateway=kind==="lan"?"":"192.168.2.1";ip(r,0,"192.168.1.1",24);ip(r,1,"10.0.0.1",30);ip(u,0,"192.168.2.1",24);ip(u,1,"10.0.0.2",30);r.routes=[{network:"192.168.2.0",prefix:24,via:"10.0.0.2"}];u.routes=[{network:"192.168.1.0",prefix:24,via:"10.0.0.1"}];const l=(a,i,b,j)=>({a:a.id,ap:a.ports[i].name,b:b.id,bp:b.ports[j].name,up:true});if(kind==="lan"){b.x=340;b.y=340;return{devices:[a,b,s],links:[l(a,0,s,0),l(b,0,s,1)]}}if(kind==="broken")u.routes=[];return{devices:[a,b,s,q,r,u],links:[l(a,0,s,0),l(s,1,r,0),l(r,1,u,1),l(u,0,q,1),l(q,0,b,0)]}}
  return{ipNum,ipStr,inNet,network,prefixOk,device,demo,route,ping,forward,mac};
})();
if(typeof module!=="undefined")module.exports=NetworkEngine;
