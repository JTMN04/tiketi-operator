const I=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const nav=[["dashboard","Dashboard",'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'],
["trips","Trips & Tracking",'<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'],
["bookings","Bookings",'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>'],
["fleet","Fleet",'<rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16M7 17v3M17 17v3"/>'],
["routes","Routes",'<path d="M12 3l8 18-8-5-8 5z"/>'],
["personnel","Personnel",'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'],
["reports","Reports & Payments",'<path d="M5 21V11M12 21V4M19 21v-7"/>']];
const p=document.body.dataset.page,s=document.createElement("aside");s.className="side";
s.innerHTML='<div class="brand"><b>Tiketi</b><small>Juldan Motors · Operator Console</small></div>'+
nav.map(n=>`<a href="${n[0]}.html" class="${n[0]==p?"on":""}">${I(n[2])}<span>${n[1]}</span></a>`).join("")+'<div class="sp"></div>'+
[["Notifications",'<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4"/>'],["Settings",'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'],["Log out",'<path d="M9 21H5V3h4M16 17l5-5-5-5M21 12H9"/>']].map(x=>`<a href="#" class="x">${I(x[1])}<span>${x[0]}</span></a>`).join("");
document.body.prepend(s);
let st="",tab="";const q=document.querySelector("[data-search]"),f=document.querySelector("[data-status]");
function go(){const t=(q?.value||"").toLowerCase(),tb=document.querySelector(".tools ~ * tbody");
tb?.querySelectorAll("tr").forEach(r=>{const x=r.textContent,ok=!tab||(tab[0]=="!"?!x.includes(tab.slice(1)):x.includes(tab));r.hidden=!(x.toLowerCase().includes(t)&&(!st||x.includes(st))&&ok)})}
q?.addEventListener("input",go);
if(f){const c=document.createElement("div");c.className="chips";c.innerHTML=[...f.options].map((o,i)=>`<button class="chip${i?"":" on"}" data-v="${o.value}">${o.text}</button>`).join("");f.replaceWith(c);
c.onclick=e=>{const b=e.target.closest("button");if(!b)return;c.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b));st=b.dataset.v;go()}}
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tabs button").forEach(x=>x.classList.toggle("on",x==b));tab=b.dataset.v;go()});
