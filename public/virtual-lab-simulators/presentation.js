/* UI-only controls; does not touch simulator state. */
(function(){
"use strict";
const key="tobafarm-lab-display-v1",root=document.documentElement;
let compact=false;
try{compact=localStorage.getItem(key)==="compact";}catch{}
root.classList.toggle("lab-compact",compact);
function init(){
 const header=document.querySelector("header");if(!header)return;
 const bar=document.createElement("div");bar.className="lab-presentation-toolbar";bar.setAttribute("role","group");bar.setAttribute("aria-label","Pengaturan tampilan demonstrasi");
 const label=document.createElement("span");label.textContent="Tampilan demonstrasi";
 const actions=document.createElement("div");actions.className="lab-presentation-actions";
 function button(text){const b=document.createElement("button");b.type="button";b.textContent=text;actions.append(b);return b}
 const presentation=button("Proyektor"),normal=button("Ringkas"),full=button("Layar penuh");
 const msg=document.createElement("span");msg.className="lab-presentation-message";msg.setAttribute("role","status");
 function sync(){presentation.setAttribute("aria-pressed",String(!compact));normal.setAttribute("aria-pressed",String(compact));full.textContent=document.fullscreenElement?"Keluar layar penuh":"Layar penuh";}
 function set(v){compact=v;root.classList.toggle("lab-compact",v);try{localStorage.setItem(key,v?"compact":"projector")}catch{}sync()}
 presentation.onclick=()=>set(false);normal.onclick=()=>set(true);
 full.onclick=async()=>{try{if(document.fullscreenElement){await document.exitFullscreen()}else if(root.requestFullscreen){await root.requestFullscreen()}else{msg.textContent="Gunakan F11 pada browser desktop."}}catch{msg.textContent="Layar penuh tidak tersedia. Gunakan F11 pada browser desktop."}};
 document.addEventListener("fullscreenchange",sync);bar.append(label,actions,msg);header.after(bar);sync();
}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
