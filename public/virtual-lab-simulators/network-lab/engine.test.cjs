"use strict";
// Run: node public/virtual-lab-simulators/network-lab/engine.test.cjs
const assert=require("node:assert/strict");
const E=require("./engine.js");
const dest="192.168.2.10", ping=t=>E.ping(t,"pc1",dest), d=(t,id)=>t.devices.find(x=>x.id===id);
let count=0;function test(name,fn){fn();count++;console.log("PASS",name)}
test("LAN",()=>assert.equal(E.ping(E.demo("lan"),"pc1","192.168.1.20").ok,true));
test("static routing",()=>assert.equal(ping(E.demo()).ok,true));
test("return route missing",()=>{const r=ping(E.demo("broken"));assert.equal(r.ok,false);assert.equal(r.forward.ok,true);assert.equal(r.reply.ok,false)});
test("wrong mask",()=>{const t=E.demo();d(t,"pc1").ports[0].prefix=16;assert.equal(ping(t).ok,false)});
test("wrong gateway",()=>{const t=E.demo();d(t,"pc1").gateway="192.168.1.99";assert.equal(ping(t).ok,false)});
test("cable down",()=>{const t=E.demo();t.links[2].up=false;assert.equal(ping(t).ok,false)});
test("interface down",()=>{const t=E.demo();d(t,"r2").ports[1].up=false;assert.equal(ping(t).ok,false)});
test("default route",()=>{const t=E.demo();d(t,"r1").routes=[{network:"0.0.0.0",prefix:0,via:"10.0.0.2"}];assert.equal(ping(t).ok,true)});
test("longest prefix",()=>{const t=E.demo();d(t,"r1").routes.push({network:"0.0.0.0",prefix:0,via:"10.0.0.3"});assert.equal(ping(t).ok,true)});
test("off-link next hop",()=>{const t=E.demo();d(t,"r1").routes[0].via="172.16.0.1";assert.equal(ping(t).ok,false)});
test("routing loop",()=>{const t=E.demo();d(t,"r1").routes=[{network:"0.0.0.0",prefix:0,via:"10.0.0.2"}];d(t,"r2").routes=[{network:"0.0.0.0",prefix:0,via:"10.0.0.1"}];assert.match(E.ping(t,"pc1","8.8.8.8").reason,/loop/)});
test("invalid IPv4",()=>assert.equal(E.ping(E.demo(),"pc1","999.1.1.1").ok,false));
test("ARP and MAC observation",()=>{const r=ping(E.demo());assert.ok(r.arp.length);assert.ok(r.fdb.length)});
console.log(count+" tests passed.");
